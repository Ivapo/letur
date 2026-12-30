//! `letur` — show the PDF while you write it.
//!
//! This binary owns the window and all file I/O. The core crate owns the
//! pipeline and touches neither, which is what lets the same crate serve a
//! terminal and a window without a rewrite.

// The Tauri template opens with a `windows_subsystem` attribute here. This
// spec is macOS only, so a line for a platform the phase cannot test is left
// out rather than carried untested.

// **The guard on the converter needs a panic that unwinds**, and this is where
// the build says so. `letur_project::engine` turns a crash into an error with
// `catch_unwind`, which under `panic = "abort"` compiles and catches nothing.
// Cargo ignores that setting for tests, so with it in the root profile the whole
// suite would still pass and the installed app would close again. It is here and
// not in `project/`, which the browser builds with `abort` on purpose.
#[cfg(not(panic = "unwind"))]
compile_error!(
    "letur catches a crash of the converter, which needs a panic that unwinds: \
     no `panic = \"abort\"` in this workspace"
);

mod document;
mod preview;
mod remote;
mod watch;

use std::path::{Path, PathBuf};
use std::sync::Mutex;

use tauri::menu::{MenuBuilder, MenuItemBuilder, SubmenuBuilder};
use tauri::{Emitter, Manager};

use preview::{Appearance, AutosaveEvent, Compile, OnDisk, Session, Status};

/// The label of the one window, which `tauri.conf.json` names too.
const MAIN: &str = "main";

/// The id of the Open menu item, and the event it sends the page.
///
/// The menu does not open the dialog itself. It asks the page to, so the
/// menu item and the button in the page run one code path and not two.
const OPEN: &str = "open";

/// The id of the New File menu item, and the event it sends the page.
///
/// It follows [`OPEN`]: the item emits, and the page runs what its own `+`
/// runs — the panel's field, unfolded and focused. **With no document open the
/// page starts a project instead**, since a new file needs a project to land in.
/// `mpdf-003` Phase 26.
const NEW_FILE: &str = "new-file";

/// The id of the New Project menu item, and the event it sends the page.
///
/// It follows [`OPEN`] too: the page owns the dialog, then asks
/// [`create_project`] and opens what it answers. `mpdf-003` Phase 26.
const NEW_PROJECT: &str = "new-project";

/// The id of the Export PDF menu item, and the event it sends the page.
///
/// It follows [`OPEN`] exactly: the item emits, and the page owns the dialog.
/// The header's third mark and `Shift+CmdOrCtrl+E` send the page the same
/// way in. **The id stayed `export` through the rename**, so the event the page
/// listens for did not move. `mpdf-003` Phase 27.
const EXPORT: &str = "export";

/// The id of the Save menu item, and the event it sends the page.
///
/// It opens no dialog — the document has a path already — and **since
/// `mpdf-003` Phase 17 it has no button beside it either**, the header's one
/// floppy being [`SAVE_AS`]. It still emits rather than acting: the page hands
/// its text over before it asks for the save, so the file is the pane and not
/// the pane a moment ago, and that ordering is the page's to do.
const SAVE: &str = "save";

/// The id of the Save-as menu item, and the event it sends the page.
///
/// It follows [`OPEN`] and [`EXPORT`]: the item emits, the page owns the
/// dialog. **This one has the button beside it**, and it takes
/// `Shift+CmdOrCtrl+S`, which [`EXPORT`] gave up in `mpdf-003` Phase 17. The
/// export took `Shift+CmdOrCtrl+E` in Phase 27 instead of taking this back.
const SAVE_AS: &str = "save-as";

/// The id of the `View` menu's `Files` item, and the event it sends the page.
///
/// It follows [`OPEN`] like the rest — the item emits and the page decides — but
/// it names a *view* rather than an action on the document, and that is what
/// keeps it a plain `MenuItem` with no checkmark. The fold is a `let` in
/// `app/dist/index.html` and nothing in Rust reads it; a checked item would be a
/// second copy of a page-held boolean across the IPC boundary, and a copy that
/// can disagree is a defect waiting.
///
/// **It stays enabled with no document open**, on [`SAVE`]'s precedent: the
/// refusal happens where the state is. The alternative would put a menu write on
/// the status path — which runs on every compile and every watch event — to grey
/// an item whose press already does nothing. `mpdf-003` Phase 21.
const VIEW_FILES: &str = "view-files";

/// The id of the `View` menu's `Lines` item, and the event it sends the page.
///
/// [`VIEW_FILES`]' twin in every respect, and it needs no guard at the other end:
/// its button in the bar is never hidden, so the gutter over an empty pane is a
/// state the window already offers. `mpdf-003` Phase 21.
const VIEW_LINES: &str = "view-lines";

