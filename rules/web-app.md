---
title: web-app
sources:
  - web/src/lib.rs
  - web/host/host.mjs
  - web/host/worker.mjs
  - web/host/converter.mjs
  - web/assemble.sh
  - web/Cargo.toml
  - web/package.json
  - web/check.mjs
  - web/serve.mjs
  - web/hero.mjs
  - .github/workflows/pages.yml
covers: >
  Letur in a browser tab: the window copied rather than edited and the one line
  inserted into it, the session the worker holds and the one method per command
  it answers, the three conventions an answer crosses in, the virtual root and
  the staged open, the download token and the method that moves nothing, the
  second instance that converts and what a crash in it costs, the
  host's surface and what it answers itself, the debounce and the flush, the
  events no loop sends, the chords the menu carried and the one it did not, the
  seed that opens an example and the landing page it reads, the site the
  assemble step builds, the lockfile seeded from the CLI's and the check that
  refuses to compare without it, the server the check and the capture share,
  the capture of the window the landing page shows and of each row's page with
  the manifest that guards them, the module's size, and the
  build and deploy that publish it
max_lines: 220
generated: 2026-12-31
---

# Web app

Letur's own window in a browser tab, at `https://ivapo.github.io/letur/app/`. `ltr-001`
owns it; Phase 2 built it over a project that lives as long as the tab. The landing
page one level up links every example into it, and `rules/web-demo.md` covers that page.

## The window is a copy, and one line is added

**`_site/app/index.html` is `app/dist/index.html` byte for byte, plus one line**:
`<script type="module" src="host/host.mjs">`, inserted immediately before `</head>` by
`web/assemble.sh` — the place `app/harness/serve.mjs` injects its stub. A module in
`<head>` runs before the window's own module, which reads `window['__TAURI__']` at top
level. **The page is never edited for the browser's sake**: `app/typecheck.mjs` dies
unless the file holds exactly one module script, and a second front end would drift
from the first on the next phase of `mpdf-003` with nothing noticing. A command the
host has not learnt rejects with `<command> is not answered in a browser`, which the
window prints through `fail`. **`autosave` and `autosave_hold` are two such commands**, `mpdf-003`
Phase 31: the page swallows both rejections, so a blur or a dialog draws no error bar, and
`autosaved` and `autosave-failed` are events the host never sends. The browser does not
autosave, though the shared crate's `external_change` took the same new arm. The window reads three members of the object —
`core.invoke`, `dialog.open`/`dialog.save` and `event.listen` — and nothing else.

## The session

**`web/src/lib.rs:Session` is `letur-project`'s `Preview` over a `MemFiles`, and every
rule is the crate's.** What the file adds is what the desktop's commands and `Session`
add around a `Preview`, restated for a host with no disk, no watch, no threads and no
clock: one method per session row of `ltr-001` §2's table, plus `stage`, `unstage`,
`compile` and `set_appearance`. It is built with `Preview::new(timed, None)` — **no claim
channel**, so no URL is ever marked waiting — and `web/src/lib.rs:timed` reads
`performance.now()` through a `#[wasm_bindgen]` extern, so the compiles inside an open,
a row click or a discard are timed as the desktop's `Instant` timer times them.

**Three conventions cross the boundary.** A refusal is thrown as the sentence, a plain
string (`web/src/lib.rs:refused`), since the window's `fail` prints `String(problem)`.
A structured answer is a JSON string from `serde_json`, the serializer Tauri's IPC uses,
so `None` is `null` — `serde-wasm-bindgen` was refused for turning it into `undefined`,
which would have shown the window's three bars on every status. Bytes are `Vec<u8>`,
which JavaScript receives as a `Uint8Array`.

