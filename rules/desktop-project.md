---
title: desktop-project
sources:
  - app/src/document.rs
  - app/src/preview.rs
  - project/src/document.rs
  - project/src/engine.rs
  - project/src/files.rs
covers: >
  the project the desktop app opens: the root the opened file climbs one level
  to and the cap that is chosen rather than derived, the two edges that answer
  as no candidate, the masters discovered in the root and the reason that search
  does not recurse, the four ways one of them becomes the file that compiles,
  the file the pane holds beside it and the switch that moves it, the kind that
  one of the two still is and the kind the other need not be, the two
  refusals that switch shares with the one that sets the main and the one exit
  they both name, the walk and the merge and why they
  are two functions rather than one, the filter that is each channel's own
  comparison, the total order the panel cannot reorder itself against, the
  confinement the walk and the commands now share, the one a write obeys
  differently and the third a delete asks, the rule a create lands by and the
  folders it makes, the two further questions it asks, the empty file it stops
  at and the listing it refreshes itself, the row a delete acts on by name and the
  panel it refreshes itself, the project Letur makes and the starter it holds,
  the copy of the defaults that will drift and the guard declined for it, the two
  facts this app remembers about a folder and where it refuses to keep them, and
  the second file beside them for the fact that is about no folder at all
max_lines: 225
generated: 2026-12-30
---

# The desktop app's project

What the window opens when the author picks one file: the folder it belongs to,
the file under that folder which compiles, and the list of everything in it.
`rules/desktop.md` has the crate, the commands and the bundle;
`rules/desktop-compile.md` has the watch and the compile;
`rules/desktop-panel.md` has the panel this feeds.

**The opened file's parent is where the search starts, not where it stops.**
`app/src/document.rs:project_root` reads every `.md` directly in that parent's
own parent and asks `Engine::section_paths` whether any names the opened
file; one that does makes the grandparent the root. **One level is a cap, chosen
rather than derived** — climbing further means reading markdown above the project
to guess where the project is, and this app has never opened a file the author
did not name or a document did not name. The cost it accepts, asserted in its own
test rather than left as a defect: a section two directories below its master
roots below the master, recoverable only by opening the master. A parent with no
parent and a grandparent that will not `read_dir` are both *no candidate*, so the
root is `watch::root`'s answer unchanged, which is every single-file document.
**A master the converter crashes on is passed over the same way**, so its section opens
alone, *current*, rooted at its own folder; opening the master says the sentence.

`project/src/document.rs:masters` is every `.md` **directly in** the root whose text
names a section, over `Files`, and `discover_main` resolves them: one is main whatever
the author opened but for the exception below, none makes the opened file main, several
take the opened file when it is one of them and the byte-wise first when it is not. **It
does not recurse, and that is a property rather than a preference**: `emit::landed_path`
refuses a marker climbing out of the document's folder, so a section always sits at or
below its master and a master is never below its own sections — the climb answers
"above", this answers "at", and below is another project's. Recursion got it wrong in
the window, which is what `samples/` is in the suite to catch: a single-file document
sits there beside the whole `showcase/` project, and `showcase/showcase.md` was taken
for the one master of `samples/`. **It never leaves the main unset** — an empty pane is
a worse answer than a guess the panel marks and the author corrects in one action, and
alphabetical claims that the same folder opens the same way twice rather than claiming
which is right.

**The exception is a file the converter crashes on, when it is the one the author
opened**, `mpdf-003` Phase 34. `masters` passes over it, so a sound master beside it would
take the pane in silence. It is the main when it is a `.md` directly in the root and no
master that answers names it; a section that crashes opens its master, wherever it sits.

**The file that compiles and the file that is edited are two.** `Preview::main`
is what `document::render_project` compiles — its text, its directory, every path
the document names resolving against it — and `Preview::edited` is what the pane
holds, what `⌘S` writes and what the buffer stands in for inside that compile.
They are equal at every open, because an open still puts the main in the pane,
and free to differ from the first click on a row. **`main` is markdown and
`edited` need not be**, `mpdf-010` OQ-2: the override closure is keyed on the
path it is handed and `read_assets_with` reads the bibliography through it, so a
`.bib` in the pane feeds its unsaved bytes to the citation pass while `main`
goes on drawing the whole document. `set_edited` and `set_main` both test no
kind at all — what keeps a bibliography from becoming the file that compiles is
the panel drawing its `main` control on markdown rows alone, which
`rules/desktop-panel.md` carries and which is a gap in the window rather than a
refusal here. A `.bib`
contributes no anchors either, an anchor being a heading and a heading being
markdown, so the caret's own page does nothing while the pane holds one —
`document::Pane` still answers `Beside` for it, being decided by directory
containment rather than by what the master names. `Session::set_edited` is the
switch and **is deliberately not an open**: `open_at` assigns
`Preview { ..Preview::default() }` and zeroes `revision` and `reloaded`, where
`app/dist/index.html`'s `clear()` — which resets the counters the page compares
them against — runs on an Open and not on a click, so a switch built to the open's
shape would strand `refresh` at its own guard and draw nothing. It sets `edited`,
loads that file, re-arms both loops through `Session::arm`, and leaves the root,
the main, the listing, the bytes and both counters where it found them: they
advance, they do not restart.