/// The signal the loop sends the page after every compile.
///
/// It carries no payload. The page then invokes [`current_pdf`], because an
/// event carrying the bytes would serialize them as a JSON array of numbers,
/// one per byte — the cost the `tauri::ipc::Response` boundary already refused.
const RENDERED: &str = "rendered";

/// The signal a document handed over by Finder sends the page.
///
/// It carries no payload either, and for a different reason than [`RENDERED`]:
/// the path is in [`Pending`], and the page takes it through [`pending_open`].
/// The take is what makes a cold launch and a warm one one code path — whichever
/// of the startup take and this signal's take runs second finds the slot empty
/// and does nothing, so the document cannot open twice.
const OPENED: &str = "opened";

/// An autosave wrote, and this is the receipt. A string payload, because the
/// receipt is an event and not state. `mpdf-003` Phase 31.
const AUTOSAVED: &str = "autosaved";

/// An autosave failed, and this is the sentence the page puts where `fail`
/// does.
const AUTOSAVE_FAILED: &str = "autosave-failed";

/// The document Finder handed over, until the page comes and takes it.
///
/// The association only *launches* the app; it hands the process nothing, and a
/// bundled app is handed its document by `tauri::RunEvent::Opened` rather than
/// in `argv`. That event can arrive before the page exists, so the path waits
/// here rather than going straight into a window that may not be listening.
///
/// **The open goes through the page rather than around it**, and the page's own
/// `clear()` is why. [`Session::open`] rebuilds from `Preview::default()`, so
/// `revision` and `reloaded` restart at 0 for every document, while the page
/// resets the counters it compares them against only inside `clear()`. A path
/// straight into Rust would never reach that, and a second document opened from
/// Finder would leave both panes showing the first one under a new title.
#[derive(Default)]
struct Pending(Mutex<Option<PathBuf>>);