**A path is virtual**: `/project/<root-relative path>`, stripped by
`web/src/lib.rs:relative`. The root is the project, always; the desktop's climb from one
opened file does not exist here. **An open is staged**: the host `stage`s each file,
and `open_document` takes the staged set as a fresh `MemFiles`, refuses a path it does
not hold in `document::not_a_file`'s words, picks the main with `discover_main`, and
calls `Preview::open` and `load`. With nothing staged it reopens the open project, as
the desktop's Open of a file in the folder already open does. `set_main` is
`Preview::ask_main`, then — granted — the same files reopened on that main, which
resets the counters as the window's `setMain` `clear()` expects. `create_file` refreshes
the panel itself, as the desktop's now does; only the folder rule differs, the
desktop making missing folders and `MemFiles::create` refusing them. `trash_file` hands
`document::remove_file` to `Preview::trash`, and **the removal is permanent**; the
window still says "Move … to the Trash", which `ltr-001` OQ-7 holds.

`status` fills `appearance` from the session's own field and **`web` with `null`,
always**: images by URL are not fetched in a browser, so the line that offers a fetch
never appears and a URL image is refused in `md2pdf-core`'s own sentence. `folder`
is `Preview::status`'s `None`, so hovering the footer's name shows the project-relative path.
`current_pdf` restates `app/src/main.rs:current_pdf`'s fallback, "the page is out of
date", word for word, and `save_as_path`'s "no document is open" likewise.

**A download is a save outside the project, and it never reaches the crate's
`save_as`.** The host's `dialog.save` answers a token, `download:<name>`;
`web/src/lib.rs:downloaded` recognises it before any crate call — a `MemFiles` would
take it for a root-relative name, write it and move the pane — and refuses a path
without one in "a browser saves a copy only as a download". `save_as` then answers
`project/src/preview.rs:Preview::download`: the buffer's bytes and `downloaded <name>`,
with `saved`, `divergence` and `edited` left alone, so the buffer is still dirty and the
next row click is refused in `SWITCHING`'s words. `export` answers `exportable`'s bytes.
Both cross as a `web/src/lib.rs:Download`, which `worker.mjs` flattens to
`{bytes, receipt}`.

## The worker and the host

**Everything that compiles runs in `web/host/worker.mjs`**, because a compile on the
main thread is a frozen caret every 300 ms of typing. It compiles the module once, from one
download, and instantiates it twice; answers `{id, value}` or `{id, error}`; and transfers
byte buffers. **Messages are answered in arrival order** — every session call is synchronous
behind one awaited promise — which the host relies on: an `edit` posted before a `compile`
is taken first.

**The converter runs in the second instance, and a crash costs only that one** (`ltr-001`
Phase 5). The module is built with `panic = "abort"`, so a panic, like a stack overflow, is a
trap: it ends the instance it happens in. The session's never runs the engine: its `Engine`
is `web/src/lib.rs:across`, which writes the question with `project/src/engine.rs:wire` and
calls `converter.ask`, found on the worker's global object. `web/host/converter.mjs` puts it
to an instance that holds no project, whose every import throws, through three plain C
exports: `converter_room`, `converter_answer` and `converter_said`. **When anything throws,
the instance is dropped first**, the panic's text goes to `console.error`, and the session
reads a crash, `CRASHED` with `crashed` true: a compile error's path from there
(`rules/desktop-compile.md`). The next question makes another. `memory.buffer` is read after
each call, since a conversion grows the memory and detaches the old one. **A conversion that
never ends still holds the worker.**

**`web/host/host.mjs` is the surface**, and it answers what only a page can:

- **The debounce.** `edit` stores the text and compiles nothing; the host sends
  `compile` 300 ms after the last one — the desktop's `TYPING_DEBOUNCE` — and emits
  `rendered`. A compile still waiting is flushed first by `save`, `save_as`,
  `export_path` and `export`, since `saveDocument` sends `edit` and `save` back to back.
- **The events no loop sends.** `rendered` follows every compile and every session call
  that changes what the window draws — `open_document`, `set_main`, `set_edited`,
  `trash_file`, `discard`, `save`, `create_file`, `save_as`, `export`,
  `set_appearance` — once it succeeds; a rejection reaches `fail` and announces nothing,
  as on desktop. `opened` follows a `hashchange` that seeds a project.