**Both commands that move a file refuse over unsaved work, and they name one
exit between them.** `set_edited` and `set_main` each confine the path first, then
refuse while the buffer diverges from the last-saved text — silently discarding it
was tolerable behind a menu item and a native dialog and is not one click from
every row in a panel. The sentence is `SWITCHING`'s and not `DIVERGED`'s, which
opens *"this file changed on disk"* and would be false here, and it rides
`Preview::divergence` rather than an `Err` so one refusal does not arrive in the
window two ways. `Session::discard` is the exit both name, and is `Preview::load`
behind a command: it drops the buffer, takes the file again, and clears the
divergence on the way, which answers a refused switch and a refused external
change alike.

`project/src/document.rs:files_under` filters `Files::list` — on the disk,
`app/src/document.rs:Disk`'s walk — and `merge` adds what the master names and the
disk lacks. **Two functions because the app runs them at two
rates**: the walk costs a `read_dir` per directory and happens at an open and a
`watch::Change::Tree` event, where the merge is pure and runs on every status.
The filter is each channel's own comparison rather than one invented here —
`eq_ignore_ascii_case("md")` as `emit::lone_markdown_link` reads a marker,
`bib`/`yml`/`yaml` folded down as `core/src/bibliography.rs` reads one, and
`md2pdf_core::IMAGE_EXTENSIONS` case-sensitively as `emit::check_image` does. The
order is total and computed here — files byte-wise, then subdirectories byte-wise,
each expanded where it sits — so the panel cannot reorder itself between two
compiles of one tree. **The walk obeys the confinement rule**: a link resolving
outside the canonical root contributes nothing and is not descended into, and a
directory already visited is not visited twice.

**The walk and the four callers ask one question.** `app/src/document.rs:confined` is
the whole rule — resolve the path, require its target under the resolved root — and
`Session::set_main`, `Session::set_edited`, `document::asset_bytes` and `Disk::save_as`
all go through it, as `Files::holds`, so a link inside the project is a row every
command accepts. The path `confined` answers with is the join and not the resolution, so
a read, a write and a title go through the link the author made rather than behind it,
and `Preview::status` spells it with `document::spell` exactly as the row is spelled.

**`Preview::save_as` asks it *after* its own write and not before**, which the rule's
opening `is_file` forces: a `Save as…` names a file that does not exist yet, so asked
first it would answer `None` for every one of them. What its answer decides there is
not whether the bytes are written — `document::save_file` confines nothing — but
whether the **pane follows them**, and `Preview::save_as` requires `document::spell`
beside it, a canonicalized comparison alone saying *inside* under a symlinked root
where no root-relative spelling exists. `mpdf-003` Phase 19.

**A file being created canonicalizes to nothing, so a write asks a fourth
question.** `app/src/document.rs:landing` is `confined`'s sibling: it
canonicalizes the **parent**, which does exist, joins the final component onto
it, and answers with the join for the reason above. `watch::resolve` is no help:
it answers with its *input* when canonicalization fails, so
`root.join("../escape.md")` would survive a `starts_with` textually. A parent
that will not canonicalize is a refusal too; `trash_file` is its caller.

**A create may name folders that do not exist, so it lands by a sibling.**
`app/src/document.rs:landing_with_folders` climbs to the nearest ancestor that
has an entry — `symlink_metadata` and not `exists`, so a dangling link on the path
stops the climb and is refused when it will not canonicalize — and holds that
ancestor to the root by `landing`'s own test, which refuses a link out of the
project wherever it sits. Every component climbed past must be
`Component::Normal`: nothing below the ancestor can be canonicalized, so
`newdir/../escape.md` is refused even though it would land inside. Where the
parent exists the climb stops at once and the rule *is* `landing`. `Disk`'s
`create` then runs `create_dir_all` on the parent, and folders a failed
`create_new` leaves behind stay: they are empty, so no row draws them. **The web
host makes no folder** — `MemFiles::create` refuses a missing one — so the two
hosts differ on purpose. `project/src/document.rs:create_file` asks two more, the kind first:
`document::kind_of` is the predicate, so the extension decides the kind and
`.md`, `.bib`, `.yml` and `.yaml` are the panel's own filter minus the images it
does not make; and `File::create_new` makes *already exists* the filesystem's
answer rather than a check the write races with, which refuses a **dangling
symlink** an existence test would have written straight through.