fn main() {
    // **The chain is broken here and nowhere else, and it is broken for one
    // reason:** an attribute cannot be applied to a method call, so the one
    // `#[cfg]`'d plugin needs a binding to hang off. Everything below runs
    // unbroken from `builder` to `build`, as it did before `driven` existed.
    //
    // `tauri-plugin-wdio-webdriver` starts a WebDriver server on 4445 and is
    // what `app/driver/drive.mjs` speaks to. Off by default: `app/Cargo.toml`
    // makes the dependency optional and this is the only `init()` of it, so a
    // plain build neither links the crate nor opens the port.
    let builder = tauri::Builder::default().plugin(tauri_plugin_dialog::init());

    #[cfg(feature = "driven")]
    let builder = builder.plugin(tauri_plugin_wdio_webdriver::init());

    let app = builder
        .manage(Pending::default())
        .setup(|app| {
            app.set_menu(menu(app.handle())?)?;
            app.on_menu_event(|app, event| {
                let id = event.id();
                if (id == NEW_FILE
                    || id == NEW_PROJECT
                    || id == OPEN
                    || id == SAVE
                    || id == SAVE_AS
                    || id == EXPORT
                    || id == VIEW_FILES
                    || id == VIEW_LINES)
                    && let Some(window) = app.get_webview_window(MAIN)
                {
                    let _ = window.emit(id.as_ref(), ());
                }
            });

            // The watch loop compiles with nobody asking, so the session is
            // built with the one thing it cannot decide for itself: how to
            // tell the page that a compile happened.
            //
            // The second thing it cannot decide for itself is where the one
            // fact it remembers about a project lives. **Tauri's own resolver
            // answers it**, because `tauri.conf.json`'s identifier is what
            // names the directory and nothing else here should have to know it.
            // A resolver that cannot answer leaves the store beside nothing and
            // the app remembers nothing, which is the same state a first launch
            // is in.
            let support = app.path().app_data_dir().unwrap_or_default();

            // **The third thing it cannot decide for itself is which palette to
            // wear.** It is read here, in the same hook that resolves the store
            // and from the file beside it, and worn before anything else runs —
            // so the choice is on screen from the first frame rather than
            // arriving with the page's first `refresh`.
            //
            // **The window already exists by now**: the runtime builds every
            // `tauri.conf.json` window before it calls this hook, which is what
            // lets `get_webview_window` reach one here at all. So the property
            // is not an ordering against window creation — it is that the read,
            // the `set_theme` and the show all happen inside this one `Ready`
            // callback.
            //
            // **And one `Ready` callback was not enough, which is measured
            // rather than reasoned about.** `specs/desktop_app_spec.md` Phase
            // 13's window gate was run on 2026-08-29 with a stored `dark` on a
            // light system and reported a flash: the runtime does not merely
            // *build* the configured window before this hook, it puts it on
            // screen, so `set_theme` arrives a frame late however early in
            // `setup` it is called. So `tauri.conf.json` carries
            // `"visible": false` and the window is shown here instead — the
            // fallback that phase named in advance, taken because the clause
            // that tests it failed.
            //
            // **`show` is what makes the window appear at all now**, so nothing
            // between the config and this line may return early, and the focus
            // is restored with it: a window created hidden does not take it by
            // being shown, and the app's own launch used to have it.
            let settings = document::settings_file(&support);
            let appearance = document::read_appearance(&settings);
            if let Some(window) = app.get_webview_window(MAIN) {
                let _ = window.set_theme(theme(appearance));
                let _ = window.show();
                let _ = window.set_focus();
            }

            let handle = app.handle().clone();
            // **The fetch and the render are the real ones here, and nowhere
            // else**: every test hands `Session::new` fakes, so this is the one
            // line that puts `remote::fetch` — the app's only network use, for
            // an image the author allowed — behind the button. `mpdf-003` Phase
            // 25.
            let announcing = handle.clone();
            let mut session = Session::new(
                document::store_file(&support),
                settings,
                document::sites_file(&support),
                appearance,
                remote::fetch,
                Compile::run,
                move || {
                    let _ = handle.emit(RENDERED, ());
                },
            );
            // **Before the first open**, so the closure `Session::arm` builds
            // can clone it. The receipt rides an event for the reason `save`'s
            // rides its return: it is an event and not state. `mpdf-003`
            // Phase 31.
            session.set_on_autosave(move |event| match event {
                AutosaveEvent::Wrote(receipt) => {
                    let _ = announcing.emit(AUTOSAVED, receipt);
                }
                AutosaveEvent::Failed(sentence) => {
                    let _ = announcing.emit(AUTOSAVE_FAILED, sentence);
                }
            });
            app.manage(Mutex::new(session));

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            open_document,
            set_main,
            set_edited,
            discard,
            fetch_images,
            asset_bytes,
            create_file,
            create_project,
            trash_file,
            document_text,
            edit,
            save,
            autosave,
            autosave_hold,
            save_as_path,
            save_as,
            current_pdf,
            status,
            set_appearance,
            export_path,
            export,
            pending_open
        ])
        .build(tauri::generate_context!())
        .expect("the app failed to start");

    // Phase 1 ended this `.run(generate_context!())`, which surfaces no run
    // events at all — and a run event is the only way a document opened from
    // Finder reaches the process.
    app.run(|handle, event| {
        // **A quit flushes**, and does not prevent the exit. `Cmd+Q` and a
        // last-window close are both assumed to deliver this, and the person's
        // reading at the window checks it. `mpdf-003` Phase 31.
        if let tauri::RunEvent::ExitRequested { .. } = event {
            handle
                .state::<Mutex<Session>>()
                .lock()
                .expect("the session lock was poisoned")
                .flush();
            return;
        }
        if let tauri::RunEvent::Opened { urls } = event {
            // Finder delivers a multiple selection as one event. The app takes
            // the first and ignores the rest, which is Phase 1's "one file at a
            // time" rather than a new decision.
            //
            // The path comes from `to_file_path` and not from `Url::path`,
            // which leaves a space percent-encoded: a document named
            // `my doc.md` would arrive as `my%20doc.md` and open as nothing.
            let Some(document) = urls.first().and_then(|url| url.to_file_path().ok()) else {
                return;
            };

            *handle
                .state::<Pending>()
                .0
                .lock()
                .expect("the pending lock was poisoned") = Some(document);

            if let Some(window) = handle.get_webview_window(MAIN) {
                let _ = window.emit(OPENED, ());
            }
        }
    });
}

/// Open the document the user picked: compile it, and watch it from now on.
///
/// It returns no bytes. Phase 1's one call both compiled and returned, and the
/// watch loop splits those, because the loop compiles without being asked and
/// the page has to be able to fetch what it compiled. A compile that fails is
/// not an error here — it is a state the page draws, and it arrives through
/// [`current_pdf`] like any other.
///
/// **The title is set twice, and both are needed.** Once before the compile
/// with the path the user picked, so the window names something whether or not
/// the compile succeeded — which is what it has always done — and once after,
/// because `Session::open` now opens the file the *project* compiles rather
/// than the file it was handed. A double-click on a section titles the window
/// `text.md` for the length of one compile and `showcase.md` after it, which is
/// the truth in both instants.
///
/// The command is `async`, which puts the compile on the runtime's pool rather
/// than on the thread that draws the window.
#[tauri::command]
async fn open_document(
    window: tauri::Window,
    session: tauri::State<'_, Mutex<Session>>,
    path: String,
) -> Result<(), String> {
    let document = PathBuf::from(path);

    window
        .set_title(&document::title(&document))
        .map_err(|e| e.to_string())?;

    let opened = {
        let mut session = session.lock().expect("the session lock was poisoned");
        session.open(document)?;
        session.preview().document().map(|path| document::title(&path))
    };

    if let Some(name) = opened {
        window.set_title(&name).map_err(|e| e.to_string())?;
    }
    Ok(())
}