- **The keyboard.** A capturing `keydown` takes `metaKey` on macOS and `ctrlKey`
  elsewhere: ⌘O, ⌘S, ⇧⌘S, ⇧⌘E and ⌘B are the desktop menu's own. **⇧⌘E was the host's
  first**, and the desktop took the same chord in `mpdf-003` Phase 27; a tab has no menu,
  so the binding stays, and the header's export mark is the same page's. ⌘L is the
  browser's address bar, and `view-lines` keeps its footer button.
- **The dialogs.** `dialog.open` is a hidden `<input type="file" accept=".md">`: its
  one file is `unstage`d-then-staged alone and answered as `/project/<name>`; a cancel
  answers `null`. `dialog.save` is `window.prompt`, seeded with the file name of the
  `defaultPath` the window passed, answering the token or `null`.
- **The downloads.** A `Blob`, an `<a download>` clicked and removed, the object URL
  revoked a minute later.
- **The title.** Each `status` sets `document.title` to the file name of `edited`, as
  the desktop's `app/src/document.rs:title` does from Rust.
- **The appearance.** Kept in `localStorage` under `letur.appearance`, one global key,
  and handed to the session before the window's first `status`; a blocked store costs
  only persistence.

**The seed opens an example as a project.** On `#example=NAME` — or `caption-table`
with no hash — the host fetches `../index.html`, parses it with `DOMParser`, selects
`script[data-example="${CSS.escape(NAME)}"]`, and stages its text as `document.md`
beside every `script[data-asset]` under its own name. The bytes are the elements' text
through `TextEncoder`, the bytes the landing page's test compiles. `pending_open`
answers `/project/document.md` once, after the fetch settles, then `null`; an unknown
name seeds nothing, and the window starts empty with Open… offered.

## The site, the lockfile and the check

`web/assemble.sh` builds `_site/`: the landing page at the root, with `fonts/` — the four
Libertinus subsets from `web/fonts/` — `hero-light.png` and `hero-dark.png`, and `pages/`
with the nine rows' pictures from `web/pages/*.png`, each when it exists, so the first
capture can run against a site built before them; `pages.json` is not published. At `app/` the copied
window, `app/dist/pdfjs/`, `web/host/` and `web/pkg/`, with `pkg/.gitignore` removed so
the Pages upload keeps the module. It dies unless the window has exactly one `</head>`
and the module has been built.

**`web/Cargo.lock` was seeded from the published `md2pdf-cli`'s** before the new
dependencies resolved, so every package the two share is at the CLI's version — 391
names, none differing, on 2026-12-30. The engine's version alone is not
the graph: Typst breaks lines with `icu_segmenter`'s compiled data. `web/Cargo.toml`
takes `letur-project` by path and `serde_json`, **and names no engine of its own**
(`mpdf-003` Phase 34): `project/Cargo.toml` does, and a call from here past its door does
not build. It keeps its empty `[workspace]`, so the root workspace's gates are unchanged.