It makes the file empty and writes no include marker — where one sits is a
document-order decision no file list can make. **The listing is refreshed by
hand**: the create command calls `app/src/preview.rs:Session::relist`, which
refreshes the tree and announces, because the page then moves the pane to the
file and `Session::arm` drops the watcher whose `Change::Tree` would have listed
it. A `touch` from outside still arrives by the watch.

**`app/src/document.rs:create_project` makes a project**, `mpdf-003` Phase 26:
one folder where the New Project dialog pointed, holding one `main.md` that is
`document::starter` titled by the folder's name. It is unconfined, the dialog
being the author naming a place. `create_dir` and not `_all`, and **nothing is
ever replaced**: a folder already there is *"<folder> already exists"*, any other
failure *"cannot create <folder>: <reason>"*. A write that fails after the folder
is made takes it back — the file it made, then `remove_dir`, which cannot take
what the author put there. The starter's shape is four facts of `md2pdf-core`'s
`parse`: a comment is a whole line, so each key's choices sit above it; an empty
value is the key absent; `columns` follows the template and a `contents` depth is an
error under `article`, so both are comments; and
the title and today's date are filled in, so the first page has a title block.
**The copy of the defaults will drift** from `Frontmatter::default`; a test
comparing them was declined on 2026-10-21 for the engine supplying the header
itself, a spec in `Ivapo/md2pdf` built when the engine next changes. The suite
asserts only that the starter compiles.

**A delete asks a third question, neither of the other two serving it.**
`confined` opens on `is_file`, refusing a `missing: true` row and a dangling
link the walk lists; `landing` alone accepts a `secret.png` that is a link out
of the project. A delete wants both halves — **the name is under the root, and
something is at it** — so `app/src/document.rs:trash_file` reuses `landing`
unchanged for the first and adds `symlink_metadata` for the second, `is_file`'s
question widened to *anything at that name*. **It therefore acts on the name and
not the resolution**: a `cover.jpg` pointing at `figures/cover.jpg` loses the
link and keeps the figure, which is the opposite of `confined`'s reading for a
read and deliberately so — a read wants the bytes the author meant, a delete
wants the row the author clicked.

The OS call is a parameter where the create's write is not, the difference being
where the effect lands: a `std::fs::write` goes into a scratch tree the suite
owns, and this one goes outside the repository. `document::move_to_trash` is
what `main.rs` hands in. **`preview::Session::trash` refuses the main outright
and asks the dirty-buffer question only of the file the pane is holding** —
deleting any other throws no unsaved work away — and it re-walks with
`document::files_under` itself rather than waiting on the watch, which it must:
`watch::classify` answers the **first** match and a section the master names is
already in the asset list, so deleting one answers `Change::Asset` and never the
`Tree` a create rides on. `document::merge` then puts the path back as
`missing: true`. **The asymmetry with the create is real rather than an
inconsistency**: a created file is in no asset list, so the watch gets that one
right.

`app/src/document.rs:store_file` names the first of the three files this app writes
outside the author's own folders — `projects.json` under the directory Tauri's
resolver gives `dev.letur.desktop` — and `read_override`/`write_override` keep one main per
canonical root in it, a `BTreeMap` so two writes of one map are two identical
files. **A missing, unreadable or malformed store is nothing remembered and never
an error in the window**; a failed *write* is reported, the author having just
asked for it in as many words. A dotfile in the author's own folder was refused
twice over: it is the manifest `specs/desktop_app_spec.md` §1.1 parks arriving by
another name, and it writes into a directory that may be under version control.
**The choice does not travel with the files**, and a folder moved to another
machine is discovered again.

`app/src/document.rs:settings_file` names the second, `settings.json`, in the same
directory, and `read_appearance`/`write_appearance` mirror the three above — the
same forgiving read, the same reported write. **It holds what is about no folder at
all**, the appearance the window wears, so it is keyed by nothing. **A second file
and not a member of the first**: `read_store` swallows a parse failure, so another
shape would make every `projects.json` already on disk malformed, which means
forgotten, and `document.rs:writing_the_appearance_does_not_touch_the_store` is
what holds that as bytes rather than as intent.

`app/src/document.rs:sites_file` names the third, `sites.json`, beside the other
two, and it holds **the second fact this app remembers about a folder**: which
sites that folder's author allowed images to be fetched from. `read_sites` and
`write_sites` keep a `BTreeMap` from canonical root — `key`'s own spelling, the
store's — to a sorted list of sites, with the store's forgiving read and its
reported write, and `document.rs:writing_the_sites_does_not_touch_the_store` holds
`projects.json` **and** `settings.json` byte for byte, for the reason the file
above it exists. **A third file and not a member of either**, the same reason
again. Consent is per folder and per site because asking on every launch trains a
click nobody reads, and per site keeps it narrow: a `git pull` that brings in a
tracker's URL asks again. `rules/desktop-compile.md` has what the app does with
it; taking it back is `specs/desktop_app_spec.md` OQ-19, and until that is
answered this file is where it is written down and the only place it can be
edited.