/// Set which file under the open project compiles, and remember it.
///
/// The window is retitled for [`open_document`]'s reason: this routes through
/// the open, so the pane is now holding the file it named.
#[tauri::command]
async fn set_main(
    window: tauri::Window,
    session: tauri::State<'_, Mutex<Session>>,
    path: String,
) -> Result<(), String> {
    let opened = {
        let mut session = session.lock().expect("the session lock was poisoned");
        session.set_main(path)?;
        session.preview().document().map(|path| document::title(&path))
    };

    if let Some(name) = opened {
        window.set_title(&name).map_err(|e| e.to_string())?;
    }
    Ok(())
}

/// Put another of the project's files in the pane, leaving the main alone.
///
/// The window is retitled for [`open_document`]'s reason, which is now the
/// whole of what the title says: it names the file the pane holds, and that is
/// no longer the file that compiles.
///
/// **A refusal does not come back through this `Err`.** A path outside the
/// project does; a pane holding unsaved edits does not, because that is a
/// status the page places in the divergence bar rather than an error — see
/// `letur_project::preview::Preview::refused_while_dirty`.
#[tauri::command]
async fn set_edited(
    window: tauri::Window,
    session: tauri::State<'_, Mutex<Session>>,
    path: String,
) -> Result<(), String> {
    let opened = {
        let mut session = session.lock().expect("the session lock was poisoned");
        session.set_edited(path)?;
        session.preview().document().map(|path| document::title(&path))
    };

    if let Some(name) = opened {
        window.set_title(&name).map_err(|e| e.to_string())?;
    }
    Ok(())
}

/// Throw the pane's unsaved edits away and take the file as it stands.
///
/// It is the second way out both refusals name — a switch the pane's own work
/// blocked, and a file that moved under it — and it is the only command in this
/// app that discards anything. It needs no dialog and no capability: the button
/// that reaches it is drawn only beside the sentence that asks for it.
#[tauri::command]
fn discard(session: tauri::State<'_, Mutex<Session>>) {
    session
        .lock()
        .expect("the session lock was poisoned")
        .discard();
}

/// Fetch the document's images from the web, for every site it names.
///
/// **The press is the consent**, and this is the whole of how an author gives
/// it: the button that reaches this is drawn only beside the sentence that asks,
/// and [`Session::fetch_images`] remembers the answer for the folder. It needs
/// no dialog and no capability, for [`discard`]'s reason.
///
/// **It returns before anything is fetched.** The fetch runs on the worker's
/// threads and each step announces, so the page learns the outcome through
/// `refresh` like any other compile, and the lock this takes is released at
/// once. The one error it can answer is a `sites.json` that would not write.
/// `mpdf-003` Phase 25.
#[tauri::command]
fn fetch_images(session: tauri::State<'_, Mutex<Session>>) -> Result<(), String> {
    session
        .lock()
        .expect("the session lock was poisoned")
        .fetch_images()
}

/// The bytes of one of the project's files, for the page to draw.
///
/// **The rule is [`document::asset_bytes`]'s and none of it is here**, which is
/// this file's own division: the confinement is testable where it lives and
/// would be reachable by nothing if it were written into a command.
///
/// The bytes cross as a `tauri::ipc::Response` for [`current_pdf`]'s reason,
/// and the page turns them into a blob. That route needs no capability and no
/// `app/tauri.conf.json` change, where Tauri's asset protocol would want both.
#[tauri::command]
fn asset_bytes(
    session: tauri::State<'_, Mutex<Session>>,
    path: String,
) -> Result<tauri::ipc::Response, String> {
    let root = {
        let session = session.lock().expect("the session lock was poisoned");
        session
            .preview()
            .root()
            .map(Path::to_path_buf)
            .ok_or_else(|| "no document is open".to_string())?
    };

    // **The lock is dropped before the read**, which is what cloning the root
    // out was for. `std::fs::read` on a figure over a slow volume is unbounded
    // in a way nothing else this command does is, and holding the session
    // across it stalls `status`, `save`, the watch and the compile behind one
    // reader looking at a picture.
    document::asset_bytes(&root, &path).map(tauri::ipc::Response::new)
}