**`web/check.mjs` is `ltr-001` Phase 2's exit gate**, bun over the `playwright`
`web/package.json` pins at `app/package.json`'s version, one engine per process
(`--webkit` for the second), each clause in a fresh context. It refuses to run unless
`md2pdf --version` reports the `md2pdf-core` version `web/Cargo.lock` resolves and the
two lockfiles agree on every shared package; it checks the copied window is the source
plus the one line; and it serves `_site` on 127.0.0.1 as Pages does — `/app` redirected,
`.wasm` as `application/wasm`, `.woff2` and `.png` typed — through `web/serve.mjs`, which
`web/hero.mjs` shares. Its clauses: the landing page requests no `.wasm`, nothing from
another origin, gets only 2xx answers, carries no `<script>` whose type would run, is
no wider than a 390 px viewport, and carries nine `figure.shot img`, each scrolled into
view, loaded, and written at `Math.round(natural × 4 / 9)` of its pixels; every
example opens with its source in the pane, one through a `hashchange`; **every `ok`
example's PDF equals what the pinned `md2pdf` writes, byte for byte**, and its SHA-256
the one `web/pages/pages.json` records for its picture, the manifest naming exactly the
nine; the three bars
hidden on an `ok` example; each refusal's exact sentence; the debounce bumping
`revision` within 2 s of typing and holding still after; create and trash through the
panel; the `saved` receipt; the download that moves nothing; the export's bytes; Open…;
the default seed and title; the appearance surviving a reload; (o), in both colour
schemes and with every `<details>` opened — three links live in the plain-HTML columns —
every rendered text on the landing page at 4.5:1 against the first opaque
background from it up, and the keyboard reaching every link with an outline at every
stop — `Alt+Tab` in WebKit, whose macOS default skips links; no uncaught page error; and
(p), `ltr-001` Phase 5's: two documents that crash the converter, a stack overflow and a
throw of the check's own, typed, opened, set as main and in a section, each said, each put
right, with nothing lost. It serves changed copies of `converter.mjs` by `route`, one of
which **counts the instances made, the only thing that catches a trapped one kept in
WebKit**, and names every case that failed. **Status reads are polled from Node**:
`waitForFunction` takes an async predicate's promise for truthy and passes at once. **Run
2026-12-30: all fifteen pass in Chromium and in WebKit**, with `md2pdf` 0.5.0.

**`web/hero.mjs` captures the window the landing page shows** (`mpdf-006` Phase 6). It
assembles and serves the site, opens `app/#example=caption-image` in Chromium at 1280 ×
800 and device scale factor 2, once per colour scheme, waits for status `current` and a
first-page canvas holding a pixel that is not white, and writes `web/hero-light.png` and
`web/hero-dark.png`, which are committed. **In the same run it makes each row's picture**
(Phase 7): for each `ok` example it opens `app/#example=NAME`, waits for `current`, takes
`current_pdf`, and renders its one page with `/app/pdfjs/pdf.min.mjs` — the module the
window imported, its worker already set — at 3 canvas px per pt; crops to the ink, cuts
any blank stretch over 80pt (`rules/web-demo.md`), and writes `web/pages/NAME.png`, then
`web/pages/pages.json`, name → the PDF's SHA-256, and prints the nine `width`/`height`
pairs for the page. It dies on an example making more than one page. `--shots` writes the
landing page itself, fourteen pictures into the ignored `_shots/` for an author to approve,
one child process per engine, since a second launch in one process hangs.

## The module, and what it costs

`web/pkg/letur_web_bg.wasm` is **33,289,319 bytes** raw and **9,935,480** under
`brotli -q 11`, measured 2026-12-30 with `md2pdf-core` 0.5.0 on rustc 1.97.1 and wasm-pack
0.14.0. **It is a local build's figure and compares with a local build only**: the
website's module comes from CI, and the two machines differ by more than a phase does.
The release profile is `web/Cargo.toml`'s — size over speed. The record is the
requirement, never a ceiling, and the landing page does not pay it.
**The second instance is about 15 MB of memory and no measured time**: after the showcase's
compiles the converter holds 142.7 MB and the session 15.1, where one instance held 142.9 in
all. The second copy is the module's own data, mostly fonts. After a crash the converter
starts small again, and the dropped instance is the browser's to collect.

## The build and the deploy

`.github/workflows/pages.yml` runs `wasm-pack build --target web --release` in `web/` and
then `web/assemble.sh`, on a push to `main` touching `web/**`, `project/**` (taken by
path), `app/dist/**` (the page copied) or the workflow. **The module is never
committed** — ten times this repository, and git history is permanent — so it is built in
the job and handed straight to the Pages artifact. `web/` is not a workspace member, so
nothing here changes what a phase's exit gate runs, and nothing here runs one:
`web/check.mjs` is a local check before a push.