/// Make one empty file in the project, named from the panel.
///
/// **The rule is [`document::create_file`]'s and none of it is here**, for
/// [`asset_bytes`]'s reason — and this is the first time this app writes to a
/// path the author did not choose in a native dialog, which is the reason that
/// division matters most here.
///
/// **The listing is refreshed here and not by the watch**, through
/// `crate::preview::Session::relist`, before the command returns. The page
/// moves the pane to the new file next, and that re-arm drops the watcher
/// whose `Change::Tree` would have listed it — so an external `touch` still
/// arrives by the watch, and a create no longer does. `mpdf-010` Phase 10.
#[tauri::command]
fn create_file(session: tauri::State<'_, Mutex<Session>>, path: String) -> Result<(), String> {
    let root = {
        let session = session.lock().expect("the session lock was poisoned");
        session
            .preview()
            .root()
            .map(Path::to_path_buf)
            .ok_or_else(|| "no document is open".to_string())?
    };

    // The lock is dropped before the write, for [`asset_bytes`]'s reason: a
    // create on a slow volume is unbounded in a way nothing else here is.
    document::create_file(&root, &path)?;

    session
        .lock()
        .expect("the session lock was poisoned")
        .relist();
    Ok(())
}

/// Make a new project where the New Project dialog pointed, and answer the path
/// of its `main.md`.
///
/// **It creates, and it does not open.** It touches no session and holds no
/// lock, so a refusal leaves Rust exactly where it was; the page then opens the
/// path through [`open_document`], the route every open takes. **Two commands
/// and not one is `mpdf-003` Phase 26's round-1 decision**: a single command
/// that created and opened had the page clear before calling it, so a refused
/// create left an empty pane over a session still holding the old project, and
/// the next `Save` would have written that emptiness over it. Split, the only
/// refusal comes before the page changes anything.
///
/// The rule is [`document::create_project`]'s, for [`asset_bytes`]' reason.
#[tauri::command]
fn create_project(path: String, date: String) -> Result<String, String> {
    document::create_project(Path::new(&path), &date)
        .map(|main| main.to_string_lossy().into_owned())
}

/// Move one of the project's files to the Trash, named from a row.
///
/// **The rule is `document::trash_file`'s and the session's is
/// `preview::Session::trash`'s, and none of either is here.** This app's first
/// *destructive* operation, so the division matters more here than anywhere:
/// what a command holds is what no test in this repository can reach.
///
/// **Not `std::fs::remove_file`.** There is no undo anywhere in this app — not
/// for an edit, not for a save, not for an export — and the Trash is the
/// platform's own undo for exactly this operation. That is also why nothing
/// asks twice: a confirmation stands in for an undo where there is none, and
/// Finder does not confirm a move to the Trash for the same reason.
///
/// `document::move_to_trash` is the real call, handed in here, because
/// `preview::Session::trash` takes it as a parameter so that the suite can
/// exercise every clause without leaving a file in anybody's Trash.
///
/// **Nothing is announced from here.** The session announces, having refreshed
/// the panel itself — which it must, since a deleted section classifies as
/// `crate::watch::Change::Asset` and never reaches the listing refresh a create
/// rides on.
#[tauri::command]
fn trash_file(session: tauri::State<'_, Mutex<Session>>, path: String) -> Result<(), String> {
    session
        .lock()
        .expect("the session lock was poisoned")
        .trash(path, document::move_to_trash)
}

/// The document Finder handed over, if one is waiting.
///
/// **It takes rather than reads**, and that is the whole mechanism. The page
/// calls this at startup and again on every [`OPENED`] signal, so a document
/// that arrived before the page's listener existed is collected by the first
/// and one that arrives after by the second. Whichever runs second finds the
/// slot empty, so the document opens once.
///
/// The page then invokes [`open_document`] with the path exactly as the dialog
/// does, after the same `clear()`. One open path in the page keeps its counters
/// honest.
#[tauri::command]
fn pending_open(pending: tauri::State<'_, Pending>) -> Option<String> {
    pending
        .0
        .lock()
        .expect("the pending lock was poisoned")
        .take()
        .map(|path| path.to_string_lossy().into_owned())
}

/// The text the pane should be holding.
///
/// The page asks for this when the status says the buffer was replaced from
/// disk, and at no other time — a fetch on every compile would race the
/// keystrokes still in flight and could put an older text back in the pane.
#[tauri::command]
fn document_text(session: tauri::State<'_, Mutex<Session>>) -> String {
    session
        .lock()
        .expect("the session lock was poisoned")
        .preview()
        .text()
        .to_string()
}

/// Take what the author has typed.
///
/// The compile is not here. It falls due one quiet interval later, on the
/// session's own typing loop, which is what keeps a keystroke from costing a
/// compile.
#[tauri::command]
fn edit(session: tauri::State<'_, Mutex<Session>>, text: String) {
    session
        .lock()
        .expect("the session lock was poisoned")
        .edit(text);
}

/// Write the pane's text to the document's own path.
///
/// It needs no dialog and so no capability: the path is the one the window
/// already names. The save's own filesystem event arrives a moment later and
/// compiles nothing, because the file and the buffer then say the same thing.
///
/// **It answers the receipt the footer shows**, composed in
/// [`crate::preview::Session`] with every other word in this window's chrome and
/// merely placed by the page. It rides this return rather than `Status` because
/// it is an event and not state — `mpdf-003` Phase 19.
#[tauri::command]
fn save(session: tauri::State<'_, Mutex<Session>>) -> Result<String, String> {
    session
        .lock()
        .expect("the session lock was poisoned")
        .save()
}

/// Write the buffer now if nothing but the author has touched the file: what a
/// window `blur` invokes. It answers nothing — an autosave that wrote or failed
/// says so through [`AUTOSAVED`] and [`AUTOSAVE_FAILED`], and a held or clean
/// one says nothing. `mpdf-003` Phase 31.
#[tauri::command]
fn autosave(session: tauri::State<'_, Mutex<Session>>) {
    session
        .lock()
        .expect("the session lock was poisoned")
        .autosave();
}

/// Hold autosave while a native dialog is open, or let it go.
///
/// **A native dialog is not a pause in the author's work**, and the timer is
/// Rust's, not the page's: choosing a path outlasts the interval, so without
/// this the timer would write the buffer into the very file a Save-as-copy is
/// meant to leave alone. Releasing nudges the timer. `mpdf-003` Phase 31.
#[tauri::command]
fn autosave_hold(session: tauri::State<'_, Mutex<Session>>, held: bool) {
    session
        .lock()
        .expect("the session lock was poisoned")
        .set_hold(held);
}

/// Where the Save-as panel should open, or why it should not open.
///
/// **A mirror of [`export_path`] and for its reason**: the page cannot build an
/// absolute path of its own, and a panel given no default opens wherever macOS
/// last was rather than where the author is working. It answers with the file
/// the pane is holding, which is what a Save-as defaults to everywhere, and it
/// refuses **before** the dialog rather than after it.
///
/// **This comment has been corrected twice and the code neither time**, which is
/// worth saying rather than quietly fixing a third stale sentence. Phase 18
/// falsified two claims here: that `Status` carries root-relative spellings only,
/// and that [`crate::document::save_file`]'s confinement made refusal the
/// *normal* first outcome for a panel opening elsewhere. **Phase 19 restores the
/// first and leaves the second reversed** — the pane can no longer hold a file
/// outside the root, so `Preview::edited_relative` is root-relative again; but
/// `save_file` still writes wherever it is pointed. The default is worth
/// answering either way: it opens where the author is, not where macOS was.
///
/// It names the file in the pane and not the file that compiles, which is the
/// opposite of [`export_path`]'s choice and right for the opposite reason: the
/// bytes about to be written are the pane's.
#[tauri::command]
fn save_as_path(session: tauri::State<'_, Mutex<Session>>) -> Result<String, String> {
    session
        .lock()
        .expect("the session lock was poisoned")
        .preview()
        .document()
        .map(|path| path.to_string_lossy().into_owned())
        .ok_or_else(|| "no document is open".to_string())
}

/// Write the pane where the author asked, and hold that file if it is one of the
/// project's.
///
/// **It sets the title, which is the fourth writer of it in this file** —
/// [`open_document`], [`set_main`] and [`set_edited`] each do the same, the
/// window being the command's to retitle and not the session's. **It reads the
/// title off the pane and not off the path it was handed**, which is what makes
/// it right on both of `mpdf-003` Phase 19's paths: a save inside the project
/// moves the pane and retitles the window, a save outside it moves neither, and
/// this writes the same name back.
///
/// **It answers the receipt**, `saved as <name> in <folder>`, composed in
/// [`crate::preview::Session`] for [`save`]'s reason.
#[tauri::command]
async fn save_as(
    window: tauri::Window,
    session: tauri::State<'_, Mutex<Session>>,
    path: String,
) -> Result<String, String> {
    let (receipt, opened) = {
        let mut session = session.lock().expect("the session lock was poisoned");
        let receipt = session.save_as(path)?;
        (receipt, session.preview().document().map(|path| document::title(&path)))
    };

    if let Some(name) = opened {
        window.set_title(&name).map_err(|e| e.to_string())?;
    }
    Ok(receipt)
}

/// What the pane should be showing now.
///
/// The bytes cross as a `tauri::ipc::Response`, which reaches the page as an
/// `ArrayBuffer`. A returned `Vec<u8>` would serialize as a JSON array of
/// numbers instead, one number per byte.
///
/// `Err` is the failed compile, and it is not an accident: the page keeps the
/// page it has, draws this sentence above it, and marks the pane stale.
#[tauri::command]
fn current_pdf(session: tauri::State<'_, Mutex<Session>>) -> Result<tauri::ipc::Response, String> {
    let session = session.lock().expect("the session lock was poisoned");
    let preview = session.preview();

    // A stale pane keeps its bytes and gets the message instead, and the page
    // draws the one over the other. Phase 3's export reads the same flag, so
    // the file it writes and the page on screen cannot disagree.
    if preview.is_stale() {
        let error = preview.error().unwrap_or("the page is out of date");
        return Err(error.to_string());
    }

    preview
        .pdf()
        .map(|pdf| tauri::ipc::Response::new(pdf.to_vec()))
        .ok_or_else(|| "no document is open".to_string())
}

/// What the window should say about the last compile.
///
/// This is a second command beside [`current_pdf`] rather than a wider return
/// from it, and both answer the same payload-less `rendered` signal: the bytes
/// cross as a raw `tauri::ipc::Response` and a status does not.
///
/// **It asks the session and not the preview**, one of them knowing a field the
/// other does not. This line is outside every test in this repository, by the
/// division this file records for itself: `preview::Session::status` is where
/// the composition is checked, and the window gate is where the call site is.
#[tauri::command]
fn status(session: tauri::State<'_, Mutex<Session>>) -> Status {
    session
        .lock()
        .expect("the session lock was poisoned")
        .status()
}

/// Which palette the window wears, as the footer's toggle asks for it.
///
/// **Two halves, and the split is what the phase is for.**
/// [`preview::Session::set_appearance`] writes the settings file, moves the
/// value and announces it through `rendered` — all three, because the announce
/// is the page's only route to the footer's mark. Then the native title bar
/// follows, which nothing in the content area can do and which is why this
/// command exists at all rather than the page keeping the preference itself.
///
/// **From the page `set_theme` would reject** — `capabilities/default.json`
/// grants `core:default`, which is the window's getters and no setter — but
/// **from Rust capabilities do not apply**, which is the route
/// [`set_edited`]'s `set_title` already takes. No capability is added for this.
#[tauri::command]
fn set_appearance(
    window: tauri::Window,
    session: tauri::State<'_, Mutex<Session>>,
    appearance: Appearance,
) -> Result<(), String> {
    session
        .lock()
        .expect("the session lock was poisoned")
        .set_appearance(appearance)?;

    window
        .set_theme(theme(appearance))
        .map_err(|e| e.to_string())
}

/// An [`Appearance`] as Tauri spells it.
///
/// `tauri::Theme` is `Light | Dark` and the option is the third state:
/// **`None` is *follow the system***, which maps onto
/// [`Appearance::System`] exactly and is why the three states need no fourth
/// call. It lives here rather than beside the enum so that `preview.rs` — which
/// the tests are written against — never imports `tauri`.
fn theme(appearance: Appearance) -> Option<tauri::Theme> {
    match appearance {
        Appearance::System => None,
        Appearance::Light => Some(tauri::Theme::Light),
        Appearance::Dark => Some(tauri::Theme::Dark),
    }
}

/// Where the Export PDF dialog should open, or why it should not open.
///
/// The page asks this before it asks the user, so an export the pane cannot
/// serve is refused without a dialog the answer would throw away.
#[tauri::command]
fn export_path(session: tauri::State<'_, Mutex<Session>>) -> Result<String, String> {
    session
        .lock()
        .expect("the session lock was poisoned")
        .preview()
        .export_file()
        .map(|path| path.to_string_lossy().into_owned())
}

/// Write the page's own bytes to the path the user picked.
///
/// It compiles nothing. The file is the bytes the pane is showing, which is
/// what keeps the two from disagreeing.
#[tauri::command]
fn export(session: tauri::State<'_, Mutex<Session>>, path: String) -> Result<(), String> {
    session
        .lock()
        .expect("the session lock was poisoned")
        .preview()
        .export(&PathBuf::from(path))
}

/// The window's menu.
///
/// macOS draws no menu of its own, so every item the keyboard needs is named
/// here — `Cmd-N`, `Shift-Cmd-N`, `Cmd-O`, `Cmd-S`, `Shift-Cmd-S`,
/// `Shift-Cmd-E`, `Cmd-B` and `Cmd-L`, which are the eight accelerators the app
/// has.
///
/// **The two news head `File`, above `Open…`**, with a separator between `Open…`
/// and `Save`: make, open, then act on what is open, the order every macOS
/// document app uses. **`Shift-Cmd-N` is spent knowingly**: in Finder it is
/// *New Folder* and in some editors *New Window*. This app has neither a folder
/// command nor a second window, and a project *is* a new folder, so the reading
/// a Finder user brings is close to this one. `mpdf-003` Phase 26.
///
/// `Cmd-S` saves the document and `Shift-Cmd-S` saves it wherever the author
/// points. **Phase 3 gave `Shift-Cmd-S` to the export and Phase 17 took it
/// back**, on the argument that an accelerator nobody guesses is not better
/// than the menu item it duplicates — so the export kept the item and gave the
/// chord up. **Phase 27 gave it `Shift-Cmd-E`**, a different chord and not the
/// old one back: the web host has bound it since `ltr-001`, the two windows are
/// the same page, and a chord the other window teaches is no longer one nobody
/// guesses.
///
/// `Cmd-B` and `Cmd-L` work the two views, and the first is spent knowingly:
/// it is the sidebar in VS Code, Zed and Cursor and the panel it folds here is
/// a sidebar, but in Obsidian, Typora and iA Writer it is **bold**. Nothing
/// collides today — this pane is a plain `textarea` with no formatting command
/// of any kind — so what is spent is the chord a *future* bold would want. If
/// one ever arrives the named alternative is `Alt+Cmd+F` and `Alt+Cmd+L`, and
/// moving to it is a phase that says so. `mpdf-003` Phase 21.
fn menu(app: &tauri::AppHandle) -> tauri::Result<tauri::menu::Menu<tauri::Wry>> {
    let new_file = MenuItemBuilder::with_id(NEW_FILE, "New File…")
        .accelerator("CmdOrCtrl+N")
        .build(app)?;
    let new_project = MenuItemBuilder::with_id(NEW_PROJECT, "New Project…")
        .accelerator("Shift+CmdOrCtrl+N")
        .build(app)?;
    let open = MenuItemBuilder::with_id(OPEN, "Open…")
        .accelerator("CmdOrCtrl+O")
        .build(app)?;
    let save = MenuItemBuilder::with_id(SAVE, "Save")
        .accelerator("CmdOrCtrl+S")
        .build(app)?;
    let save_as = MenuItemBuilder::with_id(SAVE_AS, "Save as…")
        .accelerator("Shift+CmdOrCtrl+S")
        .build(app)?;
    // **`Export PDF…` and not `Save a Copy…`**, which read too close to
    // `Save as…` two marks away, and names what it writes. **`Shift+CmdOrCtrl+E`
    // is the web host's chord**: Phase 17 gave the export's first chord up, and
    // the desktop carrying none was a difference between two windows that are
    // the same page. `mpdf-003` Phase 27, OQ-22.
    let export = MenuItemBuilder::with_id(EXPORT, "Export PDF…")
        .accelerator("Shift+CmdOrCtrl+E")
        .build(app)?;
    // **Plain items and no checkmark**, and the two words are the ones the marks
    // in the bar are named by. A `CheckMenuItem` would have to be *placed*, and
    // the state it would place is the page's — see [`VIEW_FILES`]. The bar stays
    // the only thing in the window that says which state either view is in.
    let view_files = MenuItemBuilder::with_id(VIEW_FILES, "Files")
        .accelerator("CmdOrCtrl+B")
        .build(app)?;
    let view_lines = MenuItemBuilder::with_id(VIEW_LINES, "Lines")
        .accelerator("CmdOrCtrl+L")
        .build(app)?;

    MenuBuilder::new(app)
        .items(&[
            &SubmenuBuilder::new(app, "Letur")
                .about(None)
                .separator()
                .services()
                .separator()
                .hide()
                .hide_others()
                .show_all()
                .separator()
                .quit()
                .build()?,
            &SubmenuBuilder::new(app, "File")
                .item(&new_file)
                .item(&new_project)
                .item(&open)
                .separator()
                .item(&save)
                .item(&save_as)
                .item(&export)
                .separator()
                .close_window()
                .build()?,
            &SubmenuBuilder::new(app, "Edit")
                .undo()
                .redo()
                .separator()
                .cut()
                .copy()
                .paste()
                .select_all()
                .build()?,
            // Between `Edit` and `Window`, which is where macOS puts it. The
            // builders have no positional insert, so this slice's order *is* the
            // placement.
            &SubmenuBuilder::new(app, "View")
                .item(&view_files)
                .item(&view_lines)
                .build()?,
            &SubmenuBuilder::new(app, "Window")
                .minimize()
                .fullscreen()
                .separator()
                .close_window()
                .build()?,
        ])
        .build()
}
