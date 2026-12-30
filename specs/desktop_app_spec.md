---
id: mpdf-003
title: desktop-app
note: >
  A macOS desktop app that shows the PDF while you write: a Tauri window wraps
  the same core crate, watches the document and its images, and re-renders.
status: accepted
last_updated: 2026-12-30

phases:
  - name: "Phase 1 — the window, and one compile on screen"
    reviewed: 2026-08-10
    shipped: 2026-08-10
    cut: null
    by: null
  - name: "Phase 2 — the watch loop"
    reviewed: 2026-08-10
    shipped: 2026-08-10
    cut: null
    by: null
  - name: "Phase 3 — export, and the state the loop needs to show"
    reviewed: 2026-08-10
    shipped: 2026-08-10
    cut: null
    by: null
  - name: "Phase 4 — the text pane"
    reviewed: 2026-08-10
    shipped: 2026-08-10
    cut: null
    by: null
  - name: "Phase 5 — an app you can install"
    reviewed: 2026-08-11
    shipped: 2026-08-11
    cut: null
    by: null
  - name: "Phase 6 — the page the author is on"
    reviewed: 2026-08-15
    shipped: 2026-08-15
    cut: null
    by: null
  - name: "Phase 7 — the page fits the pane it is given"
    reviewed: null
    shipped: null
    cut: 2026-08-25
    by: mpdf-009
  - name: "Phase 8 — the text pane shows its lines"
    reviewed: 2026-08-25
    shipped: 2026-08-25
    cut: null
    by: null
  - name: "Phase 9 — what checks the front end"
    reviewed: 2026-08-27
    shipped: 2026-08-27
    cut: null
    by: null
  - name: "Phase 10 — the editor is named Letur"
    reviewed: 2026-08-29
    shipped: 2026-08-29
    cut: null
    by: null
  - name: "Phase 11 — the footer bar"
    reviewed: 2026-08-29
    shipped: 2026-08-29
    cut: null
    by: null
  - name: "Phase 12 — the harness the page is driven by"
    reviewed: 2026-08-29
    shipped: 2026-08-29
    cut: null
    by: null
  - name: "Phase 13 — the appearance the author chooses"
    reviewed: 2026-08-29
    shipped: 2026-08-29
    cut: null
    by: null
  - name: "Phase 14 — the window gates run themselves"
    reviewed: 2026-08-29
    shipped: 2026-08-29
    cut: null
    by: null
  - name: "Phase 15 — the bar gains controls and names what the pane holds"
    reviewed: 2026-08-30
    shipped: 2026-08-30
    cut: null
    by: null
  - name: "Phase 16 — the header sheds what the footer carries"
    reviewed: 2026-08-30
    shipped: 2026-08-30
    cut: null
    by: null
  - name: "Phase 17 — Save as, and the mark that says so"
    reviewed: 2026-08-30
    shipped: 2026-08-30
    cut: null
    by: null
  - name: "Phase 18 — Save as saves anywhere"
    reviewed: 2026-08-30
    shipped: 2026-08-30
    cut: null
    by: null
  - name: "Phase 19 — the pane stays in the project, and a save says so"
    reviewed: 2026-08-30
    shipped: 2026-08-30
    cut: null
    by: null
  - name: "Phase 20 — the two defaults the page never named"
    reviewed: 2026-08-30
    shipped: 2026-08-30
    cut: null
    by: null
  - name: "Phase 21 — the two views take chords"
    reviewed: 2026-09-03
    shipped: 2026-09-03
    cut: null
    by: null
  - name: "Phase 22 — typing never waits on a background compile"
    reviewed: 2026-09-04
    shipped: 2026-09-04
    cut: null
    by: null
  - name: "Phase 23 — the text pane shows its syntax"
    reviewed: 2026-09-04
    shipped: 2026-09-04
    cut: null
    by: null
  - name: "Phase 24 — the pane knows which dialect it is holding"
    reviewed: 2026-09-04
    shipped: 2026-09-05
    cut: null
    by: null
  - name: "Phase 25 — an image on the web, fetched when the author says so"
    reviewed: 2026-09-22
    shipped: 2026-09-22
    cut: null
    by: null
  - name: "Phase 26 — File makes a new file and a new project"
    reviewed: 2026-10-21
    shipped: 2026-10-21
    cut: null
    by: null
  - name: "Phase 27 — the page is saved from the header, and the timing goes"
    reviewed: 2026-10-23
    shipped: 2026-10-23
    cut: null
    by: null
  - name: "Phase 28 — the footer's name says where the file is"
    reviewed: 2026-10-23
    shipped: 2026-10-24
    cut: null
    by: null
  - name: "Phase 29 — the footer's name turns into its path under the pointer"
    reviewed: 2026-10-24
    shipped: 2026-10-24
    cut: null
    by: null
  - name: "Phase 30 — Tab indents the text pane by four spaces"
    reviewed: 2026-11-05
    shipped: 2026-11-05
    cut: null
    by: null
  - name: "Phase 31 — the buffer saves itself after a pause"
    reviewed: 2026-11-05
    shipped: 2026-11-06
    cut: null
    by: null
  - name: "Phase 32 — Escape in the text pane stays in the pane"
    reviewed: 2026-11-05
    shipped: 2026-11-06
    cut: null
    by: null
  - name: "Phase 33 — Option+Up and Option+Down move the line"
    reviewed: 2026-12-07
    shipped: 2026-12-08
    cut: null
    by: null
  - name: "Phase 34 — Letur takes md2pdf 0.5.0, and a crash in the converter is an error like any other"
    reviewed: 2026-12-30
    shipped: 2026-12-30
    cut: null
    by: null

extends: null
supersedes: null
superseded_by: null
related: [mpdf-001, mpdf-002]
reference: >
  Typst's own web app is the inspiration for the two-pane shape and for
  re-rendering as you type. Its collaboration, its package registry and its
  server are all out of scope permanently: this app runs on the local machine
  and fetches nothing, per mpdf-001 §2. CORRECTED 2026-09-22, by Phase 25: it
  fetches an image the author named by URL, once the author allows that site,
  and nothing else; see §1.1.
---

# desktop app

## 1. Goal

Show the PDF while you write it. **The observable is unchanged from `mpdf-001`
— the typeset PDF that Typst compiles from the user's markdown — but it stops
being a file you open and becomes a page you watch.** The consumer is the same
author, who today runs a command, switches to a viewer, reads a page, switches
back, and repeats that loop on every edit.

What Phase 1 alone produces:

```console
$ cargo tauri dev            # a window opens
```

Open `samples/article.md` from the window's Open dialog, and its page is drawn:

```
┌────────────────────────────────────────┐
│ samples/article.md                     │
├────────────────────────────────────────┤
│          A Sample Article              │
│               Iva Po                   │
│                                        │
│  Introduction                          │
│  This file exists so you can see…      │
└────────────────────────────────────────┘
```

Phase 2 makes that page redraw on every save, which is what turns it from a
viewer into a loop. Phase 3 adds the status the loop needs to show — stale,
failed, and how long the compile took — and an export. Phase 4 adds a text pane
on the left, and the app becomes the editor too; it comes last of the four that
change what the app does, because it is the only one the project can do
without. Phase 5 then packages what those four produce.

The engine does not change. `md2pdf-core` already takes a markdown string and
returns PDF bytes, and `mpdf-001` §1 recorded the claim this spec is the test
of: "A Tauri desktop app later becomes a second thin wrapper around the same
core crate. It is not a rewrite."

### 1.1 Non-goals

- **No servers, no network. Ever.** `mpdf-001` §2's decision is inherited
  whole. The app fetches nothing at run time, and any asset it needs is
  bundled at build time.

  > **CORRECTED 2026-09-22, by Phase 25.** The bullet above is kept as it was
  > written, and half of it is no longer true: **the app reaches the network
  > when the author says so.** A document may name an image by an http or https
  > URL since `md2pdf-core` 0.3, and the engine settled whose job the fetch is in
  > its own `specs/images_spec.md` §2, *"Why a URL is a name, and the caller
  > fetches it"*: `core` fetches nothing, and a caller that fetches supplies the
  > bytes. The CLI does it under `--fetch`; this app does it when the author
  > presses the button beside the refusal, for the sites that document names,
  > and remembers that answer per project folder. **Nothing is fetched before
  > that press, and nothing else in the app touches the network** — no update
  > check, no telemetry, no font, no package.
  >
  > **What the bullet was about survives in full: no servers.** Nothing a shipped
  > build runs listens — the WebDriver server is a test rig's, behind the
  > `driven` feature — nothing is uploaded, and the document never leaves the
  > machine. The only requests are `GET`s, and the redirects they follow, for
  > images the author named.
- **No change to the dialect.** The app converts exactly what `mpdf-001` and
  `mpdf-002` accept, and refuses exactly what they refuse, with the same
  message. A construct the CLI names is a construct this app names.
- **macOS only.** Windows and Linux are future work. Nothing in `core` is
  platform-specific, so a later port is a packaging job rather than a rewrite,
  and saying that here is what keeps this spec from designing for three
  platforms it cannot test.

  > **CORRECTED 2026-08-25, by Phase 7.** The bullet above is kept as it was
  > written, and one clause of it is no longer true: **a port is not a packaging
  > job.** The claim was made about `core`, and about `core` it still holds —
  > pure Rust, its fonts bundled, no platform call anywhere, and the CLI really
  > would travel by being compiled. What the claim did not account for is that
  > **this app's preview pane is not code this project wrote.** It is WebKit's
  > own PDF view, handed a blob and addressed through PDF open parameters, and
  > that view is a property of the webview rather than of the app. Windows runs
  > WebView2, whose PDF view is Chromium's: it exists, but the `view=FitH` and
  > `#page=N` behaviour Phase 6 and Phase 7 both build on is tuned to WebKit's
  > and would need re-establishing. Linux runs WebKitGTK, which ships **no
  > built-in PDF viewer at all** — a frame fed a PDF blob renders nothing — so
  > the pane does not merely behave differently there, it is absent. Both claims
  > are stated from documentation rather than from a build on either platform,
  > and the port is where they get tested.
  >
  > **What the bullet was really about survives**: this spec should not design
  > for platforms it cannot test, and it has not. Read the clause as *`core`
  > forces no rewrite*, which is true, and not as *the app is a recompile away*,
  > which it is not. **The pane is the port**, and OQ-9 carries it.
- **Not the browser build.** `mpdf-001` §1.1 parks a `wasm32` build, and it
  stays parked. It is a different front end with a different file story, so it
  is a later spec rather than a phase here.
- Out of scope, parked: multi-file projects and manifests, a document library
  or recent-files list, printing, PDF export options, theming, collaboration,
  and anything agentic.

  > **CORRECTED 2026-08-28, by `mpdf-010` Phase 1.** The bullet above is kept as
  > it was written, and its first clause is no longer true: **multi-file
  > projects are in scope and shipped.** The app opens a project rather than a
  > file — the folder the opened document belongs to, found by one level of
  > climb — lists what is under it, and lets the author say which file in it
  > compiles.
  >
  > **Manifests are still parked, and that is the half worth keeping.** Nothing
  > is written into the author's own folder. The one fact the app remembers per
  > project lives in its own Application Support directory, keyed by the root's
  > canonical path, and `mpdf-010` §2 records why a dotfile beside the document
  > was refused: it is this clause arriving under another name, and it would put
  > a file into a directory the author may have under version control. **The
  > document library and the recent-files list are still parked too** — the app
  > opens one project at a time, through the dialog or a Finder association,
  > exactly as it opened one document. Printing, export options, theming,
  > collaboration and anything agentic are untouched.

  > **CORRECTED 2026-08-29, by Phase 13.** The bullet above and the note above it
  > are both kept as written, and one word in each is no longer true: **theming is
  > in scope, to the extent of one choice.** The window carries a three-state
  > appearance — follow the system, light, dark — chosen from the footer bar and
  > remembered across a launch.
  >
  > **The word is narrowed rather than struck**, and the narrowing is the point.
  > What "theming" parked, and what stays parked, is the author choosing *colours*:
  > no palette editor, no accent colour, no user stylesheet, and **nothing about
  > the document**. `--paper` is white in every appearance because the page Typst
  > compiles is white, which `app/dist/index.html`'s own comment has argued since
  > `mpdf-009` Phase 5. What this un-parks is the app's own chrome following a preference the
  > operating system already has a switch for.
  >
  > **Phase 11 is why this note exists at all.** It refused to smuggle the toggle
  > in — *"§1.1 parks theming … Adding one amends that bullet before it is a
  > phase"* — and this is that amendment, arriving with the phase rather than
  > inside it.

## 2. Design

A third crate joins the workspace beside `core` and `cli`:

- **`app`** — a Tauri binary. It owns file I/O, the window, and the watch loop.
- It calls `md2pdf-core` and nothing else of the project's own code.

`core` gains nothing and changes nothing. That is the falsifiable claim: if
building this app requires an edit to `core/src/lib.rs` beyond what a bug fix
would need, `mpdf-001` §1's "not a rewrite" was wrong, and the review round
should say so rather than let the edit through quietly. Round 1 confirmed the
claim holds for Phase 1: `md_to_pdf`, `image_paths`, `Asset`, `ImageRef` and
`Error` are already public at the crate root, and Phase 1 needs nothing else.

> **CORRECTED 2026-08-15, by Phase 6.** The paragraph above is kept as it was
> written and is no longer true as stated. `core` gained one function —
> `core/src/lib.rs:md_to_pdf_with_anchors`, plus the `Anchor` and `Rendered` it
> returns — and Phase 6's round let the crossing stand. **What the claim was
> really about survived it**: no existing signature changed, `md_to_pdf` became a
> wrapper over the new function rather than a second path, `cli/src` is
> untouched, and five phases had already answered the question the claim was
> asking, which is whether building a window forces a rewrite of a library
> written for a CLI. Read the sentence as *the app forces no rewrite of `core`*,
> which is what the five diffs before it checked and what Phase 6's own gate (5)
> still checks on the half it does not cross.

### Why a third crate, not a mode of the CLI (decision, recorded)

`cli` is a binary with a contract — arguments, exit codes, stderr — that
`cli/tests/cli_test.rs` pins. A window has none of those, and a GUI subcommand
would put a webview dependency into every CLI build. Two binaries over one
library is the shape `mpdf-001` §2 already drew, and this is the second one it
predicted.

### Why the app owns file I/O, exactly as the CLI does (decision, recorded)

`core` holds no OS access by design, so the app reads files itself. It mirrors
`cli/src/main.rs:read_assets`: call `md2pdf_core::image_paths` on the markdown,
resolve each path against the document's parent directory, read the bytes once
per path, and hand back `Asset` values that keep the path the markdown wrote.
Duplicating that logic in a second wrapper is deliberate and small — the
alternative is a shared helper crate for forty lines, and the two wrappers
report errors differently, which is most of what those forty lines do.

### Why the preview shows the PDF itself (decision, recorded)

The pane draws the artifact, not a picture of it. Typst's layout engine decides
the page breaks and produces page frames, and both `typst-pdf` and Typst's SVG
export consume those same frames — so pagination, glyph positions and line
breaking are identical whichever one draws the pane. What differs is everything
the PDF format carries besides the picture: a link is a live annotation rather
than dead ink, text can be selected and searched, and the accessibility tagging
that `mpdf-001` settled in an open question of its own, and put on
`table.header`, is present. The sharpest reason is
the last: `typst-pdf` is a separate crate from the layout engine, so a pane
drawn from frames would show that the *layout* is right, which is not the claim
this project makes. The observable is the PDF.

The constraint that rides with it: **no bundled JavaScript PDF viewer.** This
project has no dependency of that kind and does not gain one for a preview
pane. OQ-1's probe settled that it does not have to: WebKit draws the PDF
itself, and the mechanism is recorded below.

> **CORRECTED 2026-08-25, by `mpdf-009` Phase 1.** The constraint above is kept
> as it was written and no longer holds. `mpdf-009` bundles one — Mozilla's
> `pdf.js`, two vendored ES modules — and §1.1 of that spec lands on *this*
> sentence: bundling a viewer contradicts shipped work, which is why it is a
> new spec rather than a phase here. What the constraint was protecting is
> intact and was never the viewer as such: it was `withGlobalTauri`'s bargain,
> no bundler and no node toolchain, and `pdfjs-dist` ships browser-ready
> modules precisely so that bargain survives. What is genuinely given up is
> named in `mpdf-009` §2: a canvas plus a text layer does not expose a tagged
> PDF's structure to the accessibility tree, and that spec's OQ-3 carries it.

### Why the pane is a `blob:` URL in an iframe (decision, recorded)

The app hands the compiled bytes to the page, the page wraps them in a `Blob`
with type `application/pdf`, and an iframe's `src` is the object URL. WebKit
then instantiates its own PDF document view inside that frame. OQ-1's probe
confirmed each step on this machine, and two properties of this route decided
it over the alternatives.

The first is that it is same-origin. A blob URL inherits the page's origin —
the probe read `blob:tauri://localhost/…` — so the parent page can reach into
the frame, which a custom URI scheme does not allow: the probe found that same
frame served over a `pdf://` scheme loads but exposes a `null`
`contentDocument`, because the scheme is a separate origin. Whatever the later
phases can get from the frame at all is reachable only on the same-origin
route — and Phase 2's round then measured how much that is, which the section
below records: a page can be set, and nothing can be read. This sentence
originally named the scroll offset as the thing the route bought, which the
measurement proved wrong; the route still earns its place, because setting a
page needs it and because reading nothing is a fact the other route could not
even have established.

The second is that the bytes never touch the disk. A temporary file would put
the artifact somewhere the user did not ask for, and would need cleaning up on
a crash.

**The escape hatch, if WebKit ever stops doing this.** The probe was run on one
macOS version, and §1.1 keeps this spec to macOS, so the risk is bounded — but
it is not zero, and a later WebKit or a later platform could take the native
PDF view away. The fallback is then Typst's SVG export, one page per frame,
which is already reachable: `typst-svg` 0.15.1 sits in `Cargo.lock` today as a
transitive dependency of `typst`. Taking it would mean amending this decision
and saying so, because the pane would stop showing the artifact and start
showing a picture of it. It would not mean bundling a JavaScript viewer, which
stays refused either way.

> **CORRECTED 2026-08-25, by `mpdf-009` Phase 1.** The section above is kept as
> it was written and no longer describes the pane. There is no iframe and no
> `blob:` URL: `app/dist/index.html` hands the bytes to a vendored `pdf.js` and
> rasterises each page onto a canvas the pane owns. The last sentence is the
> one most exactly reversed — the escape hatch is taken, and it is the
> JavaScript viewer rather than the SVG export.
>
> **The measurement this section rests on still stands**, and it is why the
> route was right for as long as it was used: the frame *was* same-origin, the
> bytes *never* touched the disk, and WebKit *did* build its own PDF view. The
> reason it was left is not that any of that was wrong but that it was not
> ours: `view=FitH` is read once at load, a resize cannot be answered, and the
> view leaks no position, so a redraw could set the reader's place and never
> restore it. `mpdf-009` §1 argues it in full. The bytes still never touch the
> disk.

### What the pane cannot do: keep the reader's place (decision, recorded)

The frame is same-origin, and a later phase can still reach into it — but not
for this. Phase 2's review round probed the running Phase 1 app, and after a
reader scrolled several pages by hand the parent page saw `scrollTop` 4, which
is the four pixels of slack between the frame's own document and its viewport;
`scrollY` 4; the `<embed>`'s `scrollTop` 0; no enumerable properties on that
element; and no `hashchange`, so the view does not write its page into the
fragment either. **WebKit's PDF view leaks nothing about where the reader is.**

The write direction does work, and was confirmed on the operation Phase 2
performs rather than on a cheaper one: a `#page=N` fragment on a *fresh* blob
URL — new bytes, new object URL, as every recompile produces — is honoured at
load. So the app can put the pane on any page. It cannot learn which page to
ask for.

A re-render therefore returns the reader to the first page. That is a cost this
spec records rather than hides, and it is the price of §2's decision that the
pane draws the artifact: the alternative that would fix it is the SVG fallback,
which stops drawing the artifact. OQ-6 carries the question, and Phase 2 does
not answer it.

> **CORRECTED 2026-08-15, by Phase 6.** The paragraph above is kept as it was
> written and is no longer true of every re-render. The measurement it rests on
> still holds — the view leaks nothing, so the reader's place cannot be *learned*
> — but Phase 6 spends the write direction the paragraph above it already
> records: a redraw following the author's own edit carries `#page=N` for the
> heading above their caret. **A redraw that took a text from disk still returns
> them to the first page**, which is every open, every external reload over a
> clean buffer, and every Finder launch — so the sentence stays true of exactly
> the cases Phases 1, 2 and 5 gated on it. What changed is that the app now
> restores a position it still cannot observe, by following the author rather
> than the reader.

### Why the watch set is the document's own directory (decision, recorded)

A document that changes is not the only thing that should redraw the page. A
figure edited in another program should redraw it too, and `mpdf-002` already
supplies the list: `md2pdf_core::image_paths` returns every path the document
names, in reader order. Emission reads no image bytes, so that list is
available even when the document names a file that does not exist yet.

**The set is one directory rather than that list**, which Phase 2's review round
settled and this section records. Two facts decide it. A watcher cannot register
a path that does not exist — `notify` 8.2.0's macOS backend refuses one in its
own `append_path`, which returns `path_not_found` before it reaches FSEvents at
all — so the very case the list exists to serve, a figure named
minutes before it is drawn, is the case a file-valued set cannot hold. And
`core/src/emit.rs:check_image` refuses a URI scheme, a leading `/`, a `..`
segment and a backslash, so **every path a document can legally name resolves
under the document's own directory**. One recursive watch on that directory
therefore covers the document, every figure it names, every figure it will name,
and every directory not yet created — and it is computable from the document's
path alone, so a document the dialect refuses is still watched and can be fixed
into one that compiles.

The list keeps a second job, one layer in: **it is the filter, not the set.** An
event is relevant when its path is the document or one of the paths
`image_paths` returns, and that filter is a plain function over a path and a
list. Watching is what needs a directory; deciding what to redraw for is what
needs the list.

One fact about that filter costs a build, in the same idiom as the icon facts
OQ-2 recorded: **both sides of the comparison must be canonicalized.** `notify`
canonicalizes a path as it registers it, because FSEvents reports the resolved
path, so an event arrives naming `/private/var/folders/…` where the Open dialog
handed the app `/var/folders/…`. Comparing the two as they arrive matches
nothing, and the failure is silent in the worst way — the watcher runs, every
event is filtered out, and the page simply never redraws. On macOS `/tmp` and
`/var` are both symlinks into `/private`, so this is the default case and not
an exotic one.

The limit this decision accepts: a figure that is a symlink pointing out of the
directory is not watched. Its path is legal and resolves inside, and the bytes
it names live somewhere a recursive watch on the tree never sees. A watch
follows the tree, not the targets, and that is recorded here rather than fixed.

### Why a change is a whole re-compile (decision, recorded)

No incremental machinery, no caching, no partial re-layout. Measured on this
machine on 2026-08-10, twenty runs of the release binary each, medians:
`samples/press-release.md` 8.5 ms and `samples/article.md` 28.7 ms, both
including the process spawn that the app does not pay. A re-render per save is
affordable by two orders of magnitude, and an incremental path would be a large
amount of state to hold wrong. If a document is ever slow enough to need one,
that is a measurement and a later phase, not a guess made now.

The numbers are stated with their method because a first pass took one run each
and reported 42 ms for the article, which round 1 could not reproduce; a single
cold run is not a measurement.

### Why the exported file is byte-identical to the CLI's (decision, recorded)

The PDF is a pure function of the markdown text and the asset bytes, and both
wrappers compute the same assets, so the app's export and `md2pdf` on the same
document produce the same file. Phase 3's review round measured it rather than
argued it: `samples/article.md` compiled in five separate processes gave five
identical files, and each matched a `samples/article.pdf` a different build had
produced seven hours earlier; `samples/press-release.md` gave three identical
files across three processes, likewise matching an older build's; a document
naming a PNG gave three identical files, and **the same content under a
different file name gave the same bytes**, so the output does not depend on the
path. The round also read the two asset readers line for line —
`project/src/document.rs:read_assets_with` and `cli/src/main.rs:read_assets` — and
found the same `image_paths` call, the same dedup on the same key, the same
join and the same order.

The method is stated with the numbers for the reason `mpdf-001`'s round stated
it with the timings: a claim of this kind is worth exactly the runs behind it.

**What the claim rests on, so a later reader knows what could take it away:**
`core/src/lib.rs:md_to_pdf` calls `typst_pdf::pdf` with `PdfOptions::default()`,
and nothing in `core`, `cli` or `app` reads a clock or a path into the document.
A Typst release that put a timestamp or a build identifier in that default would
falsify this silently, which is why Phase 3's gate checks it rather than trusts
it.

**Where the check has to live is not where the claim reads.** `md2pdf` is a
binary of the `cli` package, and `CARGO_BIN_EXE_md2pdf` is set only for
integration tests of the package that defines it; `md2pdf-app` declares a
`[[bin]]` and no `[lib]`, so nothing in `app/src/` is importable either. No
single test can hold both ends. Phase 3's gate therefore splits the claim in
two and composes them, and says so.

### Why the last good page survives an error (decision, recorded)

An author mid-edit passes through broken states constantly — a half-typed
table, a fence not yet closed. Blanking the pane on each one loses their place
and makes the loop worse than the CLI it replaces. So a failed compile leaves
the last page drawn and shows the error above it, in the same words the CLI
prints: the construct and its line, or the frontmatter key and its line. The
pane also marks itself stale, because a page that silently belongs to older
text would be the flattening `mpdf-001` §2 refuses, one layer up.

### Why an external change waits for a clean buffer (decision, recorded)

OQ-5's three answers were refuse the reload, take the disk copy, or ask. **The
answer is refuse when the buffer holds unsaved edits, and take the disk copy
when it does not.** The condition is what makes this one rule rather than a
compromise between two.

**Refusing unconditionally would remove a behaviour this project has shipped.**
Phase 2's loop is "save the file in your editor and the page redraws", the
README documents it in those words, and Phase 2's own by-eye gate case read it
at the window. A rule that refused every external change would falsify all
three, for the commonest workflow the app has. §6.1 of the methodology is
explicit that contradicting shipped work is never what a phase does, and here a
design that keeps the behaviour costs one comparison.

Taking the disk copy unconditionally is the answer that loses. It destroys work
the app was asked to hold, which is the flattening `mpdf-001` §2 refuses, one
layer up and with the author's own words rather than a construct. Asking needs a
modal dialog — a UI class this app does not have, and a permission its
capability file does not carry — for a case the two-part rule already decides
without losing anything. That permission is `dialog:allow-message`, which is
where a two-choice prompt lives too: `tauri-plugin-dialog` 2.7.2 registers
exactly `open`, `save` and `message`, and its `ask` and `confirm` both route
through the last of those.

**CORRECTED 2026-10-21:** since Phase 26 the app has both. `dialog:allow-message`
is in the capability file, and the page shows one native sheet, for a refused new
project. **The decision above is not reopened by it.** It stands on its other
ground: the two-part rule decides the case without losing anything, so a prompt
would ask a question that already has an answer.

**The app does not merge**, and that is recorded rather than deferred. A
three-way merge is an editor project, and §1.1 keeps this spec from being one.
When the buffer is dirty and the disk has moved, the author resolves it by
saving, which overwrites the disk, or by reopening, which takes it. The app
names which choice each one is and makes neither for them.

**The rule is three strings and two comparisons, and it needs no dirty flag.**
The app holds the buffer and the text as it stood at the last open or save. On
an event naming the document, read the file:

- the file equals the buffer — the app's own save arriving back, or a change
  that changed nothing. Nothing happens;
- the file differs, and the buffer equals the last-saved text — the buffer is
  clean, so nothing can be lost. Take the disk copy and recompile. **This is
  Phase 2's loop, unchanged**;
- the file differs, and so does the buffer — the author has unsaved work. Keep
  it, and report the divergence.

Each of those is a plain function over strings, which is what keeps the rule out
of the window and inside the gate.

**Two limits it accepts, recorded rather than fixed.** An author who keeps
typing between a save and that save's event — the 12 ms delivery plus the
debounce — is in the third outcome by the time it arrives, so the app names a
divergence that was really its own write. It loses nothing, because that
outcome keeps the buffer, and the next save clears it. And an external writer
that happens to write exactly the author's unsaved text takes the first
outcome, which leaves the last-saved text unrefreshed and the buffer reading
dirty for longer than it is. Both err toward refusing, which is the direction
that keeps work.

The mechanism this needs is also what a save needs. **Once a document is open in
the pane, its own path stops triggering a recompile directly and starts
triggering the rule above.** The buffer is what compiles, so a document event no
longer means "the text changed, redraw"; it means "the disk moved, decide", and
a recompile is one of the three outcomes rather than the event's meaning. The
figures keep triggering a recompile directly, because nothing else supplies
them, and the directory watch itself is unchanged.

**So the loop gains a second action, not a narrower filter**, and the difference
matters: a document dropped from the filter would never reach the rule that
depends on it. `app/src/watch.rs:start` takes one filter and one callback today,
so the document's events and the figures' events reach the same code. Phase 4 is
where they stop doing so. Whether that is two callbacks or one callback handed
the path is an implementation choice; what this decision fixes is that a
document event runs the rule rather than a bare recompile.

That is why this phase suppresses no self-write. A suppression would have to win
a race the loop's own measurement says is not winnable — `app/src/watch.rs`
records that a save's first event reached the process 12 ms after the write, so
dropping and restarting the watch around a write leaves a window open.
**Routing the event into the rule removes the race instead of racing it**,
because the first of the three outcomes is exactly the self-write case, and it
is decided by comparing content rather than by winning on timing.

### Why the app's logic lives in plain functions (decision, recorded)

Everything that can be decided without a window — the watch set, the debounce,
the asset read, the error string, the stale flag — lives in ordinary Rust
functions with ordinary tests. Only the parts that genuinely need a window go
through Tauri's command layer. A GUI whose logic is reachable only by clicking
has no exit gate but a screenshot.

This rule is about where logic lives, and it does not claim that every gate in
this spec is a test. One thing genuinely cannot be one: whether the right
pixels reached the glass. That claim is read by a person, exactly as
`mpdf-001`'s Phases 7 and 9 read a PDF by eye. The rule's job is to keep that
list to one item.

## 3. Open questions

- **OQ-1** — ~~how does the pane draw a compiled PDF, and can it be done with no
  bundled viewer? On macOS the window is a WKWebView, which renders PDFs
  natively, but the mechanics are unverified: whether bytes can be handed over
  through a custom protocol, a `blob:` URL or a temporary file; whether an
  `<embed>` or `<iframe>` draws it or only a full-frame navigation does; and
  what the app can control about the viewer's own chrome, zoom and scroll
  position. If no route holds, the fallback is Typst's SVG export per page,
  and §2's decision is amended to record why the artifact could not be shown
  directly. Answerable from code and a probe during review. Blocks Phase 1's
  gate case (1), and OQ-3 depends on the answer.~~ **RESOLVED (2026-08-10), in
  review round 1: a `blob:` URL in an iframe, and no bundled viewer.** A
  throwaway Tauri 2.11.5 app was built and run on macOS 26.5.2, and it
  reported, from inside the webview: `navigator.pdfViewerEnabled` is `true`,
  `navigator.mimeTypes['application/pdf']` is present, and the frame fed a blob
  of the compiled bytes exposes a `contentDocument` whose `contentType` is
  `application/pdf`, whose location is `blob:tauri://localhost/…`, and which
  holds one `<embed>` — WebKit's own PDF document view, built without anything
  the app shipped. Custom-scheme serving also works — a `pdf://` scheme
  returned 200 with the right content type — but that frame's
  `contentDocument` is `null`, because the scheme is a separate origin, which
  is what ruled it out. Landed in §2 as its own decision.

  > **CORRECTED 2026-08-25, by `mpdf-009` Phase 1.** The resolution above is
  > kept as it was written; its second clause, **"and no bundled viewer"**, no
  > longer holds. The probe's findings are all still true of WebKit — this
  > corrects what was *decided*, not what was measured. See §2's own note.

  The residual, recorded rather than hidden: the probe proves WebKit
  *instantiated* its PDF view, not that the pixels are right. Nothing readable
  from JavaScript can prove that, and this machine denies the terminal
  Screen Recording permission, so no screenshot could be taken during the
  round. Phase 1's gate case (1) therefore has to be run where a human can see
  the window, and it says so.
- **OQ-2** — ~~which Tauri version, and what does the minimal app look like in
  code — the crate layout, the configuration file, the command boundary, and
  what the workspace must carry for `cargo tauri dev` to open a window?
  `mpdf-001`'s OQ-1 is the precedent: the same question about the Typst crates
  was answered by reading them during review. Answerable from code during
  review. Blocks Phase 1.~~ **RESOLVED (2026-08-10), in review round 1**, by
  building the throwaway app rather than by reading about it. Tauri 2 —
  `tauri` 2.11.5 and `tauri-build` 2.6.3 resolve today, and `tauri-cli` 2.10.1
  is what runs `cargo tauri dev`; the versions pin at implementation, as
  `mpdf-001` §2 pinned the Typst crates. The crate is seven files: `Cargo.toml`
  naming `tauri` and `tauri-plugin-dialog` with `tauri-build` under
  `[build-dependencies]`; `build.rs` calling `tauri_build::build()`;
  `tauri.conf.json` with `identifier`, `build.frontendDist` and an
  `app.windows` entry; `src/main.rs`; `dist/index.html`; `icons/icon.png`; and
  `capabilities/default.json`.

  Four facts cost a build each and are recorded so the next reader does not pay
  again. `icons/icon.png` is **required** — without it `generate_context!`
  panics at compile time with "failed to open icon", which is a confusing
  failure for a window that has no icon yet. `app.withGlobalTauri: true` puts
  the API on `window.__TAURI__`, so **the frontend needs no bundler and no npm
  toolchain at all** — `frontendDist` is a directory of static files, which
  keeps the whole app one Cargo build. The command boundary is
  `#[tauri::command]` plus `generate_handler!`, and a custom URI scheme is
  `register_uri_scheme_protocol`. And the Open dialog is
  `tauri-plugin-dialog`, which needs `dialog:allow-open` in
  `capabilities/default.json` beside `core:default`; the probe called it and
  the native dialog opened rather than rejecting, which is what confirms the
  permission entry is right.
- **OQ-3** — ~~what holds the scroll position across a re-render? A watch loop
  that returns the reader to page 1 on every save is unusable for a document
  longer than a page, and it is the difference between this app and a shell
  loop that reopens a viewer. OQ-1's resolution is what leaves the question
  answerable at all — the blob frame is same-origin, so the parent can read and
  write inside it, where the custom-scheme frame it ruled out could not be
  touched. What remains open is what WebKit's own PDF view exposes to be saved
  and restored, and the honest floor may be an offset rather than a semantic
  position. Design call, with the mechanism answerable from code. Blocks
  Phase 2's gate case (2).~~ **RESOLVED (2026-08-10), in Phase 2's review
  round 1: nothing
  holds it, and nothing can.** Both halves of the question's own guess were
  wrong. The floor is lower than an offset — the view exposes *nothing*
  readable, measured on the running Phase 1 app and recorded in §2. The ceiling
  is higher than an offset — `#page=N` on a fresh blob URL is honoured at load,
  so a position can be *set* at page granularity. Read is impossible and write
  works, which is the one combination the question did not consider, and it
  leaves the app able to restore a position it cannot observe.

  Phase 2 therefore ships without the property, and §2 records the cost. Gate
  case (2) of the drafted phase, which was keyed to this resolution, is gone
  rather than weakened: a gate keyed to an impossibility is not a gate. **OQ-6
  carries what is left**, because the choice it now poses — amend §2's pane
  decision, or accept the cost permanently — is a different question from the
  one this entry asked, and answering it inside a round that was unblocking
  Phase 2 would have made a recorded decision fall as a side effect.
- **OQ-4** — ~~can the watcher follow a path that does not exist yet? A document
  may name `figures/new.svg` minutes before that file is created, and the
  watch set includes it because `image_paths` reads the text rather than the
  disk. The usual answer is to watch the parent directory instead of the file,
  which changes what a change event means and how much the loop filters.
  Answerable from code (the file-watching crate the phase picks). Blocks
  Phase 2's scope.~~
  **RESOLVED (2026-08-10), in Phase 2's review round 1: it cannot, and the set
  is one directory.** `notify` 8.2.0 is the crate, and its macOS backend refuses
  a path that does not exist: its own `append_path` opens with
  `if !path.exists() { return Err(Error::path_not_found()…) }`, in the crate's
  `src/fsevent.rs` and so in no file of this repository. A file-valued set
  therefore cannot hold the case the question poses.

  The answer is smaller than "the parent directory of each file", and the round
  found why: `core/src/emit.rs:check_image` refuses a URI scheme, a leading
  `/`, a `..` segment and a backslash, so every legal image path already
  resolves under the document's own directory. **One recursive watch on that
  directory is the whole set**, it needs no recomputation when an edit adds or
  drops a figure, and it is computable from the document's path alone — so it
  also dissolves a question this entry did not ask, which is what to watch for
  a document the dialect refuses. Landed in §2 as its own decision. What the
  loop filters is `image_paths`' list, one layer in.
- **OQ-5** — ~~what does the editor phase do when the file changes on disk while
  the text pane holds unsaved edits? Every editor answers this and none of the
  answers is free: refuse the reload, take the disk copy, or ask. It does not
  block anything until Phase 4, and stating it here is what stops Phase 4 being
  designed as if the question were not there. Design call. Blocks Phase 4.~~
  **RESOLVED (2026-08-10), across Phase 4's review rounds 1 and 2: refuse the
  reload when the buffer holds unsaved edits, and take the disk copy when it
  does not.** Round 1 answered "refuse", flat; round 2 found that refusing
  unconditionally would falsify Phase 2's shipped loop, its README wording and
  its by-eye gate case, so the answer gained the condition that keeps them true.
  A dirty buffer is kept and the divergence is named, and the author resolves it
  by saving or by reopening; the app makes neither choice for them. Landed in §2
  as its own decision, with the three-outcome rule and the mechanism it needs.

  **That mechanism is a second action, not a narrower filter**, and this
  sentence says so because an earlier draft of it said the opposite. The path
  **stays** in the watch filter while the pane owns it — dropped from the filter
  it would never reach the rule at all — and what changes is that the event runs
  the rule instead of a bare recompile. That is what makes a save produce no
  second compile without a self-write suppression the loop's own 12 ms
  measurement says would be racy.

- **OQ-6** — ~~should the pane keep drawing the artifact, given what OQ-3 cost?
  The reader returns to the first page on every save, and §2 records why: the
  view that draws a real PDF is the view that tells the app nothing. The two
  candidate answers are already written down. Take §2's escape hatch —
  `typst-svg`, one page per frame, already in `Cargo.lock` — and the pane
  becomes ordinary HTML whose scroll offset is read and restored exactly, at
  the price of the live links, the selectable text and the accessibility
  tagging §2 chose the PDF for; or keep the PDF and accept the cost
  permanently, in which case this entry closes as a non-goal rather than an
  answer. A third shape, an app-owned page number restored through `#page=N`,
  was considered in the round and is weak: the number goes stale the moment the
  reader scrolls with a trackpad rather than through the app's own controls.~~

  ~~**This one needs use, not analysis.** The honest input is a person running
  Phases 2 and 3 on a document long enough to scroll, which is why it is not
  answered now and why it blocks neither. Design call. Blocks nothing; it is a
  decision to make before Phase 4 puts a second pane beside this one.~~
  **RESOLVED (2026-08-10), in use rather than in a review round: the pane keeps
  drawing the artifact.** This entry asked for a person running Phases 2 and 3
  on a document long enough to scroll, and that is what answered it, the day
  Phase 3 shipped: `samples/article.md` at three pages, opened in the window,
  scrolled past the first page, then edited in a separate editor and saved. The
  return to page 1 is real friction, and it was judged tolerable. §2's pane
  decision stands, and the escape hatch stays on the record with its price
  rather than being taken.

  **It does not close as a non-goal, and the reason is a shape this entry could
  not have considered.** The third option rejected above — an app-owned page
  number through `#page=N` — was rejected because the number goes stale the
  moment the reader scrolls by hand. That objection is about the *reader's*
  position. Phase 4 puts a text pane in the app, which makes a different thing
  available: follow the *author's cursor*, mapping the line being edited to a
  page and setting `#page=N` on each fresh blob URL. Phase 2's round confirmed
  the write direction on exactly that operation — a fragment on a *new* blob
  URL, honoured at load — and the staleness objection does not reach it,
  because the cursor lives in the app's own editor rather than in a view that
  tells the app nothing. **Phase 4 carries that**, as a design question for its
  own round rather than an answer made here. What is settled is the pane: it
  draws the artifact, and Phase 4 is designed against a PDF view.

- **OQ-7** — ~~should the preview follow the author's cursor, mapping the line
  being edited to a page and setting `#page=N` on each fresh blob URL? OQ-6
  handed the question to Phase 4's round, and **that round put it outside Phase
  4**, for a reason worth stating rather than a matter of size. Nothing in
  `core` maps a source line to a page: `core/src/lib.rs` exports `md_to_typst`,
  `image_paths`, `md_to_pdf`, `Asset`, `ImageRef` and `Error`, and no more. So
  building it needs `core` to gain an output it does not have, which is the one
  thing §2 stakes this spec's falsifiable claim on not needing — a change that
  size is a phase with its own round rather than a rider on the phase that adds
  an editor. What makes it worth keeping open is that the objection which killed
  OQ-6's third shape does not reach it: that number went stale because the
  reader scrolled, and a cursor lives in the app's own text pane. Design call,
  with the mechanism answerable from Typst's own crates. Blocks nothing; it is a
  phase to append if the answer is yes.~~

  ~~**Phase 6 drafts the yes, at heading granularity, and this entry stays open
  until that phase's round converges** — `reviewed` is what closes a question
  this spec left to a round, not the drafting of the phase that answers it.~~
  **RESOLVED (2026-08-15), when Phase 6's round converged at zero blocking in
  round 3: yes, at heading granularity.**
  What the phase settles, and the round checked: the anchor is a heading rather than the
  cursor, because the Nth markdown heading is the Nth compiled one and no source
  map is needed; "answerable from Typst's own crates" turns out to mean **no new
  crate at all**, since the page comes from a `PagedDocument` that
  `core/src/lib.rs:md_to_pdf` already builds and drops; and the `core` output
  this entry predicted is one additive function rather than a change to an
  existing signature. What the phase does **not** settle is whether heading
  granularity is enough, which is a use question of the kind OQ-6 was answered
  by rather than one a round can close.

  **Two things the round added that this entry could not have.** That
  `PagedDocument` is nameable only *inside* the function that builds it, because
  `typst` re-exports `typst-library`, `typst-syntax` and `typst-utils` and not
  `typst-layout` — so "no new crate at all" holds on a condition rather than
  outright, and the extraction staying inline is a constraint rather than a
  preference. And the feature needed a rule this entry never suspected: **the
  pane follows only a redraw that did not replace the text**, because assigning a
  textarea's `value` moves its caret to the end of the control, and without it
  the first keystroke would have broken three shipped gates. An open is not a
  cursor movement.

  **This entry is struck at the phase's close-out rather than in the round that
  converged**, which is where its own sentence puts the job. The review commit
  missed it, and this is the next place that could take it; nothing about the
  answer changed in between.

- **OQ-8** — what does it take to put this app on a machine that is not this
  one? Phase 5's round raised the question by falsifying the gate case that
  assumed the answer. That case asked for a launch on "a machine that has no
  Rust toolchain and no fonts installed", and neither half survives: macOS
  cannot be in the second state, because the system font set is not removable,
  and the first state is checked better and reproducibly by `otool -L` than by
  finding a second machine. What is left is the real question underneath, which
  is **distribution, and it is gated on signing rather than on packaging.**
  Measured during that round: an unsigned bundle carries only the linker's
  ad-hoc signature — `codesign -dv` reports `flags=0x20002(adhoc,linker-signed)`
  with `Sealed Resources=none` — and `spctl -a -vvv -t exec` rejects it with
  "code has no resources but signature indicates they must be present". So
  whether it launches elsewhere turns on how it travelled: a copy over USB or
  `scp` sets no `com.apple.quarantine` attribute and runs, while a `.dmg`
  downloaded or sent through AirDrop sets one and Gatekeeper refuses it until a
  person overrides by hand. **A gate keyed to that would be measuring the
  transfer, not the build**, which is why Phase 5 does not carry one. Answering
  this needs an Apple Developer account, a Developer ID Application
  certificate and notarisation credentials — external input, none of it on this
  machine on 2026-08-11. Blocks nothing; it is a phase to append when the
  credentials exist.

- **OQ-9** — what does the preview pane become on a platform whose webview does
  not draw PDFs? Raised on 2026-08-25 by Phase 7, which established that
  `view=FitH` is read once at load and built a transform around that fact, and
  in doing so made plain how much of this pane is **not code this project
  wrote**. The frame is handed a blob and addressed through PDF open
  parameters; everything between those two things is the webview's own PDF
  view. Windows runs WebView2, whose view is Chromium's — it exists, and the
  open-parameter behaviour Phases 6 and 7 both build on would have to be
  re-established against it rather than assumed. Linux runs WebKitGTK, which
  ships no built-in PDF viewer, so a frame fed a blob renders nothing and the
  pane is absent rather than different. Both are read from documentation, not
  from a build on either platform.

  **The candidate answer is to stop borrowing a viewer and draw the pages in
  the page**: `pdfjs-dist` ships browser-ready ES modules, so vendoring two
  static files keeps `withGlobalTauri`'s whole point — no bundler, no node
  toolchain, one Cargo build. It would also answer three things this pane
  cannot do today: fit-to-width as a *mode* that survives a resize rather than
  a transform standing in for one, a zoom the reader controls, and a click in
  the page that names the source line it came from. What it costs is the
  property Phase 1 recorded — that the pane "draws the artifact itself, not a
  picture of it", with live annotations, selectable text and the tagging that
  rides them. `pdf.js` rebuilds the first two and is weaker at the third.

  **Blocks nothing today and gates every port.** It is a spec of its own rather
  than a phase here: it would supersede this spec's decision about what draws
  the page, and §6.1 step 1 says a phase never removes shipped work.

- **OQ-10** — what checks `app/dist/index.html`? Raised on 2026-08-25 by Phase
  7, which could not write an exit gate that this repository's suite could run.
  OQ-2's `withGlobalTauri` bought the app one Cargo build and no node toolchain,
  and the price recorded there was that there is no JavaScript test harness
  here. That price was small while the page only placed what Rust chose. It is
  larger now: Phases 7 and 8 put the pane's geometry, the fit, the gutter's
  measurement and the caret's mark in that file, and every one of them is
  checked by eye.

  **The sharpest edge is narrower than the whole file, and it is worth naming
  separately: nothing checks that the page and `Status` agree.** `invoke` returns
  an untyped value and the page reads ten fields off it by name; a field renamed
  in Rust breaks the window silently, at runtime, with no console anyone reads.
  Phase 4 of `mpdf-008` adds two more such fields.

  **A candidate answer that costs no toolchain**: `core/tests/page_examples_test.rs`
  already `include_str!`s `web/index.html` and enforces claims about a
  hand-written page from the Rust suite, so the idiom exists in this repository.
  A test in `app/` that reads `dist/index.html`, scrapes its `state.<field>`
  accesses and asserts each against a serialized `Status` would close the
  narrow edge. The wide one — geometry, measurement, layout — is not reachable
  that way and would need a webview driver, which is a different decision with
  OQ-2's price attached to it. Blocks nothing; the narrow half is a phase to
  append.

  > **PART-ANSWERED 2026-08-27, by Phase 9, and the question stays open for the
  > rest.** The narrow edge is closed twice over rather than by the scrape
  > proposed above: a JSDoc `@typedef` the page is type-checked against, and a
  > Rust test comparing that typedef's field list to a serialized `Status`. The
  > pair is tighter than the scrape — **two declarations compared, rather than
  > usage compared against a declaration** — and the scrape is not built.
  >
  > **`tsc` over the shipped file, measured before the phase was drafted: 243
  > errors with the strict flags on, 41 with them off, and none of the 243 a
  > defect.** That is what chose the settings, and it is also the honest size of
  > the win: of the eight defects this file has produced, a type check catches
  > **one** — `doc?.destroy()`, a method `PDFDocumentProxy` does not have,
  > swallowed by optional chaining. **That one was caught in review before it
  > reached `main`**, in the same commit that introduced it, which makes the
  > type check's measured record against shipped defects zero and its record
  > against *written* ones one in eight. The seven it does not reach are
  > `ResizeObserver` feedback, observer-delivery ordering, a dropped forced
  > pass, a stale `deliveryMs`, a timer cancelling a render, a counter advanced
  > for a render that never drew, and an early return leaving a caret band on an
  > empty pane. **Every one is behaviour, and the wide half of this question is
  > the only thing that reaches them.**
  >
  > **What the wide half now has that it did not: evidence that it works.**
  > `mpdf-009` Phase 3 was verified by serving the *shipped* `dist/index.html`
  > over http with `window.__TAURI__` stubbed and driving it in Chromium. It
  > reproduced the app's own literals exactly — `scrollHeight` 53,337, 116.64
  > MiB at a 520 px pane — and, A/B'd against the parent commit, is what
  > identified `overflow-x: auto` as the cause of 21 `ResizeObserver` errors a
  > run. The harness was a scratch file and was thrown away. Committing it is
  > the wide half, and it still carries OQ-2's price: a browser driver is a node
  > toolchain. *(needs-input — the price is a judgement, not a measurement)*
  >
  > **The `needs-input` is answered, 2026-08-29 — build it. And on the same day
  > the evidence that justified the wide half did not survive being
  > re-measured.**
  >
  > The judgement is the author's and is recorded as one: the price of a browser
  > driver is accepted, and **Phase 12** commits the harness.
  >
  > **What that session then falsified is this question's own argument.** The
  > claim above is that the wide half is the only thing reaching the seven
  > behaviour defects, and its whole evidence is `mpdf-009` Phase 3's A/B — 0
  > `ResizeObserver` errors before `overflow-x: auto`, 21 after. **That A/B could
  > not be re-established.** The gate as it stood at the fix
  > (`e6c9602:tests/gates/mpdf-009-phase5.js`) was run against both revisions of
  > the page, served from a harness at `devicePixelRatio` 2, a 520px pane and the
  > same 71-page document: **0 errors on the pre-fix revision and 0 on the fixed
  > one** — in Chromium and in WebKit, headless and headed, `long()` completing
  > 12 passed / 4 failed on both, and **clause 14, the one the fix commit credits
  > with 19 of the 20 and describes as "a drag being scrolled under", executing
  > and passing on the guilty revision.** This is not a stimulus that was missed.
  >
  > The difference from the original is the driver: the 21 were first seen in a
  > real `cargo tauri dev` window, and the Chromium reproduction was a real
  > Chrome driven through a browser extension, where this was Playwright. **Why
  > Playwright does not report them is unestablished, and nothing here claims
  > it.**
  >
  > **So Phase 12 takes the narrower claim, and this question stays open for the
  > behaviour half** — now for a measured reason rather than an unexamined one.
  > What the harness demonstrably reaches, Phase 12 closes and lists. What it
  > does not reach, it says it does not.
  >
  > **PART-ANSWERED again 2026-08-29, by Phase 12, and the behaviour half stays
  > open.** `app/harness/` is committed — `stub.mjs`, `serve.mjs`, `checks.mjs`
  > and `app/package.json` pinning `playwright` 1.62.1. Seven clauses, every one a
  > property and none a metric literal, pass in Playwright's Chromium and WebKit;
  > three deliberately broken copies of the page each fail exactly the clause that
  > owns them, in both engines.
  >
  > **The falsification caught a defect in the suite itself before it shipped**,
  > which is the clearest evidence that clause was worth having: the width-sweep
  > check set only `Status::edited` to the long name, so the `cell-main` mutation
  > emptied the cell, the sweep went vacuous and clause 3 failed for a reason
  > clause 5 owns. The sweep now carries the name in `edited` **and** `main` — the
  > bar's geometry is not the cell's wiring, and only one clause may assert the
  > wiring.
  >
  > **The A/B re-ran by the phase's stated method and landed on its first
  > disposition: 0 and 0, in all eight cells.** `e6c9602^` and `e6c9602`, Chromium
  > and WebKit, headless and headed, at `devicePixelRatio` 2 with `#pages` at
  > `clientWidth` 520 over the 71-page `tests/fixtures/long.md`, `e6c9602`'s own
  > gate pasted in and `__gate.long()` completing **14 passed / 2 failed in every
  > cell**. Zero `ResizeObserver` errors on both revisions everywhere. So the
  > phase's stated limitation holds, it shipped as scoped, and **this question
  > keeps its behaviour half**: the seven defects have still only ever been seen
  > in a real `cargo tauri dev` window.
  >
  > One rig observation, recorded because it cost two runs: **a second or third
  > browser launch in the same process hangs** — no browser process alive, the
  > driver waiting on a promise that never settles. Reproduced in Chromium both
  > while driving the 71-page document at `devicePixelRatio` 2 and under
  > `checks.mjs --falsify`, which is three runs in a row. Both drivers now fork one
  > process per cell; `--falsify` does it by re-entering `checks.mjs` with
  > `--mutate`, so the forked path and the single-mutation path are one path and
  > its exit code already means *isolated*.

  > **NARROWED 2026-08-29, by a spike, and one candidate answer is now dead: the
  > driver is not the difference.** The note above says the difference from the
  > original is the driver, and that *"why Playwright does not report them is
  > unestablished, and nothing here claims it."* It is established now, in the
  > direction that closes a road rather than opens one.
  >
  > **The A/B was re-run in the real WKWebView**, driven unattended for the first
  > time in this project's history: `tauri-plugin-wdio-webdriver` 1.3.0, an
  > in-process W3C WebDriver server under `#[cfg(debug_assertions)]`, reached over
  > plain HTTP with no client library at all. The session reports
  > `browserName: webkit, browserVersion: 605.1.15, platformName: macos` — the
  > engine that ships, not Playwright's. By Phase 12's own method, at
  > `devicePixelRatio` 2 with `#pages` at 521 over the 71-page
  > `tests/fixtures/long.md`, `e6c9602`'s own gate pasted in and `long()`
  > completing 13 passed / 3 failed on both revisions: **0 `ResizeObserver` errors
  > on `e6c9602^` and 0 on `e6c9602`.** The same answer Playwright gave in all
  > eight of its cells.
  >
  > **The rig was falsified before the 0 was believed**, which is the clause that
  > makes it mean anything. A deliberate loop — a `ResizeObserver` callback that
  > resizes the box it observes — injected into the same window through the same
  > session produced **242 caught errors**, every one
  > `ResizeObserver loop completed with undelivered notifications.`, with a plain
  > `throw` beside it as a positive control on the listener. **WKWebView does
  > report this class as a window `error` event and this rig does catch it**, so
  > the 0 is a measurement rather than a blind instrument.
  >
  > **Two further stimuli, because the driver's discreteness was the obvious next
  > suspect and it is not the answer either.** On the guilty revision: a
  > 240-frame divider drag at animation-frame cadence, the pane sweeping 462→522
  > across 21 distinct widths — **0**; and 40 rapid `setWindowRect` calls, the
  > OS's own resize path — **0**.
  >
  > **What is left is narrower and better posed.** Whatever produced the original
  > 21, it is not the webview, not the continuity of an in-page drag, and not
  > rapid real window resizing. The original was a *human*, on a trackpad,
  > dragging a *real window frame*, against that day's build and that day's OS.
  > The cheapest remaining probe is a person repeating that gesture on the guilty
  > build — which the spike has already built and left recoverable.
  >
  > **So this question keeps its behaviour half, and loses its most likely
  > answer.** A phase committing a real-engine driver should *not* be written for
  > OQ-10's sake: the prize it would have been for is measured and absent. The rig
  > remains worth having for a different and smaller reason — it is the only thing
  > that has driven this app's real engine unattended, and it would automate **two
  > of the four clauses** of `tests/gates/mpdf-003-phase13.js` — but that is a
  > capability phase, not an answer to this. *(The clause count is corrected from
  > "most of" by Phase 14's round 1, which counted them.)*
  >
  > Recorded with it, because it is a defect in someone else's documentation that
  > this project would otherwise inherit: **`[target.'cfg(debug_assertions)'.dependencies]`,
  > which WebdriverIO's setup page prescribes, does not gate anything.** Cargo says
  > so — *"not supported for selecting dependencies and will not work as
  > expected"* — so the crate is linked into a release build and only the
  > `init()` call is `#[cfg]`'d out. A phase would need a cargo feature. The log,
  > the wiring as a diff, and the three rig scripts are in the gitignored
  > `notes-ivan/real_window_driver.md` and beside it. **The spike branch was
  > deleted the same day and this pointer corrected with it** — it held nothing
  > the diff does not.

- **OQ-11** — what does the footer's first interactive control cost a screen reader?
  Raised 2026-08-29 by Phase 13, whose toggle is the first thing in the bar a person
  can press. *(design call)* `<footer>` is a `contentinfo` landmark and carries no
  label; the toggle carries `title` and `aria-label`, which is more than the bar had
  and less than a labelled landmark. **It is deliberately not folded into `mpdf-009`
  OQ-3**, which asks what a *canvas* costs a screen reader — `getStructTree`, Typst
  tagging — and is a question about the preview rather than about the chrome. Blocks
  nothing; it wants a pass over the window's landmarks rather than one control.
  **Noted 2026-08-30, by Phase 15: the question is unanswered and sharper.** The bar
  now carries **four** interactive controls where it carried one, and **two of them
  have no text at all** — the drawn `Files` and `Lines` marks, named only by `title`
  and `aria-label`. Tab order is DOM order by construction, nothing setting `order` or
  `tabindex`, and nothing checks it. Still a pass over the landmarks rather than one
  control, over four times as much surface.
  **Noted 2026-08-30, by Phase 17, and it answers no half of this question.** `title`
  does render in the shipping WKWebView — read at the window on all four of the window's
  bare marks after Phase 16 shipped, and **neither rig can see a native tooltip**, so
  nothing automated has confirmed it or will. That is a *sighted* reader's reading, and
  this question is a screen reader's; the two marks the header carries are still named
  only by `title` and `aria-label`, and `app/harness/checks.mjs` clause 12 now holds the
  second of them to saying the same thing in both. Still unanswered, still a pass over
  the window's landmarks rather than one control.
  **Noted 2026-08-30, by Phase 16: unanswered and wider again, and no longer only the
  footer's question.** The header now carries **two controls with no text either**,
  named only by `title` and `aria-label`, so the window's bare marks have gone from two
  to four while its worded buttons have gone from five to none. Nothing checks tab order
  in either bar. The pass this wants is over the window's landmarks and every mark in
  them, not over one bar.

- **OQ-12** — ~~should the appearance marks be glyphs or inline SVG? Raised 2026-08-29 by
  Phase 13. *(design call)* `◐ ☀ ☾` measured stable and legible at 10px — 9.23, 9.23 and
  9.22px, identical in Playwright's Chromium and WebKit, with the brand not moving as
  they swap — **but Phase 12's own note records that neither engine is the window**, so
  what WKWebView does with them at 10px is unmeasured until Phase 13's own gate runs. If
  they render badly there, inline SVG is the answer and it costs the page three small
  paths. Blocks nothing; the gate's window clause is what will answer it.~~
  **RESOLVED (2026-08-29), by Phase 13's own gate, run in the window: glyphs, and no
  SVG.** WKWebView measured **9.23 / 9.23 / 9.22px** — the same three figures
  Playwright's Chromium and WebKit gave, to the digit — with `#brand` unmoved at 862.98
  as they swapped, and all of them legible at 10px. **The engine that ships agrees with
  the two that do not**, which is the thing Phase 12's note said could not be assumed;
  it is now measured rather than assumed, for these glyphs at this size.

  The residual, recorded rather than hidden: `◐` was measured and then **cut**, the
  button having been narrowed to two positions the same day. So the reading that
  survives is `☀ ☾`, and `◐`'s is a measurement of something no longer on screen.

- **OQ-13** — how does an author get back to following the system? Raised 2026-08-29 by
  Phase 13's own narrowing. *(design call)* The button has two positions and `system` is
  the state before the first press, so **the first press is one-way**: from then on the
  window is pinned and a machine that switches at sunset no longer moves it. The scope
  Phase 13 was reviewed against argued that this is a regression, and the author overruled
  it knowingly — so what is open is not *whether* the two-position button is right but
  *what the way back is*, if there should be one: a third press restored, a menu item, a
  long-press, or nothing at all and deleting `settings.json` is the answer. **Deliberately
  not folded into OQ-11**, which asks what the bar costs a screen reader. Blocks nothing;
  it wants an author who has lived with the pinned window for a while.

- **OQ-14** — what does the window do when the compile costs more than the debounce?
  Raised 2026-09-03 by a reader's question rather than by a phase, and measured before
  it was written down. *(design call, and a measurement it should not outlive)*

  `app/src/watch.rs:TYPING_DEBOUNCE` is 300 ms and its own doc comment argues the
  number against a compile of **0.6–1.5 ms** — two orders of magnitude below it, so
  "the compile is not what it is protecting." **That measurement is of two single-file
  documents and predates `mpdf-008`.** Re-measured through
  `project/src/document.rs:render_project`, release, warm, in process, on synthetic
  projects of uniform sections:

  | sections | markdown | `render_project` |
  |---|---|---|
  | 50 | 17 KB | 6.4 ms |
  | 100 | 35 KB | 14.7 ms |
  | 200 | 71 KB | 41.3 ms |
  | 400 | 143 KB | 133.4 ms |
  | 800 | 286 KB | 469.0 ms |

  **So there is a crossover, and it lands on an ordinary book.** At 286 KB the compile
  is longer than the debounce that gates it, and past that point the debounce stops
  being what decides the cadence.

  **Two of the three causes are this repository's and one is not.** Split by stage at
  800 sections: `md_to_typst` 82.6 ms, `image_paths` 82.6 ms, `bibliography_path`
  82.6 ms, `section_paths` 1.2 ms, Typst's own layout 25.0 ms.

  1. **The engine's parse is quadratic in bytes**, which is `Ivapo/md2pdf`'s and is
     reported there. It reproduces on a *single file* with no sections and no assets —
     36/72/143/286/572 KB gives 2.5/5.2/15.8/63.6/281.8 ms, 4.0× per doubling — so it
     is neither `sections::assemble`, whose `push_str` loop is linear, nor
     `Sources::segment`, which is a `partition_point`.
  2. **This app pays it three times per compile.** `document::render_with` calls
     `md_to_typst`'s work, then `image_paths`, then `bibliography_path`, and the three
     cost the same because each re-parses and re-assembles the whole document to answer
     one question about it. Even against a linear engine this is 3× the work, and it is
     ours: the three answers want one pass. **`section_paths` is not one of them** —
     it reads the master's own text and never assembles, which is why it is 1.2 ms
     where the others are 82.6.
  3. **A slow compile stops the pane, and that is the part that is not merely slow.**
     `Session::recompile` calls `preview.compile()` **while holding** the `Preview`
     mutex, and `Session::edit` and `Preview::status` take that same mutex. So past the
     crossover a keystroke's own `invoke('edit', …)` blocks on the compile in flight:
     not a page that redraws late, a pane that stops taking input. This one is
     independent of the other two and would survive fixing both.

  **The debounce's argument is also inverted, and that is a fourth thing.**
  `watch::Debounce` is a pure trailing debounce — `touch` pushes `due` to
  `now + interval`, `take` fires on a quiet interval, no leading edge and no max-wait.
  So 300 ms is a floor on the gap between compiles and not a ceiling on their rate: a
  writer who types a phrase and pauses to think gets a compile at every pause, where
  one typing continuously gets none until they stop. The cost the comment names — *a
  redraw moves the reader* — is paid per compile, so the debounce protects the fast
  typist most and the pausing one least, which is backwards from who it is for.

  **The shapes, none of them free and none of them yet argued.** Release the mutex
  across the compile, which is the one with no cost on the other side and is probably
  not a design call at all. One pass where there are three, which is
  `document::render_with`'s own shape and wants the engine to answer three questions
  from one parse. A debounce that scales with `Preview::elapsed`, which already records
  the last compile's time — cheap, and it makes the window's responsiveness a function
  of the document rather than a constant. A max-wait so continuous typing still
  redraws. Or nothing here, on the argument that the engine's quadratic is the whole
  problem and a linear engine puts 286 KB back under 30 ms.

  **Blocks nothing, and it is deliberately not a phase yet**: three of the four have a
  measurement and none has a decision, and the first shape may make the rest moot.
  **Deliberately not folded into OQ-10**, which asks what checks the *page*; this is
  about what the app does with a document too long for the loop it has.

  **Noted 2026-09-04, and it answers one of the four outright: the engine's parse is
  linear, and the crossover has left every real document.** `md2pdf-core` 0.1.3
  arrived, which is cause 1's own fix in the repository it was reported to. Both
  manifests spell the dependency `"0.1"`, so it arrived as a lock bump and nothing
  else. Two quadratics went: the engine's `emit::line_of`, which counted line breaks
  from the start of the document once per parser event, is now an `emit::Lines` table
  of break offsets with a `partition_point` per lookup; and `sections::assemble`'s
  per-marker `line_count(&joined)`, which recounted the whole joined buffer as it
  grew, is now a running counter. **The second is the one this question ruled out.**
  The `push_str` loop is linear, as cause 1 says, but the segment table built beside
  it was not — which is why the sectioned table below improves by more than the byte
  curve alone would predict.

  Re-measured on both versions the same way — release, warm, in process, best of
  three, through the entry points `document::render_with` calls. The parse and emit
  alone, on a single file with no sections and no assets:

  | one file | `md_to_typst` at 0.1.2 | at 0.1.3 |
  |---|---|---|
  | 35 KB | 1.0 ms | 0.4 ms |
  | 70 KB | 1.5 ms | 0.5 ms |
  | 139 KB | 4.8 ms | 0.8 ms |
  | 279 KB | 17.9 ms | 1.5 ms |
  | 558 KB | 69.2 ms | 3.1 ms |

  4.0× per doubling is 2.0× per doubling. And the four calls one compile makes —
  `section_paths`, `image_paths`, `bibliography_path`, `md_to_pdf_with_anchors` — on
  synthetic projects of uniform sections:

  | sections | markdown | 0.1.2 | 0.1.3 |
  |---|---|---|---|
  | 50 | 16 KB | 2.3 ms | 1.8 ms |
  | 100 | 33 KB | 5.2 ms | 3.2 ms |
  | 200 | 66 KB | 14.0 ms | 6.0 ms |
  | 400 | 133 KB | 44.1 ms | 11.8 ms |
  | 800 | 267 KB | 154.1 ms | 23.9 ms |

  **The 0.1.2 column is re-measured here and runs about 3× under the table above
  it**, which measured `render_project` on documents cut from `long.md` rather than
  four core calls on a generator's uniform sections. The ratio between the columns is
  the reading; the absolutes are not comparable across the two tables, and this one
  is a like-for-like pair.

  **So the last shape listed above is the one that happened** — "nothing here, on the
  argument that the engine's quadratic is the whole problem and a linear engine puts
  286 KB back under 30 ms" — and its own condition is met: 267 KB compiles in 23.9 ms
  where that sentence asked for 30. Taken further at 0.1.3, 2.1 MB is 253 ms and
  4.3 MB is 606 ms, so `app/src/watch.rs:TYPING_DEBOUNCE`'s 300 ms is passed at
  roughly 7,500 sections and 2.5 MB of markdown. **The crossover is still real and no
  longer lands on a book**; it lands some nine theses past one.

  **Two of the four survive untouched, and this question keeps them.** The three
  passes are still three: at 800 sections `md_to_typst`, `image_paths` and
  `bibliography_path` measure 2.4, 2.4 and 2.4 ms, equal to the digit as they were at
  82.6 apiece, with `section_paths` 0.3 and the whole compile 18.8. So
  `document::render_with` still answers three questions with three parses of the same
  document — 7 ms of the 24 now, where it was 136 of 154 — and that arithmetic is
  ours whatever the engine costs. `preview::Session::recompile` still calls
  `preview.compile()` while holding the `Preview` mutex, which is the one that stops
  the pane rather than merely arriving late; its crossover moved out with everything
  else and the defect did not move at all. The debounce's inverted argument —
  trailing edge only, no leading edge, no max-wait — an engine release cannot touch.
  **Still blocks nothing, and still not a phase**: the shape with no cost on the other
  side is now most of what is left worth doing, and a document that reaches the new
  crossover is not one this window has been shown.

  **The bump moved no output, which is the other thing that had to be checked.** 0.1.3
  emits what 0.1.2 emitted, byte for byte — the Typst source, the PDF and the anchor
  list, over `samples/showcase/showcase.md`, `multi_file.md`, `long.md` and
  `citations.md` — so nothing `rules/desktop-panes.md` measures off the frozen
  showcase moved, and `app/Cargo.toml`'s note about the first engine patch that moves
  one of those numbers is not yet spent.

  **One of the four shapes left for Phase 22 on 2026-09-04, and this question keeps the
  other three.** The mutex — released across the compile, so a keystroke waits on no
  render — is the one with no cost on the other side, and it is a phase rather than a
  line here because the answer it needs is what happens to a compile whose text moved on
  while it ran. **Not marked `RESOLVED`**: the three passes are the engine's to fold into
  one, and both debounce shapes are still undecided — the `elapsed`-scaled one now
  against it, since scaled to a 1–24 ms compile it would redraw far more often than
  300 ms does and a redraw moves the reader, and the max-wait still wanting an author who
  has typed through one.

- **OQ-15** — if the whole-buffer tokenise costs too much, what does a windowed ink
  layer do about the gutter? Raised 2026-09-04 by round 28 of Phase 23's review, which
  found the question standing behind a gate clause rather than beside it.
  *(design call, and one this project may never have to make)*

  Phase 23 tokenises the whole buffer inside `remirror`, which is where the mirror is
  already rebuilt whole, and gates that at **under 8 ms median** on
  `tests/fixtures/long.md`. **If that budget is missed the phase is `cut`, not
  narrowed**, and the reason is what this question holds: "tokenise only what is
  visible" is a second design, not a smaller first one.

  `#mirror` is the gutter's ruler as well as the ink, and Phase 23's own argument for
  one element is that two layouts cannot disagree if there is only one. A layer built
  from the visible rows alone stops being a ruler: `rows` is a running sum over **every**
  line's height, `markLine` indexes it by the caret's logical line, and `#lines`'
  `scrollTop` is driven off a box that would no longer be the document's full height. The
  charitable reading — **one div per logical line always, token spans only on the rows in
  view** — keeps all three and costs a rebuild on every scroll, which is a cadence
  question Phase 8 answered once for the gutter and would have to answer again for ink
  the author is reading.

  **Not opened further until a measurement asks for it.** The budget is half a frame and
  the pass is a regex sweep over 300 KB beside a `render_project` OQ-14 measured at
  23.9 ms over 267 KB, so the likely outcome is that this question is never spent.

- **OQ-16** — a keystroke in `Lines` mode costs a whole-document layout, and it always
  has. Raised 2026-09-04 by Phase 23's own gate, which measured it while measuring
  something else. *(design call, and it belongs to whichever phase next has a reason to
  open the gutter's cadence)*

  Measured on `tests/fixtures/long.md` (300,527 bytes) against `39a4d6a`, the page as
  Phase 8 shipped it: a keystroke costs **1.2 ms with `Lines` off and 40.7 ms with it
  on** in Chromium, 1.0 and 36 in WebKit. The 40 ms is one `offsetHeight` sweep over
  1,879 mirror rows, which is how a row is made as tall as its line renders, and there is
  no cheaper way to ask a textarea where it wrapped.

  **Phase 23 does not raise it and deliberately does not gate it.** That phase's own
  budget is on the default state, where its three readings take `remirror` to 1.4 ms; a
  budget it invented for a column Phase 8 shipped would be one phase legislating for
  another, and the number would fail on a document nobody has complained about.

  **What would answer it** is the cadence question Phase 8 answered once: the gutter's
  rows are rebuilt on every keystroke, and a column of numbers whose heights moved by one
  row does not need all 1,879 re-measured. **Not opened further until an author says
  typing in `Lines` mode is slow**, which nobody has.

- **OQ-17** — could the pane check a citation key, a footnote label or a cross-reference
  target without lying under the author's hands? Raised 2026-09-04 by round 1 of Phase 24's
  review, which found the shape sitting inside a *Rejected* bullet where nothing would ever
  force it. *(design call)*

  All three are drawn and none is judged, and the reason is the same in each case: the page
  cannot see what would settle them. The bibliography's keys are not in `Status`; a footnote
  definition *"may sit anywhere in the document, above or below the reference and in any of
  its files"*, and `{#…}` names are spread the same way, while the pane holds one file.

  **The shape, recorded rather than designed**: a compile already crosses that boundary, so
  a set of the keys and names the project defines could ride a compile's answer the way
  Phase 23 records tokens could — the ink judging at a compile's cadence and the lexer
  holding the keystrokes between. **What that costs is the question**: the panel moves at a
  compile and the ink at a keystroke, so a check that lagged would flash red under an author
  halfway through typing a key, which is the failure Phase 23's include marker avoids by
  drawing an unknown target as ordinary rather than as missing.

  **Not opened further until an author says an unchecked citation cost them something.**

- **OQ-18** — is the text pane a hand-rolled ink layer or a code editor after all? Raised
  2026-09-05 at the window, when Phase 24's cost was being weighed. *(design call, blocked
  on a measurement nobody has taken)*

  **Phase 8 rejected CodeMirror 6 because it "needs a bundler, which is what
  `withGlobalTauri` exists to avoid", and that premise has weakened.** `pdf.js` is already
  vendored as two static `.mjs` modules under `app/dist/pdfjs/`, loaded straight from a
  module script — a pre-built editor bundle is the same shape. The difference is that
  Mozilla ships a browser-ready build and CodeMirror does not, so it would be a committed
  artifact someone regenerates offline rather than a step in `cargo tauri build`.

  **What would decide it is a number, not an argument.** This layer builds one row per
  logical line for the **whole** buffer: 1,880 rows over `tests/fixtures/long.md`, whose
  layout costs ~34 ms — moved off the keystroke into a frame by Phase 23's amendment, and
  still paid there — while `Lines` mode costs a 35 ms synchronous sweep, which is OQ-16. A
  viewport-only editor is flat where this is linear, and would close OQ-15 and OQ-16 both.
  `@lezer/markdown` is incremental and extensible by design, which is Phase 24's problem
  with a grammar under it.

  **What it costs is why this is not obvious.** The `<textarea>` is load-bearing in six
  shipped places — the reload path's `value`, `caretPage`'s `selectionStart`, the disabled
  state, `#divider`'s `getBoundingClientRect`, `invoke('edit')`, and both rigs, which read
  that element across twenty-six harness clauses and five driver ones — and a migration
  deletes `#mirror`, `remirror`, `regutter`, `rows`, `placeInk` and the drag suppression,
  which is most of Phase 23.

  **Decided at the window: Phase 24 ships first and the experiment runs on a branch after**,
  so the pane that is built, gated and shipped stays the one on `main` while the question is
  answered. **Not opened further until that branch has a figure beside the 34 ms.**

- **OQ-19** — how is a site's consent taken back? Raised 2026-09-22 by Phase 25.
  *(design call, the author's)*

  Phase 25 remembers the sites an author allowed, per project folder, across launches
  — so there must be a way to withdraw it that is not editing a JSON file in
  Application Support. **Recommended: one menu item, and it is the withdrawal rather
  than a second route to the button.** The button already appears exactly when there
  is something to fetch, so a menu item that fetched would add a path and no reach;
  *"Stop Fetching Images for This Folder"* has no other home. It would be the seventh
  id `app/src/main.rs`'s one filter enumerates, and enabled only while the open
  project has a site remembered. **Not blocking Phase 25**, which ships the grant;
  the withdrawal is a phase of its own or a line in this one, decided at the window.

- **OQ-20** — does Letur need its own licence notice before a build that carries a TLS
  stack ships? Raised 2026-09-22 by Phase 25. *(design call, the author's)*

  `README.md`'s licence section already says the window's own crates are listed
  nowhere, and the step that moved the engine to 0.3 left that gap logged rather than
  closed. Phase 25 adds thirteen crates to the lock and twelve to a macOS build
  (`windows-sys` is the thirteenth), measured on the prototype: `ureq` and `rustls` among them, `ring` under Apache-2.0 **and** ISC,
  `rustls-webpki` and `untrusted` under ISC, `subtle` under BSD-3-Clause, and
  `webpki-roots` under CDLA-Permissive-2.0 — the first licence in this binary whose
  terms are about **data**, the Mozilla root store compiled in, and which asks that
  its text travel with it. **Recommended: close the gap before the first bundle with
  this phase in it leaves the machine**, by running the engine's
  `tools/third-party-licenses.py` over this workspace with its roots widened. Not a
  gate on building Phase 25, which is a local window until then.

- **OQ-21** — should an open refuse over the pane's unsaved work? Raised 2026-10-21 by
  Phase 26. *(design call, the author's)*

  `Open…`, a document handed over by Finder and, from Phase 26, `New Project…` all
  replace the pane and silently discard an unsaved edit. `specs/file_panel_spec.md` §2
  records that as *"tolerable behind a menu item and a native dialog"*, and it was
  refused for a row click, which is one click from every row. A third way in makes the
  question worth asking again: `SWITCHING`'s shape (name both exits, take neither)
  would serve all three, with a sentence of its own, since *"open the other file"* is
  false for a project that does not exist yet. **Not blocking Phase 26**, which
  repeats Open's behaviour on the author's instruction. A later phase answers it for
  every open at once, or not at all.

- **OQ-22** — ~~what does the export's mark say, and does the menu item change with
  it?~~ **RESOLVED 2026-10-23, by the author: `Export PDF…`, on the item and the mark
  both.** It landed in Phase 27's scope, its harness clause 4 and its close-out. The
  question as it was raised:

  Raised 2026-10-23 by Phase 27. *(design call, the author's)*

  The header's marks are named in the menu's own words (Phase 16), so the third one
  would say `Save a Copy…`. Two buttons apart, that reads close to `Save as…`, and
  Phase 19's receipt calls a Save-as outside the project a copy as well, so the window
  would have two things a reader could call "a copy". Two answers: **keep `Save a
  Copy…`** on both the item and the mark, which follows the rule unchanged; or **rename
  both to `Export PDF…`**, which names what it writes and makes the two saves
  impossible to confuse. Renaming one and not the other would break Phase 16's rule
  that a mark and its item share one name. **Blocking Phase 27's harness clause 4**,
  which asserts the name. ~~Phase 27 is drafted with `Save a Copy…` and its review
  round settles the name.~~
- **OQ-23** — ~~What does the window say when the converter crashes?~~ **RESOLVED 2026-12-30,
  by the author, as proposed**: *the converter crashed on this document. The fault is in the
  converter, not in what you wrote. If a page is showing, it is the last good one.* It landed
  in Phase 34's scope, as `CRASHED`.

  Raised 2026-12-30 by Phase 34. *(design call, the author's)* It has to say three things: the
  converter failed on this text, the author made no mistake, and the page is the last good
  one. A shorter one, *the converter crashed on this
  document; the page is the last good one*, leaves the author to wonder what they did wrong,
  and is false on a document that crashes as it is opened.

## 4. Implementation phases

Strictly sequential; each is one plan-mode pass. Phases 1 to 3 build a
previewer, which is usable on its own. Phase 4 makes it an editor, and it is
the one phase this spec could lose without invalidating the rest.

### Phase 1 — the window, and one compile on screen
*Produces the observable: yes — the typeset PDF, on screen, from a document
the user picked.*

- **Scope:** Add the `app` crate to the workspace — package `md2pdf-app`,
  binary `md2pdf-app`, the seven files OQ-2 lists, `members` in the root
  `Cargo.toml` gaining `"app"`. An Open dialog through `tauri-plugin-dialog`,
  filtered to `md`, with the capability entry OQ-2 names; the app opens one
  file at a time. On open, in plain functions per §2: read the document, read
  its assets the way `cli/src/main.rs:read_assets` does, call
  `md2pdf_core::md_to_pdf`, and hand the bytes to the page, which draws them
  per §2's blob decision. The bytes cross the boundary as `tauri::ipc::Response`
  rather than as a returned `Vec<u8>`, which would serialize as a JSON array of
  numbers — a performance choice rather than a correctness one, named here so
  it is not rediscovered. The window titles the open document. No watching, no
  editing, no export, no status chrome — Phases 2 and 3 own those.

  Two failure classes reach the pane, and they are not the same type. A
  compile failure is a `md2pdf_core::Error`, and the pane draws its `Display`
  — the same text the CLI prints after its `error: ` prefix. A file that will
  not read is not an `Error` at all: `cli/src/main.rs:read_assets` builds a
  plain `String` for it, and this app builds the same sentence for the same
  case, so a missing figure names the path and the line here exactly as it does
  at the terminal. Either way the pane shows the message and the app stays
  open. Neither keeps a previous page, because Phase 1 has none to keep.
- **Exit gate:** (1) Opening `samples/article.md` draws its first page, and
  opening `samples/press-release.md` draws its first page in the second look.
  **This case is read by eye by a person at the window** — the precedent is
  `mpdf-001`'s Phases 7 and 9, which read a PDF by eye for a claim no test
  could hold; Phase 6 of that spec faced the same problem and chose a textual
  assertion instead, which is available there and is not here. OQ-1's residual
  is why: nothing readable from JavaScript proves the pixels, and the machine
  this spec was drafted on denies the screenshot. (2) Opening
  `tests/fixtures/unsupported_html.md` draws the message naming the construct
  and line 5, and the app stays open — the same rejection the CLI makes, at a
  third level. (3) Unit tests over the plain functions, three cases, each with
  the directory it needs, because one fixture cannot carry all three: with
  `dot.png` and `figures/mark.svg` both present beside a copy of
  `tests/fixtures/figure.md`, the reader returns two `Asset` values; with
  `figures/` absent — which is how `tests/fixtures/` actually stands — it
  reports `figures/mark.svg` by path and by line 5; and over an inline document
  naming `dot.png` twice, in a directory holding that one file, it returns one
  `Asset` and reads the file once. The last case takes an inline document
  rather than a fixture: `images.md` repeats `dot.png` on lines 3 and 10, but
  names `fig#2.png` on line 7, which no directory holds, so a reader fails
  there before it ever reaches the repeat. (4) `cargo test --workspace`
  still passes and `core` and `cli` are untouched, which is §2's falsifiable
  claim checked as a diff.
- **Close-out:** Seed `rules/desktop.md` with all five frontmatter keys the
  methodology's §8.1 requires, `sources` naming the new crate's files. The
  README gains a section for the app. One push.

### Phase 2 — the watch loop
*Produces the observable: yes — the same PDF, redrawn on every save, which is
the whole point of the app.*

- **Scope:** Watch the open document's own directory, recursively, per §2's
  decision — one watch, not a list of files. `notify = "8.2.0"` is the crate,
  pinned as `app/Cargo.toml` pins the others, and it is the workspace's first
  new dependency since Phase 1. The debounce is this app's own rather than
  `notify-debouncer-full`'s, so that the constant below is one this project
  measured and one its own test pins.

  On each event, filter before anything else: the path is relevant when it is
  the document, or one of the paths `md2pdf_core::image_paths` returns resolved
  against the document's directory. **Both sides are canonicalized before the
  comparison**, for the reason §2 records — the event arrives resolved and the
  dialog's path does not. That list is recomputed after each successful
  *parse*, meaning emission and not the compile: `image_paths` succeeds on a
  document whose figures are all missing, which is exactly what keeps the list
  available while the compile fails. Everything else under the directory is
  dropped, which is what a directory-valued watch buys and pays for.

  Then debounce, because one save arrives as several filesystem events. **The
  interval is measured, not guessed**, by the method §2 used for the compile
  timings: count the events one save produces in each of three editors that
  write differently — an in-place write, a write-then-rename, and an atomic
  replace — twenty saves each, and state the medians beside the constant.

  On each settled change: re-read, re-compile, redraw. **The compile happens
  once, in the loop, in Rust.** The page's invoke returns bytes already
  compiled and never triggers a compile of its own, so one save is one compile
  and no second read can race the first. Rust emits a signal carrying no
  payload, and the page invokes for the current bytes; a `window.emit` carrying
  them would serialize them as a JSON array of numbers, one per byte, which is
  the cost §2's IPC decision already refused. Phase 1's `open_document` both
  compiles and returns in one call, and this phase separates those, because the
  loop now compiles with nobody asking.

  A failed compile keeps the last good page, shows the error above it, and
  marks the pane stale, per §2. **The app therefore gains state Phase 1 did not
  give it**: the last good PDF bytes and a stale flag, held in Rust, written by
  the loop because the loop is what compiled, and read by Phase 3's export so
  that the file and the page cannot disagree. Phase 2 sets the flag and draws
  the error; the chrome that spells "stale" as a word in the window is Phase
  3's, and this phase adds none.

  The reader's place is not kept. §2 records the measurement that decided it and
  OQ-6 carries what is left; nothing in this phase attempts it.
- **Exit gate:** (1) Unit tests over the plain functions: the watch set for a
  document is that document's directory; the filter admits `figure.md`'s own
  path and both `dot.png` and `figures/mark.svg`, rejects a sibling
  `notes.txt`, and **admits an event path that differs from the document's only
  by `/var` against `/private/var`**, which is the canonicalization §2 records;
  two events inside the debounce window produce one compile and two outside
  produce two; a compile error leaves the previous bytes as the current ones
  and sets the stale flag. (2) A test that drives the real watcher, in a
  scratch directory holding a copy of `samples/article.md` and its two figures:
  rewriting the document produces a recompile within a bounded wait, and
  replacing `pipeline.svg` with different bytes — the document untouched —
  produces another. **That directory goes under `std::env::temp_dir()`**, whose
  real path differs from itself on macOS, so this case fails loudly on a
  canonicalization bug rather than passing under some directory that happens
  not to be symlinked. Counting compiles needs a seam, and
  `project/src/document.rs:read_assets_with` is the one Phase 1 built for the same
  reason. This case proves the wiring, not the count — the count is (1)'s
  debounce test, which needs no filesystem and cannot flake on one — and its
  wait is bounded generously, because FSEvents' own coalescing sits under the
  debounce. (3) A document naming `figures/new.svg`, which does not exist, is
  watched anyway, and creating that file afterwards produces a recompile that
  now succeeds. This is the case OQ-4 was about and the one a file-valued watch
  set could not have held; no other case reaches it. (4) Opening a second
  document, in a different directory, moves the watch: a change to the first no
  longer redraws and a change to the second does. An implementer who sets the
  watcher up once rather than per document passes every case above and fails
  this one. (5) **Read by eye once, at the window:** editing
  `samples/article.md` in an editor and saving redraws the page, with no action
  taken in the window. This is the one claim no test holds — that the right
  pixels reached the glass — and §2's rule is that the list stays at one item,
  which is why the draft's other three window checks are tests above. (6)
  `cargo test --workspace` still passes and `core` and `cli` are untouched:
  §2's falsifiable claim, checked again at the phase that adds a dependency and
  new state and is therefore the likeliest to leak.
- **Close-out:** Update `rules/desktop.md` against the code, **raising its
  `max_lines` in the same pass** — its body sits at exactly its cap of 80
  today, so a watch loop cannot be documented without it. The README's app
  section says the app "does not yet watch the file", which this phase makes
  false, so it changes too. One push.

### Phase 3 — export, and the state the loop needs to show
*Produces the observable: yes — the PDF written to a file the user names,
which is the artifact the CLI writes.*

- **Scope:** A Save-a-copy command that writes the current PDF bytes where the
  user asks, defaulting to the document's path with a `.pdf` extension, which
  is `cli/src/main.rs:default_output`'s rule. It follows Phase 1's dialog
  pattern — a `File` menu item emits to the page, the page opens
  `tauri-plugin-dialog`'s save dialog and invokes with the path — so **the
  capability file gains `dialog:allow-save` beside `dialog:allow-open`**, which
  the plugin ships and which OQ-2's idiom says to name here rather than
  rediscover at a build. Nothing here re-compiles: export writes the bytes the
  pane is already showing, so the file and the page cannot disagree.

  > **CORRECTED 2026-10-23, by Phase 27.** The sentence below is kept as it was
  > written. **The state and the compile time are still computed** and still
  > serialized in `Status`, but the header no longer draws them as a line. The
  > window shows the state by other means: *stale* dims the page and fills the
  > error bar, *failed* fills the bar alone, *empty* shows the empty message, and
  > the export's mark dims whenever the state is not *current*. The time is drawn
  > nowhere.

  The window then shows what the loop knows: the state, the compile time and
  the error. **The open document is not a fourth thing to draw** — it is already
  the window's title, from Phase 1, and this phase does not draw it twice.

  **The state machine has four states and the app holds one bit today.**
  `app/src/preview.rs:Preview` sets `stale` and `error` together and clears them
  together, so those two fields carry one bit between them. The four are:
  *empty* — no document has been opened, which is the state the app launches
  into and holds until the first Open; *current* — the last compile succeeded;
  *stale* — it failed and an older page is still drawn; *failed* — it failed
  with no page to keep, which is the open that never compiled.

  **What separates *stale* from *failed* is `Preview::pdf().is_some()`, not
  anything `app/src/main.rs:current_pdf` does.** That command reads
  `if preview.is_stale()`, and a failed compile always sets `stale`, so *stale*
  and *failed* both take its first branch; its second `Err` is reachable only
  when the flag is clear and there are no bytes, which is `Preview::default()`
  and so is *empty* alone. Phase 2's round 2 caught the same class of mistake
  one layer down, and this sentence is written out because the first draft of
  this phase attributed the split to the wrong branch.

  **Two things the state needs do not exist yet and this phase adds them**: the
  compile duration, which nothing in `Preview` or `project/src/document.rs:Render`
  carries, measured around the compile in `Preview::compile`; and an accessor
  for the open document, which is private today and which the export's default
  path needs. The status crosses to the page as its own command beside
  `current_pdf`, invoked on the same payload-less `rendered` signal — a second
  command rather than a widened return, because the bytes cross as raw
  `tauri::ipc::Response` and a status does not.

  **The status line is a value a plain function computes**, per §2, and the page
  renders it. That is what keeps this phase's gate to tests: a window that
  formats its own status would be checkable only by eye, and §2's rule is that
  the list of by-eye claims stays at one item, which Phases 1 and 2 have spent.

  The limit this phase accepts, recorded rather than fixed: **"stale" answers
  "did the last compile fail", not "does the page match the file on disk".**
  For the debounce interval plus the compile — 100 ms by
  `app/src/watch.rs:DEBOUNCE`, plus the 8.5 ms to 28.7 ms §2 records, and those
  medians include a process spawn the app does not pay, so the real window is
  smaller than the sum — a saved document leaves the pane reading *current*
  while its bytes belong to the older text, and an export in that window writes
  those older bytes. The promise export makes is that the file and the *page*
  agree, which it keeps; the file and the *disk* is a different claim and this
  phase does not make it.
- **Exit gate:** (1) The byte-identity claim, split in two because §2 records
  that no single test can hold both ends, and composed. **Both halves take
  `samples/article.md` and the two figures it names**, copied into a scratch
  directory; `tests/fixtures/figure.md` is the trap to avoid, because its
  `figures/mark.svg` is absent, so both sides would fail rather than agree.

  **(1a), in `app`:** the export writes the bytes `Preview::pdf()` holds, byte
  for byte, triggers no second compile, and defaults its path to
  `input.with_extension("pdf")`, which is `cli/src/main.rs:default_output`'s
  rule. It also asserts those bytes against an in-test `md2pdf_core::md_to_pdf`
  call over assets the test reads itself. **That last assertion is the middle
  leg of the composition and it is not optional**: without it the two halves
  meet only through §2's line-for-line reading of
  `project/src/document.rs:read_assets_with` against `cli/src/main.rs:read_assets`,
  and a later divergence in either reader would pass both halves while the
  wrappers silently disagreed.

  **(1b), in `cli/tests/cli_test.rs`:** the `md2pdf` binary's output for that
  same document is byte-identical to `md2pdf_core::md_to_pdf` called in process
  with the assets read the same way. `cli/Cargo.toml` already carries both what
  this needs — the `[[bin]]` that sets `CARGO_BIN_EXE_md2pdf`, which
  `cli/tests/cli_test.rs:BIN` uses today, and `md2pdf-core` as a dependency.
  It writes into a scratch directory rather than beside the sample, because
  export's default path and `md2pdf`'s default path are the same path and one
  would overwrite the other.

  **Both halves are tests; no case in this phase is read by eye.** The cost of
  that choice, recorded rather than hidden: the export's user path — menu item,
  page, save dialog, invoke — is then exercised by nothing, exactly as Phase 1's
  Open path is. It is the trade §2's one-item rule buys, and it is named here so
  it is a decision rather than an oversight.

  (2) **Export is refused, with a message, unless the pane is current** — which
  is two refusals to test, not one: while the pane is stale, where the bytes
  exist but are known to belong to older text, and while no document is open,
  where there are no bytes at all. The second is not the first —
  `Preview::default()` has `stale` clear and no bytes — and an implementer who
  tests only the stale refusal leaves the launch state to panic or to write
  nothing silently. (3) Unit tests over the status a plain function
  computes, **one per state, so four**: empty names no document and no time,
  current names the compile time, stale names the error and keeps the page, and
  failed names the error and has no page. (4) `cargo test --workspace` still
  passes, and `core/src` and `cli/src` are untouched — §2's falsifiable claim,
  at the phase whose gate is the first to reach into `cli` at all. `cli/tests/`
  gains (1b) and nothing else; a shared `default_output`, or any edit that makes
  one crate's binary reachable from the other, is what this case is watching
  for.
- **Close-out:** Update `rules/desktop.md` against the code, **raising its
  `max_lines` again in the same pass** — its body sits at 151 against a cap of
  155, which does not hold an export command, a dialog and a capability, a
  status value and a new timing field. The README's app section gains the
  export. One push.

### Phase 4 — the text pane
*Produces the observable: yes — the same PDF, redrawn as the author types
rather than as they save.*

- **Scope:** A text pane beside the preview in `app/dist/index.html`, holding
  the open document's text. It is a plain text editor, not a rich one: no
  syntax highlighting, no autocomplete, no formatting commands. Those are a
  later phase or a later spec, and naming them here is what stops this one
  growing into an editor project.

  **The pane's text becomes what compiles, and that is the change this phase
  really makes.** Every compile path in the tree reads the disk today:
  `app/src/preview.rs:Preview::compile` calls `project/src/document.rs:render`,
  which calls `project/src/document.rs:render_with`, which opens with
  `std::fs::read_to_string`. This phase splits that — the markdown string
  becomes a parameter and the disk read moves out to the caller — and `Preview`
  gains the text it last compiled. **`core` needs nothing**:
  `core/src/lib.rs:md_to_pdf` already takes a `&str`, which is the same claim
  Phase 1 checked and the reason this phase is not a rewrite either. The image
  list `app/src/preview.rs:Session::classifier` feeds to
  `app/src/watch.rs:classify` follows the buffer, for the same reason
  everything else does: the buffer is the document now. (Those two were
  `Session::filter` and `is_relevant` when this phase was drafted and reviewed;
  the pointers are corrected here because the implementation renamed them, which
  §6.1 allows in the section the phase itself touches.)

  Save writes the buffer to the open document's path, from a `File` menu item
  at `CmdOrCtrl+S` and a button beside the two the header carries.
  `app/src/main.rs:menu` reserved that accelerator in Phase 3 and says so, so
  this phase spends it rather than choosing it.

  **The buffer lives in Rust, beside the state the loop already writes.** The
  pane sends its text on each change through a command of its own — one more
  beside Phase 3's four — and `Preview` holds it, along with the text as it
  stood at the last open or save, which OQ-5's rule needs. Keystrokes therefore
  cross the IPC boundary and the debounce is Rust's, which is what lets gate (1)
  test it at all; a debounce in the page would be logic reachable only by
  clicking, which §2 refuses.

  The traffic the other way follows Phase 3's precedent rather than inventing
  one: the replacement text an external change is taken as, and the divergence
  report a refused one produces, both reach the page the way the status does —
  through a command answering a payload-less signal, with every word chosen in
  Rust. **A divergence is not `stale`**, because nothing failed to compile, and
  whether it joins `app/src/preview.rs:Status` or sits beside it is an
  implementation choice the gate does not turn on: gate (3) asserts the rule's
  own return.

  **While the pane owns the document, its own path stops triggering a recompile
  directly and starts triggering OQ-5's rule**, per §2's decision, and that is
  what makes a save produce no second compile. **The path stays in the filter**
  — dropped from it, an event would never reach the rule — and the figures keep
  triggering a recompile directly. The directory watch is unchanged.
  `app/src/watch.rs:start` carries one filter and one callback today, so this
  phase is where the document's events and the figures' events learn to reach
  different code. Nothing suppresses a self-write, because §2 records that the
  rule's first outcome is the self-write case and that suppressing one by timing
  would be racy.

  The external-change rule is OQ-5's resolution, recorded in §2 as three
  outcomes over three strings: the file equal to the buffer does nothing, the
  file differing under a clean buffer is taken and recompiled, and the file
  differing under a dirty one is refused and reported.

  **The typing debounce is its own constant, not `app/src/watch.rs:DEBOUNCE`.**
  That one is 100 ms measured against FSEvents' batching, which is not what this
  gates. **This one is measured too**, by the method §2 used for the compile
  timings and Phase 2 used for its own interval: time twenty compiles of
  `samples/article.md` and twenty of `samples/press-release.md` through the
  pane's own path — in process, with no spawn, unlike §2's published figures —
  and state the medians beside the constant, as `DEBOUNCE`'s doc comment states
  its own.

  Following the author's cursor is **not in this phase**. OQ-7 carries it and
  records why it is a phase of its own rather than a rider on this one.
- **Exit gate:** **Every case is a test, and none is read by eye.** §2 caps the
  by-eye list at one item and Phases 1 and 2 spent it; there is also no
  JavaScript test harness in this repository, and OQ-2's `withGlobalTauri`
  decision — no bundler, no npm toolchain, no `package.json` — is what keeps it
  that way. So the logic goes in plain Rust functions and the page renders,
  exactly as Phase 3 did. The cost, recorded rather than hidden: typing in the
  pane itself is exercised by nothing, as Phase 1's Open path and Phase 3's
  export path are.

  (1) A compile of text that is not on disk: the pane's string compiles, and the
  file beside it need never have held that text. Two touches inside the debounce
  window produce one compile and two outside produce two, over the shape
  `app/src/watch.rs:Debounce` already provides — time as a parameter, so the
  case needs no clock and no filesystem and cannot flake.

  (2) Save writes the buffer to the document's path, and the watch loop then
  compiles **no** second time, counted through the seam
  `app/src/preview.rs:counted` already provides, in a scratch directory under
  `std::env::temp_dir()` for the reason Phase 2 gives. **A figure changed in
  that same directory still compiles**, and that half is what proves the filter
  narrowed rather than stopped — an implementer who drops the watch entirely
  passes the first half and fails this one.

  (3) The external-change rule, at the plain-function level, **one case per
  outcome, so three**: a document rewritten with text equal to the buffer does
  nothing at all, because that is the app's own save arriving back; a document
  rewritten under a **clean** buffer is taken and recompiled, which is Phase 2's
  shipped loop and the case an unconditional refusal would have broken; and a
  document rewritten under a **dirty** buffer leaves the buffer, the compile and
  the preview untouched and reports the divergence. An implementer who tests
  only the third ships a pane that stops redrawing on an external save.

  (4) A document opened, edited, saved and reopened round-trips **byte for byte
  against the buffer at save**, not against the original, which an edit has
  already made unequal. Both halves are asserted: the file the save wrote equals
  the string the pane held, and reopening yields that same string. The hazard it
  is aimed at is a text pane normalising CRLF to LF, or dropping a trailing
  newline.

  (5) `cargo test --workspace` still passes and `core/src` and `cli/src` are
  untouched — §2's falsifiable claim, at the phase with the strongest pull in
  the spec toward a `core` edit, which is what OQ-7 exists to hold back.
- **Close-out:** Update `rules/desktop.md` against the code, **raising its
  `max_lines` again in the same pass** — its body sits at 206 against a cap of
  210. **Three of its claims stop being true as written and are corrected rather
  than appended to**: that the compile reads the document from disk; that the
  export writes "the file `md2pdf` writes, byte for byte, for the same
  document", which now holds only while the buffer and the file agree; and that
  the app "recompiles on every save", which now holds for an external save only
  while the buffer is clean. Phase 3's recorded limit on "stale" widens with
  them — that window was the debounce plus the compile, and an unsaved buffer
  has no bound at all. The README's app section gains the text pane and the
  save, says that the PDF follows the pane rather than the file, and qualifies
  its "**Save the file and the page redraws**" with the one case where it no
  longer does. One push.

### Phase 5 — an app you can install
*Produces the observable: yes — the same PDF, from an app launched from the
Applications folder rather than from a build command.*

- **Scope:** A macOS bundle — an `.app` and a `.dmg` to carry it — and the one
  piece of Rust that a bundle makes reachable and a build command does not: the
  document association for `.md`, and the code that answers it.

  **The configuration is `app/tauri.conf.json`, and its `bundle.active` is
  `false` today**, which is the key the whole phase turns on. It becomes `true`,
  `bundle.targets` names `app` and `dmg`, and `cargo tauri build` is the one
  documented command. The two obvious commands disagree under the current value
  and that costs a build to discover, so it is recorded here in OQ-2's idiom:
  with `active` false, `cargo tauri build` skips bundling while the standalone
  `cargo tauri bundle` bundles anyway. `identifier` is already
  `dev.md2pdf.desktop` and does not change.

  **`bundle.fileAssociations` is the association**, and it emits
  `CFBundleDocumentTypes` into `Info.plist`: `ext` maps to
  `CFBundleTypeExtensions`, `name` to `CFBundleTypeName`, `role` to
  `CFBundleTypeRole`, `rank` to `LSHandlerRank`. It emits no
  `LSItemContentTypes` unless asked, and modern LaunchServices prefers a UTI, so
  if the extension alone does not take, the key is `contentTypes` with
  `net.daringfireball.markdown`.

  **Spell it `contentTypes` and not `content-types`**, which cost a build to
  learn and is recorded so it costs no more. `tauri-utils` declares the field as
  `content_types` with `#[serde(alias = "content-types")]`, so the hyphenated
  spelling reads correctly — but the CLI never gets that far. It validates the
  file against the **generated JSON Schema** first, a serde alias does not appear
  in a schema, and `deny_unknown_fields` becomes `additionalProperties: false`
  there, so `cargo tauri` 2.10.1 stops with `Additional properties are not
  allowed ('content-types' was unexpected)`. The camel-case spelling passes and
  emits `LSItemContentTypes`. That key exists in the generation the installed
  CLI parses with, which is not a given: **`tauri-cli` pins at 2.10.1 here**, as
  OQ-2's idiom says to pin, and it parses this file with `tauri-utils` 2.8.3
  while `generate_context!` uses 2.9.3. `FileAssociation` is
  `deny_unknown_fields` in both, so a key that exists only in the newer
  generation is rejected by the CLI that is installed.

  **The association only launches the app; it hands the process nothing.** That
  is the work this phase adds to `app/src/main.rs:main`, which ends
  `.run(tauri::generate_context!())` today and surfaces no run events at all.
  It becomes `.build(tauri::generate_context!())?.run(|handle, event| …)`, and
  the event is `tauri::RunEvent::Opened { urls }` — macOS-only, fed by tao's
  `application:openURLs:`. **A bundled app is handed its document by that event
  and not in `argv`**, so nothing here reads `std::env::args`.

  Two details of that payload, in the idiom this section already uses for the
  keys that cost a build. The URLs are `file://`, and the path comes from
  `Url::to_file_path` and not from `url::Url::path`, which leaves a space
  percent-encoded — a document named `my doc.md` arrives as `my%20doc.md` and
  opens as nothing. `tauri` re-exports `Url`, so this adds no dependency to a
  crate that pins every one it has. And `urls` is a `Vec`, because Finder
  delivers a multiple selection as one event: **the app takes the first and
  ignores the rest**, which is Phase 1's "one file at a time" rather than a new
  decision.

  A cold launch reaches the process for a reason worth stating, because the
  obvious guess is wrong: tao's `AppState::open_urls` calls
  `handle_nonuser_event`, which **drops** an event when no callback is set
  rather than queueing it — the queue in that file is a different path, reached
  by `queue_event`, which this does not use. What saves the cold case is
  ordering. Tao installs the callback before `NSApp.run()`, so AppKit cannot
  deliver `application:openURLs:` before there is somewhere for it to go.

  **The open reaches the page rather than bypassing it, and the page's own
  `clear()` is why.** The draft of this phase said the page needed no change at
  all, and that was wrong in exactly the case gate (2) tests.
  `app/src/preview.rs:Session::open` rebuilds the preview from
  `Preview::default()`, so `revision` and `reloaded` restart at 0 for every
  document, while the page's `drawnRevision` and `takenReload` are reset only in
  `app/dist/index.html:clear()` — which the dialog path calls before it invokes
  and a path straight into Rust never reaches. Open a second document that way
  and Rust returns to `revision 1`, `reloaded 1`, which the page already holds
  from the first document: both panes keep showing the old one under a new
  title. The collision is exact rather than racy.

  So the run event **emits to the window the way the menu items do** — the
  idiom `app/src/main.rs` already uses for `OPEN`, `SAVE` and `EXPORT`, and the
  page already listens with `core:default`'s own `core:event:allow-listen`, so
  no capability is added. `app/src/main.rs:open_document` keeps its signature,
  keeps being `async`, and is not refactored, which also keeps Phase 1's
  recorded reason for that `async` — the compile stays on the runtime's pool
  rather than on the thread that draws the window.

  **The signal carries no payload and the page invokes for the path**, which is
  `RENDERED`'s own shape one command over, and it is what removes the launch
  race rather than betting on it. The run event stores the path in a managed
  slot and emits an `opened` signal, named beside `OPEN`, `SAVE`, `EXPORT` and
  `RENDERED`; the page takes that slot through a command of its own — a ninth,
  `pending_open`, returning the path or nothing — at startup beside its existing
  `refresh()`, and again on every signal; and the take clears the slot. A
  cold open that arrived before the page's listener existed is then collected by
  the startup take, a warm one by the listener, and whichever runs second gets
  nothing and does nothing — so the document cannot open twice. `open_document`
  is invoked with the path exactly as the dialog invokes it, after the same
  `clear()`, which is what keeps one open path in the page and the counters
  honest.

  What makes that sound is an ordering in `app/dist/index.html` that is
  load-bearing and does not look it: the script registers its `listen` calls and
  *then* calls `refresh()` as its last statement, so the take at startup goes
  after the listener rather than before it. **The limit it accepts, recorded
  rather than fixed**: `listen` completes over IPC, so an event landing between
  the startup take and the listener's actual registration would sit in the slot
  until the next signal. The source ordering makes that window practically
  unreachable, and the cost if it is ever reached is a document that opens late
  rather than one that opens wrong.

  **Opening a second document from Finder does what opening one from the dialog
  does today**: it replaces the buffer, and unsaved edits in the pane are lost.
  That is not a new decision and this phase does not make one — §2's
  external-change rule offers "open the file again to take it" as the way out of
  a divergence, and that way out works only because reopening replaces. Saying
  so here stops an implementer inventing a prompt for a permission this app's
  capability file does not carry.

  **The icon is the placeholder already in the tree, and this phase designs
  none.** `bundle.icon` stays `["icons/icon.png"]`, and the bundler synthesises
  `md2pdf.icns` from that lone 512×512 PNG — one `ic09` entry, 19,582 bytes,
  measured on a probe bundle. The Dock upscales it, which is what a placeholder
  should look like.

  **`cargo tauri icon` is deliberately not run**, and an earlier draft of this
  paragraph said it was. It writes 52 files across eight subdirectories,
  including iOS, Android and Windows assets that §1.1 puts out of scope, and its
  own `icons/icon.icns` — 12 entries, 74,735 bytes — is never read while
  `bundle.icon` names a PNG, so the command would change nothing about the
  `.app`. New artwork is a later job, and `rules/desktop.md`'s claim that "Phase
  5 owns the real icon" is corrected rather than met.

  **A bundle gets its own identity for privacy consent, and the watch loop
  depends on one.** Under `cargo tauri dev` the process inherits the terminal's
  grants; as `dev.md2pdf.desktop` it does not, and `app/src/watch.rs:start`
  watches a whole directory recursively. A document under `~/Documents`,
  `~/Desktop` or `~/Downloads` can therefore compile once through the open panel
  and then stop redrawing, which is the silent-failure class §2 already records
  for canonicalization, reached by a different route. The gate covers it.

  **Signing and notarisation are `bundle.macOS.signingIdentity` and
  `hardenedRuntime`, and neither can run here.** Measured on this machine on
  2026-08-11: `security find-identity -v -p codesigning` reports `0 valid
  identities found`, and `xcrun notarytool` holds no stored credentials. So the
  unsigned branch is the one that runs, and **"names the gap" means three
  concrete places** rather than a gesture: a sentence in the README's Install
  section, a line in `rules/desktop.md`, and OQ-8, which carries what an
  unsigned bundle cannot do.
- **Exit gate:** (1) **The bundle is self-contained and correctly described**,
  checked by shell over the built `.app` with no window involved.
  `otool -L Contents/MacOS/md2pdf-app` names only `/usr/lib` and
  `/System/Library` — no path under the build tree, under `~/.cargo`, or under a
  package manager's prefix. **The binary keeps the crate's name**: `productName`
  renames the `.app` and not what is inside it, so `CFBundleExecutable` is
  `md2pdf-app` while the bundle is `md2pdf.app`.
  `Contents/Info.plist` carries `CFBundleIdentifier`
  `dev.md2pdf.desktop` and a `CFBundleDocumentTypes` entry whose
  `CFBundleTypeExtensions` holds `md`. `Contents/Resources/` holds
  `md2pdf.icns` and **nothing else** — which is one assertion doing two jobs,
  since it is both the icon branch the scope chose and the absence of any font
  file.

  That last one is the fonts claim in the only form packaging can falsify, and
  the draft of this phase had it wrong. `core/src/lib.rs` embeds all five faces
  with `include_bytes!` and the Typst world exposes those alone, so "the fonts
  ship inside the binary" is a compile-time fact that no launch tests and no
  bundle can break. What a bundle *can* do is grow a `Resources/` font that
  somebody added on the theory that it was needed — so the case asserts the
  absence, and this phase adds nothing to `bundle.resources`.

  `codesign -dv` and `spctl -a -t exec` are run and their output is **recorded
  rather than asserted**: the unsigned branch fails `spctl` by design, and a
  gate that asserted a pass would be keyed to credentials this phase has already
  said it does not have.

  (2) **Read by eye once, at the window**, in one session on this machine, with
  the `.app` in `/Applications`, and three observations in it.

  **First**, launched from Finder, it opens `samples/article.md` **through its
  own Open dialog** and draws the page. That is the bundle running away from
  `cargo`, and it deliberately does not go through the association, so a failure
  here is the bundle and a failure below is LaunchServices.

  **Second**, a `.md` double-clicked in Finder launches it on that document from
  cold, and a second `.md` opened the same way while it is already running
  switches to that document — the case the counters above break, so it is the
  half that must not be skipped. **The observation names a step it cannot skip
  either:** the emitted entry ranks `LSHandlerRank` as `Default`, so any machine
  with an editor already registered for `.md` keeps that editor. Set this app as
  the handler first, through Finder's Get Info → Open With → Change All. A
  ranking that loses to an installed editor is not a broken association, and
  `rank: "Owner"` is the wrong fix for it.

  **Third**, a document under `~/Documents`, edited and saved in another editor,
  redraws the page — the consent check the scope names. **Its precondition is
  the first launch of this identity**, because consent is sticky and an operator
  who already granted it, or who holds Full Disk Access, sees a redraw and
  learns nothing. What the case is watching for is the negative: consent
  refused, the open panel still handing over the file, the page compiling once,
  and the watch then silently never firing again.

  **This phase takes a second by-eye item, and that is a departure §2 has to be
  argued past rather than waved past.** §2 keeps the list to one and Phases 1 and
  2 spent it; Phases 3 and 4 took none, each paying for it by leaving a user path
  exercised by nothing. The argument is that the artifact here exists only
  outside the harness: no Rust test can launch a `.app`, and the claim is not
  "the right pixels reached the glass" but "the bundle runs at all away from
  `cargo`", which is the entire subject of the phase. The rule's spirit is kept
  by pushing everything checkable into (1) and (3) and holding the by-eye part to
  one session.

  (3) **The build is one command** — `cargo tauri build`, documented in the
  README's Install section — and it produces `target/release/bundle/macos/`
  holding `md2pdf.app` and `target/release/bundle/dmg/` holding a `.dmg` named
  for the version and the architecture. The gate names those two paths so a
  second person has something to look for rather than a claim to believe.

  (4) `cargo test --workspace` still passes, and `core/src` and `cli/src` are
  untouched — §2's falsifiable claim, at the phase that rewrites the app's entry
  point and is the first to change how the binary starts.
- **Close-out:** Update `rules/desktop.md` against the code, **raising its
  `max_lines` again in the same pass** — its body sits at 303 against a cap of
  307, which is four lines and does not hold a bundle, an association, a Finder
  open and a signing gap. **Four of its claims stop being true and are corrected
  rather than appended to**: that "there is no installable bundle: that is Phase
  5"; that "Phase 5 owns the real icon", which this phase declines; and both
  places it counts the commands — it "registers eight" and "Each of the eight
  commands is a wrapper over a plain function" — which the ninth command and the
  `opened` signal falsify together. The
  README's Install section gains the bundle command beside the `cargo build`
  it documents today, and the app section's closing sentence — "the window is
  still built from source; an installable `.app` comes later" — is corrected.
  One push.

### Phase 6 — the page the author is on
*Produces the observable: yes — the same PDF, opened at the page the author is
editing rather than at page 1.*

Appended 2026-08-15, after Phase 5 shipped, per the methodology's §6.1: the
preview pane is this spec's subject, and OQ-7 reserved this item by name as "a
phase to append if the answer is yes."

- **Scope:** The pane opens on the page the caret is in. **The anchor is a
  heading**, and everything below follows from that choice rather than from the
  feature.

  **Why a heading, and not the cursor.** The general answer is a map from
  markdown offset to generated-Typst offset, fed to `typst-ide`'s own
  editor-sync function; §2's rejected shape below records why that is a later
  phase. What survives cheaply is an ordinal correspondence that already holds:
  **the Nth heading in the markdown is the Nth heading in the compiled
  document**, so nothing has to be mapped and — the load-bearing half —
  **nothing new is written into the generated Typst source**. An anchor the
  emitter *emits*, a `#metadata` marker before each block or a label per
  paragraph, would rewrite all 17 shipped golden files.

  **A draft of this paragraph called that an invariant every phase has held, and
  it is not one** — `mpdf-001`'s look phase moved thirteen goldens on their
  second line, gaining `date: none`, and said so in its own commit message. The
  distinction that survives is sharper than the false claim: those goldens moved
  because **what the document compiles to** changed, which is the thing a golden
  file exists to pin. An anchor marker moves all 17 for a reason that has nothing
  to do with what the document says, and this phase's own gate (5) can hold "no
  shipped golden file changes" only because it emits nothing. Headings are
  already in the output; that is the whole reason they are the anchor.

  **`core` gains one function, and this is the phase that crosses §2's
  falsifiable claim.** That claim is "`core` gains nothing and changes nothing",
  checked as a diff by all five shipped phases, and it is crossed here rather
  than slipped past. The argument for letting it: the claim was about whether
  *building the app* forced a rewrite of a library written for a CLI, and five
  phases answered no. An additive export that leaves every existing signature
  alone is not that rewrite — but it is the first thing to cross the line, so
  the round should say whether the line moved or the claim was always narrower
  than its wording. **`cli/src/main.rs` keeps calling `md_to_pdf` and is
  untouched**, which is how that stays checkable.

  The shape:

  ```rust
  pub struct Anchor { pub line: usize, pub page: usize }
  pub struct Rendered { pub pdf: Vec<u8>, pub anchors: Vec<Anchor> }
  pub fn md_to_pdf_with_anchors(md: &str, assets: &[Asset]) -> Result<Rendered>
  ```

  **`md_to_pdf` becomes a wrapper over it** rather than a second path —
  `md_to_pdf_with_anchors(md, assets).map(|r| r.pdf)` — for the reason
  `core/src/emit.rs:options` gives for one options builder: two paths over the
  same input that could disagree eventually do.

  **Where each half comes from.** The line: `core/src/emit.rs:Walk` gains a
  `headings: Vec<usize>`, pushed at the `Tag::Heading` arm from
  `line_of(md, range.start)` — the range `core/src/emit.rs:emit` already walks
  with through `into_offset_iter()`, and the one every error in that file
  already reports. The page: `core/src/lib.rs:md_to_pdf` already builds the
  `PagedDocument` that `typst_pdf::pdf` consumes and then drops it. Measured
  against the Typst 0.15.1 that `core/Cargo.toml` pins — `PagedDocument::
  introspector` answers `query(&HeadingElem::ELEM.select())` with the headings in
  document order, and `position(location)` returns a
  `PagedPosition { page: NonZeroUsize, point: Point }`. Two mechanical details,
  recorded so they cost no build: `Selector::Elem` takes
  `(Element, Option<SmallVec<…>>)` rather than a type, which is why the idiom is
  `Element::select`; and two traits have to be in scope where nothing at the call
  site looks like it needs them — `typst::introspection::Introspector` for
  `query`, and `typst::foundations::NativeElement` for the `ELEM` const — while
  `position`, being inherent, needs neither.

  **So the page comes from a value the function already holds, and no dependency
  is added — but that second half holds only while the type stays unnamed.**
  `typst` re-exports `typst-library`, `typst-syntax` and `typst-utils`, and not
  `typst-layout`, so `PagedDocument` and `PagedIntrospector` are unnameable from
  `core` today. Method calls on the value `typst::compile` infers are fine; a
  helper written `fn anchors(doc: &PagedDocument, …)` is not, and would force
  `typst-layout` into a workspace that pins every dependency it has. **The
  extraction therefore stays inline in `md_to_pdf_with_anchors`**, which is a
  constraint on the implementation rather than a preference about it.

  **The zip is by ordinal, and it is guarded rather than trusted.** Two facts
  make the correspondence hold today and one keeps it honest tomorrow. Measured:
  neither `core/assets/template.typ` nor `core/assets/press-release.typ` emits a
  `heading` element of its own — both set the title with `text(size: …, weight:
  "bold", title)` — so no bundled look contributes a heading the walk never saw.
  And a heading inside a footnote definition is walked by
  `core/src/emit.rs:collect_definitions`, whose `Walk` is discarded and whose
  content is spliced in at the *reference*, so its line would name the wrong
  place.

  **If the two counts differ, the function returns no anchors at all** and the
  pane behaves exactly as it does today, which makes a third look that set its
  title as a heading fail visibly rather than silently mis-scroll.

  **What the guard does not buy, stated because a draft of this overstated it:**
  a count check catches one extra or one missing, not one of each, which is the
  shape a footnote heading plus a heading that never materialises would produce
  together. And the failure it guards is a **mis-scroll, not a wrong document** —
  weaker than the class `mpdf-001` §2 refuses, since no byte of the PDF is
  affected. The guard is worth its line for the common case and is not claimed to
  be exhaustive.

  **The app carries it and decides nothing.**
  `project/src/document.rs:render_with` calls the new function and
  `project/src/document.rs:Render` gains the anchors beside `pdf`;
  `app/src/preview.rs:Preview` holds them with the bytes it already holds; and
  `app/src/preview.rs:Status` — already `Serialize`, and already fetched by
  `app/dist/index.html:refresh` immediately before it draws — carries them to
  the page. **No new Tauri command**, because that fetch is already on the path
  that draws.

  The page's own work is inside `app/dist/index.html:draw`: the caret's line is
  `text.value.slice(0, text.selectionStart).split('\n').length`, the target is
  the last anchor whose `line` is at or below it, and the fragment goes on the
  **fresh blob URL `draw` already mints on every compile**. `#page=N` on a *new*
  blob URL is the operation Phase 2's round confirmed and OQ-6 records; nothing
  here reuses a URL, which is the case that does not work.

  **The pane follows only a redraw that did not replace the text, and this rule
  is the phase rather than a detail of it.** Round 1 found that without it the
  feature breaks two shipped gates on its first keystroke. `app/dist/index.html:
  refresh` assigns `text.value = await invoke('document_text')` whenever
  `state.reloaded !== takenReload`, and **assigning `value` moves a textarea's
  caret to the end of the control** — normative WHATWG behaviour, confirmed in a
  browser during that round. `refresh` then falls through to `draw` in the same
  pass, so the formula above would read the *last* line of the document and open
  `samples/article.md` on page 3. That contradicts Phase 1's shipped gate case
  (1), "Opening `samples/article.md` draws its first page", and §1's usage
  sketch; it fires again on Phase 2's external-change reload over a clean buffer
  and on Phase 5's Finder open.

  The signal is already on the page and needs nothing new: the pass that
  replaced the text is exactly the pass that must not follow. `refresh` captures
  whether it took a reload **before** it updates `takenReload`, and hands `draw`
  a target of `none` on that pass — so an open, an external reload and a Finder
  launch all draw page 1 exactly as they do today, and only a redraw following
  the author's own edit carries a fragment. **An open is not a cursor
  movement**, which is the whole of the reasoning.

  **The rule is "took no reload", not "the author typed", and round 2 found one
  case where those differ**: an external *figure* change recompiles without
  replacing the text, so it carries a fragment though no keystroke caused it.
  That is left as it falls rather than special-cased. The caret is still where
  the author put it, the page it names is still the page they were working on,
  and adding a second suppression would be guessing at an intent the app cannot
  see — which is the same reasoning that keeps the display arm position-blind in
  `mpdf-004`. The mechanism sentence is the specification; the slogan is prose.

  **Counting newlines is not parsing markdown**, and the distinction is the
  point rather than pedantry: the page owns no dialect knowledge and must not
  start owning any. It also happens to be the one quantity the two sides agree
  on, since `selectionStart` is a UTF-16 offset where a Rust line is derived
  from bytes.

  **What it costs, named here so the round can reject it rather than discover
  it.** The precision is the document's heading density: a caret above the first
  heading gets page 1, and a section that runs ten pages puts the author at its
  top and no closer. And it follows the *author*, not the reader — an author who
  scrolls the pane to page 5 while the caret sits on page 3 is returned to page
  3 by the next compile. OQ-6's staleness objection does not reach that, because
  the caret lives in the app's own pane, but it is a behaviour to judge in use
  rather than an obvious win.

  **The shape not taken (decision, recorded).** `typst-ide::jump_from_cursor`
  maps a cursor in Typst source to a page *and* a point, which is what an editor
  sync actually wants. It is rejected here on two counts, neither of them size
  alone. The caret is in markdown against a **generated** source, so it needs a
  map the emitter does not build — and building one is not "record two offsets
  per event": `core/src/emit.rs:step` writes into a buffer stack, and
  `core/src/emit.rs:prefixed` re-indents a list item's or a block quote's buffer
  when it closes, invalidating every output offset recorded inside it after the
  fact. And `typst-ide` is not in `Cargo.lock`, so it is a new dependency in a
  workspace that pins every one it has. **It stays available**: if heading
  granularity proves too coarse in use, that is the phase which follows, and
  what it needs is the source map rather than a different anchor.
- **Exit gate:** (1) A document whose headings sit on known lines produces
  anchors naming exactly those lines, in order, with non-decreasing pages — a
  `core` test, since this is where a wrong answer originates. (2)
  `samples/article.md`, which is three pages, produces an anchor whose page is
  greater than 1 for its last heading. **That is the case that proves the
  feature rather than the plumbing**: a gate met only by one-page documents
  would pass on an implementation that always answered 1. (3) A document with no
  headings produces no anchors, and one whose caret sits above the first heading
  resolves to page 1 — the two shapes the lookup has to handle without a special
  case in the page. (4) **The count guard returns no anchors**, tested at both
  levels. The zip is its own function over the two collections — the walked lines
  and the queried positions — so the mismatch needs no contrived document; and
  the mismatch **is** reachable from markdown, which a draft of this gate left as
  homework and round 1 answered: `[^1]: # A heading in a note` emits
  `#footnote[= A heading in a note]`, a heading `collect_definitions` walked into
  a discarded `Walk` and the document walk never counted. That document is the
  second half of this case, and it is a real one rather than a constructed one.
  (5) `md_to_pdf`
  returns what it returned before: `cargo test --workspace` passes, **no shipped
  golden file changes**, and `cli/src` is untouched, which is §2's falsifiable
  claim checked as a diff on the half of it this phase does not cross. (6) **The
  observable, by eye, because no test reaches it**: open `samples/article.md` in
  the app, put the caret in a section that falls on a later page, edit, and the
  pane redraws on that page instead of page 1. OQ-6 was resolved in use on this
  same sample, which is the precedent for judging this the same way. (7) **The
  three shipped paths that must still open on page 1**, which gate (6) cannot
  reach because it instructs the operator to move the caret first: opening
  `samples/article.md` draws its first page, an external save over a clean buffer
  redraws on page 1, and a Finder open of the same file draws its first page —
  the last of which **takes Phase 5's gate (2) precondition with it**, since the
  emitted `LSHandlerRank` is `Default` and any machine with an editor already
  registered for `.md` keeps that editor; set this app as the handler through
  Get Info → Open With → Change All first, or the case observes the wrong
  program. **Phase 1's gate case (1) is one of the three and it is named here
  rather than left to `cargo test`**, because the caret rule above is the only
  thing keeping it true and a regression in it is invisible on any one-page
  document.

  **This phase reads two cases by eye rather than §2's one, and takes the
  departure deliberately** — the precedent is Phase 5, which argued its own. (6)
  is the observable and (7) is the regression that no test reaches, and they are
  the same window in the same sitting: there is no JS harness, for the reason
  Phase 4 recorded, so a rule that must hold *in the page* has nowhere else to be
  checked. Every other case in this phase is an ordinary test.
- **Close-out:** `rules/desktop.md` gains the anchor path — the new `core` call,
  what `Status` now carries, and what `draw` does with it — and
  `rules/pipeline.md` gains the new export beside `md_to_pdf`. **Expect to raise
  both caps in the same pass**: `desktop.md` sits at 390 against 394 and
  `pipeline.md` at 338 against 340, so neither has room for a paragraph.

  **Two paragraphs of §2 get a dated `CORRECTED` note each**, per §6.1's remedy
  for shipped prose that is now misleading — a note beside the text, original
  kept, because this spec is `accepted` and append-only and rewriting either
  paragraph would rewrite history. The first is the falsifiable claim, "`core`
  gains nothing and changes nothing", if the round lets the crossing stand. The
  second is the one round 1 found and a draft of this close-out missed: §2's
  "**A re-render therefore returns the reader to the first page**", which is the
  measurement the pane's whole design rests on and which this phase makes false
  for the author's own edits. **The same sentence is repeated as a comment in
  `app/dist/index.html:draw`**, which the implementation touches anyway, so it is
  corrected there in the same pass. The README's app section gains one sentence.
  One push.

### Phase 7 — the page fits the pane it is given
*Produces the observable: **no** — the PDF is byte-for-byte the one Typst
already compiled. The argument for building it anyway is below.*

Appended 2026-08-25, after Phase 6 shipped, per §6.1 step 2: the preview pane is
this spec's subject, which is the same ground Phase 6 took and for the same
reason. Nothing here is about multi-file documents; a document of one file gets
every line of it.

**Why a phase that produces no observable.** §1 made the observable stop being a
file you open and start being *a page you watch*. A page drawn at whatever scale
WebKit last chose, half of it past the right edge of the pane, is not being
watched — it is the same artifact and not the same document to a reader. The
phase changes no byte of the PDF and changes whether the PDF can be read at the
width the reader gave it.

- **Scope:** The page is held at the width of the pane, through a change and
  after it.

  **The page opens fitted.** `view=FitH` is the PDF open parameter for
  fit-to-width and rides the fragment beside Phase 6's `page=N`, both read at
  load. A page opened at the author's own page and at a width they must then set
  by hand is half an answer.

  **WebKit reads it once, and that is the fact the rest follows from.**
  Measured in use on this machine: the view keeps the scale it computed at load
  and does not reflow when the frame around it resizes. No script reaches inside
  a native PDF view to ask it to — the pane's whole design, since Phase 1, is
  that the view is WebKit's and not this project's. OQ-9 carries what that
  costs beyond this phase.

  **So a width that is changing is answered by scaling the frame, not by drawing
  it again.** The frame keeps the pixel width its page was fitted to, and a
  transform maps it onto the width the pane now has: scale by `s` and the page
  inside is `s` times as wide, which is fit-to-width by construction rather than
  by arithmetic anyone has to trust. It composites, so it holds every frame of a
  drag. **The reader keeps their place, because nothing reloaded.** The frame is
  laid out `h / s` tall so that it is exactly `h` after scaling, or the page's
  viewport would leave a band under it.

  **And a width that has settled is answered by drawing it again.** A scaled
  page is a page rendered for a different width, and far enough from `1` the
  type visibly softens — reported in use, which is how the split between the two
  halves was found. A fresh object URL at the settled width is fitted by the
  loader and rendered sharp. It fires on `pointerup` and, through one 200ms
  timer, on a window resize: **a drag ends on an event and a window resize does
  not**, and the timer is what gives the second one an ending. Skipped when the
  width did not move, so a window resized by its height alone re-fits without
  redrawing.

  **A redraw lands on the caret's page, and this phase does not introduce that
  rule — Phase 6 did.** WebKit leaks nothing about where the reader was, so a
  fresh blob can only *set* a place, never restore one, and Phase 6 answered
  that with the author's caret. What is new is that a **reader** now meets it: a
  reader on page 12 who drags the divider is put back on the caret's page. The
  redraw is deliberately at rest rather than during the drag so that the gesture
  itself never moves them.

  **The pane's geometry is observed, not inferred from the events believed to
  change it.** A `ResizeObserver` on the preview column, not a list of
  listeners. This is stated as a rule because **two bugs in one session came from
  the other approach**, and both had the same shape — a control added to the
  window changed a geometry that something else had already measured. The
  divider's grab point read `clientX`, which is measured from the window, and
  matched the pane's own width right up until the section panel sat to the left
  of it. The scaled frame held an explicit pixel width and kept it while the
  panel and the line gutter each took width out of the column beside it. Neither
  was a bug in the code that broke; both were bugs in the assumption that the
  causes of a resize can be enumerated.

- **Rejected:** *redrawing on every pointermove.* It reloads the frame, which
  cannot be done sixty times a second and could not restore the reader's place
  if it could. *Not redrawing at all, and letting the next compile re-mint.* True
  that in an app which recompiles when typing stops the soft state is usually
  transient, and false for a reader who never types — measured, and the reason
  the settled redraw exists.

- **Exit gate:** **This phase's behaviour lives entirely in
  `app/dist/index.html`, which no test in this repository reaches**, and saying
  so is part of the gate rather than an excuse for not having one. The suite's
  contribution is that `cargo test --workspace` still passes and that the page's
  script parses. The behaviour itself is a named manual check, run on a master
  and on a single-file document: open a document and confirm the page arrives
  fitted; drag the divider and confirm the page stays fitted through the drag
  and sharpens when the hand comes off; toggle every control in the header and
  confirm the page follows each one; resize the window by its height alone and
  confirm the page does not jump. **The absence of a reachable test here is the
  phase's own finding**, and OQ-10 below is where it goes.

- **Close-out:** `rules/desktop.md` is at 497 of its declared 500 body lines and
  cannot hold this. The rule is split rather than uncapped — `rules/desktop.md`
  keeps the crate, the commands, the file I/O and the watch, and a new
  `rules/desktop-panes.md` takes the two panes and their geometry, with its own
  `sources` and `covers`. Raising the cap defers the same decision at a file
  that is already at the length its cap was chosen to prevent. The README's app
  section is untouched: nothing here changes what the app is for. One push.

### Phase 8 — the text pane shows its lines
*Produces the observable: **no** — nothing here reaches the PDF at all.*

Appended 2026-08-25, per §6.1 step 2: the text pane is this spec's subject and
Phase 4 is the phase that made it, whose "a plain textarea and nothing more"
this phase is careful not to overturn.

**Why a phase that produces no observable.** The app's errors name lines. A line
number the author cannot see is a message that names a place they then have to
count to. The CLI prints the line into a terminal that numbers nothing, but its
author has the file open in an editor that does; this pane *is* the editor, and
had no numbers of its own. (`web/index.html` is a third front end with the same
gap and no such excuse — out of scope here, and `mpdf-006`'s to close.)

- **Scope:** All of it is in **`app/dist/index.html`**. A `Lines` control in the
  header; off, the pane is exactly Phase 4's textarea; on, it gains a gutter
  beside the text and marks the caret's line **twice** — the row's number in the
  gutter, and a band behind the line itself.

  **The textarea stays the editor**, and that is the decision the rest depends
  on. A second editor would fork every seam that assumes a `<textarea>` — the
  buffer sent to `edit`, the reload that replaces `value`, `caretPage`'s
  `selectionStart`, the disabled state, and the divider's geometry — and this
  repository's tests reach none of them. The gutter is drawn beside the pane and
  changes nothing about it.

  **A row is as tall as its line renders, not one line-height.** A textarea
  soft-wraps and will not say where, so a gutter that gave every number one
  line-height would drift further out of true with every wrapped paragraph until
  the numbers meant nothing. The heights are measured off a hidden mirror: the
  same text, the same font, laid out at the same content width, one element per
  logical line. **What the browser did to the mirror is what it did to the
  textarea.** **An empty logical line is mirrored as a zero-width space**: an
  empty line still occupies one and an empty element does not, and markdown is
  mostly blank lines. Without it the error **accumulates** — the rows are a
  running sum over the measured heights, so every blank line above a row
  shifts it by one line more.

  Rebuilt when the text or the width changed and skipped when neither did.
  **The width-change rebuild rides `settle`'s 200 ms timer**, not a
  `pointermove` and not the `pointerup` itself — the measurement is a layout,
  and a layout per frame for numbers nobody reads mid-drag is waste. That hook
  is why `mpdf-009` Phase 1 keeps `settle` whole when it removes the rest of
  what that timer once served.

  **An emptied pane loses its band as well as its rows.** The path that clears
  the document rebuilds the gutter and returns early, and the two other things
  that move the mark both need a focused, enabled textarea — which a cleared
  pane is not. Round 1 found the shipped code leaving the previous document's
  band painted across an empty one until something opened; the early return
  clears the mark on its way out.

  **The gutter does not scroll; it follows.** It sits in a box that does not
  scroll itself and its `scrollTop` is driven from the textarea's, on the
  textarea's own `scroll` event and again whenever the rows are rebuilt.
  Without it the numbers part company with their lines the moment a document is
  taller than the pane, which is every document. **The band needs none of
  this** — `background-attachment: local` scrolls it with the text — and that
  contrast is the reason the two are built differently.

  **The caret's line is counted the way `caretPage` counts it**, off
  `selectionStart`. A second way of finding that line would be a second thing
  that can disagree with the page Phase 6 opens the frame on, and the
  disagreement would be invisible until it was not.

  **The band behind that line is the textarea's own background** — one colour,
  sized and placed from the measured row, with `background-attachment: local`,
  which is what scrolls it with the text instead of pinning it to the border
  box, and **`background-repeat: no-repeat`, without which the one-row gradient
  tiles down the whole pane**. Drawing it as an element would mean wrapping the
  textarea, making it transparent and layering over it — and the divider's
  geometry reads the textarea's own box, so the wrapper would move it.

- **Rejected:** *a code editor component.* CodeMirror 6 needs a bundler, which
  is what `withGlobalTauri` exists to avoid, and it would overturn Phase 4's
  recorded "no highlighting, no autocomplete, no formatting commands" for a
  dialect small enough that highlighting earns much less here than in LaTeX.

- **Exit gate:** **Every clause here is checked by eye, and that is a departure
  this phase argues rather than borrows.** §2's rule is that the app's logic
  lives where a test can reach it, and all of this lives in
  `app/dist/index.html`, which nothing in this repository reads —
  OQ-2's `withGlobalTauri` bought one Cargo build and no node toolchain, and
  this is the bill. OQ-10 carries the general problem. What the suite
  contributes is that `cargo test --workspace` still passes, no `.rs` file
  being touched.

  With `Lines` on, against `samples/showcase/showcase.md`:

  1. **Narrow the pane until a paragraph wraps**, then type into it: the
     numbers stay against their lines. The narrowing is the point — the
     showcase's longest line is 82 characters, so at a wide enough window
     nothing wraps and the clause would pass without testing anything.
  2. **Scroll the pane**: the numbers stay against their lines. Nothing else in
     this gate can see the gutter's scroll-follow, and a document taller than
     the pane is every document.
  3. **Drag the divider**, which rewraps the text: the numbers are against
     their lines when it rests, and the gutter is *not* rebuilt on every
     pointermove — the rows change once, not per frame.
  4. **A document with blank lines between paragraphs** numbers correctly to
     the last line, which is the zero-width-space rule and fails by one row per
     blank line without it.
  5. Move the caret by arrow, click and drag: **both** marks follow — the
     gutter's row and the band.
  6. Toggle `Lines` off: the pane is Phase 4's textarea again, band and all.
  7. **Close the document with `Lines` on**: the gutter empties and the band
     goes with it. Round 1's find, and it was a live defect rather than a
     hypothetical one.

- **Close-out:** **`rules/desktop-panes.md`** — **verified against the code and
  regenerated where it disagrees**, not written afresh: its `## The gutter`
  section and its `covers` already name this, the rule having been written from
  the same prototype. The verb matters because the code and the rule are both
  already on `main`, and "gains the gutter" would read as an instruction to
  duplicate a section that exists. Not `rules/desktop.md`, which no longer
  documents a pane at all and whose `covers` would not admit one; the draft of
  this close-out said otherwise and round 1 caught it.

  **Its own push, and not Phase 7's.** The draft said "one push, with Phase 7";
  `mpdf-009` is `accepted` and its Phase 1 cuts Phase 7 on shipping, and §7's
  gate forbids implementing a phase whose `cut` is set — so a joint push cannot
  happen, and nothing in this phase's reconciliation may depend on Phase 7's.

  `README.md`'s app section names the window's controls, so it gains the
  `Lines` toggle in one sentence — a visible control the reader will otherwise
  meet undocumented.

### Phase 9 — what checks the front end
*Produces the observable: **no**, and the argument is OQ-10's.* Nothing here
reaches the PDF. What it reaches is the file that decides where the reader
lands, how much of a document the pane holds, and what the page reads off Rust
— 752 lines of code inside a 2,566-line file, whose **only checking mechanism is
a person at a console**. Eight defects have shipped or nearly shipped in it;
seven were found by eye or by review, one of them the day this was written. A
phase that produces no observable is worth its place when it is the first thing
that can tell the observable has broken.

Appended 2026-08-27, per §6.1 step 2: OQ-10 raised this subject twice, from
Phase 7 and from Phase 8, and this spec owns it.

- **Scope:** **`app/dist/index.html`** (annotations only), **`app/tsconfig.json`**,
  **`app/types/pdfjs/`** (vendored declarations), a mirror script,
  **`app/src/preview.rs`** (a test function in the `#[cfg(test)] mod tests` it
  already carries, and nothing else),
  **`app/Cargo.toml`** (one dev-dependency), and a CI workflow. **No shipped
  behaviour changes: no `.rs` file's runtime path is touched and no line of the
  front end's code moves** — only comments, and a test module that does not
  exist outside `cfg(test)`.

  **The measurement comes first, because it chooses the settings.** Under the
  exact method below — TypeScript **5.9.3**, `app/tsconfig.json`, the vendored
  declarations — `tsc` over the shipped file reports **243 errors with
  `strictNullChecks` and `noImplicitAny` on, and 41 with them off**, and **not
  one of the 243 is a defect**. They are annotation gaps: 112 `getElementById`
  results that are nullable, 78 implicit `any` (35 parameters and 43 variables),
  and the rest the page's own expando properties. **A check whose first run
  reports 243 non-bugs is a check nobody runs**, which is why the settings are a
  decision with an argument rather than a default.

  **The version is pinned and the settings live in `app/tsconfig.json`, not in
  flags.** A bare `bunx tsc` resolves to whatever is current — 7.x today, whose
  modern defaults happen to give the same 243, while 5.9.3 given no
  `target`/`module`/`lib` gives 274 and different diagnostics. Everything else in
  this crate is pinned on a stated policy (`app/Cargo.toml`: "Every version is
  pinned"), and an unpinned checker makes the gate drift on someone else's
  release schedule.

  **So the loose settings, and the claim is that they lose nothing this project
  has been bitten by.** All three classes that have cost something still fail
  with both flags off, each verified on its own against the shipped file:

  | class | code | the real instance |
  |---|---|---|
  | block-scoped use before declaration | `TS2448` | `mpdf-009` Phase 3, caught by reading during the build |
  | a method the type does not have | `TS2339` | `doc?.destroy()` — `PDFDocumentProxy` has none, and optional chaining swallows it |
  | a field the page reads and Rust does not send | `TS2551`/`TS2339` | OQ-10's own sharpest edge |

  **The middle row is conditional, and the condition is part of the build.**
  `doc` is `let doc = null`, so with `strictNullChecks` off it infers `any` and
  `doc?.destroy()` raises nothing however good the declarations are — **measured,
  not assumed**. It fires only once `doc` and `loading` carry
  `@type {import('pdfjs-dist').PDFDocumentProxy | null}` and its loading-task
  counterpart, which costs two further annotation gaps to clear. An implementer
  who writes the annotations to satisfy the gate rather than the gate to check
  the annotations gets a check that passes for the wrong reason; the clause below
  is written to make that visible.

  **The declarations are vendored from `pdfjs-dist` 6.2.108 and are not
  hand-written.** A hand-written shim for a minified third party is the drift
  hazard this phase solves carefully for `Status` and would be reintroducing one
  file over — and it cannot work anyway: **TypeScript ignores `declare module`
  for a *relative* specifier**, so the `./pdfjs/pdf.min.mjs` import cannot be
  shimmed at all. The `types/` tree from the same tarball as the two vendored
  `.mjs` files, at the same pinned version, with the same Apache-2.0 LICENSE
  already travelling, is the faithful answer.

  **They live at `app/types/pdfjs/` and must not live under `app/dist/`.**
  `generate_context!` walks `frontendDist` recursively with no allowlist, so a
  directory placed there is embedded in the shipped binary — 824 KB of
  declarations no runtime reads. `app/dist/pdfjs/` continues to hold exactly the
  two `.mjs` files it holds today. **Only one of those two is imported as a
  module**; `pdf.worker.min.mjs` is reached through `new URL(…, import.meta.url)`,
  a string `tsc` never resolves.

  **The mirror does two things, and both are stated because a generator with an
  unstated rule is a generator nobody can reproduce.** It replaces every line
  outside `<script type="module">` with an empty one, and it rewrites the single
  relative `pdfjs` specifier to the bare name `pdfjs-dist`, which `paths`
  resolves and a relative specifier cannot be given types for. Both are
  line-preserving, so the mirror is the same length as the HTML and every error
  cites a real `app/dist/index.html` line. **Measured: 2,566 lines each, line
  1,737 identical.** It is generated outside `app/dist/` — inside it, `pdfjs/`
  resolves relatively and the count goes from 41 into the thousands — and never
  committed.

  **The file does not split, and the reason is narrower than the draft claimed.**
  Moving the script to `dist/app.js` would *not* make `frontendDist` a build
  output: `app/dist/pdfjs/` is already two committed static modules the page
  imports, and `rules/desktop.md` says so. The reason that survives is that **the
  mirror is required anyway** for the specifier rewrite, so a split buys nothing
  and costs the `sources` of `rules/desktop.md`, `rules/desktop-panes.md` and
  `rules/desktop-geometry.md`.

  **The annotations are the work.** The page wrapper's `logical`, `natural`,
  `view` and `number`; `gen` on a canvas; `__pane` and `__TAURI__` on `window`;
  the DOM subtypes `getElementById` cannot know; the nullable timers `tsc` infers
  as `null` from their initialiser; `doc` and `loading` as above; the two
  `AnnotationLayer` call sites, whose vendored declarations require fields
  pdf.js tolerates the absence of at runtime; one `new Promise()` that needs a
  JSDoc hint; and **`Status` and `Anchor`, which are the point**. They sit in one
  block at the top rather than scattered above functions that already carry a
  paragraph of argument — this file's comments are arguments and JSDoc is
  annotation, and interleaving them would cost the arguments their shape.

  **The Rust half is what stops the typedef being a lie**, and it is a test
  function in the `#[cfg(test)] mod tests` that `app/src/preview.rs` already
  carries — 45 tests run there today. It cannot be
  `app/tests/`: the `app` package declares only `[[bin]]`, so there is no lib
  target for an integration test to link, and `main.rs`'s `mod preview` is
  private — the `core/tests/page_examples_test.rs` precedent does not transfer,
  because `core` has a `[lib]`. A unit test in the binary's own module runs under
  `cargo test` and reaches `Status` directly. It serializes a `Status` holding
  one `Anchor` and compares the JSON keys of both against the field lists the
  typedefs declare, `include_str!`ing the front end the way that precedent does
  read a file. `serde_json` is a dev-dependency and already in `Cargo.lock` via
  `tauri`, so it adds no crate.

  **Where the type check runs, and where it must not.** **Not `cargo test`** —
  bun is not a prerequisite of this workspace, and making the Rust suite depend
  on one would charge OQ-2's price to everyone who builds the app in order to
  check a file the suite does not otherwise touch. It runs in CI, in a second
  workflow beside `pages.yml`, which builds only `web/` and must stay that way.
  **The Rust half does run in `cargo test`**, costing nothing.

  **What this does not reach, named here rather than discovered later.** Of the
  eight defects this file has produced, a type check catches **one**. The seven
  it misses are `ResizeObserver` feedback through a box the callback resized, an
  `IntersectionObserver`'s delivery racing an animation frame, a forced pass
  dropped rather than re-armed, a stale `deliveryMs`, a settle timer cancelling
  the render that was about to set the fit, a counter advanced for a render that
  never drew, and an early return leaving a caret band on an empty pane. Every
  one is behaviour, and no type system sees any of them. **This phase does not
  answer OQ-10's wide half and must not be read as answering it.**

- **Exit gate:**

  1. `tsc` over the mirror reports **zero** errors, at the pinned version and the
     committed `app/tsconfig.json`.
  2. **Each of the three classes fails on purpose, one at a time.** A read of
     `fitMode` above its declaration; a `.destroy()` on the document proxy; a
     `state.sectons`. Each is reported, at an `app/dist/index.html` line number
     that is the real one. **A check that has never failed is not known to
     work** — and the middle one is the clause that catches an implementer who
     annotated `doc` as `any` to reach clause 1, because it cannot fire if they
     did.
  3. The mirror is the same line count as the HTML, and a line chosen from the
     middle of the prose reads identically in both.
  4. `cargo test --workspace` passes, and **the new test fails when a field is
     renamed in Rust and the typedef is not** — demonstrated for `Status` *and*
     for `Anchor`, which needs a `Status` holding one to reach at all.
  5. **No behaviour changed**: `mpdf-009` Phase 3's gate re-runs to the same
     numbers, and `app/dist/` still holds exactly the files it holds today.
  6. CI runs clause 1 on a push touching `app/dist/index.html`, `app/tsconfig.json`
     or `app/types/**`, and does not run the wasm build.

- **Close-out:** **`rules/desktop.md`** — its `## The crate` section states the
  committed file count and the exact dependency list, and this phase moves both;
  it also declares `app/dist/index.html` among its sources.
  **`rules/desktop-panes.md`** gains what checks this file and what that check
  does not reach — it is the rule whose subject is "the one file the front end
  is". `rules/desktop-geometry.md` declares the same source but documents only
  geometry, which does not move: **named and excused rather than silently
  skipped**. **OQ-10 takes a dated note recording its narrow half answered and
  its wide half open**, rather than a strike-through: the geometry, the fit, the
  observer lifecycles and the reader's place are all still checked by a person,
  which is what the question asked about.

  **`README.md`: none needed** — its app section documents behaviours a reader
  meets, and this changes none. **`CLAUDE.md`: none needed.** One push.

### Phase 10 — the editor is named Letur
*Produces the observable: **no**, and the argument is that this phase changes
what the app is called and nothing about what it makes.* The PDF is byte-identical
across it and the gate below says so. What it buys is a name for the thing that is
not the converter. **`md2pdf` names an engine** — the library, the command, the
dialect, this repository — and it has been serving double duty as the name of a
window that is an editor. The two have become separable products: one is a command
you run over a file and are done with, the other is an application you keep open
all day. A phase that produces no observable earns its place here because **the
name is the one part of an application its user says out loud**, and because
nothing else in this corpus would record why the window stopped sharing the
engine's.

Appended 2026-08-29, per §6.1 step 2: the app's identity is this spec's subject,
and its packaging has been since Phase 5.

There is a second reason to do it now rather than later. **After an open, the
window title is the document's own file name** (`app/src/document.rs:title`), which
is right — the author is editing `method.md`, not "the app" — but it means the
product name is on screen only until the first `⌘O` and nowhere afterwards. **A
footer bar carrying the name is the intended next phase and is not yet written**;
this one is its prerequisite either way, because a brand cell must not say a name
the bundle does not carry.

- **Scope:** **`app/tauri.conf.json`** (`productName`, `identifier`, the window's
  launch `title`), **`app/Cargo.toml`** (`[package] name`, `[[bin]] name`,
  `description`), **`app/src/main.rs`** (the module doc, and the submenu title in
  `app/src/main.rs:menu`), **`app/src/document.rs`** (one string:
  `app/src/document.rs:scratch_dir`'s temp-directory prefix, which is inside
  `#[cfg(test)]`), **`app/dist/index.html`** (the `<title>`, and nothing else in
  that file), **`README.md`**, and **`rules/desktop.md`** and
  **`rules/desktop-project.md`**. `Cargo.lock` changes too and is not edited by
  hand: cargo rewrites the `md2pdf-app` package entry on the first build.

  **No logic changes.** Every `.rs` edit is a string — a doc comment, a menu
  label, a test's scratch-directory prefix — and no function's body moves. That is
  a narrower claim than "no behaviour changes", which would be false; see the
  store, below.

  **`md2pdf` stays the engine's name, everywhere it already is one.** The `core`
  and `cli` packages, the `md2pdf` binary the CLI installs, every `md2pdf_core::`
  path in the app's own source, the dialect, and this repository keep it. The
  rename is exactly one package wide. **The CLI is the deliverable most of this
  corpus is about** and renaming it would rename the observable's producer, which
  nobody asked for and which every spec here cites by name.

  **The crate's directory stays `app/`.** Three `rules/` files declare their
  sources by path under it — `app/dist/index.html`, `app/src/preview.rs`,
  `app/Cargo.toml` — and four specs and their review records cite dozens more.
  Moving the directory would rewrite all of them to say nothing new, and
  `spec-lint`'s citation check would be the thing that found each one. **The
  package is named `letur`; the folder it lives in is just where the app is.**

  **The identifier becomes `dev.letur.desktop`, and the shape is a decision.**
  `dev.letur.app` was the obvious reading of the name and is refused: `tauri-cli`
  2.10.1 — the version this crate pins — warns *"The bundle identifier … ends with
  `.app`. This is not recommended because it conflicts with the application bundle
  extension on macOS"*, verbatim, on every bundle build. It is a `log::warn!` and
  would not fail the build, which is exactly why it would become a warning nobody
  reads. `.desktop` is what `dev.md2pdf.desktop` already used, so the convention is
  inherited rather than invented.

  **The identifier move has three costs, and only the first is cosmetic.**

  The first is LaunchServices: macOS keys the `.md` document association off the
  identifier — `bundle.fileAssociations` in the same file is otherwise untouched —
  and **keeps the old identifier registered for as long as an old bundle exists on
  disk**, so an author who installed the app before this phase sees both in "Open
  With" until they delete it.

  The second is the store. **`app/src/main.rs` resolves the app's data directory
  through `app.path().app_data_dir()`, which Tauri names from the identifier**, and
  `app/src/document.rs:store_file` puts `projects.json` in it. So
  `~/Library/Application Support/dev.md2pdf.desktop/projects.json` becomes
  `…/dev.letur.desktop/projects.json`, and **every project's remembered main file
  is orphaned** — `mpdf-010` Phase 1's one remembered fact — its scope's
  clause 4 — for every root the author has set one on.

  **It is not migrated, and that is the decision rather than an oversight.** What
  is lost is one string per project, and the app is not broken by losing it: with
  nothing remembered it falls back to the discovery rule `mpdf-010` §2 already
  specifies, which is the state a first launch is in — a case `read_store` is
  already written to treat as ordinary. A one-shot migration path is permanent code
  answering a one-time event on the machines of an app at version 0.1.0 that has
  never been distributed. The author re-picks a main in each project they had set
  one in, and **the old directory is left in place rather than deleted**, so
  anything it holds is recoverable by hand.

  **The third cost is consent, and this project has already been bitten by it
  once.** macOS keys TCC grants to the bundle identifier, so **`dev.letur.desktop`
  is a stranger to every grant `dev.md2pdf.desktop` was given**.
  `rules/desktop.md`'s `## The bundle` records what that costs here:
  `app/src/watch.rs:start` watches a whole directory recursively, so a document
  under `~/Documents`, `~/Desktop` or `~/Downloads` **can compile once through the
  open panel and then stop redrawing, silently** — the app looks like it is
  working and is not. Phase 5's gate case (2) third observation was written for
  exactly this and states its precondition as "the first launch of this identity",
  which **this phase re-creates for every installed copy**. That is not an
  argument for keeping the old identifier: consent is a prompt the author answers
  once, against a name they chose. It is an argument for re-running that
  observation, which clause 7 does — and it is named here because a redraw that
  stops is the one failure in this phase that would not look like one.

  **The binary is renamed with its package**, so the bundle becomes
  `Letur.app/Contents/MacOS/letur`. Phase 5 gated on `Contents/MacOS/md2pdf-app`
  inside `md2pdf.app` and made a point of the two names differing; that clause is
  now `letur` inside `Letur.app` and the gate below re-runs it under the new names.
  **Phase 5's text is not edited** — it is the record of what shipped then, per
  §6.1's first further rule.

  **Case is a decision rather than a typo.** `Letur` — capitalised — is the
  product: `productName`, the launch title, the README. `letur` is the package, the
  binary, and the identifier's last component but one. Finder shows the first;
  `cargo` and `otool` show the second.

  **The application menu's own title is not this phase's to set.** macOS takes it
  from the bundle, so the `SubmenuBuilder::new(app, "md2pdf")` string in
  `app/src/main.rs:menu` is not what the menu displays; it is renamed for the
  source's own consistency, and the gate below reads the menu off a built bundle
  rather than crediting that edit for it.

  **The name means something, and the meaning is the reason it was chosen.**
  Icelandic *letur* is type, typeface, lettering — what the engine turns the
  author's markdown into. It was checked for collisions before adoption: free on
  crates.io, npm and PyPI, no GitHub repository of the name, nothing of the name
  on the App Store, and `letur.app`, `letur.dev` and `letur.io` all unregistered.
  The known collisions are a village in Albacete and a Spanish food brand named
  after it, neither in software.

- **Exit gate:**

  1. `cargo test --workspace` passes, with the same test count as before the phase.
     **The PDF does not move**: `core`'s byte-comparison tests and the app's own
     export test are in that run and are the check.
  2. `cargo build --release -p letur` succeeds, and **the engine is untouched**:
     `cargo run -p md2pdf-cli -- samples/article.md` still writes
     `samples/article.pdf`, from a binary still called `md2pdf`.
  3. `cargo tauri build` produces `target/release/bundle/macos/Letur.app`, and
     `otool -L Letur.app/Contents/MacOS/letur` names only `/usr/lib` and
     `/System/Library`, which is Phase 5's clause re-run under the new names.
     **The build logs no bundle-identifier warning.**
  4. `plutil -p Letur.app/Contents/Info.plist` reports `CFBundleIdentifier` of
     `dev.letur.desktop`, `CFBundleName` of `Letur`, `CFBundleExecutable` of
     `letur`, and a `CFBundleDocumentTypes` entry for `md` with
     `net.daringfireball.markdown` — **the association survived the identifier
     change**, which nothing else in the build would report.
  5. **Read from that built bundle**, not from `cargo tauri dev`: a launch with no
     document titles the window `Letur` and the application menu reads `Letur`;
     after `⌘O` the title is the document's file name, unchanged from today.
  6. **The store relocates and the app survives it.** Opening a project whose main
     was remembered under the old identifier compiles the file the discovery rule
     picks, with no error in the window;
     `~/Library/Application Support/dev.letur.desktop/projects.json` appears once a
     main is set again, and the `dev.md2pdf.desktop` directory is still there,
     untouched.
  7. **Consent is re-granted, because the identity is new.** Phase 5's gate case
     (2) third observation, re-run under `dev.letur.desktop`: a document under
     `~/Documents`, edited and saved in another editor, redraws the page. Its
     precondition is met by construction — this *is* the first launch of this
     identity — and **a page that draws once through the open panel and then stops
     is the negative this clause exists to catch**, not a pass.
  8. `grep -rn "md2pdf-app\|md2pdf\.app" --include="*.rs" --include="*.toml"
     --include="*.json" --include="*.yml" --include="*.md" --include="Cargo.lock" .`
     — **both spellings, the hyphen and the dot, and `Cargo.lock` named explicitly
     because none of the other patterns match it** — returns hits in `specs/` only,
     which is history and does not move, and none in `rules/`, `README.md`, `app/`
     or `Cargo.lock`.

- **Close-out:** **`rules/desktop.md`** — it names `md2pdf-app` in its opening
  sentence, in `## The export` and in `## The bundle` (where it states the bundle
  is `md2pdf.app` and `CFBundleExecutable` is `md2pdf-app`), and it declares
  `app/Cargo.toml` among its sources, so `/sync-rules` reaches all of it — **except one literal**:
  `## The bundle` says `Contents/Resources/` holds `md2pdf.icns`, which the bundler
  derives from `productName` and which therefore becomes `Letur.icns`. No declared
  source states the bundler's naming rule, so that word is corrected by hand beside
  the regeneration, the same class of miss as `desktop-project.md` below. **`##
  The document association` is the section to read while doing this**: it is where
  the identifier's effect on `CFBundleDocumentTypes` is written down.

  **`rules/desktop-project.md` is corrected by hand, and cannot be regenerated
  into truth.** It states that `projects.json` lives under the directory Tauri's
  resolver gives `dev.md2pdf.desktop`, which this phase makes false — but its
  declared sources are `app/src/document.rs` and `app/src/preview.rs`, and the
  identifier string is in neither, so `/sync-rules` would leave the stale name
  standing. Correcting it is part of the phase, not of the tool.

  **`rules/desktop-panes.md` and `rules/desktop-geometry.md`: none needed** — both
  declare sources under `app/`, but neither names the package, the product, the
  bundle or the front end's `<title>`: verified by grep, and named and excused
  rather than silently skipped.

  **`README.md`**: two sections, not one. `## Install` states the bundle path
  `target/release/bundle/macos/md2pdf.app`, and `## The desktop app` carries the
  name and the `cargo run --release -p …` invocation. **`CLAUDE.md`: none needed**
  — its stanza names the observable and the `mpdf-` id prefix, and this phase
  changes neither; the repository and the engine keep their name. One push.

### Phase 11 — the footer bar
*Produces the observable: **no**, and the argument is that this phase changes what
the window says about itself and nothing about what it makes.* The PDF is
byte-identical across it — no Rust reaches the compile path at all — and clause 1
is the check. **What it buys is one fact, and the phase is careful not to claim
two.** The product name is on screen only until the first `⌘O`: after an open the
title is the document's own file name (`app/src/document.rs:title`), which is
right, and which leaves the application nameless for the rest of the session. A
phase that produces no observable earns its place here because a status bar is
where an application whose title belongs to the document keeps its own name.

An earlier draft of this paragraph claimed a second fact — that the file being
edited is named nowhere else — and **round 1 falsified it against the code**. It
is not repaired by rewording; it is withdrawn, and the cell it was arguing for is
kept on a different and smaller argument, below.

Appended 2026-08-29, per §6.1 step 2: the desktop app's chrome is this spec's
subject, and its window has been since Phase 1. **Strictly after Phase 10**, and
the dependency is not decorative: clause 2 asserts the brand cell against the
bundle's own `productName`, which a phase before the rename could not have passed.

- **Scope:** **`app/dist/index.html`** — a `<footer>` holding two cells,
  `#edited` and `#brand`, placed **after `</main>` and before the module
  `<script>`**, which is the position the gate reads. Stated exactly because
  `body`'s element children are `HEADER, MAIN, SCRIPT` today, so "last element of
  `body`" and "after `</main>`" name two different places and an implementer told
  only the second would fail a clause keyed to the first. The CSS for them; one element lookup beside the
  others; and **one line in `app/dist/index.html:report`**. Plus **one test in
  `app/src/preview.rs`**, which clause 2 describes.

  **No Rust in the window path, and that is a fact rather than a preference.**
  Both `edited` and `main` already ride `app/src/preview.rs:Status` — `mpdf-010`
  Phase 2 put `edited` beside `main`, which Phase 1 had added — so this phase
  adds no field, no command, no capability
  and no dependency. The front end is handed everything it needs today.

  **The cell is `Status::edited`, not `Status::main`.** They are equal at every
  open and free to differ from the first click on a row, which
  `rules/desktop-project.md` records as the pair it is. `main` is what compiles;
  `edited` is what the pane holds and what `⌘S` writes. **The bar names the file
  you are typing in.**

  > **CORRECTED 2026-08-30, by Phase 15.** The paragraph above is kept as it was
  > written and **one sentence of it is now false**: *"The bar names the file you
  > are typing in."* It names **what the pane is holding**, which from the first
  > click on an image row is a figure — a surface over the text that never moves
  > `edited` and must not, `edited` being the file a save writes and the one
  > `main.rs:set_edited` hands to `window.set_title`. `namePaneFile` is the cell's
  > single writer and `(figureInPane ?? editedPath)` is its value.
  > **The neighbouring sentence is untouched and stays true**: the cell is
  > `Status::edited` and not `Status::main`, and that contrast is exactly the one
  > Phase 15 keeps.

  **It therefore duplicates the window title, and that is a decision rather than
  an oversight.** `app/src/main.rs:set_edited` already ends in
  `window.set_title`, handed `document::title(session.preview().document())`;
  `app/src/preview.rs:document` returns `edited` and `app/src/document.rs:title`
  returns the bare `file_name()` — **so the title bar carries this exact string
  today**. Round 1 of the review established it, and the phase states it rather
  than letting an implementer discover the cell is a second copy.

  **What the duplication buys, which is the whole of the argument for the cell:**
  the title bar is native chrome outside the content area, macOS dims it when the
  window is not frontmost, and it sits above the header rather than beside the
  pane, so it is furthest from the pane's foot and nearest its head. The footer puts the string where the eye already
  is, in the app's own ink, at full contrast. **The phase does not claim the
  information is new** — a second, quieter placement of the same string is all it
  is, and if that is not worth 24px the cell is the part to cut, not the bar.

  **The root-relative path was the alternative and was weighed here, not
  overlooked**: it is precisely the thing the title bar *cannot* carry, so it
  would have made the cell carry something new. It was declined for length, after
  the prototype rendered both. That trade is recorded because it is the one a
  later reader is most likely to want to reverse.

  **The bare file name, not the root-relative path** — decided 2026-08-29 by
  looking, against a prototype that rendered four candidates at a forced-narrow
  width. Recorded because the decision went against the working note's own lean
  and against what the prototype recommended. The path under an ordinary ellipsis
  reads `sections/notes-and-sources....`, which **eats the file name — the one
  segment that identifies the file**; a left ellipsis (`direction: rtl`) keeps it,
  and was measured not to reorder parens, brackets, digits, `§` or accents across
  seven paths. The bare name was preferred anyway, for being shorter.

  **Its cost is recorded rather than hidden: bare names collide.** A project
  holding `sections/notes.md` and `drafts/notes.md` shows `notes.md` for either,
  and the footer cannot tell them apart. **The collision is already known in this
  codebase**: the comment above `app/dist/index.html:parts` says the panel marks
  the main "by name and not by position … two files of the same name in different
  folders must not both light up", and the panel answers it by carrying the
  root-relative path where this cell does not. The
  left-ellipsis material is measured and stays available if it ever bites.

  **Nothing marks that `edited` differs from `main`**, so the bar can name a file
  the page beside it did not come from. Considered for v1 and declined: the panel
  already carries the distinction, marking one row `main` and lighting the edited
  one. A dim on the cell, a marker word and a second cell for `main` were the
  three shapes weighed. **A phase that adds a bar is not the phase to invent a
  vocabulary for a distinction another pane already draws.**

  **The cell is its own element, and `report` composes nothing into the status
  string.** `app/dist/index.html:report` places words chosen in Rust — the four
  states and the compile time are worded there so tests can check them — and a
  file name folded into that string would put a page-side value inside a
  Rust-side sentence. The new line sits beside `parts(state)` and writes its own
  cell's `textContent`.

  **The bar takes 24px from `main`** — 23px and its rule, the page setting no
  global `box-sizing` — and the geometry is measured rather than assumed.
  **The sum must be read off `getBoundingClientRect().height`, not
  `offsetHeight`**, and that is a correctness point rather than a style one: the
  header's own height is **46.5px** at 13px/1.5, so `offsetHeight` rounds it to 47
  and a three-term `offsetHeight` sum overshoots `innerHeight` by one at some
  widths and not others. Every gate in `tests/gates/` so far reaches for
  `offsetHeight`, so the natural implementation of clause 4 **fails on correct
  code** unless this is said. In the prototype `header + main + footer` summed
  exactly to `innerHeight`, `#text` took the reduced height, and repeated resizes
  produced **no `ResizeObserver` error**. That is the class `mpdf-009` Phase 3
  found twenty-one of in a single run, which is why clause 5 re-checks it rather
  than trusting this paragraph.

  **`min-width: 0` on the cell and `flex: none` on the brand are load-bearing.**
  Without them a long name pushes the brand out of the bar. Measured in the
  prototype: with those two rules the footer stays **24px tall with the brand
  intact down to a 240px viewport**, the bare name never truncating.

  > **CORRECTED 2026-08-29, by Phase 12's round 1.** The paragraph above is kept as
  > it was written; **its attribution is wrong.** What holds the brand is that
  > `#edited` has a zero automatic minimum size, and `min-width: 0` and
  > `overflow: hidden` each supply that independently — so the two are redundant
  > with each other and **dropping either alone changes nothing**. The literals
  > are name-dependent, so the name is given: with `edited` =
  > `notes-and-sources-for-the-second-chapter-final-revision.md` (58 characters) at a
  > 240px viewport, `#brand` sits at x=202.98 and 25.02px wide with both declarations,
  > with `min-width: 0` alone, and with `overflow: hidden` alone, and is pushed to
  > x=317.45 — off the bar — only when **both** are gone. Identical in Chromium and
  > WebKit.
  > `flex: none` on `#brand` was not shown to matter at any width tested. The
  > *observation* stands — the footer does stay 24px with the brand intact to 240px —
  > only not for the reason given. Found because Phase 12 tried to key a gate
  > mutation to the claim and the mutation did nothing.

  **The header has no equivalent rule, and its behaviour below a measured width is
  the contrast this phase is designed against — not a defect it fixes.** The
  header is `flex-wrap: nowrap`, so it never wraps *as a row*; instead its items'
  own text wraps inside them and the bar grows taller. **The threshold is 627px,
  and it is derived rather than observed**: its seven visible children measure
  68 + 62 + 86 + 73 + 59 + 114 + 93 = 555px, plus six 8px gaps and 24px of
  padding. At 627px the header is 47px; at 620px it is 66px, and at 500px 81px — **read
  as `offsetHeight`**, the rects being 47.25, 66 and 80.5, and quoted that way
  here only because the whole numbers are what a reader sees.
  **This phase does not fix that** — it is shipped behaviour, and §6.1's first
  further rule keeps a phase from rewriting one. It is stated so a round does not
  read the footer's two rules as arbitrary, and clause 5 uses it as a control.

  **Not in this phase, named so they are not smuggled in.** A dark/light toggle
  is the obvious next cell and **is not promised here**: §1.1 parks theming, and
  its 2026-08-28 note re-affirmed that parking one day before this phase was
  appended. Adding one amends that bullet before it is a phase. The status line and
  the fit control stay in the header. No page number, no caret line or column, no
  word count. **Whether `Letur` should be quieter or brighter than the file name
  is unsettled** — both are `--quiet` and it looked right, but nobody chose it.

  **In the empty state the name is on screen twice**, the window title being
  `Letur` before the first open and the brand cell saying it too. It resolves at
  the first `⌘O`, which is the case Phase 10 argued from, and it is stated here
  because clause 4 puts exactly that state in front of the tester.

- **Exit gate:**

  1. `cargo test --workspace` passes with **one test more than before the phase** —
     clause 2's — and every other count unchanged. **The PDF does not move**, and the honest reason is
     that **no Rust reaches the compile path at all** rather than that a test
     would catch it: `core/tests/golden_test.rs` compares the emitted *Typst*
     byte for byte and its PDF assertions are `starts_with(b"%PDF")` smoke checks,
     so that suite pins the stage before the one this clause is about.
  2. **The brand cell cannot drift from the bundle.** A new test in
     `app/src/preview.rs`, in the idiom of
     `app/src/preview.rs:the_page_typedefs_name_exactly_the_fields_status_serializes`,
     `include_str!`s both `../dist/index.html` and `../tauri.conf.json` and asserts
     `#brand`'s text is exactly `productName`. Phase 10's own text says a brand
     cell must not say a name the bundle does not carry; **this clause is what
     makes that mechanical rather than a promise**, and it is the one thing here a
     later rename could falsify in silence.
  3. `bun app/typecheck.mjs` exits 0, as it does today — Phase 9's check, run over
     a file this phase edits. **Not part of `cargo test`**, for the reason
     `app/typecheck.mjs` states in its own header.
  4. **The window gate**, `tests/gates/mpdf-003-phase11.js`, pasted into the Web
     Inspector console of a `cargo tauri dev` window in the idiom `tests/gates/`
     already uses — **opened on a copy of `tests/fixtures/panel`**, which is how
     every gate there names its fixture and which holds the subfolder and the
     second markdown file the last two clauses need. Printing PASS or FAIL for
     each: **the footer is `main`'s next element sibling, and the last element
     before the module `<script>`** — not `body.lastElementChild`, which is that
     `<script>`; with a document open the left cell is **exactly the bare name of
     `edited` and contains no `/`**; the brand reads `Letur`; **the three
     `getBoundingClientRect().height` values sum to `innerHeight`**; the empty
     state leaves the cell empty and the brand standing; and **after a row click that makes `edited` differ from
     `main`, the cell names the clicked file rather than the one that compiles** —
     which is the behaviour the third decision above chose and the one a reader
     could most reasonably expect to be the other way.
  5. **No `ResizeObserver` error at any width, and the bar keeps its height.** In
     the same session the console is cleared, the pane is taken across at least
     three widths — one above 627px and two below it — and the count of those
     errors is zero while the footer stays 24px with its brand cell non-empty.
     **Run it with the fixture open, as clause 4 leaves it**: `#toggle` carries
     `hidden` until a document is open and `#status` is empty before one
     compiles, and without both the header is narrower than 627px demands and
     will not grow — a false negative on the control below, read as a pass.
     **This is the clause that would catch the phase disturbing geometry it does
     not own.** The 627px figure is the header's own derived threshold, above:
     **the header growing taller while the footer does not is the positive
     control** that the width really was narrow, so a run where the header never
     grows has not tested anything and is not a pass. **Take the widths on the
     pane, not on the window**: a window resize can be clamped or otherwise
     answered with a viewport wider than asked for, and an implementer who
     resizes and does not read `innerWidth` back has measured nothing. That is
     recorded because it cost this phase's own prototype a wrong literal — in
     Chromium, where the prototype ran, and **not a claim about this clause's own
     WKWebView**, where the clamp may not apply at all.

- **Close-out:** **`rules/desktop-panes.md`** — it declares `app/dist/index.html`
  among its sources and already owns "the status the page places and never
  composes", which is the rule the new line sits beside; the footer is a third
  region of that one file and belongs with the other two. **Its cap will need
  raising**: it stands at 405/420 and this adds a section, so the phase says so
  rather than discovering it, in the idiom `mpdf-010` Phase 4's close-out used.
  `rules/desktop.md` was the alternative and is the weaker one — it owns the
  window and the menu, but its sources reach `app/dist/index.html` only
  incidentally and it stands at 576/590. **`rules/desktop-geometry.md`,
  `rules/desktop.md` and `rules/desktop-project.md`: none needed** — the first
  covers the preview pane's own layout and neither of the others names the page's
  chrome; to be verified by grep at close-out rather than asserted here.
  **`README.md`**: `## The desktop app` gains one sentence — the bar names the file
  you are editing, which is not always the file that compiles. **`CLAUDE.md`: none
  needed.** One push.

### Phase 12 — the harness the page is driven by
*Produces the observable: **no**, and the argument is that it adds no Rust, changes
no executable line of the page — one CSS comment is corrected, below — and is a test
instrument rather than a feature.* The PDF is
byte-identical across it and clause 1 is the check. **What it buys is that the rig
every pane phase builds stops being thrown away.** It has been written from scratch
four times — `mpdf-009` Phase 3, `mpdf-009` Phase 5, this spec's Phase 11 prototype,
and Phase 11's own gate rehearsal — and each time the stub was re-guessed.

**The one worked example, stated precisely rather than at its most flattering.**
Phase 11's gate was committed (`ac69be4`) with a `typeof win.setSize === 'function'`
check that cannot see a capability denial, cost two window runs that printed a heading
and nothing else, and was corrected (`141ea85`) **before** the phase's `shipped` marker
(`9c6b03a`). So it did not ship broken; the loop caught it. What it cost was two runs
by a person at a window, and the cause was a throwaway stub that omitted `setSize`
where the real window *refuses* it — which a committed stub fixes once.

Appended 2026-08-29, per §6.1 step 2: OQ-10 is this spec's own question and the
desktop front end is its subject. **Strictly after Phase 11**, whose gate is the
worked example the checks are drawn from.

**The claim is narrower than OQ-10's wide half, and that is a decision made on a
measurement rather than a hedge.** OQ-10's note of the same day records it: the A/B
that justified the wide half — 0 `ResizeObserver` errors before `overflow-x: auto`, 21
after — **could not be re-established**, with the era's own gate, on the guilty
revision, at `devicePixelRatio` 2 and a 520px pane, in either engine, headed or
headless, with the guilty clause executing and passing. **So this phase does not claim
to reach the seven behaviour defects.** It claims what it can demonstrate, lists it,
and says plainly what it leaves to a person at a window.

**What consumes it, said plainly because the honest answer is thin.** Nothing
automated does. CI is not wired (below), the seven gates in `tests/gates/` are not
migrated, and no manual clause in a shipped gate is replaced. **`checks.mjs` is run by
a person** — before a change to `app/dist/index.html` is committed, and before a pane
phase's gate is written, which is the moment the rig has been rebuilt four times for.
That is the whole of the consumer story, and if it is not worth a node manifest, this
phase is the thing to cut rather than to shrink.

- **Scope:** a committed **`app/harness/`**, three files and a manifest.

  **`app/harness/stub.mjs`** — the `window.__TAURI__` the page is handed.
  **Its point is fidelity to what the app refuses, not only to what it answers.**
  `window.getCurrentWindow().setSize` is present and **rejects**, in the words
  `app/capabilities/default.json`'s `core:default` produces, that grant being the
  window getters and no setter. **A stub that omits what the real thing forbids tests
  the wrong half**, which is the Phase 11 finding this file exists to make permanent.

  **What it returns is specified, because several checks are keyed to it.**
  `invoke('status')` answers an `app/src/preview.rs:Status` built from
  **`tests/fixtures/panel`** — the fixture Phase 11's gate used, whose eleven rows,
  subfolders and second markdown file the panel and row-click checks need — with
  `main` `book.md`, `edited` settable, and the four states reachable so
  `app/dist/index.html:report` can be driven through each. `invoke('current_pdf')`
  answers **real compiled bytes**, produced at harness start by
  `cargo run -p md2pdf-cli` — the crate's binary is `md2pdf` — from the document in
  play, **with `-o` pointing into the scratch directory**. The flag is not optional
  here: `cli/src/main.rs:default_output` writes beside the input, `.gitignore` covers
  only `/samples/**/*.pdf`, and a PDF left in `tests/fixtures/` fails clause 4, because `pdf.js` is not stubbed and the pane must actually
  rasterise. `invoke('document_text')`, `invoke('set_edited')`, `invoke('edit')` and
  `invoke('pending_open')` answer as the app does; `dialog` and `event.listen` are
  present, the latter storing callbacks so a check can fire `rendered`.

  **`app/harness/serve.mjs`** — copies a page into a scratch directory, injects the
  stub **into `<head>`**, and serves it. Three things are decided here rather than
  left to the implementer:

  - **It copies rather than edits.** `app/typecheck.mjs` dies unless
    `app/dist/index.html` holds exactly one `<script type="module">` line and one
    `</script>` line, so a stub written into the real file breaks the check this
    repository already runs in CI.
  - **The stub goes in `<head>`, and the position is load-bearing.** The page reads
    `window['__TAURI__']` at module top level, so the stub must run first — and a
    `<script>` injected into `<body>` would sit between `</main>` and the module
    script, changing the very element order the first check asserts.
  - **It serves a named revision, not only the working tree**: `--rev <sha>` writes
    `git show <sha>:app/dist/index.html` and that revision's `app/dist/pdfjs/` into
    the scratch directory. Clause 5 cannot be run without this, and an A/B between two
    revisions is the one thing this rig has historically been used for.
  - **And a named document, because the revision axis is not the only one clause 5
    needs**: `--doc <path>` chooses what the stub opens, `tests/fixtures/panel` being
    the default and `tests/fixtures/long.md` — the 71-page document `long_document_test`
    pins — being what clause 5 requires. **It takes a directory or a file**, which is
    not looseness but the app's own project model: `mpdf-010`'s one level of climb
    resolves either into a root and a document.

  The scratch directory lives **outside `app/dist/`** — `generate_context!` walks
  `frontendDist` recursively into the shipped binary — and is gitignored, the
  precedent being `app/.mirror/`.

  **`app/harness/checks.mjs`** — the assertions.
  `bun app/harness/checks.mjs`, with `--webkit` for the other engine.

  **Chromium is the default, and the default decides little.** Every literal is
  forbidden below and clause 2 requires both engines to pass, so this is not a
  fidelity choice and is not dressed as one: the WebKit-is-nearer argument was tested
  and is false where it would matter — against the same page the header's rect reads
  **47.40625** in Playwright's WebKit, **46.75** in its Chromium and **47** in the
  window, and at the narrow widths WebKit agrees with Chromium (66, 80.5) and not with
  the window (79). Chromium is first because it is the engine every recorded run in
  `mpdf-009` used and the one a contributor most likely already has; WebKit is kept
  because a second engine catches what one cannot, not because it is truer.

  **From which follows the one rule every check obeys: assert a property, never a
  metric literal.** The sum is exact; the footer does not change height; the header
  grows below its own threshold; the cell holds the last path segment. **No check may
  encode 46.5, 46.75, 47, 66, 79, 80.5 or 627**, and `rules/desktop-geometry.md`
  carries why.

  **What the checks cover**, each a property: the page's element order, and that the
  footer is `main`'s next sibling and the last element before the module script; that
  the three boxes sum to `innerHeight` read as rects; that the footer keeps its height and its brand across a
  width sweep **that reaches a 240px viewport while `Status::edited` names a file whose
  bare name is at least 58 characters** — both conditions stated because neither is
  reachable from the default fixture, whose longest bare name is `missing.md`, and
  without them clause 3's second mutation falsifies nothing. **That name is therefore
  not one of the fixture's eleven entries, so the panel marks no edited row during the
  sweep** — which is why the sweep and the row-click check are two checks and must not
  be folded into one; that **`#status`'s text contains no value the
  page chose** — which is what "places and never composes" is assertable as, the
  sentence itself being composed in Rust from `state` and `time`; that the left cell is
  the last segment of `Status::edited` and follows a row click rather than
  `Status::main`; that `app/dist/index.html:parts` draws one row per entry with the
  folders derived; and that no uncaught error reaches the console through any of it.

  **`app/package.json` and `bun.lock`**, pinning `playwright`. **The price is OQ-2's
  and is paid deliberately rather than absorbed**: this repository gains a node
  manifest it has never had, and the browser binaries are a `playwright install` a
  contributor runs once. It sits under `app/` beside `typecheck.mjs` and
  `tsconfig.json` rather than at the root, because the workspace is Cargo's and nothing
  outside this crate reads it. `.gitignore` gains `node_modules` and the scratch
  directory.

  **Not in this phase, named so they are not smuggled in.** **CI is not wired, and the
  precedent points the other way** — `.github/workflows/typecheck.yml` already runs a
  bun script on pushes touching the page, so "not `cargo test`" is honoured either way
  and the reason is cost alone: a browser download per run is a different order of
  expense from `bunx tsc`, and nobody has measured it. **The seven gates in
  `tests/gates/` are not migrated**: they are records of runs already made, and
  rewriting a record is not what this buys. And **no check here replaces a manual
  clause in a shipped gate** — the window is still the only place the seven behaviour
  defects have ever been seen.

- **Exit gate:**

  1. `cargo test --workspace` passes **unchanged at 334 passed, 0 failed and 2 ignored
     across nine binaries**, no `.rs` file edited, so **the PDF does not move**.
  2. `bun app/harness/checks.mjs` exits 0, and `bun app/harness/checks.mjs --webkit`
     exits 0, **each printing the same clause count**. A clause that passes in one
     engine and not the other is a finding to record, not a number to relax.
  3. **The suite is falsified before it is trusted**, which is the clause that makes
     the rest mean anything. Against three deliberately broken copies of the page,
     **each mutation fails exactly the clause that owns it and no other**, in both
     engines:
     - the `<footer>` moved to after the module `<script>` — fails the element-order
       check alone;
     - **`min-width: 0` *and* `overflow: hidden` both dropped from `#edited`** — fails
       the brand-survives-a-width-sweep check alone;
     - `app/dist/index.html:report`'s cell line rewired to `state.main` — fails the
       row-click check alone.

     **The second mutation drops two declarations because dropping either alone
     changes nothing, and that is measured rather than assumed.** Each independently
     zeroes the flex item's automatic minimum size, so they are redundant with each
     other. **The literals are name-dependent, so the name is given**: with
     `edited` = `notes-and-sources-for-the-second-chapter-final-revision.md` (58
     characters) at a 240px viewport, `#brand` sits at x=202.98 and 25.02px wide with
     both declarations, with `min-width: 0` alone, and with `overflow: hidden` alone —
     and is pushed to x=317.45, off the bar, only when **both** are gone. Identical in
     Chromium and WebKit. A different name gives a different x and the same three-way
     result. **Phase 11's own claim that `min-width: 0` is
     load-bearing is corrected by this phase**, in the page's comment and in
     `rules/desktop-panes.md`; the correction is in scope precisely because a gate
     cannot be keyed to a mutation that does nothing.
  4. `bun app/typecheck.mjs` still exits 0, and **`git status` is clean after a full
     run** — the harness serves a copy and must leave `app/dist/index.html` untouched.
  5. **The A/B is re-run by a stated method, and what its answer means is decided in
     advance.** The run must complete and both counts be written into the phase's
     commit — a harness that cannot perform it fails this clause outright, `--rev` and
     `--doc` being scoped above for exactly this. **Completing it is necessary and not
     sufficient**: which of the three outcomes below lands decides whether the phase
     ships on this gate at all. The method, in full, because OQ-10's note records a run
     rather than a procedure: serve `e6c9602^` and `e6c9602` on two ports with
     `--rev`; open the 71-page `tests/fixtures/long.md` document; drive with
     `devicePixelRatio` 2 and a viewport that leaves `#pages` at `clientWidth` 520;
     paste `e6c9602:tests/gates/mpdf-009-phase5.js`, run `__gate.arm()` then
     `await __gate.long()`, and count window `error` events whose message names
     `ResizeObserver`; do it in both engines, headless and headed.

     **The three outcomes have stated dispositions, so the clause can direct the phase
     rather than merely report:**
     - **0 and 0** — this phase's stated limitation holds, OQ-10 keeps its behaviour
       half open, and the phase ships as scoped.
     - **0 before and non-zero after, or non-zero before and 0 after** — the harness
       reaches the class after all, this phase's central limitation is wrong, and **the
       scope is too small**: the phase does not ship on this gate. Its scope is
       rewritten to claim the wide half, which per §7 clears `reviewed` and takes a new
       round.
     - **any other pattern**, including non-zero on both — the A/B does not isolate the
       fix in this rig, which is a defect in the harness rather than a result about the
       page. It is recorded, and the phase ships as scoped with OQ-10 carrying it.

- **Close-out:** **`rules/desktop-panes.md`**, `## What checks it, and what that does
  not reach` — the section is exactly this phase's subject, and its closing sentence,
  that `tests/gates/mpdf-009-phase5.js` "pasted into a console, is still the only thing
  that does", is what changes. The seven-defect list stays and **gains the measured
  note** that the harness does not reach them either. **Its `## The footer` section is
  corrected** with clause 3's measurement. **Both its `sources:` and
  `rules/desktop.md`'s must gain the files their new claims are made from** —
  `app/harness/*` and `app/package.json` respectively — or the next `/sync-rules`
  regenerates the claims away, per §8.1. Caps: 457/475 and 587/605, both with room.
  **`rules/desktop-geometry.md`: none needed** — the property-not-literal rule is
  already there, which is what this phase builds on. **`README.md`: none needed**, and
  the reason is that it documents the app for the people who use it and has never
  carried the test surface — neither `app/typecheck.mjs` nor `tests/gates/` appears in
  it. **`CLAUDE.md`: none needed.** **Three of these landed during the review that produced this
  phase and are already in the tree**, so they arrive with the spec commit rather than
  the implementation: `app/dist/index.html`'s footer comment, which loses the false
  half of its `min-width: 0` claim — a comment, no rule and no behaviour — the same
  correction in `rules/desktop-panes.md`'s `## The footer`, and the dated `CORRECTED`
  note on Phase 11, per §6.1's first further rule. **OQ-10** takes a further dated note recording what shipped and
  what is still open. One push.

### Phase 13 — the appearance the author chooses

*Produces the observable: **no**, and the argument is that no line this phase adds
reaches the compile path.* The PDF is byte-identical across it and clause 1 is the
check — **`--paper` does not move, in any of the three states**, because the page
Typst compiles is white in either palette and `app/dist/index.html`'s own comment
has said so since `mpdf-009` Phase 5 (`9755682`) — **not since this spec's Phase 1**,
which is a slip round 1 caught; what Phase 1 wrote is the `:root` and
`@media (prefers-color-scheme: dark)` pair the restructure below rewrites. **What it buys is one choice**, and the phase is careful
not to claim a second: the window follows the system today and there is no way to
say otherwise, which is wrong for the author who writes at night on a machine set
to light, or reads a page on a bright desk with the system set to dark.

**It is a smaller page change than it looks and a larger Rust one.** The prototype
(`notes-ivan/letur_theme_toggle.md`, 2026-08-29, driven through `app/harness/`)
settled the whole page half: one restructure of the token block, one cell, one line
in `report`. What it could not reach is the half that decides whether the feature is
right — where the preference lives, and whether the **native title bar** follows it.

Appended 2026-08-29, per §6.1 step 2: the desktop app's chrome is this spec's
subject and its footer has been since Phase 11. **Strictly after Phase 11**, which
built the bar this cell sits in, **and after Phase 12**, whose harness is what the
page half was prototyped against and what clause 2 runs.

**§1.1's parked bullet is amended by this phase, and that is a precondition rather
than a consequence.** The amendment is above, dated, per §6.1's first further rule;
Phase 11 named it as the thing to do before a toggle could be a phase.

- **Scope:**

  **Where the preference lives — `app/src/document.rs`.** A **second file**,
  `settings.json`, beside `projects.json` under the directory Tauri's resolver
  gives `dev.letur.desktop`, with `settings_file`, `read_appearance` and
  `write_appearance` mirroring the three `store_file`/`read_override`/`write_override`
  already there. **A second file and not a second key, and the reason is checkable
  rather than aesthetic**: `projects.json` deserializes as
  `BTreeMap<String, String>` keyed by canonical root, and `document.rs:read_store`
  is `serde_json::from_str(&text).ok().unwrap_or_default()` — so reshaping that file
  into an object with a `theme` member beside the mains would make **every existing
  file malformed, and malformed means forgotten**. Every author's remembered main
  would be silently dropped by the upgrade. The existing rule survives unchanged and
  is inherited here: **a missing, unreadable or malformed settings file is
  `System` and never an error in the window**; a failed *write* is reported, the
  author having just asked for it.

  **The value — `app/src/preview.rs`.** `enum Appearance { System, Light, Dark }`,
  `#[serde(rename_all = "lowercase")]` as `State` is, carried on
  **`Status::appearance`**. **It rides the status rather than taking a command of its
  own, and the precedent is `mpdf-010`'s own**: `entries`, `main` and `edited` are not
  about the last compile either, and ride it because the status is already fetched on
  the path that draws. The page's `@typedef` block gains the field, so
  `preview.rs:the_page_typedefs_name_exactly_the_fields_status_serializes` holds the
  two declarations to each other exactly as it does the other eleven — **and that
  test's `declared.len() == 11` becomes 12**, which is the phase editing a literal the
  test's own doc comment warns against editing, done deliberately and named here so it
  is not done quietly. The same count is spelled in prose twice more, in that doc
  comment and in `app/dist/index.html`'s typedef preamble.

  **It is held on `Session`, beside `store`, and NOT on `Preview` — which is a
  correction round 1 made against the code.** `Session::open_at` rebuilds the preview
  whole: `*preview = Preview { root, main, edited, tree, ..Preview::default() }`, and
  both `Session::open` and `Session::set_main` route through it. A global preference on
  that struct would therefore reset to `System` on every `⌘O`, after which the footer
  glyph flips, the cycle position is lost and `settings.json` disagrees with the running
  window. `Preview` is per-document state and this is not.

  **So the `Status` is composed in two places, and the shape is given rather than left
  to the implementer.** `Preview::status()` keeps its signature — it has some thirty-five
  call sites, nearly all tests, and changing it would be a large diff for one field —
  and fills `appearance: Appearance::System`, with a comment saying a `Preview` does not
  know the appearance and `Session::status` is what fills it. A new
  **`Session::status()`** returns `Status { appearance: self.appearance, ..self.preview().status() }`,
  and `app/src/main.rs:status` calls that instead of reaching through `preview()`. One
  line each, and no test churn.

  **`Session::set_appearance` is where the write and the announce live**, for a reason
  the code forces: `on_render` is private to `preview.rs`, so a command that announced
  from `main.rs` would have to emit `RENDERED` itself and duplicate the one path this
  app already has. It takes the new value, writes the settings file, moves the field,
  and calls `(self.on_render)()`. **`Session` gains `settings: PathBuf` beside `store`**,
  handed in from `app/src/main.rs`'s `.setup(…)` closure exactly as `store` is, and for
  the same stated reason —
  so a test can pass a scratch path.

  **The command and the title bar — `app/src/main.rs`.** `set_appearance` **calls
  `Session::set_appearance`** — which is what writes the settings file, moves the field
  and announces, per the paragraph above — **and then** calls **`window.set_theme`**
  (`tauri` 2.11.5, `src/window/mod.rs`, `Window::set_theme`), whose `Option<Theme>`
  maps onto the three states exactly: `None` is *follow the system*. **From the page that call would
  reject** — `core:default` grants the window getters and no setter, which
  `rules/desktop.md` records and which cost `tests/gates/mpdf-003-phase11.js` two
  runs — **but from Rust capabilities do not apply**, which is the route
  `app/src/main.rs:set_edited` already takes to retitle the window. **No capability is added by this phase.**
  Without the call the native title bar stays light while the content goes dark, and
  that is the half no browser can show.

  **The split is stated because the looser reading has a failure mode nothing would
  catch**: a command that wrote the file itself and never announced would leave the
  title bar right, the settings file right, and the footer mark stale until the next
  compile.

  It **announces through `RENDERED`**, and that is a decision with a precedent
  rather than a shortcut: `set_edited` compiles nothing and announces the same way
  (`app/src/preview.rs:set_edited` calls `(self.on_render)()` before it re-arms the
  watch), `refresh` guards on
  `state.revision === drawnRevision` so nothing recompiles or redraws, and a second
  signal for one field would be a second path doing the job of the one this app
  already has.

  **At launch it is read in the same `setup` that resolves the store**, so the choice
  is on screen from the first frame rather than applied by the page's first `refresh()`.
  **The wording "before the window is shown" was corrected in round 1 and is not what
  Tauri does**: the runtime builds every `tauri.conf.json` window before it calls the
  user's `setup` hook — which is what lets `get_webview_window` reach it there at all —
  so the no-flash property comes from the whole of it happening inside one `Ready`
  callback, not from ordering against window creation. Clause 5 tests the observable, so
  nothing here is unimplementable; **if it fails, the named fallback is
  `"visible": false` in `tauri.conf.json` plus a `show()` after `set_theme`**, and that
  is a config change this scope would then have to grow to include.

  **The page — `app/dist/index.html`.** Four blocks where there are two: the
  unguarded light `:root`, the media query guarded `:root:not([data-theme='light'])`,
  `:root[data-theme='dark']`, and `:root[data-theme='light']`. **The dark palette is
  written twice and the duplication is the pattern**, a media query's condition not
  being shareable with an attribute selector; a toggle must win in *both* directions.
  **`color-scheme` follows all three ways and is not decoration** — it is what paints
  the `#fit` select, its native arrow and the scrollbars, measured in the prototype
  against the case a naive implementation gets wrong. **`system` removes the
  attribute rather than setting a third value**, so the absence is today's behaviour
  unchanged.

  **The cycle and the marks, stated here rather than left inside a check.** The order
  is **system → light → dark → system**, and the marks are `◐` system, `☀` light, `☾`
  dark. They measured stable and legible at 10px in both engines — 9.23, 9.23 and 9.22
  px, and the brand does not move as they swap — but **they are chosen, not defended**,
  and OQ-12 carries whether they should be inline SVG.

  The footer gains `#controls` — `margin-left: auto` **moving off `#brand` onto it**,
  so the shape is `notes-ivan/letur_footer.md`'s model: readouts left, icon group
  right, product name last — holding one `<button id="theme">`. `report` places
  `state.appearance` in the cell as it places `state.edited`, and the click
  `invoke`s `set_appearance`. **The page places and never decides**: the attribute
  moves when Rust answers, not when the button is pressed.

  **The harness — `app/harness/stub.mjs`, `serve.mjs` and `checks.mjs`.**
  `serve.mjs` is named because it is where the broken copies are built: `checks.mjs`
  holds only `OWNS`, the mutation-to-clause table, and `serve.mjs:MUTATIONS` holds the
  three string replacements themselves. The stub answers
  `set_appearance`, carries `appearance` in its `Status`, and **gains an invoke log
  on `window.__harness`** so a check can assert the click reached Rust rather than
  the DOM. `checks.mjs` gains three clauses and three mutations, below. **This is the
  first phase to treat `app/harness/` as a source it changes**, which is what
  Phase 12 was built to allow.

  **Not in this phase, named so they are not smuggled in.** No palette editor, no
  accent colour, no user stylesheet, and **nothing about the document** — the §1.1
  amendment above draws that line and this phase does not cross it. The glyphs are
  chosen but **not defended**, and **OQ-12 is what will force that** rather than a
  sentence here. No further footer cells.
  **The a11y question the bar's first interactive control raises takes an OQ of its
  own, OQ-11** — round 1 was right that `mpdf-009` OQ-3 is the wrong home, that one
  asking what a *canvas* costs a screen reader rather than what an unlabelled
  `contentinfo` landmark with a control in it does. The button carries `title` and
  `aria-label`, which is more than the bar had; the landmark is what stays open.

- **Exit gate:**

  1. `cargo test --workspace` passes at **338 passed, 0 failed and 2 ignored across
     nine binaries** — **the 334 still passing**, so the PDF does not move, plus four
     named here. **"Still passing" and not "untouched"**: the typedef test's own
     `declared.len()` literal moves from 11 to 12 in this phase, deliberately and per
     the scope above, and a clause read as forbidding that would forbid the field.
     The three: the three appearances round-trip through `settings.json`; a missing,
     truncated and malformed settings file each read as `System` and none is an
     error; and **writing the appearance leaves `projects.json` byte-identical**,
     which is the second-file decision's own check and the one that would have caught
     the upgrade dropping every remembered main. **And a fourth, which round 2 asked
     for and which covers the seam round 1's own fix opened**: a `Session` told an
     appearance reports it and a bare `Preview` reports `System`. `Preview::status()`
     deliberately fills `System` and only `Session::status()` corrects it, so a
     mis-wired composition is silent — the harness stubs Rust entirely, and clause 5
     would still read as passing, `set_theme` flipping the native appearance directly
     so the title bar and the palette follow while only the footer's mark stalls.
     **What that test reaches is the composition and not the call site**: whether
     `app/src/main.rs:status` was actually moved onto `Session::status` is outside every
     test in this repository, by the division `main.rs` itself records — the same reason
     `document::move_to_trash` is documented as the one function no test here calls — so
     clause 5's window pass is where that one line gets eyes.
  2. `bun app/harness/checks.mjs` exits 0 and `--webkit` exits 0, **each printing ten
     clauses** where Phase 12 printed seven. The three new ones:
     - **the palette turns both ways.** Driven under a light system *and* a dark one:
       each of the three states gives the tokens and the `color-scheme` it should,
       `data-theme='dark'` winning under a light system and `data-theme='light'`
       under a dark one — and **`--paper` is unchanged in all six**, which is the
       clause that keeps §1.1's narrowing honest.
     - **the cell places what Rust says and decides nothing.** Setting `appearance`
       on the stub with no click moves the attribute; a click invokes
       `set_appearance` with the next of the three in cycle order and moves the
       attribute only once the stub has answered.
     - **the icon group sits beside the brand.** The distance from `#theme`'s right
       edge to `#brand`'s left edge is the footer's **own computed `column-gap`**, read
       off the stylesheet rather than written as a number — **taken at the sweep's
       widest width**, and the width is part of the clause rather than an incidental.
       **The exact equality depends on `#controls` holding one flush, unpadded child**,
       which "holding one `<button id="theme">`" and "no further footer cells" above are
       what scope in; a later cell in that group would break the equality rather than
       the property, and would want measuring from `#controls`' own right edge instead.
       `#brand` is still the footer's last element child, and its rect does not move as
       the state cycles.

       **Both halves of that are measured, and the first draft of this clause was
       wrong.** Round 1 falsified it: keyed to `#brand`'s rect alone, it fails nothing,
       because an auto margin absorbs exactly the free space in total and a last child
       with no right margin cannot move — `#brand.left` reads 862.98 at 900px and 202.98
       at 240px under **both** layouts, in Chromium and WebKit alike. What moves is the
       group. And the width matters for the same reason: at 900px the gap reads 8 against
       the mutation's 536.3 in Chromium and 535.7 in WebKit, but **at 240px both read 8**,
       the 58-character name having filled `#edited` and left no free space for an auto
       margin to absorb. A clause taken only at the narrow end would falsify nothing
       twice over.
  3. **The suite is falsified before it is trusted**, as Phase 12's was. Three more
     deliberately broken copies, each failing exactly the clause that owns it, in
     both engines: `:root[data-theme='dark']` dropped — fails the palette clause
     alone, the override no longer winning under a light system; the click rewired to
     set `data-theme` directly instead of invoking — fails the places-not-decides
     clause alone; `margin-left: auto` moved back onto `#brand` — fails the
     group-beside-the-brand clause alone, and only when that clause is read at the wide
     end, per the measurement above. **`bun app/harness/checks.mjs --falsify` still exits 0 with six
     mutations**, Phase 12's three included.
  4. `bun app/typecheck.mjs` exits 0 — the page's new JS is inside the checked
     script — and **`git status` is clean after a full run**.
  5. **A window clause a person runs, because two things are not reachable from a
     browser and one is not reachable from Playwright's WebKit.** A pasteable
     `tests/gates/mpdf-003-phase13.js`, per the standing pattern:
     - **the native title bar follows the choice.** `set_theme` is the whole reason
       this phase touches `app/src/main.rs`, and nothing in a browser can see a title
       bar.
     - **`☀ ☾ ◐` render alike in WKWebView.** They measured identical to the digit in
       Playwright's Chromium and WebKit — 9.23 / 9.22 / 9.23 — but Phase 12's own note
       records that neither engine is the window.
     - **the launch does not flash the other palette.** A stored `dark` on a light
       system: the choice is applied inside the one `Ready` callback, per the scope
       above, and this is where that claim is tested rather than asserted.

  > **RUN 2026-08-29, and clause 5's third case failed.** The stored `dark` was
  > remembered — the window came up wearing it, `data-theme` and the window's own
  > `theme()` both reading dark, so `settings.json` and `set_theme` were right —
  > **and the palette flashed anyway.** The scope's own claim above is what was
  > wrong: the runtime does not merely *build* the configured window before
  > `setup`, it **puts it on screen**, so `set_theme` arrives a frame late however
  > early in that hook it is called. One `Ready` callback is not enough and the
  > correction round 1 made was incomplete rather than mistaken.
  >
  > **The named fallback was taken, exactly as named**: `"visible": false` in
  > `tauri.conf.json` plus a `show()` after `set_theme`. The scope said that
  > "is a config change this scope would then have to grow to include", and this
  > note is that growth, recorded rather than absorbed. **One line the fallback
  > did not name is in with it**: `set_focus()` beside the `show()`, because a
  > window created hidden does not take focus by being shown and the app's launch
  > had it before.
  >
  > **Two defects in the gate itself were found by the same run and fixed with
  > it**, and neither is about the phase: its transcript lived in a closure, which
  > a relaunch does not survive, so the run reported its launch half alone — it is
  > kept in `localStorage` now; and clause 4 counted errors in a window `arm()`
  > had never run in, so it passed by counting nothing — it now fails unarmed and
  > says so.
  >
  > **RE-RUN 2026-08-29, and it passed.** No flash, on a light system with `dark`
  > stored. Clauses 1 and 2 passed with it: the values reached Rust and the window
  > in all three states, and the marks measured **9.23 / 9.23 / 9.22px** in
  > WKWebView with `#brand` unmoved at 862.98 — **which answers OQ-12**, the
  > glyphs rendering in the shipping engine exactly as they did in Playwright's
  > two. A third defect in the gate came out of that run and is fixed with this
  > note: `restore()` put the appearance back to what the *relaunched* window
  > found, which is the value `flash()` had just stored, so a run ended by
  > pinning `dark` rather than where it started.
  >
  > **Two more gate defects, from the third run, and both are the same mistake in
  > different clothes — a live value read at the wrong moment.** Clause 1's
  > check called `inEffect('system')` *after* its own walk, by which time
  > `set_theme` had put the app in dark, so a `system` reading correctly showing
  > `☀` under a light machine was judged against `☾` and reported MISPLACED on
  > correct code; the effective appearance is sampled beside each reading now, and
  > the failure names what it wanted. And **`landed` took a boolean**, which the
  > operator passed as `false` twice while reporting "no flash" in words — an
  > answer a gate should make impossible to give by accident rather than one it
  > should record. It is `noFlash()` and `flashed()` now, and `landed` refuses.
  >
  > **Four of the five failures this gate has reported were its own**, which is
  > worth recording where the next window gate can see it: the phase's code was
  > wrong once, at the launch frame, and the instrument was wrong four times.
  >
  > **PASSED 2026-08-29, all four clauses, across three window runs.** The title
  > bar followed all three values with the page placing each correctly — `system`
  > showing `☀`, `null` and a light window theme under a light machine, `light`
  > and `dark` their own; the marks measured 9.23 / 9.23 / 9.22px with two
  > distinct glyphs and `#brand` unmoved at 862.98; the relaunch came up dark from
  > the first frame with no flash, on a light machine with `dark` stored; and no
  > error reached the console in any armed window. **Clause 3's pass is the
  > operator's eyes and is recorded as that** — a frame is not readable from the
  > content area, and the gate says so where it asks.

  > **NARROWED 2026-08-29, by the author, on seeing it in the window: the button
  > has two positions and not three.** It gives light or dark, and `system` is no
  > longer a destination — it is the state the app holds before the button has
  > ever been pressed, so a fresh install follows the machine and the first press
  > pins it.
  >
  > **This contradicts the scope above, and the contradiction is the record
  > rather than a slip.** That scope argues the third state earns its place
  > because *"a toggle that could not get back to it would be a regression for a
  > machine that switches at sunset"*, and **that argument was not refuted — it
  > was overruled**, the cost accepted knowingly: once pressed, this window stops
  > following the machine, and the only way back to following is to delete
  > `settings.json`. It is recorded here so a later phase reversing it knows what
  > it is reversing, and OQ-13 below carries the way back.
  >
  > **Rust does not change and the three values stay**, which is what keeps the
  > cost to one press rather than to the design: `Appearance::System` is still
  > what a missing settings file reads as, still what `set_theme(None)` follows,
  > and still what the page places by removing the attribute. What changed is the
  > page's own arithmetic — the mark is now **the appearance in effect and never
  > the one on offer**, which in the unset state is read off
  > `matchMedia('(prefers-color-scheme: dark)')` and re-read when that changes, or
  > the bar would show yesterday's answer at sunset. The click asks for the other
  > of the two, read off what is in effect rather than off the stored value, so
  > the one press a person expects from the unset state on a dark machine is the
  > one that gives light.
  >
  > **The gate's clause 2 and the harness's clause 8 both moved with it**, and
  > clause 8 got stronger rather than weaker: it presses from all three values
  > now, and the `system` press is what separates *the other of the two* from
  > *always dark*. `◐` is gone from the page and from the gate.

- **Close-out:** **`rules/desktop-panes.md` — and its `max_lines` must be raised,
  which is stated here rather than discovered.** It stands at **475/475**, with no
  room at all, and this phase changes `## The footer` (a third cell, its own rule),
  `## What checks it, and what that does not reach` (ten clauses, six mutations) and
  `covers:`. **One sentence
  there is already wrong and is corrected in passing**: it says the typedef block
  declares "`Status`'s ten fields", where the block and the struct both carry
  eleven today and twelve after this phase — found while grounding this draft, and
  named here so a round does not read it as this phase's own arithmetic. A cap that forces a
  true claim out is not doing its job; the phase raises it deliberately, in the same
  commit, or reclaims the lines and says which. **`rules/desktop.md`** (596/605, nine
  lines): the new command, `set_theme` from Rust where capabilities do not apply, and
  the second file in Application Support. **`rules/desktop-project.md`** (145/150,
  five lines): its `covers:` ends "*the one fact this app remembers about a folder and
  where it refuses to keep it*" — there is now a second fact, and it is **not** about
  a folder, so that clause is wrong rather than merely incomplete.
  **`rules/desktop-geometry.md`: none needed** — the property-not-literal rule is
  unchanged and the phase adds no geometry. **Two doc comments in the code go with the
  phase rather than with the rules**: `app/src/preview.rs:Session`'s `store` field says
  it names "the one file this app writes outside the author's own folders", which
  `settings.json` makes false, and the typedef test's own doc comment spells the field
  count in prose. **Both `desktop-panes.md`'s and
  `desktop.md`'s `sources:` already carry the files their new claims are made from**
  — `app/harness/*` and `app/dist/index.html` in one, `app/src/main.rs` in the other
  — but `desktop-project.md` declares only `document.rs` and `preview.rs`, which does
  cover `settings_file`, so nothing is added there. **`README.md`: one sentence**, and
  unlike Phase 12 this one is user-facing — `## The desktop app` already describes the
  footer bar ("**The bar along the foot of the window names that file**"), so a
  toggle in that bar belongs in the same paragraph. **`CLAUDE.md`: none needed.**
  **§1.1's amendment lands with this phase's spec commit**, above, not with its
  implementation. One push.


### Phase 14 — the window gates run themselves

*Produces the observable: **no**, and the argument is the one Phase 9 and Phase 12
both made and this phase inherits.* Nothing it adds reaches the compile path; the
PDF is byte-identical across it, and clause 1 is the check. What it buys is not a
capability of the app but the **cost of finding out whether the app works** — which
is a thing this document can now put a number on rather than assert.

**The number, and it is the whole argument.** `tests/gates/mpdf-003-phase13.js` was
run in the window three times on 2026-08-29 and reported **five failures. Four were
the instrument.** Its transcript lived in a closure, so a relaunch took half the run
with it; clause 4 counted errors in a window `arm()` had never run in and passed by
counting nothing; `restore()` read a live value after the walk that had moved it;
and clause 1 judged a `system` reading against a media query the walk had since put
in dark, failing correct code. The phase's own code was wrong **once**, at the launch
frame. **Each of those four cost a manual window run**, which is the most expensive
thing this project spends.

**And all eight gates hand-roll the same ledger** — `transcript`, `ok`, `note`,
`tally`, the two error listeners — across 3,721 lines, never tested, and three of
those four defects were in that shape rather than in the clauses it carries.

Appended 2026-08-29, per §6.1 step 2: what checks this app is this spec's own subject
and has been since Phase 9. **Strictly after Phase 12**, whose browser harness this
sits beside rather than replaces, **and after Phase 13**, whose gate is the first one
it drives and the source of the measurement above.

**It is not the phase OQ-10 wanted, and that is stated so the two are not confused.**
The 2026-08-29 spike killed the hypothesis that a real-engine driver reaches the seven
behaviour defects: the A/B answers 0 and 0 in WKWebView, with the rig falsified
against a deliberate loop it caught 242 of. **This phase claims nothing about those
seven.** It claims that the *measurable* clauses of a window gate should be measured
by a machine, and it is worth building for that alone.

- **Scope:**

  **The server, and how it is kept out of a shipped app — `app/Cargo.toml` and
  `app/src/main.rs`, and nothing else.** `tauri-plugin-wdio-webdriver` 1.3.0 is an
  in-process W3C WebDriver server on `127.0.0.1:4445`. It is an **optional dependency
  behind a cargo feature named `driven`**, and `#[cfg(feature = "driven")]` gates its
  `init()`. Two files.

  **The `main.rs` edit is a restructure and not a line, which is worth saying because
  "add a `#[cfg]`" sounds like one.** An attribute cannot be applied to a method call
  inside a builder chain, and this one runs unbroken from `tauri::Builder::default()`
  through `.setup(…)` and `.invoke_handler(…)` to `.build(generate_context!())`. The
  plugin is registered by breaking that chain at the top —
  `let builder = tauri::Builder::default().plugin(tauri_plugin_dialog::init());` then a
  `#[cfg(feature = "driven")]` rebinding, then the rest. **It has no precedent in this
  file, and the draft's claim that Phase 13 introduced the same shape was wrong** —
  round 4's catch: that phase's change is a block *inside* the `setup` closure, not a
  break in the builder chain, which `app/src/main.rs:main` today runs unbroken.

  **Not `[target.'cfg(debug_assertions)'.dependencies]`, which is what WebdriverIO's
  own setup page prescribes and which does not work.** Cargo says so outright —
  *"Found `debug_assertions` in `target.'cfg(...)'.dependencies`. This value is not
  supported for selecting dependencies and will not work as expected"* — so under the
  documented incantation the crate is compiled and linked into a release build and
  only the `init()` call is gated. The distinction is checkable and clause 2 checks it.

  **No capability is added, and the reason is measured rather than assumed — round 1
  is what found it.** The draft carried a `build.rs` that generated a `driven.json`
  capability under `CARGO_FEATURE_DRIVEN`, plus a `.gitignore` line, on the strength of
  a build error that is real: naming `wdio-webdriver:default` in a capability while the
  plugin is not a dependency fails the build with *"Permission wdio-webdriver:default
  not found"*, `tauri-build` globbing `capabilities/**/*`. **What the draft never
  checked is whether the permission is needed at all, and it is not.** The plugin
  declares `COMMANDS: &[]` and its `permissions/default.toml` is `permissions = []`: it
  exposes **no Tauri IPC command**, every automation going over its own HTTP server. A
  `--features driven` build carrying **no capability entry anywhere** was built and
  driven during this round — `/status` ready, a session created, `execute/sync`
  returning the page's own values, and `window/rect` moving the window. **So the
  generator, the second capability file and the `.gitignore` line are all cut**, and
  what remains of the finding is a sentence in `rules/desktop.md` warning the next
  reader off the entry that looks required and is not.

  **The driver — `app/driver/drive.mjs`, and it is a second rig rather than a change
  to the first.** `app/harness/` stubs Rust and drives the page in Playwright; this
  drives the shipped binary and the real WKWebView, and the two answer different
  questions. Run as **`bun app/driver/drive.mjs [--falsify]`**, printing `PASS`/`FAIL`
  per numbered clause and a count, exactly as `checks.mjs` does, so a second person has
  a stated output to reproduce.

  It speaks plain HTTP to the endpoint — **no npm client**, the spike having
  established that `@wdio/tauri-service` buys nothing this needs — over
  `/session`, `/session/<id>/execute/sync`, `/session/<id>/execute/async` and
  `/session/<id>/window/rect`. **Both execute routes, because `invoke` returns a
  promise** and the synchronous one cannot await it.

  **It launches `target/debug/letur` directly and kills it, and not through the Tauri
  CLI.** `app/Cargo.toml`'s own comment records that `cargo tauri dev` rewrites the
  crate's feature lists on every run, which would dirty the tree clause 5 requires
  clean — in the same file this phase is adding a dependency to. **And it restores what
  it moved**: the driver writes the app's stored appearance and must put it back, that
  being one of the four instrument defects this phase is built on.

  **What this phase converts, stated clause by clause because the draft's "keeps those
  two and loses the other two" did not resolve against a gate that has four.**
  `tests/gates/mpdf-003-phase13.js`:

  | gate clause | after this phase |
  |---|---|
  | 1 — the choice reaches Rust, the page places it, **and the title bar follows** | **splits.** The plumbing and the placement become driver clause D1. The title bar stays with a person, and **gets a boolean of its own**: today clause 1 reads `moved && placed`, which is *entirely* the half being converted, so left alone the surviving clause would assert nothing the driver had not already. |
  | 2 — the marks render alike, the brand does not move | **moves whole**, as driver clause D2. The "are both legible, is either a tofu box" prompt stays in the manual gate as a note, having no machine form. |
  | 3 — the launch does not flash | **stays.** The session begins after the window is up. |
  | 4 — no error since this window was armed | **stays, and is not deleted.** It guards the manual relaunch half, and removing it would re-open by hand exactly the defect — a clause passing by counting nothing — that this phase cites as costing a window run. |

  **The driver's three clauses.**

  - **D1 — the value reaches Rust and the page places it.** All three appearances
    through `invoke('set_appearance')`, asserting `Status::appearance` comes back, that
    `data-theme` is **absent for `system` and equal to the appearance otherwise** —
    spelled that way round and not as "the value or absent", which a mutation below turns
    out to be able to exploit — and that `title` and `aria-label` agree and name an
    appearance. **It does not assert the mark**, which is D2's, so
    that the two mutations below can each fail exactly one clause.
  - **D2 — the marks, measured at a width the driver set.** Exactly two distinct
    glyphs across the three states, their widths within a pixel of each other, and
    `#brand`'s rect unmoved as they swap — **taken after `window/rect` has moved the
    window**, so that `setWindowRect` is *exercised and verified* rather than shipped
    structurally present and behaviourally untested. That call is the stated reason this
    is a phase rather than a script — the page cannot resize its own window,
    `core:default` granting getters and no setter — and a gate that never made it would
    be claiming the thing it did not check. **`window/rect` is in physical pixels while
    `tauri.conf.json`'s `width` is logical**: 700 gives `innerWidth` 350 at
    `devicePixelRatio` 2, measured, so the driver converges by reading back rather than
    by arithmetic.
  - **D3 — the instrument can see what it reports the absence of.** A deliberate
    `ResizeObserver` loop injected through the session must be **caught**. The spike is
    why this is a clause rather than a habit: its 0 meant nothing until 242 caught
    errors made it a measurement. **It runs last and tears itself down** — the observer
    disconnected and its node removed — because the loop is self-perpetuating by
    construction and one left firing would sit under every measurement taken after it.

  **The falsification, and how a broken page is made when the page is inside the
  binary.** `generate_context!` walks `frontendDist` into the executable, so there is no
  served copy to mutate the way `app/harness/serve.mjs` builds one, and rebuilding per
  mutation would cost a compile each. **So a mutation is injected into the live session** — and the *mechanism* is named
  here rather than left to the implementer, because **the obvious one does not work and
  round 2 caught the draft claiming it.**

  **Not by replacing the page's function.** `app/dist/index.html` has exactly one
  `<script type="module">`, `wearAppearance` is a declaration inside it, and the only
  binding the page publishes to global scope in four thousand lines is
  `window['__pane']`. `execute/sync` evaluates a classic script in the page's *global*
  context, which cannot rebind a module-local name: `window.wearAppearance = …` makes a
  global the module never calls, while `report` and the `matchMedia` listener go on
  resolving to the original.

  **So a mutation replaces a DOM method or accessor on one of the two objects
  `wearAppearance` writes through** — `document.documentElement` and the `#theme`
  button — which are reachable from global scope precisely because they are the DOM and
  not the module, and which that function reaches **by property lookup at call time**,
  so an own property installed on either instance shadows the prototype and takes.

  **Each mutation counts its own invocations**, which is what `serve.mjs:die`'s rule
  becomes here: a mutation whose counter is zero when its clause runs has falsified
  nothing and the run fails, exactly as a string replacement that matched nothing does
  there. **The counter is a page global read back through `execute/sync`, and it is
  reset when the mutation is installed** — one mutation is live per run, and D1 and D2
  each walk the three states, so a counter shared across them would be read after a walk
  that is not the clause's own. Two mutations, each owning one clause:

  - `attribute-always-set` — `documentElement.removeAttribute` patched so that a
    `data-theme` removal **writes the sentinel `"mutated"` instead**, rather than
    merely doing nothing. **The difference is not cosmetic and round 4 is what found it.** Doing
    nothing leaves whatever was already there, and the page's only `setAttribute` for
    this attribute is on the *non*-`system` branch — so a walk that reaches `system`
    while the attribute happens to be absent, which is the state a launch on a stored
    `system` and clause 3's own restore both produce, would find D1's assertion holding
    and **the mutation passing**, with its counter incremented so the counter rule would
    not catch it either. Writing a value makes it bite in every order and lets the walk
    stay ordered however D1 wants.

    **The value is a sentinel outside the appearance vocabulary, and that is round 5's
    catch rather than a flourish.** Writing `"system"` — the obvious choice — is the one
    value that collides with what D1 asserts *about*: under the strict spelling the
    converted clause inherits it fails as intended, but a permissive spelling of the same
    sentence would read `data-theme="system"` as satisfying "the value" and let the
    mutation pass. A value no appearance is named by cannot be read either way.

    Fails **D1** alone: `data-theme="mutated"` matches neither `:root[data-theme='dark']`
    nor `:root[data-theme='light']` and does match the media query's
    `:not([data-theme='light'])` — **the page carries no bare `[data-theme]` presence
    selector at all**, every one being value-qualified — so it is palette-identical to
    the attribute being absent. **And the mark does not move even if that were wrong**, which is the
    independent half: it is `APPEARANCE_MARK[inEffect(next)]`, and `inEffect` reads
    `matchMedia('(prefers-color-scheme: dark)')`, which no `data-theme` affects. So D2's
    glyphs, widths and `#brand` rect stand on two arguments rather than one.
  - `third-mark` — the button's `textContent` setter patched, through an
    instance-level `Object.defineProperty`, to write a third glyph while `data-theme` is
    absent. **It must delegate to the original setter and actually put the glyph in the
    DOM**, not merely report one: D2 measures with `getBoundingClientRect`, and an
    accessor that lies about what it wrote changes no rendered width and would falsify
    nothing. Fails **D2**'s "exactly two distinct glyphs" alone: `title` and
    `aria-label` are written on their own lines from `APPEARANCE_SAYS` and are
    untouched, and D1 does not assert the mark, which is the sentence that buys this
    isolation.

  **What no clause holds, said rather than assigned.** The fourth instrument defect —
  a live value read after the walk that moved it — **is not fixed by construction and
  no clause below catches it.** Falsification catches a mutation that *passes*; that
  defect made a correct page *fail*, which is the opposite direction. Moving the ledger
  into a node process fixes the other three by construction — the transcript cannot be
  lost to a relaunch, arming is the driver's own act rather than an operator's, and an
  answer is a measurement rather than a boolean typed by hand. The fourth is held by
  review and by nothing else, and the draft's claim that clause 4 held it was wrong.

  **Not in this phase, named so they are not smuggled in.** **The title bar's own
  pixels and the launch flash stay with a person**: W3C `Take Screenshot` is the
  viewport, not the OS window, and the session begins after the window is up. No
  replacement of `app/harness/`, no claim about OQ-10's seven, and **no rewrite of the
  other seven gates** — that is a later phase, and doing it here would be a
  3,721-line diff whose gate is "it still passes", which is no gate at all. No document
  is opened: every converted clause is about the window's own chrome, which is why
  `open_document` is **not** in this scope though the driver could call it.

- **Exit gate:**

  1. `cargo test --workspace` passes at **338 passed, 0 failed and 2 ignored across
     nine binaries** — unchanged, because no test moves. A phase about the instrument
     must not move the thing it measures.
  2. **The feature is off by default and provably so, in two ways** — because this is
     the clause that keeps a WebDriver server out of a shipped app, and because **one
     way is not enough while a third was cut for being vacuous**:
     `cargo tree -p letur -e normal` names `tauri-plugin-wdio-webdriver` **zero** times
     and `--features driven` names it **once**; and the plain binary, launched, **answers
     nothing on 4445** while the driven one answers
     `{"value":{"ready":true,"message":"tauri-plugin-webdriver is ready"}}` — the whole
     envelope, and **`ready` is `false` until a webview window exists**, so the driver
     waits for `true` rather than for a 200.

     **The cut leg was "a `--release` build succeeds with the crate absent", and round 2
     was right that it discriminates nothing**: that is equally true under
     `[target.'cfg(debug_assertions)'.dependencies]`, which builds and links in release
     and is the very form this clause exists to rule out. A leg that passes on the thing
     being ruled out is not a third check, and counting it would have made this clause
     read stronger than it is.
  3. **`bun app/driver/drive.mjs` exits 0, printing three clauses**, in a
     `--features driven` build, with no human in the loop and the app launched and
     killed by the driver itself — and **`settings.json`'s appearance is what it was
     before the run**.
  4. **`bun app/driver/drive.mjs --falsify` exits 0**, its two session-injected
     mutations each failing **exactly** the clause that owns it and no other, each
     asserting its override took. **D3 is not a mutation and is not optional**: a run in
     which the deliberate loop is *not* caught fails, whatever the other clauses say.
  5. `bun app/typecheck.mjs` exits 0, `bun app/harness/checks.mjs` and `--webkit` still
     print ten clauses each, `--falsify` still isolates six — **the browser harness is
     untouched and must be shown to be** — and **`git status` is clean after a full
     run**, which this phase makes easy by generating no file: the capability machinery
     that would have needed a `.gitignore` line is cut.

- **Close-out:** **`rules/desktop.md`** — the feature and the plugin; **why no
  capability**, which is the sentence that stops the next reader adding the entry that
  looks required, fails the build if the plugin is absent, and grants nothing when it is
  present; the cargo-rejects-the-documented-form fact; and `window/rect` being physical
  where the config is logical. It stands at **620/635** by `spec-lint`'s own body count —
  the draft said 611, which was wrong and reversed this paragraph's reasoning — so
  fifteen lines lands it exactly on the cap and **the cap moves**; the commit says by how
  much. **`rules/desktop-panes.md`** — `## What checks it, and what that does not reach`
  gains the second rig and, more importantly, **the sentence that says what each of the
  two is for**, since a reader with two harnesses and no rule distinguishing them will
  use the wrong one. **Both rules' `sources:` gain `app/driver/drive.mjs`**, which
  round 2 caught and which Phase 12's close-out had to do for `app/harness/*` for the
  same reason: a claim made from a file the rule does not declare is regenerated away by
  the next `/sync-rules`, per §8.1. **`rules/desktop-geometry.md`: none needed.**
  **`README.md`: none
  needed** — dev infrastructure, and Phase 12's harness took no line there either.
  **`CLAUDE.md`: none needed. `.gitignore`: none needed**, per the cut above.
  **OQ-10's 2026-08-29 note takes a one-clause correction**: it says this rig "would
  automate most of `tests/gates/mpdf-003-phase13.js`", where the answer is **two of its
  four clauses** — the note is otherwise untouched. One push.

### Phase 15 — the bar gains controls and names what the pane holds

*Produces the observable: **no**, and the argument is Phase 11's, inherited rather
than restated.* No Rust reaches the compile path — no Rust reaches anything — so
the PDF is byte-identical across the phase and clause 1 is the check. **What it
buys is two things, and the phase is careful to keep them apart.** The first is
placement: the controls that decide what the window *shows* — the panel, the
gutter, the fit — become reachable at the foot of the window as well as its head,
which is a convenience and is argued for as one. The second is not a convenience.
**The bar was saying something false.** From the moment a reader clicks an image
row, the pane holds a figure and the cell goes on naming the markdown file that
has not been on screen since the click. That half of the phase is a defect fix on
shipped behaviour, and it would be worth building alone.

Appended 2026-08-30, per §6.1 step 2: the desktop app's chrome is this spec's
subject and its footer has been since Phase 11. **Strictly after Phase 11**, whose
bar this extends and one of whose decisions it widens; **after Phase 12**, whose
harness carries clauses 3 to 5 and one of whose shipped clauses this phase must
re-key; **after Phase 13**, whose `#controls` group and `#theme` these controls
stand beside and whose mark vocabulary they either follow or deliberately do not;
and **after Phase 14**, whose driver carries clause 6. **The harness does not
carry every clause below** — the draft's preamble said it did, and round 1 caught
it against a gate two of whose clauses are the driver's.

**It was prototyped before it was written, and the review round it faces is
therefore a different one.** That is the order UI work takes in this project — a
shape is argued about better on screen than on paper — and it means round 0 is
not *is this the right thing to build* but **is this the right thing to keep**.
The measurements quoted below are readings taken off that prototype, not
predictions.

**What is already built, and what an implementer is therefore picking up.** The
page and the harness halves of the scope below are **written, passing and
committed** — `spec(mpdf-003): Phase 15 drafted`, then the `feat` and `test`
commits beside it — and with them **exit-gate clauses 1 to 5**. What remains is
**clause 6**, the driver clause the review moved out of a pasteable window gate
and which the prototype never had; **clause 7**, the one reading a person takes;
and the close-out. **Clause 8 is half-checkable until clause 6 exists**: it is
`git status` clean after a run of clauses 3, 4 and 6, and only the harness half
of that run can be made today.

**So this phase is not implemented from nothing, and saying which half is
measured is the whole value of the paragraph.** A phase prototyped before it was
written still gains scope in review — that is what happened here, and an
implementer told only "implement Phase 15" would otherwise find most of it on
disk and have to work out why.

- **Scope:** **`app/dist/index.html`**; three files of the harness —
  **`app/harness/checks.mjs`**, **`app/harness/serve.mjs`** and
  **`app/harness/stub.mjs`**; and **`app/driver/drive.mjs`**, for clause 6.

  **No Rust, no new command, no capability, no dependency**, and that is a fact
  rather than a preference — though **not for the reason the draft gave, which
  round 1 falsified**. It is not that these controls read values off
  `app/src/preview.rs:Status`: the fold, the gutter and the fit are **page-local
  state and ride nothing**, which is `folded`'s own argument extended to two more
  settings. The reason is narrower and it holds. The one value the cell needs that
  Rust owns — `edited` — has ridden `Status` since `mpdf-010` Phase 2; the one
  command the figure half depends on — `app/src/main.rs:asset_bytes` — has shipped
  since `mpdf-010` Phase 5; and everything else this phase decides is decided in
  the page.

  **The controls are duplicated and not moved, and that is the decision the rest
  of the phase hangs off.** The header keeps `#toggle`, `#numbers` and `#fit`
  exactly as they ship. A move is the larger decision — it changes where a reader
  who has used this app looks — and it is not the one being taken here; a second
  placement can be withdrawn in a line where a move cannot. **The cost is stated
  rather than hidden: the fit's ten options are now written twice, and nothing
  enforces that the two lists match.** `rules/desktop-geometry.md` records that
  the option list *is* the cap, so a copy that drifts is a cap stated twice and
  therefore stated once wrongly. **This phase does not fix that**, and naming it
  here is what stops it being smuggled past as an oversight.

  > **CORRECTED 2026-08-30, by Phase 16.** The paragraph above is kept as it was
  > written and its opening decision has been taken the other way. Duplicated was
  > the decision *then*, and this phase named in advance what would end it — *"a
  > second placement can be withdrawn in a line where a move cannot"*. Phase 16 is
  > that withdrawal: `#toggle`, `#numbers` and `#fit` are gone from the header and
  > the bar's three are the one copy of each, under a rule that phase introduces —
  > the footer sets and the header acts. **The cost this paragraph states is
  > therefore also gone**: the fit's ten options are written once. Everything else
  > Phase 15 decided — the footer's controls, the four cells, the two drawn marks —
  > stands exactly as it shipped.

  **The bar's element children, in order, with their ids.** Stated exactly for
  Phase 11's reason — a clause keyed to an arrangement the spec never gives is one
  an implementer can satisfy two ways, and Phase 13's clause 9 and clause 6's
  geometry are both keyed to this one:

  `#views` (holding `#views-files`, then `#views-lines`), `#sep-views`,
  `#edited`, `#controls` (holding `#fit-footer`, then the shipped `#theme`),
  `#sep-brand`, `#brand`.

  **Four cells and two rules**, and two of those placements are load-bearing
  rather than aesthetic: the fit select goes **inside** `#controls`, because the
  auto margin that right-aligns the group is the group's; each `.sep` goes
  **outside** the group it follows, for the same reason. `#brand` stays the
  footer's last element child, which Phase 13's clause asserts and this phase does
  not disturb.

  > **CORRECTED 2026-08-30.** The element list and the count above are kept as
  > they were written and the bar now carries **four cells and one rule**:
  > `#sep-views`, between `#views` and `#edited`, was withdrawn at the window —
  > the bar's own 8px gap parts two marks from a file name without it. **The
  > placement rule this paragraph states is what survives and it is unchanged**:
  > `.sep` still goes outside the group it follows, `#sep-brand` still being
  > outside `#controls` so the auto margin stays the group's. Nothing was keyed to
  > the withdrawn one — `aria-hidden`, no harness clause, no driver clause, no
  > gate — where `#sep-brand` is the one clause 9 measures its two gaps across, so
  > this is a code change with a dated note and not a phase, per §6.1 step 0 and
  > its third bullet.

  **Tab order follows from that list and is not separately checked, which is a
  drop and is recorded as one.** The draft's pasteable gate read it; nothing reads
  it now. Nothing here sets `order` or `tabindex`, so DOM order is both the visual
  order and the focus order by construction — and what a bare mark costs a
  keyboard or a screen reader is OQ-11's question, not a clause this phase can
  close.

  **One setting, two controls, one writer — the shape all three duplications
  take.** The fit gets `fitControls` and `showFit`; the panel fold gets
  `foldControls`, `showFold` and `offerFold`; the gutter gets `lineControls`. In
  each, the `change` or `click` listener is **installed on each control rather
  than written twice**, the new value is read off *the control that was pressed*,
  and every writer writes both. **Neither copy is the original**, which is why the
  header's control is not made to drive the footer's: a bar that could only
  receive would leave a reader who folded the panel from the header looking at a
  footer that disagreed with it.

  **The two view toggles are drawn marks; the appearance toggle stays a glyph.
  That is not an inconsistency and the rule behind it is stated so it does not
  read as one.** OQ-12 resolved on 2026-08-29, in the window, that the appearance
  marks are glyphs — `☀ ☾` measured 9.23 and 9.22px in WKWebView, matching both
  Playwright engines to the digit. Nothing here disturbs that. **The rule is: a
  mark a glyph names is a glyph; a mark no glyph names is drawn.** No glyph in the
  font means *a panel*, and the two that come closest — `▥` and `☰` — differ only
  by their fill at 10px, which would leave two toggles a reader has to look twice
  at. So a pane with a column down its left, and lines with their numbers beside
  them: two shapes from different families, which is what makes them one glance
  apart. **Every coordinate sits on a half pixel** so a 1px stroke lands on a
  pixel rather than across two, which is what a 12px icon at `devicePixelRatio` 1
  needs; `currentColor` and nothing else, so the state below is one declaration.
  **That rule set the gutter mark's spacing rather than the other way round**, and
  round 1 caught the draft claiming it of a mark that did not obey it: three rules
  spaced evenly about a 12-box's centre put the middle one on `y=6`, a whole
  pixel, so the three are `1.5 / 5.5 / 9.5` — spaced by 4, half a pixel high of
  centre, and crisp. A straddled rule is visible at 1x; half a pixel of offset in
  a 12px mark is not.

  **On is `--ink` and off is `--quiet`, for both toggles, and neither of the
  header's two devices is carried across.** The header turns a chevron for the
  fold and fills a background for the gutter. Neither survives at 10px in a bar
  whose entire ink is one colour, and **two view toggles standing side by side
  would be worse for being marked by two different devices** than by one that
  suits neither perfectly.

  **A bare mark names nothing to a screen reader**, so each carries `title` and
  `aria-label` both — `wearAppearance`'s rule, written for the first mark this bar
  ever carried — and **the word each says is the header's own**, `Files` and
  `Lines`, because these are the same two controls and not new ones.

  **The left cell names what the pane is holding, which widens Phase 11's rule and
  does not replace it.** Phase 11 chose `Status::edited` over `Status::main` and
  that contrast is untouched: `main` is what compiles, `edited` is what `⌘S`
  writes. What Phase 11 did not contemplate is a third thing the pane can hold. A
  click on an image row calls `showAsset`, which puts a surface over the text and
  **never moves `edited` — and must not**: `edited` is the file being typed in,
  the one a save writes and the one `app/src/main.rs:set_edited` hands to
  `window.set_title`, and a figure is none of those. It is looked at and then
  left. So the page holds `figureInPane` beside the viewer's own state and
  `namePaneFile` is the **single writer of the cell**, called from three places —
  the status, a figure opening, a figure closing. Two sources taking turns written
  from two places shows whichever wrote last rather than what is on screen.
  **Page state, for `folded`'s reason**: it decides nothing but its own drawing,
  nothing else reads it, and `hideAsset` is the one exit all three ways back go
  through.

  **Both surfaces count as held, including the one that draws nothing.** A `.pdf`
  row gets a sentence rather than a picture — `saySoInstead`, shipped in
  `mpdf-010` Phase 5 — and the pane is holding that file's surface just as much,
  so the cell names it. **Phase 11's own sentence "the bar names the file you are
  typing in" is what this makes false**, and the close-out below says what happens
  to it.

  **The instrument defect this uncovered, and why it rides this phase rather than
  its own.** `app/harness/stub.mjs` threw unconditionally on `asset_bytes`, with a
  comment saying nothing in the checks clicked an image row. That stopped being
  true, and **a refusal reaches the same surface through `saySoInstead`** — so
  every image row in the rig landed on a sentence and **the drawn-figure path had
  never been exercised by anything**. Measured, not reasoned about: the mutation
  written to falsify the new cell clause was run against the prototype and
  falsified nothing, which is how this was found rather than by reading. So
  `serve.mjs` copies the project's images into the scratch tree — **copied and not
  served from the source tree**, for that server's one rule that nothing outside
  the scratch directory is served however the URL is spelled — and the stub answers
  them on `current_pdf`'s **exact route**: Rust returns a `tauri::ipc::Response`
  for both, so both arrive as bytes and the page blobs them, and a stub answering
  in another shape would be checking a page that does not ship. **It is in this
  phase because the cell clause cannot be gated without it**, and a phase that
  shipped an ungated claim in order to keep its scope tidy would have the
  priorities backwards.

  **And one shipped mutation is re-keyed rather than left alone.** `serve.mjs`'s
  `cell-main` string-replaces the exact line `namePaneFile` removes —
  `editedCell.textContent = state.edited?.split('/').pop() ?? ''` — so against
  this phase it would `die` rather than mutate, and gate clause 4 would fail on a
  rig that refused to start rather than on a clause. It is re-pointed at
  `editedPath = state.edited ?? null`, which keeps its meaning exactly: the cell
  wired to the file that compiles rather than to the file being edited. **Four
  mutation edits in `serve.mjs`, not three.**

  **The rules break a shipped clause, and re-keying it is this phase's work.**
  Each `.sep` is `aria-hidden`; the bar says the same without them. **Phase 13's
  harness clause 9 fails on correct code the moment `#sep-brand` exists**, and
  Phase 13 predicted it in terms: the clause reads `#brand`'s left minus
  `#theme`'s right against the footer's own `column-gap`, records that "**the
  exact equality depends on `#controls` holding one flush, unpadded child**", and
  says a later cell "would want measuring from `#controls`' own right edge
  instead". This phase puts a second child *inside* the group and a cell *outside*
  it, so both halves of that prediction land at once. The draft said only that the
  placement "keeps that clause measurable at all", which reads as *unaffected*;
  round 1 was right that an implementer would have to rediscover the rest.

  **The repair crosses two gaps, and the one-gap version is a trap worth naming.**
  Clause 9 is re-keyed to `#controls`.right → `#sep-brand`.left **and**
  `#sep-brand`.right → `#brand`.left, each equal to the bar's own `column-gap`,
  still read off the stylesheet rather than written as a number and still taken at
  the sweep's widest width. **Measuring only the first falsifies nothing.** Under
  the `controls-auto-margin` mutation the free space opens between the separator
  and the brand, so the group-to-separator gap reads one bar-gap under *both*
  layouts and the mutation that owns clause 9 would own nothing. The second
  reading is what keeps gate clause 4 true, and it is the reading the two layouts
  actually differ in.

  **Deliberately not in this phase, named so they are not smuggled in.** The status
  line stays in the header. The header is not narrowed and no control is removed
  from it. No page number, no caret line or column, no word count. The two option
  lists are not deduplicated. **`notes-ivan/letur_footer.md`'s "deliberately NOT in
  v1" list is overtaken in part by this phase and not in whole**, and the close-out
  says so rather than leaving a working note that argues with the code.

- **Exit gate:**

  1. `cargo test --workspace` passes with **every count unchanged** — this phase
     adds no Rust test because it adds no Rust. **The PDF does not move**, and the
     honest reason is that no Rust reaches the compile path rather than that a test
     would catch it, which is Phase 11's clause 1 verbatim and true here for the
     stronger reason.
  2. `bun app/typecheck.mjs` exits 0 — Phase 9's check, run over a file this phase
     edits in three places.
  3. `bun app/harness/checks.mjs` and `bun app/harness/checks.mjs --webkit` each
     print **twelve clauses, twelve passed**, up from ten — **clause 9 re-keyed to
     the two gaps above**, which is a change to a shipped clause and not an
     addition, and the reason this clause says "twelve passed" rather than "the
     ten still pass and two more". The two added:
     **clause 10**, that the two copies of each view toggle are one setting — each
     toggle pressed *from both bars*, and after every press both controls and the
     box each works read as agreeing; **clause 11**, that the cell names the figure
     the pane is holding and the edited file again when it is left.
  4. `bun app/harness/checks.mjs --falsify` reports **nine mutations, each
     isolating exactly the clause it owns**, up from six. The three added:
     `views-one-way`, a bar copy that places its own state and does not follow the
     header's; `marks-unlit`, marks that paint the same in both states; and
     `figure-unnamed`, the shipped behaviour this phase changed, restored.
     **`views-one-way` and `marks-unlit` both own clause 10 and neither is
     redundant** — the first reaches the sync and the second the mark, and clause
     10 asserts both because with the words gone the *only* visible difference
     between on and off is a colour. A stylesheet that lost that rule would leave
     two identical icons while every ARIA reading, and the pane itself, still
     agreed.
  5. **The two vacuity controls are part of the gate and not commentary**, both
     written because the corresponding clause had already passed vacuously once.
     Clause 11 asserts the sheet holds an `<img>`, not merely that the surface is
     up: a refused read reaches the same surface and names the same file. Clause 10
     reads each mark's ink **with the pointer moved off the control**: a click
     leaves it where it landed, `:hover` paints the mark with the same ink `on`
     does, and without the move the off state read as ink in three of four presses.
  6. **The marks in the engine that ships, read by the machine that already drives
     it.** `bun app/driver/drive.mjs` prints **four clauses, four passed** — up
     from the three it prints today — the added one reading, in the real
     WKWebView: both marks' rects at their declared 12px; each toggle's two
     computed inks differing, with the pointer nowhere near either; and the
     footer's own height unchanged from Phase 11's. **`--falsify` reports three
     mutations, each isolating the clause it owns**, up from two. **The added one
     is that rig's form of `marks-unlit`, and its mechanism is named rather than
     left to the implementer** — Phase 14 argued at length that it must be, a CSS
     string replacement being impossible in a rig whose page `generate_context!`
     walked into the binary. It is an instance-level DOM patch on Phase 14's own
     mechanism: an own `setAttribute` on each `#views-*` button that swallows the
     state attribute, shadowing the prototype method by property lookup at call
     time and counting its own invocations, as that rig requires of every mutation.
     **It isolates because neither existing clause asserts the view toggles** — one
     is the appearance value reaching Rust, the other the appearance marks at a
     width the driver set. The rig's three existing clauses
     must still pass: one of them reads `#brand`'s own rect, which this phase
     moves by putting a separator to its left, and its claim is that the brand
     does not move *as the marks swap* rather than that it sits anywhere in
     particular — **and "should be unaffected" is not a reading**, which is what
     this clause turns into one.

     **The draft made this a pasteable window gate for a person, and round 1 was
     right to push back.** Every reading in it is a `getBoundingClientRect` or a
     `getComputedStyle` that Phase 14 built a machine to take, and Phase 14's own
     argument is that four of five failures in the last hand-run window gate were
     the instrument, each costing a manual window run. **OQ-12's precedent settles
     that the shipping engine must be asked about a mark — not who asks it.**
     `tests/gates/mpdf-003-phase15.js` is therefore not written.

     **The driver has to open a document for this clause, and that reverses an
     exclusion Phase 14 named — so this phase names it back.** `#views-files`
     ships `hidden` and `parts` keeps it hidden while `state` is `empty`, so with
     no document open its rect is 0×0 and it cannot be pressed into a second ink:
     the clause as first written would have failed on correct code, which round 2
     caught. Phase 14 wrote that "no document is opened: every converted clause is
     about the window's own chrome, which is why `open_document` is **not** in this
     scope though the driver could call it" — **and that reason does not reach
     this clause**, whose subject is a control over a pane that does not exist
     until a project is open. So the driver invokes `app/src/main.rs:open_document`
     directly, on `tests/fixtures/panel/book.md`: it takes a plain `path: String`,
     so there is no dialog to drive, no capability to add and no change to the
     plugin's surface.

     **In place, and not a copy — which is what keeps `.gitignore` out of this
     phase.** The draft said "a copy of `tests/fixtures/panel`", and round 3 was
     right that a destination left unstated under `tests/` is the one choice
     clause 8 would fail on, `.gitignore` covering `/app/.harness/` and nothing
     there. The better answer is that no copy is needed: **nothing on the open path
     writes.** `app/src/preview.rs` holds exactly two production writers — `export`,
     to a path the author chose, and `save`, to the edited file — and neither is
     reachable from an open; `projects.json` is `set_main`'s, below.
     `app/harness/serve.mjs` copies for a reason that does not apply here, it
     running the CLI whose `default_output` would leave a PDF beside its input,
     where the app compiles to bytes in memory. **`.gitignore`: none needed**,
     adjudicated rather than omitted, in the idiom Phase 12 and Phase 14 each used.

     **It leaves nothing behind that the rig does not already put back**, which is
     the property Phase 14 was built on and this must not spend. The two toggles
     this clause presses are page state — `folded` and `lines.hidden`, neither of
     them in Rust — and the one thing an open project can persist,
     `document::store_file`'s `projects.json`, is written by `set_main`, which this
     clause never calls. The driver's existing save-and-restore of `settings.json`
     stays the whole of what it must restore.

     **It is a rendering claim about the shipping engine, which is a third thing**,
     and `rules/desktop-panes.md`'s two-way rule — a claim about the page is the
     harness's, a claim about the window is the driver's — does not have a slot for
     it today. The close-out gives it one rather than letting the rule quietly
     disagree with the gate.
  7. **The one reading left to a person, and it is one question**, asked once with
     that window open: do the two marks read as different things at a glance? A
     machine can say the inks differ and the rects match; it cannot say a pane and
     a gutter are told apart by a reader who is not looking for the difference,
     which is the entire argument for drawing them rather than reaching for `▥`
     and `☰`. No script, because there is nothing to print.
  8. `git status` is clean after a full run of **clauses 3, 4 and 6** — Phase 12's
     exit gate clause 4, which the harness's new scratch writes must not break, and
     which now has to cover the driver rather than the harness alone: clause 6
     launches `target/debug/letur`, writes and restores `settings.json`, and opens
     a document under `tests/fixtures/`. **Clause 7 is not in this list and cannot
     be** — it is a person looking at a window, with no run to make. The draft said
     "3, 4 and 7", which was right while the driver was clause 7 and became wrong in
     the same round that renumbered it.

- **Close-out:** **`rules/desktop-panes.md`** — it declares all **five** touched
  files among its `sources:` already, `app/driver/drive.mjs` included, and owns the footer, the harness and the figure
  viewer alike. Three of its `covers:` phrases become wrong and are corrected
  rather than appended to: *"the bar along the foot and the three cells it
  carries"* (**four** cells and two rules — counted as the rule counts them, the
  footer's own element children, which round 1 re-derived against the draft's
  five), *"the file it names and the one it does not"* (a figure is now a third
  thing it names), and *"the ten clauses it asserts as properties and the six
  broken pages that falsify them"* (twelve and nine).

  **Its `## The footer` body carries the claim clause 9 rests on** — that what
  separates the two layouts is "the group's distance to the brand, which must
  equal the footer's own `gap`" — and that becomes false with a separator between
  them. It is corrected to the two gaps, in the same pass and for the same reason
  the clause is: a rule that still described the one-gap reading would send the
  next person to write the mutation-blind version of it. **And `## What checks it`
  gains the slot clause 6 needs**: the two-way rule sorts a claim about the page
  from a claim about the window, and a claim about how the *shipping engine
  renders* is neither — it is the driver's because only the driver reaches that
  engine, not because it is about the window.
  **Its cap must move and the phase says so rather than discovering it**: it stands
  at **543/545**, two lines of headroom against a phase that adds a duplication
  rule, a mark vocabulary, a cell rule and two harness routes. Budget **+45**, in
  the idiom `mpdf-010` Phase 4's close-out used; the commit says the real figure.
  **`rules/desktop-geometry.md`** — 338/355. *"The control is a `<select id="fit">`
  in the header"* is now false and is a **claim rather than a citation**, so it is
  corrected in place: two selects, one in each bar, one setting, and the option
  list still the cap. Roughly line-neutral. **`rules/desktop.md`: expected none** —
  it owns the window and the menu — **to be verified by grep at close-out rather
  than asserted here**, since it declares `app/dist/index.html` among its sources
  and stands at 645/650. **`README.md`**: the sentence Phase 11 put in
  `## The desktop app` — *"The bar along the foot of the window names that file"* —
  is amended to say it names what the pane is holding, a figure included, and one
  sentence records that the bar now carries the view and fit controls too.
  **`CLAUDE.md`: none needed.**

  **Phase 11 takes a dated `CORRECTED` note in place**, per §6.1's third bullet,
  against one sentence and not the paragraph: *"The bar names the file you are
  typing in."* That is a decision statement rather than a citation — nothing else
  in the corpus answers it — and it is false from the moment a figure goes up. The
  neighbouring *"The cell is `Status::edited`, not `Status::main`"* is untouched
  and stays true: the contrast it draws is exactly the one this phase keeps.

  **OQ-11 takes a dated note.** It asks what the footer's *first* interactive
  control costs a screen reader; the bar now carries **four**, two of which have no
  text at all and are named only by `title` and `aria-label`. The question is not
  answered by this phase and is sharper for it.

  **`notes-ivan/letur_footer.md` is reconciled or retired.** Its "Deliberately NOT
  in v1" list names the fit select and the status line as staying in the header.
  **Neither sentence is false and round 1 was right to correct the draft's claim
  that one was**: the fit select *does* stay in the header, this phase duplicating
  rather than moving it. What is overtaken is the implication that it is only
  there. The status line's entry is untouched and still true. A working note that
  a reader would take for a live constraint is worse than no note.

  **Commit plan.** One push, six commits: the bar's controls, markup and CSS; the
  cell that names what the pane holds; the harness learning to serve a figure's
  bytes; the harness's two new clauses, its re-keyed clause 9 and its four
  mutation edits; the driver's fourth clause and its third mutation; and the spec,
  rules and README reconciliation above.

### Phase 16 — the header sheds what the footer carries

*Produces the observable: **no**, and the argument is Phase 11's, inherited rather
than restated.* No Rust at all, so the PDF is byte-identical across the phase and
clause 1 is the check. **What it buys is that the window says each thing once.**
Phase 15 put the fold, the gutter and the fit at the foot beside the file name and
the appearance, and left the header's copies standing while the shape was looked at.
It has been looked at. The header keeps the two actions that write the document the
author is editing and gives up everything that decides what the window shows.

Appended 2026-08-30, per §6.1 step 2: the desktop app's chrome is this spec's
subject. **Strictly after Phase 15**, which anticipated this in terms — *"a second
placement can be withdrawn in a line where a move cannot"* — and this is that line.
**It is one commit rather than one line, and the difference is measured**: two shipped
harness clauses are keyed to the duplication, and one of them throws rather than fails
when the header's copies go.

**It was prototyped before it was written**, which is the order UI work takes here, so
round 0 is *is this the right thing to keep* rather than *is this the right thing to
build*. Every number below is a reading off that prototype in the shipping WKWebView,
not a prediction.

- **Scope:** **`app/dist/index.html`** — the header's markup, its CSS and the three
  arrays that named its copies; and **`app/harness/checks.mjs`** with
  **`app/harness/serve.mjs`**, for the two clauses this breaks and the **two** mutation
  edits that follow — one withdrawn and one added.

  **No Rust, no command, no capability, no dependency, and no menu change.**
  `app/src/main.rs:export` and its `Save a Copy…` item keep their place and their
  `Shift+CmdOrCtrl+S` exactly as they ship — **only the header's button for it goes**,
  and saying so is what keeps this phase from being read as the save model changing.
  That belongs to the save-model phase, which *deliberately not in this phase* below
  names without a number and says why.

  **The header's element children, in order, with their ids**, for Phase 11's reason —
  a clause keyed to an arrangement the spec never gives is one an implementer can
  satisfy two ways:

  `#open`, `#save`, `#status`.

  **Nothing reads that order, and that is a drop recorded as one**, in the idiom Phase
  15 used for tab order. Clause 1 asserts `body`'s children, not the header's; the
  footer's list is held by clause 9 and the driver's clause 4, and the header's has no
  equivalent. The same is true of the 12px shared left column and the 22px button:
  **the only thing that reads the header's geometry is clause 6, and clause 6 is a
  person.** A gate for it would be worth having and is not in this scope.

  **Withdrawn from the header: four children and not three.** `#toggle`, `#numbers` and
  `#fit` go, each leaving `#views-files`, `#views-lines` and `#fit-footer` as the one
  copy — **and `#export` goes with them**, which is a different case and is counted
  separately below rather than folded in silently.

  **Which copy survives is the decision, and the rule it follows is new: the footer sets
  and the header acts.** The fold, the gutter and the fit are *settings* — a reader
  leaves them where they like them and stops noticing them — and the 24px bar that
  already carries the file name and the appearance is where a setting belongs. Open and
  Save are actions, and an action wants the bar the eye starts at.

  > **CORRECTED 2026-10-23, by Phase 27.** The paragraph below is kept as it was
  > written. **The mark is back**, as `Export PDF…` at the header's far end, apart
  > from `#open` and `#save` rather than beside them. **The argument for the split
  > still holds**: the export writes a derived artifact, not the edited document.
  > What this paragraph did not weigh is that this derived artifact is the
  > product, and an output hidden one menu deep had to be asked for at the window.

  **`#export` is neither, and the rule does not stretch to cover it — so it is argued
  on its own.** *Save a Copy…* writes to disk like the other two, so "the header acts"
  would keep it; what separates it is **what** it writes. Open and Save act on the
  document the author is editing — the file in the pane, the one `⌘S` writes and the
  title bar names. The export writes a **derived artifact** to a path the author picks
  once, and a reader who wants it knows to look in `File`. **Its command, its menu item
  and its `Shift+CmdOrCtrl+S` are all untouched** — only the header's button goes, so
  nothing becomes unreachable and no accelerator moves.

  **The two marks are drawn, which is Phase 15's own rule applied rather than a taste
  restated**: a mark a glyph names is a glyph, a mark no glyph names is drawn. No glyph
  in the font means *open a folder* or *write this out*. So a folder for `#open`, and
  for `#save` the floppy — **two internal shapes and not three**, measured: the body
  with its cut corner and the label block, the shutter dropped, because at 14px the
  shutter and the label leave three pixels between them and the mark reads as busy
  before it reads as a floppy. **14px and not the footer's 12**: a 28px bar, and these
  are the window's two primary actions rather than two toggles beside a file name.
  `currentColor`, a 1px stroke, and **every coordinate on a half pixel** — the folder's
  tab apex included, which the prototype first put on a whole one — the footer's
  vocabulary unchanged, because two bars drawing marks two ways would be worse than
  either way alone.

  **Each mark carries `title` and `aria-label` both**, saying `Open…` and `Save`, which
  is `wearAppearance`'s rule and the same one the footer's two marks follow: a bare mark
  names nothing to a screen reader. **`Save` and not `Save as…`** — the prototype was
  labelled for the deferred save model's behaviour and has been corrected, because a
  button that says what it will do next release is the one defect this phase's own
  deferral invites.

  **The hover ground is the affordance, and it is needed here where the footer does not
  need it.** The footer's marks are toggles: they carry their state in their ink, so a
  reader who presses one is told it took. These two are actions with no state to carry,
  and a bare mark on a bar says nothing about being pressable — so the ground comes up
  on hover, `var(--edge)` at a 3px radius with the ink going from `--quiet` to `--ink`.
  **`--edge` and not a new token**: it is `--chrome`'s contrast neighbour in both
  palettes — darker in light, lighter in dark — so one declaration wins both ways, which
  is the property the four token blocks were built to give.

  **28px, which is 27 and the bar's own 1px rule**, down from 47. The buttons are 22px
  — a 14px mark and 4px of padding — so the bar carries 2.5px of air above and below
  them. **24px was tried and is not taken**: it would put the mark at 12px and the two
  bars at one weight, and the header would stop reading as the bar you act from.

  **The padding is 8px on the left and 12px on the right, and the asymmetry is
  deliberate.** A 4px-padded button at 8px puts its ink at 12px, which is exactly where
  the footer's own marks start, so the two bars share a left column; and 12px on the
  right puts the status line's end where `#brand` ends. A symmetric 12px would break
  both alignments to save one number.

  **`#status` keeps its element, its four states and its writer** — `empty`, `current`,
  `stale` and `failed`, composed in Rust and placed by `report`, exactly as they ship.
  Phase 15 said the status line stays in the header and it stays. **What does change is
  its size, and calling that "untouched" would be wrong**: the bar's `font-size: 11px`
  is inherited, so the line drops from the body's 13px. That is the only change to it,
  and it is a change.

  **Two shipped clauses fail on correct code, and re-keying them is this phase's work.**
  Both were run against the prototype rather than reasoned about:

  **Clause 3 fails**, reading *"the header grew 28 to 28: false"*. It asserts that the
  header wraps taller below the 627px its seven visible children derive — three
  children do not wrap at any width. **The property that replaces it is not simply the
  opposite one, and the naive opposite is a trap this phase walked into once already.**

  A clause reading only *the header holds one height across the sweep* is **unfalsifiable
  here**, and that was measured rather than argued: the header's height is **pinned**,
  `height: 27px` on its own rule, and a flex container with an explicit height does not
  grow when its line wraps — **its content overflows instead**. A `flex-wrap: wrap` and a
  900px child read `28 / 28 / 28 / 28 / 28` across the whole sweep, identical to the
  unmutated page. **Switching the pin to `min-height` to make that mutation bite is the
  other trap**: it would make the clause's truth contingent on `#status`'s text never
  wrapping, which is a promise about a string Rust composes.

  **So the pin stays and the clause asserts what a pin can hide.** In two halves, both
  at every sweep width: the header's rect is **the height its own rule declares** plus
  its own border — read off the CSSOM, as `app/driver/drive.mjs`'s clause 4 reads the
  footer's, and **never off `getComputedStyle`** — **and every one of its element
  children sits inside that rect**. **The reason to refuse `getComputedStyle` is not
  the footer's reason, and the difference is worth carrying**: there it resolves to the
  *used* height and would grow with the content, holding however tall the bar got. Here
  the pin means it never grows — it returns `27px` under the mutation too — so it would
  not be wrong, it would be **vacuous**, and it would go on being vacuous on the day
  someone drops the `height` declaration. The CSSOM read fails loudly instead. The second half is the one a pin can lie about, and it is what
  makes `height` a claim rather than a way of hiding an overflow.

  **`header-wraps` is added and it bites, measured in the shipping WKWebView**: with
  `flex-wrap: wrap` on the header and one child wide enough to need it, the header still
  reads 28 — and `#status` sits **34px below the bar's own bottom edge**, the wide child
  14px below it, where the unmutated header has **no child outside it at all**. It owns
  clause 3's new half and reaches nothing else.

  **The sweep keeps a positive control, and this phase says which one it is** — `grew`
  was documented in `checks.mjs` as exactly that, *"a sweep in which the header never
  grew was never narrow, and a brand that survived it has survived nothing"*, and a
  re-key that dropped it silently would leave the clause proving the viewport ever
  narrowed by nothing. **The control is `flex-min`**, which bites only at 240px with the
  58-character name: a run in which it isolates is a run that reached a narrow viewport
  with a full cell. That comment is rewritten in the same pass rather than left
  asserting a control that is gone.

  **Clause 10 throws** in `app/harness/checks.mjs:viewsAreOneSetting`, `#toggle` being
  null. *"The two copies of
  each view toggle are one setting"* has no subject once there is one copy. **It is
  re-keyed rather than withdrawn**: what is left worth asserting is that each footer
  toggle works the pane it names and that its mark shows which state it is in, which is
  the half of the old clause that survives one control. **`views-one-way` is withdrawn**
  — a copy that cannot disagree cannot exist — and `marks-unlit` goes on owning the
  clause alone, which is the arrangement Phase 15's own note said the two were only
  jointly necessary for.

  **Deliberately not in this phase, named so they are not smuggled in.** The save model
  — `Save as…`, a writer that takes a name, `Shift+CmdOrCtrl+S` moving, and the PDF
  landing beside the master — is **a phase not yet appended**, and is deliberately
  referred to that way rather than by a number: `phases[]` holds no such entry, and a
  forward reference to "Phase 17" would resolve to nothing for the reader who went
  looking. The header's second button stays plain `Save` until that phase exists, rather
  than being labelled for behaviour it does not have.
  The status line stays. The panel, the gutter and the footer are untouched. No page
  number, no caret line or column, no word count.

- **Exit gate:**

  1. `cargo test --workspace` passes with **every count unchanged** — 338 passed, 0
     failed, 2 ignored. This phase adds no Rust because it touches none, and the PDF
     does not move for that reason rather than because a test would catch it.
  2. `bun app/typecheck.mjs` exits 0 — Phase 9's check, over a file this phase edits in
     the header's markup, the header's CSS, `fitControls`, `foldControls`,
     `lineControls` and the `#export` click listener, and which also leaves `#toggle`'s
     and `#numbers`' own CSS rules orphaned and **three comments naming a control that
     is gone**: the `#toggle` reference in the footer's `#views` comment, and the
     `color-scheme` note in this file and its twin in
     `app/harness/checks.mjs:paletteTurnsBothWays`, both reading *"what paints the
     `#fit` select, its native arrow and the scrollbars"* — **all of it in the same
     pass**, since a rule selecting nothing and a comment naming a removed control are
     what the next reader trips over. `color-scheme` still paints a select and the
     scrollbars; the select it paints is `#fit-footer`.
  3. `bun app/harness/checks.mjs` and `bun app/harness/checks.mjs --webkit` each print
     **twelve clauses, twelve passed** — the count unchanged, **clause 3 and clause 10
     both re-keyed**, which is a change to two shipped clauses and not an addition.
     **Clause 3** keeps its footer half whole and replaces its header half with the two
     readings above: the header's rect equals its declared height plus its border, and no
     element child of the header falls outside that rect, both at all five sweep widths.
     **Clause 10** keeps every reading it takes of the footer's two toggles — the pane
     each works, and each mark's two inks with the pointer moved off — and drops only the
     header half of each comparison. **What it drops is not an array but a literal**: the
     four-tuple press list it walks names `#toggle` and `#numbers` beside the footer's
     two, and the two header rows go. The requirement that survives and determines the
     rewrite is *each mark's two inks*, which `marks-unlit` is what enforces.
  4. `bun app/harness/checks.mjs --falsify` reports **nine mutations, each isolating
     exactly the clause it owns** — the count unchanged, `views-one-way` withdrawn and
     `header-wraps` added. **A withdrawal and an addition that cancel are still two
     decisions**, and the gate says both rather than reporting a count that did not move.
     `header-wraps` owns clause 3 and `marks-unlit` owns clause 10 alone; **that
     `marks-unlit` now stands where two mutations stood is the point of the withdrawal
     and not a loss**, Phase 15 having argued the pair was jointly necessary only while
     there were two copies to disagree.
  5. `bun app/driver/drive.mjs` prints **four clauses, four passed**, and `--falsify`
     **three mutations, each isolating the clause it owns** — both **unchanged**, and
     that is an assertion rather than an omission: it was run against the prototype and
     passed untouched, its clauses being about the footer's marks and the appearance.
     A phase that edited the header and did not say what the second rig did would leave
     the next person to find out.
  6. **The one reading left to a person**, asked once with that window open, and it is
     two questions because the marks and the affordance are two claims: do the folder
     and the floppy read as *open* and *save* without a second look — and does the
     ground coming up under the pointer say *button*? No script, because there is
     nothing to print.
  7. `git status` is clean after a full run of **clauses 3, 4 and 5** — Phase 12's exit
     gate clause 4, carried forward, and clause 6 is not in the list for Phase 15's
     reason: a person looking at a window makes no run.

- **Close-out:** **`rules/desktop-panes.md`** — three corrections, all to prose written
  the day before by Phase 15, which is what a rule that tracks the code costs and is
  not a sign either phase was wrong. *"Three of the bar's settings are the header's,
  duplicated rather than moved"* becomes one setting each, in one bar. The sentence that
  the header's two devices — a turning chevron, a filled background — are not carried
  across **stays true and is left**; **its own neighbour does not and is corrected**:
  *"the word each says is the header's own: `Files` and `Lines`, the same two controls
  and not new ones"* has no header control left for the word to belong to, and the words
  are now simply the marks' own. **`The
  header has no equivalent rule`** and the paragraph deriving 627px and the heights at
  620 and 500 describe a header that no longer wraps and are corrected, not appended
  to. The `covers:` phrase for the harness's clauses keeps its counts — twelve and nine
  — and the phrase naming the three duplicated settings goes. **The header gains a
  paragraph of its own**: it has never had one, the file having been about the panes
  and the bar, and a header of two drawn marks and a rule about which bar carries what
  now wants naming — **and it gains a `covers:` phrase aimed at it**, not merely the
  removal of the one naming three duplicated settings: §8.1 makes `covers` the
  regeneration target, so a paragraph nothing points at is exactly the gap that section
  exists to close. Cap: 611/615, so it moves; budget **+20**, and the commit says the
  real figure.

  **`rules/desktop-geometry.md`** — *"The control is a `<select>` in each bar"* is
  false again and is corrected to one, in the footer; the sentence added yesterday about
  the list being written twice goes with it, the hazard having gone.

  **Its rect-versus-`offsetHeight` rule needs more than a literal swap, and the phase
  says so rather than discovering it.** That rule's argument stands on the header being
  *fractional* — *"the header is 46.5px at the body's 13px/1.5, which rounds to 47 … at a
  616px viewport the rects give 616 where the same three `offsetHeight`s give 617"*. With
  the header pinned at an integer 28 and the footer at 24, **that overshoot cannot occur
  in this page any more**, so the reading survives as the measurement that established
  the rule rather than as a live instance, and the correction says which it is. The rule
  itself — take box heights off `getBoundingClientRect`, not `offsetHeight` — is
  unaffected and stays. **And the engine is named**: this phase's "down from 47" is the
  WKWebView figure, where the same rule records 46.5 in Chromium, which is exactly the
  distinction that file exists to keep. **342/355, and this is more than line-neutral,
  so it gets a budget rather than 13 lines of hope**: **+15**, the cap moving to 370 in
  this phase's own commit, which says the real figure.

  **`rules/desktop.md`: one sentence, not none** — the first draft said "expected none"
  and that was wrong. It owns the window and the menu, and this phase changes neither;
  but it carries *"a menu item and the button beside it run one code path and not two"*
  about the `File` submenu, and `Save a Copy…` stops having a button beside it. The
  sentence is corrected to say which items still have one and which is now the menu's
  alone. **The rest is still verified by grep at close-out rather than asserted here**,
  since it declares `app/dist/index.html` among its sources and stands at 645/650.

  **`README.md` — four sentences and not one, and they are named because the first
  draft of this close-out asserted a scope smaller than the damage.** §6's close-out
  hook makes user-facing documentation part of *done*, and a README telling a reader to
  press two header controls that no longer exist is the failure that hook exists to
  stop. Found by grep rather than by memory:
  *"…so you need not go back to the header for them"* — the tail of the sentence Phase 15
  added, which becomes that the bar carries them, full stop;
  *"`Lines` in the header numbers the pane and marks the line your cursor is on"*;
  *"`Files` in the header folds the list away and brings it back"* — each re-pointed at
  the mark in the bar that now does it; and one new sentence saying the header is Open
  and Save. **Verified by grep at close-out** — `grep -n 'header' README.md`, and **the
  narrower `'in the header'` is not the method**: it misses the first of the four, whose
  tail reads *back to the header*. The wide grep returns six hits, of which
  *"The header says where the page stands"* stays true — `#status` stays — and two are
  table-header prose in the markdown reference.

  **Phase 15 takes a dated `CORRECTED` note in place**, per §6.1's third bullet, against
  one sentence: *"The controls are duplicated and not moved, and that is the decision
  the rest of the phase hangs off."* Duplicated was the decision then and the phase said
  what would end it; this is that ending, and the rest of Phase 15 — the footer's
  controls, the cell, the marks — stands exactly as it shipped.

  **`specs/pdf_renderer_spec.md` takes one too, and it is another spec's**, which is why
  it is argued rather than assumed. Its shipped sentence *"The control is a `<select
  id="fit">` in the header, beside `Lines`"* sends a reader to a bar that no longer has
  either. **This is not §6.1 step 1's supersede**: `mpdf-009`'s phase delivered the fit,
  its ten options and the cap that is its own last option, and every one of those
  stands — what changed is which bar it is in. A stale *decision statement* gets the
  dated note; the work is untouched.

  **OQ-11 takes a dated note.** It asks what the footer's interactive controls cost a
  screen reader; the **header** now carries two controls with no text either, named only
  by `title` and `aria-label`, and the window's bare marks have gone from two to four
  while its worded buttons have gone from five to none. The question is unanswered and
  wider.

  **`specs/pdf_renderer_spec.md`'s `last_updated` is bumped in the same pass**, which §6
  requires of every revision and a dated note is one. **Its Phase 3 gate clause 6 —
  *"Every control in the header is toggled … the `Sections` panel and `Lines`"* — is
  left as it stands, deliberately**: a gate is the record of what was run when that phase
  shipped, and rewriting it would make the record claim a run that never happened. The
  dated note above it is what tells a reader the header has since changed.

  **`notes-ivan/letur_footer.md` is reconciled again**, and Phase 15 is the reason it is
  named rather than forgotten: that phase made reconciling this note an explicit
  close-out item, on the argument that *"a working note that a reader would take for a
  live constraint is worse than no note"*. Its "Deliberately NOT in v1" list says the fit
  select stays in the header, and Phase 15's own note at the top affirms it. Both are now
  false: the fit is in the footer alone.

  **`CLAUDE.md`: none needed.**

  **Commit plan.** One push, three commits: the header's markup and CSS; the harness's
  two re-keyed clauses and its two mutation edits; and the rules, README and spec
  reconciliation above.

### Phase 17 — Save as, and the mark that says so

*Produces the observable: **yes**, in four cases, and the fourth is the point.* A Save-as
lands a markdown file inside the project, and `project/src/document.rs:render_project` reads
**every** path except `edited` off the disk — its `read` closure substitutes the pane's
buffer for that one file and calls `std::fs::read` for the rest. So a Save-as onto the
master, onto a section or figure the master names, or onto a path the master names that
does **not exist yet**, changes what the next compile produces. The third case already
ships as a test —
`app/src/preview.rs:a_section_that_does_not_exist_yet_is_watched_and_then_compiles` takes
the pane from no PDF at all to a PDF the moment such a file appears — and this phase
inherits that behaviour rather than inventing it.

**There is a fourth case, it is the default configuration, and it is named here rather
than left to be found.** The three above are about what the write *lands on*; this one is
about what the pane *stops standing in for*. `render_project` substitutes the buffer for
`edited` **only**, so the moment a Save-as moves `edited` away from a file the master
names, that file goes back to its own on-disk text in the next compile. Pane holding the
master with unsaved edits, Save-as under a new name, and **the page changes** — the
author's text is now in the new file and the master is what it always was on disk.
**This is correct rather than a defect**, and the phase says which: the page stops
standing in for a file the pane no longer holds, which is the only honest thing it can
show. **It is a state this app has never been in**, because `Session::set_edited` cannot
produce it — `refused_while_dirty` blocks exactly that, which is what the dirty refusal
is *for* — and this phase deliberately bypasses that guard. Gate clause 1 asserts it
rather than asserting it away.

**The first draft of this phase claimed the opposite**, that confinement kept it off the
observable; confinement bounds *where a file lands*, not *what a compile reads*, and gate
clause 1 is keyed to the difference.

Appended 2026-08-30, per §6.1 step 2: the desktop app's chrome, its menu and its file I/O
are this spec's subject, and `mpdf-010` owns the project rather than the save.
**Strictly after Phase 16**, which named this in terms — *"the save model … is a phase not
yet appended"* — and deliberately withheld the label so a button would not say what it
would do next release. This is that release.

**It is asked for rather than prototyped**, which inverts this repo's usual order for UI
work, so round 0 has more to do than usual and the scope says where to point it.

- **Scope:** **`app/src/document.rs`** — the writer, beside `create_file` and
  `trash_file`; **`app/src/preview.rs`** — one `Preview` method and one `Session` method;
  **`app/src/main.rs`** — two commands and the menu; **`app/dist/index.html`** — the
  header's second button, its handler and its two names; **`app/harness/`** — one clause
  and one mutation.

  **No new capability and no new dependency**: `app/capabilities/default.json` already
  carries `dialog:allow-save` for the export, and this is its second caller.

  **The writer goes in `document.rs`, not `preview.rs`, and that is forced rather than
  chosen.** `app/src/document.rs:landing` is private, and it is the confinement rule a
  write needs — canonicalize the parent, which exists, join the final component, require
  the result under the resolved root. `create_file` and `trash_file` are its **two**
  existing callers, so this is its **third**, and the file's own pattern is that the
  confined filesystem operations live beside each other. Widening `landing`'s visibility
  to call it from `preview.rs` would buy nothing and split the pattern.

  > **CORRECTED 2026-08-30, by Phase 18.** The paragraph below is kept as it was
  > written and its first sentence was reversed the same day it shipped. **A path
  > outside the root is not refused**: `save_file` no longer asks `landing`, which
  > is back to `create_file` and `trash_file`, and a Save-as writes wherever the
  > author points it. **The rest of the paragraph stands** — the project still does
  > not move, and re-rooting is still what `Open…` is for. **The argument recorded
  > below was retrofitted**, which Phase 18 says rather than restates: what drove
  > the confinement was that `landing` already existed and reusing it was free.

  **A path outside the root is refused, in `create_file`'s words and not
  `trash_file`'s** — *"{path} would land outside this project"*, which is the one written
  for a write. **The project does not move.** Opening a document elsewhere is what
  `Open…` is for, and a Save-as that silently re-rooted the window would change which
  file compiles without saying so. **This is a decision about the project, not about the
  PDF** — the preamble above says why those are different.

  **It overwrites, and the native panel's own replace confirmation is the guard.** This
  is deliberately *not* `create_file`'s rule: that one uses `File::create_new` so
  *already exists* is the filesystem's answer, which is right for a `+` gesture that
  invents a name and wrong for a Save-as, whose whole purpose is sometimes to replace.
  `NSSavePanel` asks before it returns a path that exists, so the confirmation exists and
  is the platform's — the same argument `specs/file_panel_spec.md` records for the Trash
  being the platform's undo. **Nor does it refuse the main**, which is where it parts from
  `Session::trash`'s explicit refusal: deleting the file that compiles leaves the project
  with nothing to compile, where writing the pane over it leaves a project that compiles
  the pane. Both refusals are named here so neither is read as forgotten.

  **`create_file`'s third rule is adopted, and it is a third decision rather than an
  oversight.** `document::kind_of` is that command's first gate — markdown or a
  bibliography, `.md`, `.bib`, `.yml`, `.yaml` — and a Save-as takes it **unchanged**,
  refused in `create_file`'s own words, *"a new file is a .md, .bib, .yml or .yaml"*
  wording included. **One sentence and one rule**: it reads slightly off for a save, and
  it is reused intact anyway so that nobody quietly reworks one caller's copy and drifts
  the two apart. The reason is the panel and not symmetry:
  `document::files_under` filters every row through `kind_of`, so a Save-as to `notes.txt`
  would write a file the panel can never list while the pane holds it, `Status::edited`
  would name a path with no row, and **no gesture in the window could get back to it**.
  `specs/file_panel_spec.md` §1.2 opens *"Four kinds of file are listed and nothing
  else"*, and a save that made a fifth would be this app's only way to strand its own
  author. **The dialog carries the matching `filters`**, the export already passing one,
  so the refusal is the floor rather than the first thing a reader meets.

  > **CORRECTED 2026-08-30, by Phase 19.** *"The pane then holds the new file"* is true
  > only **inside the project** now. Phase 18 made an outside destination reachable and
  > moved the pane there with it; Phase 19 narrowed that back — a save outside the root
  > writes the file and leaves the pane holding what it held, which makes it a copy, and
  > a receipt in the footer says so. **The rest of the paragraph stands**, and the
  > inside path is the one it describes, unchanged. **The inside set is also narrower
  > than this paragraph knew**: `Preview::save_as` now asks `document::confined`, which
  > canonicalizes and refuses an in-root symlink to an outside target where
  > `document::landing` resolved only the parent and accepted it.

  **The pane then holds the new file, and it takes one method rather than two calls.**
  `Session::set_edited` **cannot** be composed with `Preview::save` to get there:
  `set_edited` calls `refused_while_dirty(SWITCHING)` and, when the buffer is dirty,
  **sets a divergence and returns `Ok(())`** — a silent success where the pane keeps the
  old file. Save-as is precisely the gesture made with unsaved work, so composing the two
  would fail exactly when it is used. **So `Preview::save_as` writes the bytes, moves
  `saved` to the buffer as `Preview::save` does — which is what makes the buffer clean and
  what makes this write's own filesystem event take `External::Unchanged` — and only then
  moves `edited` and re-arms.** `main` does not follow: the file that compiles and the
  file that is edited are two, per `mpdf-010` Phase 2, and a Save-as of a section is not a
  claim about which master compiles. **The writer in `document.rs` hands back the landed
  path**, where `create_file` returns `Result<(), String>`, because `Preview::save_as`
  needs the path it actually wrote in order to set `edited` to it.

  **The `Session` half has three duties the watch will not do for it, and naming them is
  this phase's least obvious work.** `Session::trash` is the precedent, and its own comment
  records that the watch cannot be relied on here. **It must recompile**, because the
  preamble's four cases are exactly changes to what the next compile reads and the write's
  own event will not cause one: once `edited` has moved, `watch::classify` answers on first
  match and that match is `Change::Edited`, whose `reload()` answers `External::Unchanged`
  — the buffer and the file agree, `save_as` having just made them agree — so `on_change`
  sets `announce = false` and compiles nothing. **It must rebuild the tree by hand**,
  `preview.tree = document::files_under(&root)`, exactly as `trash` does, because that same
  first match means the event never reaches `Change::Tree`: the newly saved file would
  otherwise have **no row in the panel**, or have one only depending on where the debounce
  fell relative to the move, which is worse. **And it must announce**, `(self.on_render)()`,
  which is what carries the new `Status` to the footer cell and the marked row. Built to
  "moves `edited` and re-arms" alone, a Save-as leaves a stale page, an unlisted file, and a
  cell and a title bar that update only by luck.

  **The command retitles the window, which is a fourth writer of the title and not a
  free ride.** `Session::set_edited` does **not** set the title — `app/src/main.rs`'s
  `open_document`, `set_main` and `set_edited` commands each call `window.set_title`
  themselves, and `set_appearance`'s own comment names that route. The new command joins
  them.

  **The panel needs somewhere to open, and that is a second command.** `Status` carries
  root-relative spellings only, so the page cannot build an absolute path — which is
  exactly why the export has `Preview::export_path` and a command of its own. **The
  Save-as panel opens on the edited file's own directory and its own name**, which is what
  a Save-as defaults to everywhere; with no default the native panel opens wherever macOS
  last was, outside the project, and this phase's own confinement would then make refusal
  the *normal* first outcome. It refuses before the dialog for the same reason
  `export_path` does — no document open, no panel.

  **The header's floppy is `Save as…` — one button — and plain `Save` keeps `⌘S` and the
  menu.** **This is decided, not open**, and the argument for it is this app's own rather
  than a convention borrowed from editors that work differently. **A button earns its
  place by being the thing a reader cannot guess.** `⌘S` is the one chord every author
  already has in their fingers and it is unchanged, so a visible plain-Save button would
  be chrome for a gesture nobody needs help finding; Save-as is the one reached for rarely,
  guessed at never, and worth 22px. **And this window is not one where an unsaved document
  is at risk of being lost from view**: the page follows the pane and not the file — the
  PDF is what the pane says, per §2's *"the preview shows the PDF itself"* — so the reader
  is looking at their unsaved work the whole time, which is exactly the pressure a
  prominent Save button relieves elsewhere and does not have to relieve here.

  **Two buttons is the rejected alternative and it is recorded as rejected**, so a later
  reader does not take its absence for an oversight: it is what most editors ship, and it
  would put a second mark in a 14px box Phase 16 measured as already crowded at two
  internal shapes, to make visible a gesture `⌘S` already serves. **`#save` keeps its
  id**, so the harness clause below and `rules/desktop-panes.md`'s header paragraph both
  key to a name that does not move.

  **One consequence named because the close-out has to carry it**: after this phase plain
  `Save` has no button at all, which retires the reason `app/src/main.rs:SAVE` emits an
  event rather than acting — *"a menu item and the button beside it run one code path and
  not two"*. The emit stays, the comment does not.

  > **CORRECTED 2026-10-23, by Phase 27.** The paragraph below is kept as it was
  > written. **The export took `Shift+CmdOrCtrl+E`**, not `⌥⌘S` and not its old
  > chord back. The argument against an accelerator nobody guesses no longer
  > applies to it, because the web host has bound ⇧⌘E to `export` since
  > `ltr-001` and the two windows are the same page. `Shift+CmdOrCtrl+S` stays
  > `Save as…`'s.

  **`Shift+CmdOrCtrl+S` moves to `Save as…`**, which is where every other application puts
  it. **`Save a Copy…` then takes no accelerator**, extending Phase 16's own argument for
  withdrawing its button — *"a reader who wants it knows to look in `File`"* — rather than
  spending a second, more obscure chord on it. The named alternative is `⌥⌘S`; the
  argument against it is that an accelerator nobody guesses is not better than the menu
  item it duplicates. `app/src/main.rs:menu`'s own comment records that Phase 3 *"spends
  the accelerator rather than taking one back"*, so a phase moving one says so.

  **"The PDF landing beside the master" is already true and is not this phase's work.**
  Phase 16's sketch of the save model listed it, and it ships: `Preview::export_path` is
  `document::default_output(main_path())`, the master's own path with a `.pdf` extension,
  and its doc comment argues that choice against naming the file in the pane. **Saying so
  is what stops this phase claiming a fourth deliverable it would not build.** If the
  sketch meant an export that writes there *without* asking, that is a different decision,
  it is not taken here, and round 0 is where it should be raised.

  **The mark and its two names.** The floppy's `title` and `aria-label` both become
  `Save as…`, the correction Phase 16 deliberately deferred. **Whether the mark itself
  should change is an open call and the phase does not pre-empt it**: a bare floppy reads
  as *save*, and the conventional Save-as mark is the same body with a pencil or an arrow,
  a third internal shape in a box Phase 16 measured as crowded at two. Drawn once and
  looked at, per this repo's order for UI work, before it is written down.

  **Deliberately not in this phase.** No autosave. No recent-files list. No change to
  `Save`, to `Open…`, to the export's bytes or to its default path. **Folder creation is
  re-admitted and that is recorded rather than denied**: `specs/file_panel_spec.md` §1.2
  makes folder creation a non-goal *of the panel's `+` gesture*, and an `NSSavePanel`'s
  own New Folder button creates the directory on disk before it returns, so the parent
  canonicalizes and `landing` accepts. The non-goal stands where it was written; this
  phase does not extend it to what the OS's own panel can do, and says so rather than
  letting a reader find it.

- **Exit gate:**

  1. `cargo test --workspace` passes with **four new Rust tests keyed to the preamble's
     four cases and not to invariants that survive them**, each comparing the PDF
     byte-wise against the compile before the save — which §2's *"Why the exported file is
     byte-identical to the CLI's"* is what licenses. **Every one states its starting
     buffer**, because the fourth case makes the starting state load-bearing rather than
     incidental:
     - a Save-as onto a path the master names — **one other than the path the pane
       holds**, since saving onto that one writes identical bytes and moves nothing —
       **moves the PDF**, from a clean buffer;
     - a Save-as onto a path the master does **not** name leaves it byte-identical,
       **from a clean buffer** — this is the one that is false from a dirty one, and
       saying so is the correction;
     - **the fourth case**: pane on a file the master names, buffer **dirty**, Save-as
       under a name the master does not name — the PDF **moves**, the master reverting to
       its own on-disk text, which is the behaviour the preamble argues is correct;
     - a Save-as aimed outside the root is refused with `create_file`'s sentence and
       writes nothing.

     **The first draft got clause 1 backwards** — asserting `project_root`'s answer,
     `Preview::main` and the asset list unchanged is true in every case *including* the
     ones where the PDF moved, so a test written that way passes for the wrong reason.
  2. Three further Rust tests for the failure modes the code makes easy to get wrong: a
     Save-as with a **dirty buffer** moves the pane to the new file rather than setting a
     divergence and returning `Ok(())`, which is what composing `save` with
     `Session::set_edited` would do; a Save-as **onto an existing file** overwrites rather
     than refusing, which is what reusing `create_file`'s `create_new` would do; and a
     Save-as to a `.txt` is refused, which is what dropping `kind_of` would allow. **And
     one for each of the `Session` half's three duties**: the page recompiles, the new
     file has a row in `Preview::tree`, and a `Status` was announced — none of which the
     watch does, and all three of which a build to "moves `edited` and re-arms" omits.
  3. `bun app/typecheck.mjs` exits 0.
  4. `bun app/harness/checks.mjs` and `--webkit` each print **thirteen clauses, thirteen
     passed** — one added, and adding it is what ends the drop Phase 16 recorded when
     nothing read the header's children. It asserts the second button's `title` and
     `aria-label` are equal and say `Save as…`, which is `wearAppearance`'s rule and the
     page's only visible change.
  5. `bun app/harness/checks.mjs --falsify` reports **ten mutations, each isolating the
     clause it owns**, in both engines. The one added is **`save-as-mislabelled`**, and it
     is named here for Phase 16's reason: it rewrites `#save`'s `aria-label` to `Save`
     while leaving its `title` at `Save as…`, so the two disagree and the clause's equality
     reading is what catches it. **It must be measured to bite before it is trusted**, as
     `header-wraps` was, and it owns clause 4 alone.
  6. `bun app/driver/drive.mjs` prints four clauses, four passed, and `--falsify` three
     mutations each isolating its clause — **unchanged, and this is a regression check
     rather than a reading about the dialog**. Saying so is the correction: a native save
     panel is the window's and not the page's, the stub cannot open one, and no clause in
     that rig looks at it. The dialog is clause 7's, and clause 7 is a person.
  7. **The readings left to a person**, at the window, and the expectation is stated so a
     second person can reproduce them: `⇧⌘S` opens a panel **on the edited file's own
     folder, with its own name filled in**; the pane and the title bar both hold the new
     file afterwards, with unsaved work carried into it rather than left behind; a save
     aimed outside the project says *"… would land outside this project"* and writes
     nothing; and the mark still reads as *save something* once its tooltip says `Save
     as…`.
  8. `git status` is clean after a full run of clauses 4, 5 and 6.

- **Close-out:** **`rules/desktop.md`** — the menu's three accelerators become two plus a
  moved one; the sentence Phase 16 just corrected — *"`Open…` and `Save` have that button,
  in the header; `Save a Copy…` is the menu's alone"* — is corrected again, which is what
  a rule that tracks the code costs; *"registers sixteen commands"* gains the two this
  phase adds; and the file I/O paragraph gains the **second writer of a path the author
  did name in a dialog**, beside the export. 648/650, so it needs a budget.

  **`rules/desktop-project.md`** — `landing` gains its **third** caller. Its
  *"`app/src/document.rs:create_file` is the one caller"* is **already false** before this
  phase touches it, `trash_file` having become the second, and the file contradicts itself
  a dozen lines later; this phase corrects that as well as adding its own. **158 body
  lines and not 157**, cap 165, so the budget survives — the figure is re-derived here
  because the first draft cited it wrong.

  **`rules/desktop-panes.md`** — the header section Phase 16 added says the two actions
  act on the document being edited; a Save-as still does, and what changes is the name the
  mark carries and the clause that now reads it. **Its two clause counts move and the
  close-out names them rather than leaving them to a sweep**: the `covers:` phrase *"the
  twelve clauses it asserts as properties and the nine broken pages that falsify them"*
  and the body's *"asserts twelve clauses … falsified first against nine broken copies"*
  both become thirteen and ten. The frontmatter edit is free of the cap and the body's is
  not: **635/635 exactly, budget +10**, and the commit says the real figure.

  **`README.md`** — *"`⌘S`, or the Save button, writes the pane back to whichever file it
  is holding"* stops being true of the button; *"**The header is Open and Save**"*, added
  by Phase 16, becomes false; and the `File → Save a Copy…` sentence names an accelerator
  that has moved. **Verified by grep at close-out**, and the grep is stated because the
  enumeration is not trusted: `grep -n 'Save\|header' README.md`.

  **OQ-11 takes a dated note, and it is narrower than the first draft claimed.** OQ-11
  asks what bare marks cost a **screen reader**; whether `title` paints a native tooltip
  is a *sighted* reader's question and answering it answers no half of OQ-11. The reading
  is worth recording on its own: `title` renders in the shipping WKWebView, taken at the
  window on 2026-08-30 on all four bare marks after Phase 16 shipped, and **neither rig
  can see a native tooltip** so nothing automated has ever confirmed it or ever will.

  **Commit plan.** One push. The writer and its refusal; the two commands, the menu and
  the accelerators; the page's button and its names; the harness clause and its mutation;
  then the rules, the README and the reconciliation.

### Phase 18 — Save as saves anywhere

*Produces the observable: **yes**, and it is Phase 17's fourth case at a destination this
phase newly permits rather than a fifth case of its own.* Pane on a file the master
names, buffer dirty, saved to a folder outside the project: `edited` leaves that file,
`document::render_project`'s closure stops substituting the buffer for it, the section
reverts to its own on-disk text and **the page moves**. That is exactly the mechanism
`app/src/preview.rs:a_save_as_off_a_dirty_named_file_moves_the_page` already pins; only
the destination is new.

**The first draft of this phase claimed the opposite and cited the wrong evidence.** It
argued from the *destination* — a file outside the root is named by no master, watched by
nothing, read by no compile — which is true and beside the point, because case 4 is about
what the pane **stops standing in for**, and an outside path is by construction a name the
master does not name. It offered `Pane::Away` as proof of safety when `Pane::Away` is
precisely the state that means *the buffer stands in for nothing the compile reads*. Gate
clause 2 below is split in two because of it: a clean buffer is byte-identical, a dirty one
moves, and the clean-only wording of the first draft excluded the very case that falsified
its headline.

Appended 2026-08-30, per §6.1 step 2. **It reverses a decision Phase 17 shipped the same
day**, so that phase's scope statement — *"A path outside the root is refused … The
project does not move"* — takes a dated `CORRECTED` note pointing here, against the half
that was reversed and not the half that stands. **The mechanism is
recorded rather than left arguable**: step 1 ("removes or contradicts shipped work → never
a phase") plausibly matches, and it is not taken, because Phase 17's Save-as is not
removed — cutting it would read as never built, which §1.1 calls the false report. A phase
plus step 1's third bullet is the combination, and this sentence is here so a later round
does not reopen it.

**The reversal is the author's, and why the original decision was wrong is worth recording
rather than smoothing over.** Phase 17 justified the confinement as a decision about the
project: `Open…` is how you go elsewhere. **That argument was retrofitted.** What drove it
was that `app/src/document.rs:landing` already existed and reusing it was free, and that a
root which never moves is a root nobody has to think about. A review round confirmed the
reasoning without challenging the premise, because the premise was presented as settled —
the failure mode §7.1's clean-room framing exists to catch, and did not catch here because
the author framed it out of scope. **A `Save as…` that cannot save where the author points
it is not the gesture that name denotes in any application they have used.**

- **Scope:** **`app/src/document.rs`** — `save_file` stops asking `landing`;
  **`app/src/preview.rs`** — one call site, one fallback, and the tests keyed to the
  refusal; **`app/src/main.rs`** — one doc comment; **`README.md`** and two `rules/` files.
  **The page does not change**, and clause 4 says so.

  **What goes is one call and one refusal.** `save_file` keeps `kind_of`, keeps
  `std::fs::write`, keeps handing back the path it wrote, and stops requiring the result
  under the root. **`landing` keeps its other two callers** — `create_file` and
  `trash_file` — so it returns to two rather than being retired. **`save_file`'s `root`
  parameter goes with the call**, nothing else in the function reading it: `kind_of` takes
  a `&str` and `landed` was `landing`'s only product. **Its contract changes and is stated
  rather than left implicit**: the target becomes `path` as given, so a caller passing a
  relative path would resolve it against the process working directory and not the
  project. No live caller does — the dialog always answers absolute — but the function is
  `pub`, and this is the sentence that stops the next caller getting it wrong.

  **`Preview::save_as` loses its `root` binding with it**, and that is a forced call-site
  edit rather than a discovery: the `let root = self.root.clone().ok_or(…)?` exists only to
  feed `save_file`, so it goes, and with it that method's "no document is open" guard on
  the root. Harmless — the `self.edited.is_none()` guard remains and `open_at` sets root
  and edited together — and named here so an implementer does not reinstate it.

  **The window keeps compiling the project it had, and that is a decision this phase takes
  rather than inherits.** The alternative — re-rooting to the saved file, which most
  editors do — is **rejected** for Phase 17's own reason applied to a different question: a
  Save-as that silently changed which document compiles would change what the window shows
  without saying so, and this app already has a gesture meaning *open that other thing*. So
  `main` does not move, `Preview::root` does not move, and the pane holds a file outside
  the project it is compiling.

  > **CORRECTED 2026-08-30, by Phase 19, and it is the last clause that was reversed.**
  > `main` and `Preview::root` still do not move — re-rooting is still rejected, on this
  > paragraph's own argument. **The pane no longer holds a file outside the project**:
  > `Preview::save_as` asks `document::confined` and `document::spell` after the write and
  > moves `edited` only where both answer, so a save outside the root is a copy. The
  > paragraph below on `edited_relative`'s fallback goes with it — the fallback covered a
  > state that can no longer occur, and **that close-out is what manufactured the
  > ambiguity Phase 19 was found by**: a footer cell renders the path's last segment, so
  > a bare name said nothing about where the file was.

  **The bar must still name what the pane is holding, and without a fallback it stops.**
  `Preview::edited_relative` is `document::spell(root, edited)`, and `spell` is a bare
  `strip_prefix` — **guaranteed `None`** for a file outside the root. `Status::edited` would
  go null, the page's `editedPath = state.edited ?? null` would take the empty branch, and
  the footer's left cell would blank *while a document is open and the pane holds it* —
  an empty state that page's own comment reserves for no document at all. **So
  `edited_relative` falls back to the absolute path** when `spell` declines. The page needs
  no change: it already renders the cell as `path?.split('/').pop()`, so an absolute path
  shows the bare name, which is what the cell has always shown. `panelRows` compares the
  same value against its rows and matches none, which is correct — there is no row.
  **`edited_relative` has a second reader, named because its comparison depends silently
  on the spelling**: `Session::trash`'s `held` tests it against a root-relative row path,
  so an absolute value answers `holding = false` — identical to today's `None`, and
  correct, the pane's outside file having no row to trash.

  **The rest of the asymmetry is accepted and not mitigated.** A file saved outside the
  root has **no row in the panel** — `document::files_under` walks the root — and **is not
  watched**, `Session::arm` starting the watcher there, so an external edit will not redraw
  and the pane will not learn it moved underneath. The mitigation for both is re-rooting,
  which the paragraph above rejects.

  > **CORRECTED 2026-08-30, by Phase 19.** *"The mitigation for both is re-rooting"* was
  > wrong, and neither this phase nor its review round found the third option: **not
  > moving the pane at all mitigates it completely**, the state that produces the
  > asymmetry ceasing to exist. A file saved outside the root still has no row and is
  > still unwatched — it is simply no longer a file the pane can be holding.

  **`Session::save_as`'s three duties are unchanged and one now does less.** It still
  compiles, still announces, still rebuilds the tree by hand — the rebuild simply finds
  nothing new when the file landed outside, which is correct rather than a no-op to remove:
  the same call is what lists the file when it landed inside, and branching on where it
  landed would be two paths where the walk is one.

  **One absolute claim is softened rather than kept.** "Read by no compile" is false
  through symlinks: `landing` canonicalized only the parent, and `std::fs::write` and
  `std::fs::read` both follow links, so an in-root symlink to an outside target is written
  and read outside the root. **That was already reachable under Phase 17** by naming the
  link's in-root path, so this phase adds a spelling and not an effect — but the wording
  has to stop claiming otherwise.

  **Deliberately not in this phase.** No re-rooting. No watching a file outside the root.
  No second panel section for files elsewhere. `kind_of` stays, so a `.txt` is still
  refused, for Phase 17's reason which the panel's filter still gives.

- **Exit gate:**

  1. `cargo test --workspace` passes. **The refusal test is inverted, not deleted** —
     `a_save_as_outside_the_project_is_refused` becomes a test that the write succeeds,
     that the pane holds the outside file, and that `Preview::main` and `Preview::root` are
     **unmoved**, which is this phase's own decision and the half a deletion would leave
     unasserted. That assertion is about re-rooting and not about the PDF: Phase 17's
     warning that main-and-root-unchanged holds even where the page moved is why clause 2
     carries the observable and this one does not.
  2. **Two tests and not one, because the headline turns on the starting buffer.** From a
     **clean** buffer, a Save-as landing outside the root leaves the PDF byte-identical.
     From a **dirty** buffer, with the pane on a file the master names, the same save
     **moves** the PDF — Phase 17's fourth case, now reachable outside the project, and the
     case the first draft's clean-only wording excluded.
  3. A test that the outside file gets **no row** in `Preview::tree`, and one that
     `Status::edited` **still names it** — non-null, ending in the file's own name — which
     is the fallback above asserted rather than described.
     **Every outside destination in clauses 1 to 3 takes a name of its own.** They write
     into the shared `letur-test-<pid>/` parent `scratch_dir` sits under, cargo runs them in
     parallel, and a reused `escape.md` with a `remove_file` beside it would race a sibling
     — the shape of the flake Phase 17 fixed one of in `counted()`, and not one to
     reintroduce a phase later.
  4. `bun app/typecheck.mjs` exits 0; `bun app/harness/checks.mjs` and `--webkit` each
     print thirteen clauses, thirteen passed; `--falsify` reports ten mutations each
     isolating its clause in both engines. **All unchanged, and measured against the page
     as it lands** — an in-flight change gives the refusal bar a lifecycle, and this phase
     makes that bar rarer without removing it.
  5. `bun app/driver/drive.mjs` and `--falsify` pass, unchanged.
  6. **The reading left to a person**: `⇧⌘S`, navigate out of the project, save — the file
     is written where you put it, the pane and the title bar hold it, **the bar still names
     it**, and the page still shows the project you were compiling.
  7. `git status` clean after a full run of clauses 4 and 5.

- **Close-out:** **`rules/desktop-project.md`** — `landing` returns to two callers, and the
  sentence Phase 17's close-out corrected to three is corrected again, which is what a rule
  that tracks the code costs when a decision is reversed in a day.

  **`rules/desktop.md`** — **an addition and not a correction, and the first draft had this
  backwards.** `save_file` appears nowhere in that file: Phase 17's promised "second writer
  of a path the author did name in a dialog" never landed in its file-I/O paragraph, so
  there is no sentence to correct. The writer is added, already unconfined. **Its `covers:`
  still says "the sixteenth command" where the body says eighteen** — pre-existing debt
  from Phase 17, fixed in the same pass since §8.1 makes `covers` the regeneration target.

  **`app/src/main.rs:save_as_path`'s doc comment, two sentences and not one.** It says a
  panel with no default would open outside the project "where `save_file`'s confinement
  would make refusal the *normal* first outcome" — that justification dies here; and it
  asserts `Status` carries "root-relative spellings only", which the fallback falsifies.
  The command is still right, a Save-as defaulting to the current file's folder everywhere,
  so both sentences are corrected and the code is not.

  **`rules/desktop.md` carries the same falsified invariant**: *"`Preview::status` spells
  it with `document::spell` exactly as the row is spelled"* is no longer true of a pane
  outside the root, and it is corrected beside the writer this phase adds.

  **`README.md`** — *"It saves **inside the project** — a name outside it is refused,
  because opening a document somewhere else is what `Open…` is for"* is false and is
  rewritten, including the asymmetry: a file saved outside the project is not listed and is
  not watched.

  **Phase 17 takes a dated `CORRECTED` note** against its scope statement, per §6.1's third
  bullet.

  **Commit plan.** One push, two commits: the writer, the fallback and the tests; then the
  rules, the README, the doc comment and the note.

### Phase 19 — the pane stays in the project, and a save says so

*Produces the observable: **it stops one from moving**, which is the honest wording and
not "no".* Phase 18 produced the observable through Phase 17's fourth case: a dirty pane
saved out of the project moved `edited` off a file the master names, and that file
reverted to its on-disk text. **This phase removes that path** — `edited` never leaves the
root — so the PDF that moved becomes byte-identical, and the shipped
`a_save_as_outside_from_a_dirty_buffer_moves_the_page` inverts from `assert_ne!` to
`assert_eq!`. What the fourth case does *inside* the project is untouched.

Appended 2026-08-30, per §6.1 step 2. **It narrows a decision Phase 17 shipped and
reverses one Phase 18 shipped**, both the same day, so both take dated `CORRECTED` notes.

**It was found at the window, and the finding is the phase.** The author saved to a folder
outside the project and the footer named the new file — correctly by this app's rules, and
misleadingly, because that cell renders `path.split('/').pop()` and a bare name says
nothing about where a file is. **The ambiguity was manufactured by Phase 18's own
close-out**: `Preview::edited_relative` gained an absolute-path fallback so an outside pane
would not blank the cell, which stopped a blank and shipped a cell that names an outside
file exactly as it names a project one.

- **Scope:** **`app/src/preview.rs`** — `Preview::save_as`, `Session::save`,
  `Session::save_as`, `edited_relative`; **`app/src/main.rs`** — the two commands pass a
  sentence through; **`app/dist/index.html`** — one footer cell and the two save handlers;
  **`app/harness/stub.mjs`** — its `save` answer; **`app/harness/`** — one clause and one
  mutation.

  **The pane follows a save inside the project and does not follow one outside it.** That
  is the decision, and it is the third option Phase 18 did not consider. That phase
  accepted an asymmetry it could not mitigate — an outside file has no row and no watch, so
  an external edit will not redraw — and argued the only mitigation was re-rooting, which
  it rejected. **Not moving the pane mitigates it completely**, the state that produces it
  ceasing to exist. Inside the root, `Save as…` is unchanged and still what Phase 17 built.
  A save outside is therefore **a copy**, and the receipt says so rather than leaving it to
  be inferred from a cell that did not change.

  **The predicate wants both halves, which is `document::trash_file`'s recorded shape** —
  *"the name is under the root, and something is at it"*. `document::spell` alone is **not**
  it, and the first draft of this phase said it was: `spell` is a component-wise
  `strip_prefix`, so `root.join("../escape.md")` strips to `../escape.md`, answers `Some`,
  and would be judged **inside** — after which the pane follows the file out of the project
  and, where a master names that spelling, the case this phase exists to remove fires
  anyway. `document::confined`'s own comment names the trap in those words: *"`root.join("../b")`
  survives a component-wise `starts_with` textually, `..` and all"*, which is why it
  canonicalizes. `save_as` is a command taking the page's `path` verbatim, so the standard
  is `set_main`'s and not the dialog's.

  **So: a canonicalized comparison decides the confinement, and `spell` decides the
  spelling.** `document::confined` is the first half and is asked *after* the write, when
  the file exists for it to canonicalize. `spell` is the second, and keying the move to the
  same function that has to spell it afterwards is what makes the unreachability claim
  below true — rejecting `landing`'s canonicalizing test alone was right; rejecting
  canonicalization entirely is what opened the hole.

  **An outside save touches nothing but the disk, and this is the phase's most dangerous
  paragraph.** `Preview::save_as` currently moves `saved` to the buffer before moving
  `edited`, and its own comment argues for it. **On the outside path both are wrong and the
  first is unsafe.** Leaving `saved == buffer` while the pane keeps a file whose disk copy
  is older makes `Session::refused_while_dirty` answer *clean*: the next row click,
  `set_main` or trash would call `Preview::load` and replace the author's text with no
  divergence sentence — and worse, `app/src/preview.rs:external_change` would
  fall to its `buffer == saved` arm and answer **`External::Taken`**, taking the disk copy
  over the author's work on any event touching that file. §2's *"Why an external change
  waits for a clean buffer"* names that outcome as the one that loses. **So an outside save
  leaves `saved`, `divergence` and `edited` exactly as it found them**: the buffer is still
  dirty against the file the pane holds, which is the truth.

  **It also does not re-arm, and does not recompile.** `Session::arm`'s two closures both
  open by comparing `preview.edited` against a path captured when they were built, so
  arming on the outside `landed` while `edited` stays inside would make every filesystem
  event and every typing recompile return early — **the window would stop redrawing
  altogether**. Nothing moved, so nothing needs arming. The compile is dropped for a
  quieter reason: it reads exactly what it read before, and `Preview::compile` bumps
  `revision`, which the page's `refresh` treats as a reason to re-fetch and re-place the
  reader — a redraw `revision` exists to prevent.

  **The tree rebuild and the announce stay, and that is stated rather than left to the
  implementer.** Both are no-ops on the outside path — `document::files_under` finds nothing
  new, and an unchanged `Status` stops at `refresh`'s `revision === drawnRevision` guard —
  and Phase 18's own argument keeps them: the same call is what lists the file when it
  landed inside, and branching on where it landed would be two paths where the walk is one.
  Gate clause 2's typing test therefore counts compiles relatively, not absolutely.

  **`edited_relative`'s fallback goes, because it becomes unreachable.**
  `Session::set_edited` confines through `document::confined`, `open_at` sets root and
  edited together, `Session::trash` moves the pane to `main`, and `save_as` now moves it
  only where `spell` succeeds — so `spell` can never decline. **A fallback for a state that
  cannot occur is one nothing can test**, and it is removed rather than kept as insurance.

  **The receipt is transient, it is composed in `Session`, and it rides the commands'
  return.** Every word in this window's chrome is chosen in Rust and merely placed by the
  page. **It is composed in `Session` and not in the command**, which is forced rather than
  stylistic: `app/src/main.rs` has no test module — the crate is bin-only and
  `tauri::State` has a private field and no public constructor — so a sentence written in
  the command is a sentence no test in this repository can reach, which
  `app/src/document.rs:asset_bytes`'s own comment already records for a different rule. And
  it rides the **return** rather than `Status` because it is an event, not state: a field
  would re-arrive on every render, need clearing, and cost the typedef block and
  `the_page_typedefs_name_exactly_the_fields_status_serializes` a property null in almost
  every status. So both methods answer `Ok(String)` where they answered `Ok(())`, and the
  page owns only the timer.

  **Two sentences. `⌘S` answers `saved`** — the file is the one the bar already names, so a
  path would repeat its neighbour. **`Save as…` answers `saved as <name> in <folder>`,
  and the folder is the containing directory's absolute path, spelled plainly.** The first
  draft split it — root-relative inside, absolute outside — and that was wrong in the
  commonest case: `document::spell` ends `(!spelled.is_empty()).then_some(spelled)`, so a
  destination *directly in the root* answers `None`, and saving beside the file you are
  editing is exactly that case.

  **And it is not abbreviated to `~`, which the second draft wanted.** There is no home
  resolution anywhere in this workspace and no dependency that offers one; every
  platform-resolved path reaches `Session` as a **constructor parameter**, for the reason
  its own field records — *"a parameter and not a call to the platform, so a test hands in a
  scratch directory and the rule that reads it stays on the testable side of the window"*.
  A `~` would force either a fourth `Session::new` parameter or a bare `std::env::var`
  inside `Session`, which is the untestable platform call composing the sentence there
  exists to forbid — and which no test could override anyway, `set_var` being `unsafe` and
  racy in edition 2024. **The plain absolute path needs no lookup and no clause**, and it
  is `to_string_lossy`, this file's existing habit for a path that must become a string.

  **It sits to the right of the file name.** The bar's element children become `#views`,
  `#edited`, `#receipt`, `#controls`, `#sep-brand`, `#brand` — **four cells and one rule
  become five and one** — with `#receipt` before `#controls`, which owns the auto margin
  that right-aligns the group. **`#receipt:empty { display: none }` is what makes it cost
  nothing when silent**: `footer` sets `gap: 8px`, so an empty span is still a flex item
  and still takes its gaps, absorbed by the auto margin everywhere except the 240px floor,
  where it would narrow `#edited` instead.

  **Four seconds, re-armed rather than stacked**: a second save inside the window replaces
  the sentence and restarts the clock, so two saves cannot leave two timers racing one cell.

  **Deliberately not in this phase.** No receipt for `Save a Copy…`, whose dialog confirms
  itself. No undo, no save history. No change to what `⌘S` writes or where.

- **Exit gate:**

  1. `cargo test --workspace` passes, and **three shipped Phase 18 tests are inverted
     rather than deleted**, named here as that phase named its own:
     `a_save_as_outside_the_project_writes_and_the_project_stays` asserts the pane **keeps**
     its file where it asserted the pane moved; `a_save_as_outside_from_a_dirty_buffer_moves_the_page`
     becomes `assert_eq!` on the PDF and is renamed for what it now says; and
     `a_file_saved_outside_has_no_row_but_the_bar_still_names_it` asserts the bar names the
     file the pane **kept**.
  2. **Three tests for the unsafe path, because a green gate is how it would ship.** After a
     Save-as outside the root from a dirty buffer: `Preview` still reports the buffer
     **dirty** — a following `set_edited` is refused and sets a divergence, where a
     `saved == buffer` build would silently `load` over the author's text; and
     `app/src/preview.rs:external_change` for that file answers **`Diverged`** and not
     `Taken`. And
     the loops still live: after such a save, typing still reaches a compile.
  3. Tests that `Session::save` and `Session::save_as` answer with their sentence, and that
     the Save-as one names the containing folder absolutely — **in `preview.rs`, which is
     why the sentence is composed there**. **The folder is spelled as landed and not
     canonicalized**, which is the one thing that decides whether this clause's test can be
     written and fail for the right reason: a scratch directory sits under `/var/folders/…`
     while its canonical form is `/private/var/folders/…`, so a test comparing against its
     own `dest.parent()` matches only the un-resolved spelling.
  4. **Both halves of the predicate, because a gate that tests one passes the regression
     this phase was rewritten to close.** A destination whose spelling `document::spell`
     cannot produce is treated as outside — the second half; **and `root.join("../escape.md")`
     is treated as outside** — the first, which a `spell`-only predicate judges *inside* and
     which nothing else in this gate would catch. Plus an inside save still moving the pane:
     **narrower than Phase 17's**, which accepted an in-root symlink to an outside target
     through `landing`'s parent-only canonicalization, where `document::confined` refuses
     it.
  5. `bun app/typecheck.mjs` exits 0. **No `Status` field is added**, so the typedef test is
     untouched, and saying so stops a reader assuming the block moved.
  6. `bun app/harness/checks.mjs` and `--webkit` each print **fourteen clauses, fourteen
     passed** — one added: a plain save places `saved`, and the cell is empty again after
     its own window. **It reads the cell's emptiness and never the timer's length.** The
     stub's `dialog.save` answers `null`, so `Save as…` is undrivable there and the clause
     asserts only the plain save, deliberately.
  7. `bun app/harness/checks.mjs --falsify` reports **eleven mutations, each isolating the
     clause it owns**, in both engines. The one added is **`receipt-sticks`**, dropping the
     `setTimeout` that clears the cell — the failure a clause reading only "it appeared"
     would miss.
  8. `bun app/driver/drive.mjs` and `--falsify` pass, unchanged.
  9. **The reading left to a person**: `⌘S` shows `saved` and it goes; `⇧⌘S` into the
     project moves the pane; `⇧⌘S` outside it writes the file, **leaves the pane where it
     was**, and names the folder.
  10. `git status` clean after a full run of clauses 6, 7 and 8.

- **Close-out:** **Phase 17 takes a dated note** — *"The pane then holds the new file"* is
  true only inside the project now. **Phase 18 takes one** against *"the pane holds a file
  outside the project it is compiling"*, reversed, and against its accepted asymmetry,
  mitigated by a route it did not consider.

  **`rules/desktop-panes.md`** — the footer's element list and count go to five cells and
  one rule; the header section's account of a save gains the inside/outside split; the
  harness counts go from thirteen and ten to fourteen and eleven in both the `covers:`
  phrase and the body; and **the `covers:` phrase still reads "four cells and two rules",
  false since Phase 16 withdrew the second separator** — corrected in the same pass. 641/645,
  so it needs a budget.

  **`rules/desktop.md`** — the spelling sentence Phase 18 added is removed with the
  fallback, and the two save methods change return type. 656/660.

  **`rules/desktop-project.md` — one sentence, not none**, and the first draft said none.
  `landing` is indeed untouched, but that file reads *"`Session::set_main`,
  `Session::set_edited` and `document::asset_bytes` **all** go through it"* of
  `document::confined`, and this phase makes `Preview::save_as` a **fourth** caller. The
  enumeration is the half that rots — the same drift Phase 17's close-out caught in the
  neighbouring `landing` sentence. `rules/desktop.md`'s "all four" is *not* affected: it
  counts readers of a path the author did **not** name in a dialog, which a save-as is not.
  159/165.

  **`README.md`** — Phase 18's sentences about saving anywhere are narrowed: the file goes
  where you point it, and the pane follows only inside the project.

  **Commit plan.** One push, three commits: the pane's confinement, the untouched dirty
  state and the removed fallback; the receipt, its sentences and its cell; then the harness
  clause, the rules and the README.

### Phase 20 — the two defaults the page never named

*Produces no observable, and here is the argument.* Nothing in this phase reaches the
pipeline: the same markdown compiles to the same bytes, and no gate below opens a PDF.
What it repairs is the surround — the gesture that resizes the pane the author writes in,
and the chrome drawn around it. **The observable is produced continuously while editing,
and both defects interrupt producing it**: one loses the keystroke after every drag, the
other draws a border on the one pane whose design says it has none. A phase that made the
author's own reading of the page worse would not be excused by leaving the PDF alone, and
this is the same claim run forwards.

Appended 2026-08-30, per §6.1. **The two halves score differently on step 0 and the phase
says which is which** rather than dressing both as decisions. The drag is **code only** —
no decision moved, the drag was never meant to do anything but resize, and the commit is
its record. The ring is **a decision**: it removes a mark of focus and rests that on two
other marks continuing to carry it, which is a thing to be able to look up. Step 2 then
puts both here, because `mpdf-003` owns the text pane (Phase 4), the divider and the
gutter's two marks (Phase 8).

**It was found at the window, and the author's own framing is the finding.** The report was
that dragging the bar "often" selected text, "specially when narrowing the editor panel",
and — flagged as *maybe unrelated* — that the border highlight on the editor pane was not
necessary. **They are related, and that is this phase's thesis**: both are engine defaults
on the text pane that nothing in `app/dist/index.html` had ever spoken to. One file, no
rule about either, and the engine supplying its own answer to both.

- **Scope:** **`app/dist/index.html`** — one statement in the divider's `pointerdown`
  handler and one CSS rule on `#text`; **`app/harness/checks.mjs`** — one clause;
  **`app/harness/serve.mjs`** — one mutation.

  **Pointer capture routes the events; it does not cancel the gesture the press already
  started.** `setPointerCapture` is the first thing the handler does and it was mistaken
  for the whole job. It guarantees the `pointermove`s and the `pointerup` come back to the
  divider — which is all the resize needs — and it says nothing about the **default action**
  of the press that opened the sequence. The default action of a press on a bare element is
  to anchor a selection there, and the drag then sweeps that anchor across whatever it
  passes over.

  **The gesture damages the pane three different ways, and direction decides which one you
  see.** Measured on the served page at `HEAD`, 900×600, caret set to offset 65, the text
  layer settled at 22 spans, a five-step drag each way. **Span is a column** because the
  first draft's table had none and was wrong for that reason:

  | engine | direction | span | selection | caret | focus | pointer left the divider |
  | --- | --- | --- | --- | --- | --- | --- |
  | Chromium | leftward | 30 and 200 | empty | 65 → 65 | `body` | no |
  | WebKit | leftward | 30 and 200 | `"\n"` | 65 → 65 | `body` | no |
  | Chromium | rightward | 30 | empty | **65 → 279** | `#text` | no |
  | WebKit | rightward | 30 | empty | **65 → 279** | `#text` | no |
  | Chromium | rightward | 200 | **21 chars** | 65 → 279/300 | `#text` | yes, at the clamp |
  | WebKit | rightward | 200 | **21 chars** | 65 → 279/300 | `#text` | yes, at the clamp |

  **Narrowing loses focus; widening moves the caret.** Leftward, focus leaves `#text` for
  `body` in both engines and the caret's offset survives; WebKit additionally leaves a
  one-character document selection, and since WebKit is the shipping engine family and
  narrowing is the drag the author reported, **that one cell is exactly the one they sat in
  front of**. Rightward, focus never leaves — which is why the first draft mistook it for
  healthy — but **the author's place in the document is moved, 65 to 279, at a span of 30px
  where nothing is selected and the pointer never leaves the divider.** That is the quietest
  damage of the three: nothing highlights, nothing looks wrong, and the next keystroke lands
  two hundred characters from where the author was.

  **A widening drag also selects, past a span threshold, and the clamp does not explain
  it.** Sweeping the span at 900×600 in Chromium: 30 and 60 leave nothing selected; 88, 120
  and 160 all leave the same 21 characters — **with the pointer still on the divider at every
  one of them**; 200 reaches the `room - 160` ceiling, the basis clamps, the divider stops
  tracking and the pointer does land on `#pages`, and the selection is **still those same 21
  characters**. So the clamp is not the cause. What the pages contribute is only that there
  is something there to select at all: `pdf.js` builds a `.textLayer` per page, 22
  transparent spans of real text on the gate's own fixture, whose own comment in this file
  says it "is there to be selected and copied", with `pointer-events: none` on
  `.annotationLayer` and **not** on it.

  **Three drafts of this paragraph were wrong, each in a different way, and the record is
  kept because the close-out routes this prose into `rules/desktop-panes.md`.** The first
  said the pages held "nothing selectable" — false. The second declared the
  pointer-departure hypothesis dead on a span too short to reach the clamp — right by
  accident, wrong in evidence. The third revived it as the explanation for the long drag —
  wrong, as the sweep above shows: the same selection appears with the pointer never leaving
  the divider.

  **So this phase claims no mechanism at all, and that is the settled position rather than a
  placeholder.** Why the press costs focus one way and moves the caret the other, and why a
  selection appears past a span threshold, is not established here. **The fix does not depend
  on knowing**: cancelling the press's default action repairs every row, which is measured on
  all eight corners — both engines, both directions, both spans — rather than reasoned.

  **Two symptoms nobody reported, both found by the probe, and both worse than the one that
  was.** The divider has no `tabindex`, so it cannot take focus itself; the unprevented press
  moves focus off `#text` and onto `body` at the `mousedown`, before any movement at all —
  and on a narrowing drag it is still there at the `pointerup`, so **the keystroke after the
  drag goes nowhere** and the character is swallowed. On a widening drag focus returns, and
  **the caret does not**: the author's offset is moved instead. A highlight is at least
  visible; a lost keystroke and a moved caret are not, and between them they cover both
  directions the author can drag.

  **`down.preventDefault()`, and not `user-select: none`, and not a class on `body`.**
  The selection and the focus move are both carried by the compatibility mouse events, and
  preventing the `pointerdown` default is the one statement that suppresses exactly those.
  It leaves the capture already taken, and it does not touch `pointermove` or `pointerup`,
  which the drag runs on. `user-select: none` on the divider is a statement about what may
  be selected *in the divider*, which was never the complaint, and it does not move focus
  back. A `.dragging` class on `body` is two writes that must pair — and paired writes
  across a gesture are a state this page would have to be able to unwind, for a defect that
  needs no state at all.

  **The ring is the engine's, and no rule in the file contradicted it.** `#text` sets
  `border: 0` and is a direct flex child of `main` with no wrapper, so nothing in 4,400
  lines draws an edge there — the border the author saw is `outline-style: auto`, measured
  3px in the shipping engine family, painted by WKWebView whenever the textarea has focus,
  which is nearly the whole time the app is open. **It is a border on the one pane whose
  design says the divider is the only chrome between the two.**

  **It is removed because it is the third mark of a fact already marked twice, and the only
  one nobody chose.** A focused text field shows a caret, which is the platform's own focus
  indicator and the only one that says *where* in the text the focus is; with `Lines` on the
  pane marks the caret's line twice more, the gutter's number and the band behind it. The
  ring adds no fourth thing to know.

  **Removing a focus indicator is a thing to justify, so: `:focus` and `:focus-visible` are
  the same selector here, measured.** A mouse-clicked textarea matches `:focus-visible` in
  both engines — text-entry controls always do — while `#save`, focused by script, matches
  `:focus` and not `:focus-visible`. So writing the rule the "safer" way would change
  nothing at all for this control, and the plainer selector is not buying the ring's
  removal at a keyboard reader's expense. **And the removal is scoped to `#text` alone**, so
  every other control in the window keeps the engine's ring — including the row buttons,
  which have no caret to carry the mark themselves. The file's one existing `:focus-visible`
  rule is a **visibility** rule and not an indicator, said plainly because the first draft
  cited it as one: `#files li .controls button:focus-visible` sets `visibility: visible` so a
  keyboard-focused row control is drawn at all, and this phase does not touch it. The
  standard is *remove the ring only where the control already carries the mark* — one
  selector, one control, and that control is the only one in the window with a caret.

  **Deliberately not in this phase.** No styled focus ring in the ring's place. No change to
  the divider's width, its cursor, its colour or the 120px/160px clamps the drag holds to.
  **No new `user-select` rule** — the file already has one, on `#lines`, and it is untouched:
  the reader can still select the pane's text by hand, and the pages' text layer, selectable
  by design, stays selectable.

- **Exit gate:**

  1. `bun app/typecheck.mjs` exits 0. **No Rust changes and no `Status` field**, so
     `cargo test --workspace` is run and expected unchanged rather than credited.
  2. `bun app/harness/checks.mjs` and `--webkit` each print **fifteen clauses, fifteen
     passed** — one added: *a drag of the divider resizes the pane and leaves the pane's own
     selection and its own focus alone.* **It is clause 14 and the uncaught-error clause
     becomes 15**, by that file's own rule that the error clause stays last because it
     accumulates across the others; **no `OWNS` value moves**, the highest in use being 13.

     **It drags both ways, and neither leg is padding** — the table above is why. A
     narrowing drag carries the focus loss and WebKit's selection; a widening one carries the
     moved caret and keeps focus, so a clause that dragged only left would never see the
     caret move and one that dragged only right would never see the focus loss. Each leg
     starts with the caret set to a known offset and the text layer settled, and asserts:

     - after **narrowing**: `document.activeElement` is `#text`, and
       `String(document.getSelection()) === ''` — the string form, because the guilty WebKit
       page leaves `"\n"`, which `isCollapsed` would also catch but which `rangeCount` would
       not;
     - after **widening**: the textarea's own `selectionStart`/`selectionEnd` are still the
       offset the leg set, and the selection is still empty;
     - after **each**: the flex basis moved, so neither leg can be passed by a page whose
       divider does nothing.

     **The widening leg's span is derived from the pane's own geometry, not chosen.** It
     targets the midpoint between the current width and the `room - 160` ceiling, so at the
     clause's own viewport — `opened()`'s `WIDTHS[0]`, which is 900 — the clamp is not
     reached and the leg tests the gesture rather than the pointer wandering onto `#pages`.
     **The construction is not claimed to hold at every viewport**: where `room - 160` falls
     below the pane's current width the midpoint degenerates and the "widening" leg narrows
     instead. A pixel span would be the metric literal this suite forbids, and at 900×600 it
     would also be wrong twice over: 200px reaches the clamp, and 30px is below the span at
     which a selection appears at all.
  3. **A clause reading only `document.getSelection()` would pass in Chromium against the
     very page this phase exists to fix**, and that is measured, not argued: dragged
     leftward, WebKit leaves `"\n"` and **Chromium leaves nothing at all**. `--falsify`
     requires the mutation to isolate its clause in *both* engines, so selection alone would
     not carry it. **Two assertions do, and each carries it alone**: the focus loss and the
     moved caret both reproduce in both engines. That redundancy is deliberate — it is what
     stops this clause becoming engine-specific the way the first draft's nearly did.
  4. `bun app/harness/checks.mjs --falsify` reports **twelve mutations, each isolating the
     clause it owns**, in both engines. The one added is **`divider-selects`**, dropping
     `down.preventDefault()` from the `pointerdown` handler and nothing else.
  5. **No clause for the ring, and the phase says so rather than leaving the omission to be
     noticed.** It is one declaration; its absence is a visible diff in a file the gate
     already reads; and the property a clause would assert —
     `getComputedStyle(text).outlineStyle === 'none'` — restates the rule rather than
     testing a behaviour that could break some other way. What made the ring possible was
     that *no* rule addressed it; there is now one. Clause 7 covers the reading.
  6. `bun app/driver/drive.mjs` and `--falsify` pass, unchanged.
  7. **The reading left to a person**, at the window and not in a driver, because a
     synthesised drag is not a hand on a trackpad: put the caret mid-document, drag the
     divider left past the middle and back right, and confirm nothing highlights, the caret
     is still where it was, and typing goes into the pane. Then confirm no border is drawn
     around the editor in **both** appearances, since the ring's colour is `--ink` and a
     reader who checks only light has checked the easier one.
  8. `git status` clean after a full run of clauses 2, 4 and 6. **One unrelated edit is
     already in the tree** — `samples/showcase/showcase.md` — which nothing in this phase
     causes and which must be committed or reverted before this clause can mean anything.

- **Close-out:** **No earlier phase takes a dated note.** Neither default was ever a
  decision this spec recorded — that is the phase's whole finding — so there is no shipped
  claim to correct. Phase 4 said the pane is plain and Phase 8 gave the caret its two marks;
  both stay true and the ring's removal is the second one being relied on, not contradicted.

  **`rules/desktop-panes.md`**, and the close-out names the `covers:` line as well as the
  body, because `covers:` is what `sync-rules` regenerates against. Today that phrase never
  mentions the divider at all, and this file's only substantive account of the drag lives in
  `rules/desktop-geometry.md` — correctly, since that account is about *where* the grab point
  is measured. **The cancelled default is not geometry**: it is what the gesture does to the
  pane's own selection and focus, which is `desktop-panes.md`'s subject. **That argument
  stands on its own and not on a quotation**: `covers:`'s *"the text the reader can select"*
  is about the pages' text layer, sitting beside the disk walk and `streamTextContent`, and
  it is named here only so a later reader does not mistake it for the pane's. So: `covers:` gains a clause naming
  the drag's cancelled default; the body gains that paragraph and, at the gutter's *"marks
  the caret's line twice"* sentence — the body's wording, not the `covers:` phrase the first
  draft quoted — the ring's absence, because that is where the argument for removing it
  lives.

  **What goes into the rule is the current state, not this phase’s two wrong turns.** The
  measured table and the clamp’s account travel; the record of the first draft’s "nothing
  selectable" and the second’s premature burial of the pointer hypothesis stays here, in the
  spec, which is where a superseded reading belongs. A rule file says what is true now.

  **The counts are four edits and not three**: `fourteen` and `eleven` appear in `covers:`
  and again in the body. All four are in-place substitutions of the same length or shorter,
  so they cost no lines. **The file has eight lines of headroom — 672 against
  `max_lines: 680`, body lines as `spec-lint` counts them** — and the new paragraph and the
  ring's sentence will not fit in eight. So this close-out raises the cap or trims, and does
  not quietly exceed it.

  **`rules/INDEX.md` is regenerated, not hand-edited** — it carries `covers:` verbatim, so
  `spec-lint --write-index` runs in the same pass. **`rules/desktop-geometry.md` needs no
  change**: the grab point taken from the text pane's own left edge, and the `clientX` bug
  that put it there, are exactly what this phase does not touch.

  **No `README.md` change.** Neither half is documented behaviour: nothing there promised a
  focus ring, and nothing there described the drag as selecting text.

  **Commit plan.** One push, two commits: the drag's cancelled default with its clause and
  its mutation; then the ring, and the rules both halves move.


### Phase 21 — the two views take chords

*Produces no observable, and here is the argument.* Nothing in this phase reaches the
pipeline: the same markdown compiles to the same bytes, and no gate below opens a PDF. It
adds no capability either — both toggles ship, and both are one click away in the bar. What
it adds is reaching them **without leaving the keyboard**, in an app whose whole use is a
hand on the keys, and a place in the window where their existence is written down. **The
observable is produced continuously while typing, and both toggles move the pane it is drawn
in** — which is the opposite of what the first draft of this paragraph said, and the
correction strengthens it. `#text` is `flex: 0 0 40%` and the divider is the only thing that
writes its basis, so neither toggle takes a pixel from the text. `#preview` is `flex: 1` in
`main`'s row and `#pages` is `flex: 1` inside it, so folding the panel or hiding the gutter
hands that width to **the pane the page is rasterised in**, where the `ResizeObserver` over
`#pages` re-derives the fit and redraws it. Neither width is a literal this phase may
quote: the panel is content-sized under a 40% cap, so its width is a property of the
project's longest name, and the gutter's is 31.45px at two digits. **That figure is the
working tree's and not `HEAD`'s**, and the phase says so rather than citing a comment a reader
would not find: an unrelated edit trims `#lines`' left inset from 12px to 8px and writes the
paragraph recording it, which is where 31.45 comes from — at `HEAD` the same reading is 35.45.
Gate clause 7 names that edit, and nothing else here depends on it. A toggle reachable only by leaving the keyboard is a small tax on the one
posture this window is used in. That is a modest argument and it is stated as one: this
phase is convenience, and it is not dressed as more.

Appended 2026-09-03, per §6.1. **Step 0 says decision, on three counts** — which chords,
where they live, and what a menu item that names a *view* rather than a document action may
know about the view's state. Step 2 then puts it here, because `mpdf-003` owns the menu
(Phases 1, 3 and 17), the gutter (Phase 8) and the bar the two marks sit in (Phase 15).

**Asked for at the window**: *"I want to add keybindings for the show files and show lines
buttons."*

- **Scope:** **`app/src/main.rs`** — two id constants, two `MenuItemBuilder`s, a `View`
  submenu, and two names added to `on_menu_event`'s filter; **`app/dist/index.html`** — two
  `listen` registrations, and the gutter's state made page-held so a menu event can reach
  it; **`app/harness/checks.mjs`** — one clause; **`app/harness/serve.mjs`** — one mutation;
  **`README.md`** — two sentences.

  **And two comments this phase makes false, rewritten in the same pass**, which is Phase
  16's house rule: `app/src/main.rs:menu`'s doc comment says `⌘O`, `⌘S` and `⇧⌘S` are *"the
  three accelerators the app has"*, and `app/harness/checks.mjs`'s header says `--falsify`
  *"runs all twelve"*. Both sit in files this phase edits.

  **`⌘B` for `Files`, `⌘L` for `Lines`, and the cost of the first is recorded rather than
  hidden.** `⌘B` is the sidebar in VS Code, Zed and Cursor, and the panel it folds here is a
  sidebar; `⌘L` is unbound in this window and names the mark it works. **In markdown editors
  — Obsidian, Typora, iA Writer — `⌘B` is bold**, and that is the reading this spends.
  Nothing collides today and the collision is not hypothetical-in-principle: this pane is a
  plain `textarea` with no formatting command of any kind, and by `CLAUDE.md`'s own division
  what the dialect accepts is a spec next door, not a chord in this window. So what is spent
  is the chord a *future* bold would want, knowingly. **The named alternative is `⌥⌘F` and
  `⌥⌘L`**, which collide with nothing and which neither hand already knows; it is what a
  later phase moves to if a formatting command ever arrives, and moving one says so, by
  Phase 17's rule.

  **The chord and the menu item arrive together, and neither is the other's decoration.**
  Phase 17 declined `⌥⌘S` for `Save a Copy…` on the argument that *"an accelerator nobody
  guesses is not better than the menu item it duplicates"*. Read forwards it is the same
  argument: a chord bound only in the page is one nothing in the window says exists, and
  `⌘B` is guessable exactly because the reader has met it elsewhere. The item is where it is
  written down; the chord is what makes it worth writing.

  **So the page keeps no `keydown` of its own for either**, and the two it has stay what they
  are: the global `Escape` that closes the figure surface, and `#new-name`'s own `Escape` that
  shuts the field — neither cancelling the key, the first calling no `preventDefault` by an
  argument written beside it. A
  menu accelerator on macOS is consumed before the web view sees the key, which is what a
  chord over a focused `textarea` needs and what a page handler would have to reproduce.

  **The item asks and does not act**, which is `OPEN`'s rule and the reason every one of the
  four existing ids emits rather than doing the work: the menu item and the button in the
  bar run one code path and not two.

  **Plain `MenuItem`s and no checkmark, and that is the third decision.** A `CheckMenuItem`
  would have to be *placed*, and the state it would place is the page's: `folded` is a
  variable in `app/dist/index.html`, and Phase 15 argued it belongs there because a fold
  decides nothing but its own drawing. Rust does not know either setting and has no reason
  to learn one. **A checkmark would be a second copy of a page-held boolean across the IPC
  boundary**, which is the exact shape `app/harness/checks.mjs` withdrew `views-one-way`
  for — a copy that cannot disagree cannot exist, and one that can is a defect waiting. So
  two items that toggle, labelled with the same two words the marks are named by, and the
  bar stays the only thing in the window that says which state either view is in.

  **`View` sits between `Edit` and `Window`**, which is where macOS puts it.

  **The gutter's state becomes a page-held boolean, and that is what the menu needs.**
  Today `lineControls`' handler reads `aria-pressed` off *the control that was pressed* —
  correct while a press is the only way in, and unanswerable from an event that has no
  control. So `shown` beside `folded`, and `showLines()` beside `showFold()`, writing the
  state onto every control in `lineControls` and onto `#lines.hidden`, **and then calling
  `relines()` and `markLine()` — the two statements the live handler ends with, which the
  writer must not drop.** Both are load-bearing, and the accurate claim is that nothing
  asserts them today rather than that nothing could — clause 3 below now does. Hiding the
  gutter early-returns out of `relines` at its own `if (lines.hidden) return`, so it is
  `markLine` alone that clears the caret band off `text.style.backgroundImage`, and without it
  the band stays painted until the next keystroke moves it; showing the gutter needs `relines`
  to build the rows at all, the `ResizeObserver`'s `settle()` being 200 ms away. So the writer
  is all four statements, and the button's handler and the menu's listener both flip the
  boolean and call it. **This is the
  fold's arrangement, arrived at a second time by the same road**: that list-walking shape
  was kept after the header gave its copies up, and the reason it was kept is the reason it
  is now wanted.

  **`Files` stays enabled with no document open, and the page declines it.** `offerFold`
  hides the *button* because with nothing open there is no panel. **Rust could disable the
  item**, and the phase says so rather than resting on a "Rust cannot know" that is untrue:
  what decides the panel's presence is `state.state === 'empty'`, which is `preview.rs`'s own
  state and not the fold. It is declined anyway. **`Save` is the precedent** — always in the
  menu, and the refusal happens where the state is — and the alternative would put a menu
  write on the status path, which runs on every compile and every watch event, to grey an item
  whose press already does nothing. So the listener asks the panel the question the button's
  presence answers: `files.hidden`, nothing to fold, return.

  **`Lines` needs no such guard and the phase says so** rather than leaving the asymmetry to
  be read as an oversight. Its button is never hidden — the gutter over an empty disabled
  pane is a state the bar already offers — so the chord in the empty state does exactly what
  the button does there today, which is `relines`' own early return.

  **Deliberately not in this phase.** No chord for the fit control, which is a `select` and
  not a toggle. No `View` item for the appearance button — that is OQ-13's question and this
  phase does not touch it. No checkmarks, no `Show`/`Hide` labels that would need the same
  state a checkmark would. No change to what either toggle does once it is reached.

- **Exit gate:**

  1. `bun app/typecheck.mjs` exits 0.
  2. `cargo build -p letur` compiles the menu, and `cargo test --workspace` is run and
     expected **unchanged**. **No test is added over `main.rs:menu` and the phase says
     why**: nothing in this repository tests that function today, an item's label and
     accelerator are declarations rather than behaviour, and the one thing that can break —
     the event reaching the page — is clause 3's and clause 5's.
  3. `bun app/harness/checks.mjs` and `--webkit` each print **sixteen clauses, sixteen
     passed** — one added: *each view's menu event works the pane its button works, and the
     page is listening for both.* **The two ids are `view-files` and `view-lines`**, spelled
     here because the emit, the `listen` and the `fire` all land in this phase and nothing
     outside it constrains the pair. **It is clause 15 and the uncaught-error clause becomes
     16**, by that file's own rule that the error clause stays last because it accumulates
     across the others. `OWNS` gains one entry at 15; no existing value moves.

     **It asserts the registration and not only the effect**, through
     `window.__harness.listening()`, which the stub has offered since Phase 12 and which no
     clause has used: a page that wired the two events to the wrong names would fail the
     effect and give no reading of why. Then, with a document open, each event is fired and
     the pane it names is read on both sides of it — `#files.collapsed` for one,
     `#lines.hidden` for the other — together with the mark in the bar, which must follow.
     **Both halves matter and the second is the one this phase can break**: the boolean
     replacing the `aria-pressed` read is exactly the change that could leave the pane
     moving while the mark stays where it was.

     **The mark is read as its ARIA attribute and not as its ink**, and the difference is a
     falsify failure rather than a taste: `marks-unlit` drops the `[aria-expanded='true']` and
     `[aria-pressed='true']` selectors from the mark rule, so a clause reading
     `getComputedStyle(...).color` would fail under that mutation as well as clause 10 and
     report NOT ISOLATED. `aria-expanded` and `aria-pressed` are the branch that works, and
     clause 10 keeps the ink.

     **And the writer's last two statements are read too**, which is what keeps the paragraph
     above from resting on "no rig can see it". **`view-lines` is fired twice and read on both
     sides of each**, and the count is spelled because "the two fires" above would be one
     short: after the show, `#lines.children.length` equals `text.value.split('\n').length`;
     after the **hide**, `text.style.backgroundImage` is `''` — which is false immediately
     after the show, when the band is painted, so a clause that read it there would fail on
     correct code. Both are properties rather than metric literals, so
     the suite's own rule takes them, and neither costs `views-deaf` its isolation — no
     mutation touches `relines` or `markLine`.

     **And the decline is asserted, because it is the one place the chord and the button
     differ.** `__harness.reset()` and a `rendered` fire put the page in the empty state;
     firing `view-files` there must leave `#files` hidden and raise nothing. A clause that
     only ever drove an open page would pass on a page that folded a panel that is not
     there.
  4. `bun app/harness/checks.mjs --falsify` reports **thirteen mutations, each isolating the
     clause it owns**, in both engines. The one added is **`views-deaf`**, dropping the two
     `listen` registrations and nothing else — the whole of the defect this clause exists to
     catch, and reachable by no other clause, the events being fired nowhere else.
  5. **The chord itself is a person's reading, and both rigs are named as unable to take
     it** rather than left to be assumed. The harness drives the page with no Tauri and no
     menu at all; the driver speaks `execute/sync`, `execute/async` and `window/rect` and
     has no Actions API, and a native accelerator is not a web-view key event in any case.
     So, at the window, with the caret mid-document: `⌘B` folds the panel and brings it
     back, `⌘L` shows the gutter and hides it, **both marks in the bar follow every press**,
     and **neither chord puts a character in the pane** — which is the one way a menu
     accelerator can be got wrong and the reason the caret is placed in the text first.
     Then with no document open: `⌘B` does nothing at all, `⌘L` still works its own toggle,
     and both items are drawn under `View` with their chords beside them.
  6. `bun app/driver/drive.mjs` and `--falsify` pass, **unchanged** — its clause 4 presses
     the two marks by script, which this phase leaves exactly where it found them.
  7. `git status` clean after a full run of clauses 1–4 and 6. **One unrelated edit is
     already in the tree, and in this phase's own busiest file** — `app/dist/index.html`,
     where `#lines`' `padding: 12px 8px 12px 12px` becomes `12px 8px` under a paragraph
     arguing which half of that pair is free. Nothing in this phase causes it, it is code only
     by §6.1 step 0, and **it must be committed or reverted before this clause can mean
     anything**: it sits in the file this phase's listeners, its clause and its human reading
     all exercise, so a stray CSS change would otherwise ride into the commit plan's second
     commit unnoticed. Phase 20 met this and spent the same sentence on it.

- **Close-out:** **No earlier phase takes a dated note.** Phase 15's shape is *"one setting,
  two controls, one writer"* — the header still carried its copies then — and the
  one-control-each formulation arrived with Phase 16 and lives in `rules/desktop-panes.md`.
  **Both stand**, and they are the reason the items carry no checkmark: the bar's marks remain
  the only things that *wear* either state, and the writer is still one. Phase 17's account of
  what an accelerator is for is extended rather than corrected.

  **`rules/desktop.md`** — *"the window and its menu"* in `covers:`, and the body's account
  of the three accelerators that became two plus a chordless `Save a Copy…`. It gains a
  fifth submenu — fourth if the app menu is not counted, and `main.rs:menu` builds four
  today — and two more ids, of which the ids are the load-bearing half: `on_menu_event`'s
  filter is an enumeration, and a rule that lists four where the code emits six is the kind
  of drift this file exists to prevent.

  **`rules/desktop-panes.md`** — the fold and the gutter both gain a second way in, and
  `covers:`' *"the one control each of its settings has"* becomes false as written: there is
  still one control, and now also a menu item that carries no state. The body's `foldControls`
  / `lineControls` paragraph gains `shown` and `showLines`.

  **And four in-place count edits, named the way Phase 20 named its own** rather than left for
  the linter to find: *"the fifteen clauses it asserts as properties and the twelve broken
  pages that falsify them"* appears in `covers:` and again in the body, two words in each.
  `fifteen → sixteen`, `twelve → thirteen`; the body's third `twelve` is `Status`'s fields and
  is not this. **All four are same-length or shorter substitutions**, so they cost no lines and
  the cap arithmetic below is unaffected by them.

  **Both files are within a few lines of their caps** — `desktop-panes.md` at 734 of 740 and
  `desktop.md` at 692 of 695, as `spec-lint` counts them — so this close-out **raises the
  caps or trims**, and does not quietly exceed them. It is named here because Phase 20 had
  to do the same arithmetic and found it late.

  **`rules/INDEX.md` is regenerated, not hand-edited** — it carries `covers:` verbatim, so
  `spec-lint --write-index` runs in the same pass.

  **`README.md`** — two sentences name the marks and neither names a chord: *"The `Lines`
  mark in the bar numbers the pane…"* and *"The `Files` mark in the bar folds the list away
  and brings it back."* Each gains its chord, in the shape the file already uses for `⌘S`
  and `⇧⌘S` — the mark **or** the chord, not a table of shortcuts this README does not have.

  **No `CLAUDE.md` change**: the id prefix, the observable and the engine's boundary are all
  untouched.

  **Commit plan.** One push, three commits: the menu, its two ids and the emit; the page's
  two listeners with the gutter's state made page-held, its clause and its mutation; then
  the rules and the README.

### Phase 22 — typing never waits on a background compile

*Produces no observable, and here is the argument, which is weaker than it was a week
ago and is stated at its true strength.* Nothing here changes what the page draws: the
same markdown compiles to the same bytes, at the same moment, and no gate below opens a
PDF. What it changes is what the window does with the keystroke that arrives **while**
those bytes are being made. OQ-14 measured that: `Session::recompile` calls
`preview.compile()` holding the `Preview` mutex, `Session::edit` and `Session::status`
take that same mutex, so a compile in flight is a pane that stops taking input rather
than a page that redraws late.

**And `md2pdf-core` 0.1.3 moved the document where that is *felt* out past any real
one.** OQ-14's 0.1.3 reading is 23.9 ms over 267 KB of sections, and the first document
that holds the lock longer than the 300 ms of `app/src/watch.rs:TYPING_DEBOUNCE` is some
2.5 MB of markdown. **The claim is therefore not that the wait is gone — it is that the
wait is below perception today and unbounded tomorrow.** At `tests/fixtures/long.md`'s
300 KB a keystroke landing inside the render waits some 24 ms, about a frame and a half
at 60 Hz, and `Session::status` — which the page fetches on every render — waits the
same. The compile fires 300 ms after the last keystroke, which is exactly when an author
who paused to think resumes, so the window is hit rather than hypothetical; it is simply
too short to notice. What this phase buys is that the wait stops being a function of
document length, and the floor stops being a number nobody can state. The fix is small
enough that stating the floor is the more expensive option. That is the whole argument,
and if it does not persuade, the honest outcome is `cut` rather than a phase talked up.

**And the property is narrower than "the window never blocks", deliberately.** Three of
the five compile paths keep the lock (below), and each of them also runs behind
`app/src/main.rs`'s own `Mutex<Session>`, which this phase does not touch — so a
keystroke during an Open, a row switch or a Save as still waits a document-length
proportional time, at a second mutex one level up.

**And one of the three is not a user action at all, which is the exception this argument
owes.** `Session::on_change`'s `changed.edited` branch runs `Preview::reload`, which keeps
`compile` whole under the lock, runs on the watch thread and is behind no
`Mutex<Session>` — so typing *can* still wait on a compile the window started by itself,
for a document's full length, when another program rewrites the file in the pane over a
clean buffer. It stays synchronous here because taking it apart means `Preview::reload`
no longer compiling and `on_change`'s `!taken` condition inverting, which four existing
tests call directly and which clause 1 forbids this phase from disturbing. **The shape is
recorded for the phase that meets it**: `reload` returns its `External` and the closure
plans on `Taken` as it plans on `changed.document`, which folds the third path into the
same three steps rather than special-casing it. What the title claims is therefore what
the gate checks, and the qualifier is the mechanism rather than the loop: **typing never
waits on a compile either loop runs through the three-phase shape.**

Appended 2026-09-04, per §6.1. **Step 0 says decision, on three counts** — what happens
to a compile whose text moved on while it ran, and what happens to two renders that land
out of the order they started in, neither of which anything has ever had to answer
because the lock made both impossible; and which of the five compile paths pay for the
property, which is a judgement rather than a refactor. Step 2 then puts it here:
`mpdf-003` owns the compile (Phase 1), the loop that fires it (Phase 2) and the buffer it
reads (Phase 4).

**Asked for at the window**: *"from leturs side, was there something we could also 'fix'
which is not overengineer?"* — with the two other shapes OQ-14 lists declined in the same
breath, and the reasons recorded there.

- **Scope:** **`app/src/preview.rs`** only. `Preview::compile` splits into four, and gains
  no behaviour:

  - **`Compile`** — `main: PathBuf`, `edited: PathBuf`, `buffer: String`, `serial: u64`.
    The three things one compile reads, owned, plus the order it started in. Nothing that
    runs it borrows a `Preview`, and **that is the structural half of the fix**:
    `Compile::run` cannot hold the lock because it cannot reach the state the lock guards.
    **No derived `PartialEq`** — two of the four fields are compared and two are not, and
    a derive invites `self.plan() == Some(plan)`, which would clone the buffer a second
    time to answer a question about three fields.
  - **`Preview::plan(&mut self) -> Option<Compile>`** — today's first three lines,
    returning `None` on the same two absences that return early now, and `&mut` because it
    stamps the serial: `self.started += 1`, and the plan carries that number.
  - **`Compile::run(&self) -> (Result<document::Render, String>, Duration)`** — the
    `document::render_project` call and the `Instant` around it, and nothing else.
  - **`Preview::absorb(&mut self, plan: &Compile, outcome, took)`** — today's field
    writes, verbatim, behind the two-part guard below.
  - **`Preview::compile(&mut self)`** stays, as `plan` → `run` → `absorb`. Every
    synchronous caller and all eleven test call sites keep working unchanged, which is
    what holds this phase to one file.

  **The input guard is derived and not maintained, and that is the first decision.**
  `Preview::current(&self, plan: &Compile) -> bool` compares the three inputs against the
  live ones, field by field, building no second `Compile`. The alternative was a serial
  bumped on every write to `main`, `edited` or `buffer` — cheaper per compile and **wrong
  by construction**, because those inputs are written in six places (`Preview::edit`,
  `Preview::take`, `Preview::save_as`, `Session::set_edited` and `Session::trash` reaching
  through the guard, and `Session::open_at` assigning a fresh `Preview`), the sixth of
  them arriving with `mpdf-010` Phase 4 after this file's shape was set. A counter over
  writers is a bump a future author must remember; a comparison is one they cannot forget.
  Its cost is **one `String` clone per compile, at `plan`, and one `String` equality at
  `absorb`** — a copy of the document and a memcmp against itself, four to five orders
  below the compile they guard, and the comparison stops at the first differing byte.

  **Input identity cannot order two absorbs, and the ordering fact is the second
  decision.** `document::render_project`'s closure answers `edited` from the buffer and
  **every other path from the disk** — sections, bibliography, images — so two renders
  with identical inputs can hold different bytes, and `current` has no signal about which.
  Today the lock makes that unobservable by serializing the two paths; this phase removes
  exactly that. The interleaving it opens: the author is typing while another program
  rewrites a section, the typing thread plans and renders the **old** section, the watch
  thread plans the identical inputs and renders and absorbs the **new** one, and then the
  typing render lands last with `current` **true**, putting the old bytes and a stale
  asset list — which `Session::classifier` hands the watch filter — over a correct page,
  with nothing pending to replace them. That is the failure this phase cites when
  rejecting the alternative below, reached by the accepted design, so:

  **`Preview::started` and `Preview::landed`, and the newest-started render wins.**
  `absorb` writes iff `plan.serial > self.landed && self.current(plan)`, and sets
  `self.landed = plan.serial` when it does. **Start order is the right order** because
  every change to a file the compile reads is followed by its own FSEvent, and that event
  schedules a render which *starts* after the change — so the newest-started render that
  lands is never the one missing a change that preceded it. **"No absorb since this plan"
  would be the wrong rule** and is named so it is not reached for: it drops whichever
  render finishes second, which on the interleaving above is the one carrying the new
  section, leaving the page stale with nothing coming.

  **The counters are written in three places, and the third is what makes the rule true.**
  `plan` bumps `started`, `absorb` advances `landed`, and **`Session::open_at` carries
  `started` across the `Preview` it replaces and sets `landed` equal to it** — which is
  the sentence an Open needs and the one the obvious `..Preview::default()` gets wrong.
  `open_at` drops the old `Watch` and typing sender without joining their threads, which
  is the premise the `edited` re-check already exists for, so a render planned before the
  Open can still be waiting on the lock; zeroing both counters would let it win on
  `plan.serial > self.landed` and, worse, leave `landed` hundreds of compiles above
  `started`, so that **every later compile of the newly opened document is silently
  dropped** — the render runs, nothing is written, no redraw and no error. The three-field
  `current` does not save it: `open_at` sets `edited = root.join(main)`, so any Open inside
  the same project with a clean buffer matches all three. Carrying the high-water mark and
  levelling `landed` to it states the rule directly — **an Open discards every answer in
  flight** — and it is the one pair of fields that must survive a replacement `revision`
  and `reloaded` are deliberately reset by. `Preview::default()`'s zeroes stay right for a
  fresh `Session`, which has no renders to orphan. Beyond those three, the discipline the
  paragraph above rejects for the inputs is not smuggled back in for the order.

  **The guard stands in front of every write, including the failed arm.** A stale render
  also carries an asset list and a section list, so a dropped compile that wrote only its
  shopping lists would re-arm the watch against a document that has moved on; and a render
  that read a file mid-write returns `Err`, which absorbed out of order would set `stale`
  and `error` over a newer good page. One guard, one `return`, no partial absorb.

  **Dropping a stale answer is safe because a fresher one is always already coming**, and
  that is the third decision. Each of the six writers above is followed by a compile:
  `Preview::edit` is what `Session::edit` calls before nudging the typing channel, and a
  nudge sent while `settle`'s thread is mid-compile is buffered by the channel and
  re-touches the debounce afterwards; `Preview::take` is reached only from `Preview::load`
  and `Preview::reload`, each compiling on the next line; `Session::set_edited`,
  `Session::trash` and `Session::discard` all call `load`; `Session::open_at` replaces the
  `Preview` whole. So the page is never left holding bytes with nothing on the way.
  **The alternative — absorbing the stale render anyway** — was rejected: its bytes are a
  page of text the author has since changed, `stale` would have to be set true immediately
  after being set false, and the ordering hole above would still be open underneath it.

  **Two paths pay for the property and three do not**, which is the fourth decision, and
  the split is by what is typing at the time. `Session::recompile` — the typing pause —
  and `Session::on_change`'s bare-recompile branch — an asset or the master rewritten on
  disk — both fire while a hand is on the keys, and both take the three-phase shape.
  `Preview::load` (an Open, and also a row switch, a delete and a discard) and
  `Session::save_as`'s move keep `Preview::compile` whole: each is a single user action
  that has just moved the document wholesale, each already holds `main.rs`'s
  `Mutex<Session>` for its duration, and a pane busy for one compile at the moment the
  author asked for one is the behaviour rather than a defect. **`Preview::reload`'s take is
  the third and is none of those things** — a filesystem event, on the watch thread, behind
  no `Mutex<Session>` — and it keeps the lock for the one reason given in the observable
  argument above: prising it apart costs four existing tests that call `reload` directly,
  which clause 1 forbids. It is the exception this split has, stated where the split is
  made rather than only where the property is claimed.

  **`Session::on_change` becomes two lock scopes, and this is what is in each**, because
  the closure's body is longer than its compile and "preserved exactly" stops meaning
  atomic the moment the lock is dropped:

  1. **First scope** — today's `edited` guard, then `reload` on `changed.edited` exactly as
     now, then `plan` if `(changed.document || changed.assets) && !taken`, **and the
     `changed.tree` walk, moved up into this scope** so that the only thing outside the
     lock is `run`. Moving it costs nothing and closes a hole: `document::files_under` and
     the compile write disjoint fields that `Preview::status` only reads at status time, so
     the final state is what it is today either way — but left *after* the render it would
     be an unguarded write of one project's listing into whatever `Preview` is live when
     the render returns.
  2. **`run`, with no lock held.**
  3. **Second scope** — the `edited` guard **re-checked**, then `absorb`, which applies its
     own two-part guard on top.

  **The announcement is exactly today's**: the same three flags decide it, it fires once
  after the second scope, and **it fires whether or not `absorb` wrote** — a redundant one
  costs nothing, the page's own `revision === drawnRevision` comparison being what decides
  a re-fetch. The one case that announces nothing is a **failed re-check**: a different
  document is open, and its own open has already announced.

  **No new thread, no channel, no async, and nothing is spawned in the shipped path.** The
  compile runs on the same `app/src/watch.rs:settle` thread it runs on today; the only
  thing that changes is how long the guard is held on it. **Two renders can now overlap**, each
  thread serializing its own — and up to four across an Open, which orphans whatever the
  two loops had in flight — and the cost is named rather than hidden: on the multi-megabyte documents this phase exists for, peak CPU and memory can
  double for the span where a typing pause and a filesystem event fall inside one compile.
  **A render mutex would serialize them** — taken before the state lock, held across
  `run`, never taken while the state lock is held — and it is **not built here**: it is a
  second mechanism for a transient cost in a narrow interleaving, where the counters above
  are needed for correctness regardless. The same paragraph records why the double compile
  itself is left alone: two events in the same instant already compile twice today and bump
  `revision` twice, and this phase changes no arithmetic it did not have to.

  **The two seams this phase adds are for its own gate.**
  `Session::recompile_with(document, render)` and `Session::on_change_with(root, edited,
  render)` take the render as a parameter; `Session::recompile` and `Session::on_change`
  pass `Compile::run`. It is the shape `document::render_with` already established one
  level down — the file read is the caller's, so a test can *check* a claim about the loop
  instead of arguing it — and it is what makes clauses 2 to 6 deterministic rather than a
  race against a real compile.

  **Not in scope, and each has a reason on record.** The three passes one compile makes
  (OQ-14's cause 2) are this app's arithmetic, as OQ-14 says, and the thing that would fix
  them is an engine API answering three questions from one parse — `Ivapo/md2pdf`'s to
  give, per `CLAUDE.md`'s division, and not worth a local workaround at 2.4 ms apiece. A
  debounce that scales with `Preview::elapsed` is now *worse* than the constant — scaled to
  a 1–24 ms compile it would redraw far more often than 300 ms does, and a redraw moves the
  reader. A max-wait for continuous typing is a real question with no author behind it and
  stays in OQ-14. And `Preview::status`, `document::files_under` and the `tree` branch keep
  the lock: none of them is a compile, and widening this phase to "everything the lock is
  held across" is the version of it that is not worth reviewing.

- **Exit gate:**
  1. `cargo test --workspace` passes with **116 + 12 unchanged plus the five below**, and
     `cargo clippy --workspace --all-targets` is clean. The count is stated because the
     three synchronous callers and the eleven test call sites are supposed to be untouched:
     a suite that needed edits is the signal that `compile`'s split changed behaviour.
  2. **A keystroke lands while a compile is in flight.** Through `recompile_with`, a render
     that signals *entered* and then blocks on a release channel. The closure runs on a
     spawned thread; the main thread waits for *entered*, then **spawns the `Session::edit`
     call and waits on its own done channel with a deadline**, so a build that still holds
     the lock **fails with a message rather than deadlocking `cargo test`, which has no
     timeout of its own**. The deadline is a bound on wiring and not a measurement — the
     idiom and that wording are `app/src/preview.rs:tests::wait_for`'s, already in this
     file — and no value of it lets today's code pass, because today's code cannot return
     until the render does. **On a missed deadline the render is released before the
     assertion fires**, and the test holds the session in an `Arc` rather than a
     `thread::scope`: a scope joins on unwind, so a panic raised while the render is still
     blocked would wait on a thread that never finishes, which is the hang this clause was
     written to avoid.
  3. **The keystroke's own text is different, and the answer in flight is therefore
     dropped.** That is what a keystroke is, and it decides the assertion. **The text is
     written through `session.preview().edit(…)` and not through `Session::edit`**, which
     nudges the typing channel and would leave a real compile of the new text due in
     300 ms, racing the very assertion below; clause 2 is where the command itself is
     exercised. After the release, `revision` is unchanged, `Preview::pdf` still holds the previous bytes,
     `assets` and `sections` are the previous lists and `error` is untouched — then one
     plain `Preview::compile` puts the new text on the page. **The bytes are deliberately
     not awaited through the debounce**, which would put a 300 ms interval inside a clause
     that calls its own interval a bound.
  4. **The later-started render wins, whichever finishes first.** Two plans through the
     seam, two release channels, identical inputs: release the **second** and absorb it,
     then release the first and require `revision`, `pdf`, `assets` and `sections`
     unchanged; then the same pair released in start order, and require the second to
     land. No clock — the ordering is the test's to choose — and this is the clause that
     fails on the design this phase was drafted with.
  5. **`on_change_with` refreshes the listing in its first scope and re-checks its guard in
     its second.** A blocked render with `changed.tree` and `changed.assets` both set:
     while the render is blocked, `Preview::tree` already holds the new listing; and with
     `edited` moved to another file before the release, the absorb is dropped, `revision` is
     unchanged and nothing is announced. **Two details the clause names rather than leaves
     to be debugged**: the live watcher is quiesced first (`session.watch = None`, in
     module), or the file the walk is to find announces on its own against "nothing is
     announced"; and `edited` moves by the field, not by `Session::set_edited`, whose
     `load` would compile and bump the `revision` this clause requires unmoved. It is the
     branch the two counters exist for, and the seam is used by a clause rather than added
     and left.
  6. **An answer orphaned by an Open is dropped, and the new document still compiles.**
     The clause the blocker above earns, and neither counter's own clause reaches it: plan
     through the seam over one document, block the render, then `Session::open` **the same
     file again** — a different one is dropped by `current` even on the broken design, so
     only re-opening makes all three inputs match and the drop attributable to the serial —
     release, and require that the orphan wrote nothing. **"Nothing" is a delta against the
     state the Open left**, which the assertion snapshots after `open` returns, `open_at`
     having reset `revision`, `pdf`, `assets` and `sections` itself. Then compile the newly
     opened document and require `revision` to advance. **The second half is the important one**: a fix that only drops
     the orphan but leaves `landed` above `started` passes the first assertion and freezes
     the window, which is the defect this clause exists to catch.
  7. **Nothing new in the shipped path**: no `thread::spawn` and no channel type **outside
     `#[cfg(test)]`**, no new line in `app/Cargo.toml`, and `app/dist/index.html`,
     `app/harness/checks.mjs` and `app/driver/drive.mjs` untouched — this phase does not
     reach the page at all. `git status` clean after a full run.
  8. **At the window.** Open `tests/fixtures/long.md`, type into it continuously for
     several seconds, save, switch a row in the panel, and rewrite a section from another
     program: the page redraws when the typing pauses, the status shows a time as it did,
     the gutter follows, and nothing about the loop reads differently. This clause proves
     no property — the property is 24 ms wide on a 300 KB document, which is the phase's own
     argument — and it is here to catch a plan/absorb split that dropped a write.

- **Close-out:** **No earlier phase takes a dated note.** Phase 1's account of the compile
  and Phase 2's of the loop both stand: what runs, in what order, and what the page is told
  are unchanged, and Phase 2's "one save is one compile" survives because `Preview::load`
  and `Preview::reload` keep `compile` whole.

  **`rules/desktop.md`** — its `covers:` gains the compile that runs with the lock released
  and the two guards that decide whether its answer is still wanted, and the body gains that
  paragraph beside the two debounces it already carries. **And one sentence in it becomes
  false**: *"Both callbacks check `edited` before writing, because dropping a `Watch` or a
  typing channel does not join its thread and a thread mid-compile could otherwise write its
  page over a newer one."* After this phase they check `edited` before **planning**, and what
  stands in front of the write is `Preview::current` and the serial — so the sentence is
  corrected rather than extended, and **the same claim in `Session::arm`'s and
  `Session::recompile`'s own doc comments moves with it**, which is Phase 16's house rule.

  **And one in-place count edit, named the way Phase 21 named its own** rather than left
  for a reader to find: the paragraph listing what `Preview` holds says *"two counters"*,
  and `started` and `landed` make **four**. The other *"two counters"* in the file is
  `Status`'s and stays true.

  **The cap is raised to 730 and the raise is argued.** The file is at 712 of 715 and the
  paragraph above will not fit in three lines at this file's density. **This is the third
  consecutive phase to raise a cap on it** — Phase 21 recorded 692 of 695 — which is a file
  outgrowing its bound rather than a bound doing its job, and §8's whole thesis is that a
  cap must bind. So the raise is stated as the last one: **the next phase that needs room in
  `rules/desktop.md` splits it** the way Phase 7 split `desktop-panel.md` out of
  `desktop-panes.md`, and the natural seam is the watch loop and the compile, which is what
  this phase and OQ-14 both keep touching.

  **`rules/desktop-panes.md`, `rules/desktop-panel.md`, `rules/desktop-project.md`,
  `rules/desktop-geometry.md`** — none needed: none of them mentions the lock, and no
  command, refusal, status field, geometry or drawn thing moves.

  **`rules/INDEX.md` is regenerated, not hand-edited** — `spec-lint --write-index` runs in
  the same pass. `specs/INDEX.md` needs nothing: the rollup is already `partial`, Phase 7
  being `cut`, and there is no status artifact in this repo to touch.

  **`README.md`**: none needed, and the reason is the observable argument above — there is
  no behaviour here a reader of the README could act on.

  **No `CLAUDE.md` change**: the id prefix, the observable and the engine's boundary are
  untouched.

  **OQ-14 takes a line** naming which of its four shapes left for this phase and that the
  other three stay open, per §4's resolve-inline rule — it is not marked `RESOLVED`, because
  three quarters of it is not.

  **Commit plan.** One push, two commits: the split, its two guards and the two closures
  that use them, with clauses 2 to 6's five tests — **the blocked-render helper first**,
  since all five rest on it; then the rule, the two doc comments, the cap and the
  regenerated index.

### Phase 23 — the text pane shows its syntax

*Produces the observable: **no** — nothing here reaches the PDF at all.* Phase 8's
wording, inherited rather than re-argued: the page is byte for byte what it was, the
compile reads the same buffer through the same closure, and every clause below is about
what the left pane *draws over* text it does not change. What is not inherited is that
this phase **reverses a recorded non-goal**, so the argument it owes is not about the
observable but about the reversal, and it is made here rather than assumed.

Appended 2026-09-04, per §6.1. **Step 0 says decision, twice over**: Phase 4's scope
recorded "no syntax highlighting, no autocomplete, no formatting commands", and Phase 8
rejected a code editor component partly because "highlighting earns much less here than
in LaTeX". **Step 1 does not fire, and it was checked rather than waved past**: nothing
shipped is removed — the textarea, `relines`, the gutter and the mirror all stay, and the
mirror is the thing this phase is built out of — and neither prior statement becomes
misleading. Phase 4 wrote *"those are a later phase or a later spec"*, which anticipates
this rather than forbidding it; Phase 8 rejected **a component**, on the bundler, which a
lexer written in this file does not carry. **Step 2 puts it here**: `mpdf-003` owns the
text pane (Phase 4), the mirror and the gutter measured off it (Phase 8), and the band
under the caret's line (Phase 8).

**Phase 8's second ground is refined here, not corrected in place**, and the distinction
is the reason no dated note is added. "A dialect small enough that highlighting earns
much less here than in LaTeX" was aimed at a component carrying a bundler, and of that
component it stays true. It was never a measurement of what highlighting earns, and the
two constructs below whose failure is *silent* are what a measurement finds.

**Asked for at the window**: *"now i want to have the syntax highlighted, not just what
is not rendered… what is the issue? is it not possible? the decision was done previously
to focus on other things."*

**The issue was one claim, and it was measured rather than argued.** The gutter's rows
are measured off the mirror and the caret sits in the textarea, so the two must wrap on
the same character or the colour slides off the words and the numbers off the lines.
That forbids any styling that moves a glyph's advance width — and the question is which
styling does. **Method, so the numbers re-derive**: Playwright 1.62.1, `chromium` and
`webkit` headless, one `<span>` per case at `white-space: pre` carrying the pane's own
`12px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace`, width read off
`getBoundingClientRect()`, each styled run differenced against the same string unstyled.
Four samples: ASCII (`The quick brown fox jumps over 0123456789 [](a/b.md) *em* **st**`),
accented (`café naïve Ångström Łódź señor`), symbols (`— ✓ ≤ → § ¶ †`) and CJK
(`中文字符测试`). Deltas in px, Chromium / WebKit:

| sample | `font-weight: 700` | `font-style: italic` |
|---|---|---|
| ASCII, accented, CJK | **0.000 / 0.000** | **0.000 / 0.000** |
| `— ✓ ≤ → § ¶ †` | **0.000 / 0.000** | 1.844 / 3.469 |

`font-size: 14px` on the ASCII sample drifts **77.063 / 79.125**, which is the control —
and it re-derives: that sample is 64 characters at a measured advance of 0.6021 em
(Chromium, Menlo) and 0.6182 em (WebKit), so a 2 px rise predicts 77.1 and 79.1.

**Bold is free in both engines**, and that is the finding this phase's shape rests on: a
monospace family holds its advance across weights, which is why a terminal draws bold
without reflowing. **Italic is not free**, and the drift is on the symbol row alone —
those glyphs fall out of the monospace stack into a proportional fallback carrying a real
oblique. **Only size is impossible.** So a heading may be bold and coloured and may not
be *bigger*, and that is the one thing the author cannot have.

- **Scope:** **`app/dist/index.html`**, plus the harness files the gate names
  (`app/harness/checks.mjs`, `app/harness/serve.mjs`, `app/driver/drive.mjs`) and the
  fixture below. **No Rust, no dependency, no bundler, and no new field on `Status`** —
  the file in the pane is `Status.edited`, already typed and already read by `report`,
  and its extension, **folded to lower case as `document::kind_of` folds it**, is the
  whole of the language switch. `refresh` calls `report` before the branch that assigns
  `text.value`, so the grammar is current on the pass that rebuilds the mirror.

  **`relines` splits in two, and this is the first decision rather than a detail.**
  `relines` opens `if (lines.hidden) return`, `markLine` opens on the same guard, `#lines`
  ships `hidden` and `shown` is `false` — so **in the default state the mirror is never
  built at all**, and a phase that assumed otherwise would ship a pane that colours
  nothing until `⌘L`. **The ink is not gated on the gutter**: a highlighting feature
  behind the line-number toggle is not the feature. So:

  - **`remirror()`** — unconditional. Builds `#mirror` from the buffer at the pane's
    content width and tokenises it, memoised on its own `mirroredText`/`mirroredWidth`.
  - **`regutter()`** — `if (!shown) return`. **Sweeps** the heights `remirror` just laid
    out, produces `rows` from them and writes `#lines`, memoised on **its own** pair — its
    own *variables*, and the values `remirror` wrote rather than a second
    `getComputedStyle` of its own. Two readings of one width in one pass is a second thing
    that can disagree.
  - **`relines()`** stays as `remirror()` then `regutter()`, so every existing caller is
    unchanged.

  **The two seams inside today's function are assigned rather than left to fall out.**
  `relines`' `text.value === ''` branch splits with the function: `remirror` empties the
  mirror and calls `markLine`; `regutter` empties `#lines` and nulls `rows`.

  **`rows` is `regutter`'s, and that reverses what round 29 assigned.** It said `rows`
  stays `remirror`'s, and it was right while `remirror` swept the heights unconditionally;
  the keystroke-path paragraph below takes that sweep off every keystroke, and the moment
  it is conditional the assignment has to move with it. **Leaving `rows` in `remirror` and
  gating it on `shown` is the shape that does not work, and it was built and traced before
  it was rejected**: `#text` is `flex: 0 0` and `#lines` is `flex: none`, so showing the
  gutter takes its width from `#preview` and **`⌘L` moves neither the buffer nor the
  width** — `showLines`' `relines()` memo-hits in `remirror`, `rows` stays null, and
  `regutter` empties the column it was asked to fill. That fails shipped clause 15's
  `relined` and this phase's own clause 20, and it costs `ink-lines-gated` its
  falsification besides.

  So the sweep and the value it produces live together, in the one function that runs only
  when the gutter draws. **`markLine` is the only other reader and it never outruns it**:
  a null `rows` is unreachable from a drawing gutter. **Not a biconditional, and the
  weaker statement is the true one** — `regutter` returns early on two conditions, `!shown`
  and its own memo hit, and a memo hit happens with `lines.hidden` false. What carries the
  safety is that a memo hit implies a completed earlier pass at the same text and width,
  so the only states left holding a null `rows` are empty-buffer ones — which
  **`markLine` keeps its own `rows === null` and `text.value === ''` terms for**, and a
  reader who took the biconditional for licence would have dropped the first of them. The band no longer needs the prefix sums,
  but `markLine`'s `rows === null` guard and its row index both still do.

  **`unmark()` is the one clear, and it is named because three callers share it.**
  `markLine`'s guard branch, `remirror` after a rebuild and `regutter` after one all take
  `.here` off `lines.children[marked]` **and** `mirror.children[marked]` and reset `marked`
  to `-1`. Removing a class from a row that was just created is a no-op; removing it from
  the *other* column, which this pass did not rebuild, is the whole point — without it a
  rebuild of one column strands a mark on the other, which is clause 22's "clears both"
  failing on a path `#lines[hidden] { display: none }` happens to hide.

  **Two memos and not one, because one is the bug.** With a single `linedText`/
  `linedWidth`, building the mirror while the gutter is hidden leaves the memo current,
  `showLines()`'s `relines()` returns early, `lines.replaceChildren` never runs — and
  **shipped clause 15's `relined` fails**. The split is what keeps that clause true.

  **The mirror becomes the ink and stays the ruler, and it is one element for a
  reason.** `#mirror` already holds one `div` per logical line, at the pane's own content
  width, in the pane's own font — the layout the gutter is measured from, thrown away
  every keystroke. It stops being thrown away: the same divs gain `<span>`s and move onto
  `#text`'s own box. **A second element would be the bug this phase is most likely to
  have**: two layouts that must agree on every wrap, that nothing forces to agree, whose
  disagreement is invisible until a paragraph is long enough. One element cannot disagree
  with itself.

  **Its geometry is stated, because three of the four differences are invisible to a
  height-only check.** `#mirror` loses `top: -99999px` and its permanent
`visibility: hidden`; it gains
  `#text`'s own `padding: 12px 14px`; `mirror.style.width` today is the **content** width
  under `box-sizing: border-box`, so with padding added the assignment becomes
  `text.clientWidth` and the existing subtraction moves to the measurement alone; and
  **`placeViewer` is not the host** — it early-returns on `viewer.hidden` — so a small
  `placeInk` beside it, driven by the same `ResizeObserver`, writes **`left` only**.
  **`width` has exactly one writer, `remirror`**, and the split is not arbitrary:
  `placeViewer`'s precedent writes `text.offsetWidth`, a border-box cover, which differs
  from `text.clientWidth` by a classic scrollbar track — and the wrong one of those two
  silently moves where the ink wraps; and it is **bounded to `#text`'s box with `overflow: hidden`**, which
is the half of the scroll-follow pair `#lines` already carries. The `​` for an empty
line stays and is invisible.

  **The textarea goes transparent and keeps the caret** — `color: transparent`,
  `caret-color: var(--ink)`, `background: transparent`, and **`#text:disabled` restated
  as `caret-color`-only**, since `color: var(--quiet)` is more specific than
  `color: transparent` and would paint a disabled pane's own text over the ink. `body`
  already carries `var(--ground)`, so nothing else paints the column. **`::selection`
  gets an explicit colour**: the selection paints above the ink and a transparent one
  over text the textarea does not own is the thing this arrangement gets visibly wrong.

  **The band moves off the background and onto a row, and the phase gets simpler for
  it.** Phase 8 painted it as `#text`'s `background-image` with `background-attachment:
  local` and `background-repeat: no-repeat`, and said why: *"a band drawn as an element
  would need the textarea wrapped, made transparent, and layered over"*. Two of those
  three are now the arrangement and the third is avoided by absolute positioning, so the
  reason is spent — the band becomes a class on the mirror's row, which is what
  `#lines div.here` already is, and the gradient, the `local` and the `no-repeat` leave
  with it. **The band stays a `Lines` affordance and `markLine` is otherwise unchanged**,
  keeping its `lines.hidden` guard and — Phase 8's round-1 empty-pane defect — its
  `text.value === ''` term. Phase 8 decided that *"the mode that pays for the measurement
  is the mode that gets the band"*, `README.md:69` describes the band as what `⌘L` adds,
  and neither is reopened here: **the ink is ungated, the band is not.** What changes is
  the two lines that painted a gradient.

  **The layer follows; it does not scroll.** `#lines`' arrangement, second instance:
  no scrolling of its own, `scrollTop` driven off `#text`'s by `remirror` and by the
  existing `scroll` listener, which gains one line. **`remirror`'s own follow rides a
  `requestAnimationFrame` and the listener's does not**, and the asymmetry is measured
  rather than stylistic: writing `mirror.scrollTop` lays out the ink layer
  `replaceChildren` has just dirtied, which is the whole of what a keystroke was found to
  cost, and in a frame the browser does that layout in the frame it was going to spend
  anyway. The listener has a reader dragging a scrollbar and cannot wait a frame; a
  rebuild's own follow has none. The exit gate carries the numbers.

  **Three readings come off the keystroke path, and all three are this file's own rules
  applied to a reading rather than to a placement.** The gate below measured `remirror` at
  36.2 ms in Chromium and 26 in WebKit over `tests/fixtures/long.md` against a budget of 8,
  found the tokenise costing 0.1, and found the whole of it to be one forced layout of a
  300 KB document. **None of the three reaches the ink**, which is built unconditionally
  either way, and clause 20 is what holds that apart.

  1. **`#text`'s box is read by the observer that watches it, and never on a keystroke.**
     *"What the page watches is the pane, not the events that resize it"* is the rule
     `placeViewer` was rewritten under, and a reading `remirror` takes per keystroke is the
     same claim in the other direction. **Both of `remirror`'s readers are cached, and that
     is stated because caching one is the trap**: the memo compares a **content** width,
     and `mirror.style.width` is assigned `text.clientWidth`, a **padding-box** one — cache
     only the first and the second still pays the 16.5 ms reflow the table below prices.
     So one function reads `clientWidth` and the padding once and holds both numbers, and
     `placeInk` calls it. It also **seeds itself on first use**, because a
     `ResizeObserver`'s initial delivery is asynchronous and `refresh` can reach `relines`
     before it.
  2. **The heights are swept only where the gutter draws**, which is Phase 8's *"the mode
     that pays for the measurement is the mode that gets the band"* applied to the
     measurement rather than to the band — the sweep and `rows` move into `regutter`
     together, per the seam above.
  3. **The rebuild's scroll follow is deferred to a `requestAnimationFrame`.** **The whole
     statement, the read included** — `text.scrollTop` is as much a forced-layout read as
     the write is, so deferring the write alone would defer nothing. It reads live inside
     the frame rather than capturing at schedule time, which makes two pending frames
     idempotent and stops a stale capture undoing a `scroll` event that landed between the
     two. **`regutter`'s own `lines.scrollTop` is not deferred and neither is the `scroll`
     listener**: the listener has a reader dragging a scrollbar and cannot wait a frame,
     and `regutter` runs only in the mode OQ-16 already holds the cost of.

  **`#text` sits above the ink and below the figure** — ink `1`, textarea `2`, `#viewer`
  `3`. `#text` is a flex item at `position: static`, on which a non-`auto` `z-index`
  creates a stacking context. **The divider's grab is untouched**: `#divider`'s
  `pointerdown` reads `text.getBoundingClientRect()`, `#text` stays in the flex flow at
  full size, and the ink is absolutely positioned over it — `#viewer`'s own shape.

  **The ink is suppressed for the length of a divider drag, and that is the second
  decision.** The mirror's width rebuild rides `settle`'s 200 ms trailing timer, which
  Phase 8 chose deliberately — *"a layout per frame for a column of numbers nobody is
  reading mid-drag is waste"* — and that argument does **not** transfer to ink the author
  is looking at: for the whole drag the textarea rewraps live while the ink stays laid
  out at the pre-drag width, visibly detached from the glyphs it covers. Rewrapping per
  `pointermove` would fix it and would **contradict Phase 8's shipped gate clause 3**,
  the two being one element now. So neither. **`dragging` is written in two places and
  read in one**, and the three are stated together because two earlier drafts of this
  paragraph each got one of them wrong:

  - **`#divider`'s `pointerdown`** sets `dragging`, hides `#mirror` and restores `#text`'s
    own `color`. **`pointercancel` runs `up()`**, which the shipped handler does not
    register — without it a cancelled sequence leaves the pane colourless rather than
    merely leaking two listeners.
  - **`up()`** clears `dragging` and calls `settle()`, which it already does.
  - **`settle`'s callback** restores the ink after `relines()` — and **only when
    `!dragging`**.

  **The restore belongs to the remirror and not to the release**, and that is the whole
  of it. `up()` arms a 200 ms timer and rebuilds nothing; `move()` writes `flexBasis` and
  calls `fit()` without remirroring — so an ink restored at `pointerup` would sit at the
  *pre-drag* wrap over text that rewrapped during the drag, for the whole 200 ms until
  `settle` fires. That is the frame this decision exists to prevent, and by-eye item 3
  forbids it. **And the `!dragging` read is what closes the other end**: `settle` is armed
  by the `pages` `ResizeObserver` as well as by the divider, so one armed just before a
  press would otherwise fire mid-drag and restore the ink detached. **The pane goes plain
  while you drag and colours a settle later.**

  **`placeInk` arms `settle()` where it hides, and that is what closes the last route.**
  `settle` is otherwise armed only by the `pages` observer and by the divider's `up()`, and
  **a scrollbar appearing inside `#text` reaches neither**: it narrows that element's
  content box without moving its border box, so `#preview` and `#pages` never resize and no
  press bracketed it. The observer fires, `placeInk` hides — and nothing restores. Arming
  here makes every route one route: **a content width the mirror was not built at hides the
  ink and arms the timer; the timer rebuilds at the new width and restores.** The re-arm is
  cheap where a settle was coming anyway — `rerender` returns at its own
  `derived() === fitted` — and it is the only thing that makes the sentence below true of
  the case the cache is praised for.

  **The hide is keyed to a stale mirror and not to the divider, because the window's own
  edge is the same defect by the other route.** A window resize reaches `settle` through
  the very `pages` `ResizeObserver` named above, with no press to bracket it — and the
  argument is verbatim: the textarea rewraps live while the mirror waits on the trailing
  timer, and with `remirror` owning `width` a stale-wide mirror overhangs the column
  besides. So the column observer hides `#mirror` whenever it sees a width the mirror was
  not built at, `dragging` staying as the second condition on the restore rather than the
  first: **stale hides it, a settle at a matching width restores it, and `dragging`
  is what stops a stray settle restoring it for one frame mid-drag.** **The hide is `visibility: hidden`, never
  `display: none`**, or a `scrollHeight` read taken near a drag answers 0.

  **Three grammars, one pass, chosen off the extension.** Markdown, BibTeX and YAML,
  hand-written, in this file. **`.yml` and `.yaml` are bibliographies here**
  (`app/src/document.rs:kind_of`, matching `core/src/bibliography.rs`), so the YAML lexer
  is written once and used twice — for those files, and for the frontmatter block of a
  markdown one, which renders as nothing and is therefore invisible to the pane beside it.
  **The markdown lexer carries block state across lines and cannot be per-line**: a fence
  opened on line 40 makes line 41 code, and a per-line lexer would colour a document as
  prose the moment an author typed three backticks. One pass over the buffer emitting
  per-line token runs.

  **Four inks, and the vocabulary is derived rather than asserted.** Against
  `--ground` (`#f4f4f2`) the existing palette offers exactly three legible foregrounds —
  `--ink` **11.8:1**, `--alarm` **6.4:1**, `--quiet` **4.4:1**, WCAG 2.x from the token
  values; `--chrome`, `--edge`, `--band` and `--paper` sit at 1.1–1.3:1 and cannot be text.
  So **one new token, `--mark`**: `#1d5f57` light and `#5fbdad` dark, **6.7:1** and
  **7.4:1** on their grounds and **6.1:1** over the caret's own `--band`, declared beside
  `--band` in **the three blocks that declare palette tokens** —
  `:root[data-theme='light']` is a fourth `:root` rule and deliberately declares none,
  which is that block's own argument and not an omission here.

  **Teal, and the hue is chosen against the three it sits beside**: `--ink` is a
  desaturated navy and `--alarm` a rust red, so blue and red are the neighbourhoods
  already spoken for. That is a departure from `rules/desktop-panes.md`'s recorded
  *"`--edge` and not a new token"*, and the departure is that the precedent reuses a
  **surface** token for a surface; there is no unused foreground to reuse, and a fourth ink
  invented out of `--edge` would be unreadable. **A known that goes in the rule rather than
  being fixed here**: `--quiet` reads 4.0:1 over `--band` against 4.4 over `--ground`,
  under the line either way, which is `--quiet`'s to answer and not this phase's.

  | | `--ink` | `--mark` | `--quiet` | `--alarm` |
  |---|---|---|---|---|
  | markdown | body text, a link's own text | heading text (**bold**), an emphasis run and a strong one (**bold**), include marker | syntax punctuation, fence and code-span bodies, frontmatter delimiters, **an inline link's destination** | an include naming a file `Status.entries` marks `missing` |
  | BibTeX | field values | `@type` and field names (**bold** on `@type`) | braces, commas, `=`, comments | — |
  | YAML | scalar values | keys (**bold**), `-` item markers | `#` comments, `---`, quotes | — |

  **Emphasis and an inline link's destination are in that row deliberately, and clause 21
  is why.** The destination is `--quiet` like the punctuation around it and **carries a
  class of its own**, because the three the clause reads apart — an include marker, an
  inline link, a marker naming a missing file — are three classes and only two colours.
  And emphasis is where *"emphasis takes colour and weight, never slant"* below lands: it
  is `--mark`, which is the only reading of that sentence introducing no fifth ink.

  **No italic anywhere in the shipped ink**, and the rule is stated as a prohibition
  rather than a condition. "Allowed on runs the table clears" is not implementable:
  whether a glyph resolves inside `ui-monospace, SFMono-Regular, Menlo, monospace`
  depends on the machine's installed faces and is not answerable from JS. Emphasis takes
  colour and weight, never slant. `font-size`, `letter-spacing`, `font-family` and
  `font-variant` are forbidden in the ink layer, and clause 19 is what holds that.

  **Two markdown constructs earn `--mark` and `--alarm`, and they are why "earns much
  less than LaTeX" is not the whole answer.** `[](sections/three.md)` **on its own line
  is an include** and inline is an inert link. **The lexer's predicate is stated, because
  clause 21 has to be reproducible**: a line whose entire trimmed content is a single
  markdown link, with empty link text, no title, and a destination ending `.md` case-
  insensitively, at zero indentation. `core/src/emit.rs:lone_markdown_link` is stricter
  still — it wants a top-level *paragraph* and declines a marker inside a list or a block
  quote — and where the two disagree the compiler is right; see the invariant below.
  **A marker's target is resolved against the master's own directory, not the root**,
  before it is compared to `Entry.path`. The base is **`Status.main`'s** directory and not
  `Status.edited`'s and not the root, and naming which of the three matters: `Entry.path`
  is root-relative while a section path is relative to the master, and a master in a
  subfolder is where matching the raw text would mark every include red. **The fixture
  cannot exercise that case and clause 21 does not claim to**: `book.md` is the panel's
  master and sits at its root, so the resolution runs there as a no-op. A fixture with a
  master one level down is a second project tree for one line of arithmetic, and
  `mpdf-010`'s own `project_root` climb is where that shape is already tested.

  **The highlight is a hint and never a claim.** It gates nothing, refuses nothing,
  writes nothing, and reaches no Rust; where this lexer and `md2pdf-core` disagree, the
  compiler is right and the colour is wrong, and the page is what says so. That is the
  sentence that keeps a front-end lexer honest and keeps this phase from being the first
  step toward a second parser with opinions.

- **Rejected:** *a code editor component.* Phase 8's, unchanged and restated because this
  phase is where a reader will look for it: CodeMirror 6 needs a bundler, which is what
  `withGlobalTauri` exists to avoid.

  *Token spans from `md2pdf-core`.* The engine parses this dialect exactly, and a
  highlight built from its tokens could never disagree with the compiler — the one
  weakness of the lexer above. Refused on two grounds: it is a spec in `Ivapo/md2pdf` and
  a version bump here, per `CLAUDE.md`; and it puts an `invoke` on the keystroke path,
  which is the wait Phase 22 has just finished taking off it. **The shape is recorded for
  the phase that meets it**: a compile already crosses that boundary, so tokens could
  ride the compile's answer and colour the *last compiled* text, the lexer holding the
  keystrokes between.

  *A second element for the ink.* Argued above: two layouts, no forcing function,
  invisible drift.

  *Rewrapping the ink per `pointermove`.* Argued above: it contradicts Phase 8's shipped
  clause 3, the mirror being one element now. Suppression buys the same correctness at a
  200 ms cost the author is already paying for the page.

  *Bigger headings.* Measured impossible. A heading is bold and coloured, and that is the
  whole of what the pane can offer it.

  *Splitting this into two phases.* Considered and declined: both round-28 reviewers
  judged the size explicitly and neither asked for a split. What grew between round 28
  and this draft is specification — the token table, the include predicate, the mirror's
  geometry — not implementation.

- **Exit gate:** `cargo test --workspace` passes, no `.rs` file being touched.
  `bun app/typecheck.mjs` passes. `bun app/harness/checks.mjs` passes **in both engines**,
  per Phase 12's gate, and `--falsify` passes, **which is what catches an isolation error
  in the four pairings below rather than a reader's confidence in them**.
  **`bun app/driver/drive.mjs` prints five clauses, five passed**, and `--falsify` prints
  three mutations, three isolated — stated as an item because every prior phase that
  touched that rig stated it as one, and because a phase that adds a clause there and does
  not run it can pass with the clause written and never executed. The three existing
  mutations own clauses 1, 2 and 4, and a fifth clause is exactly the kind of thing that
  costs one of them its isolation.

  **The fixture gains three things**, and only three: `tests/fixtures/panel/book.md`
  already opens with a frontmatter block and a `# The book` heading and already carries
  inline code spans and a `[@panel]` citation, so what it lacks is an inline
  `[text](other.md)` mid-sentence, an emphasis run and a fenced block. All three compile,
  so `serve()` does not `die`, and nothing is keyed to the file's line numbers —
  `document.rs`'s listing test compares against `tests/fixtures/panel-manifest.txt` on
  path, kind and missing. **The missing-target
  case cannot join them** — the engine raises `Error::MissingSection` and `serve.mjs`
  records that it deliberately does not name `sections/missing.md` — so clause 21 **types
  it in**, which is the first clause here to write into `#text` and is named as such: one
  `fill`, the class read, the buffer restored.

  **`tests/fixtures/long.md` is not reachable from `checks.mjs`** — `run()` serves one
  `--doc`, defaulting to `tests/fixtures/panel`, and `--doc tests/fixtures/long.md` fails
  clauses 5, 6, 11, 17 and 18, all keyed to `PANEL_ENTRIES`. Every clause below runs on
  the panel fixture, narrowed until it wraps.

  Four clauses appended as **19–22**, the error clause moving to **23** — it stays last
  and its number moves as clauses are added, which is `checks.mjs`'s own rule and the
  reason "after 18" would have collided:

  19. **The ink lays out to the textarea's own height.** With the pane narrowed until the
      fixture wraps, `#mirror.scrollHeight` equals `#text.scrollHeight` within a pixel —
      **no padding term**, the two boxes carrying the same padding over the same content
      width by the geometry above; subtracting one side's would assert a 24 px difference
      and fail correct code. **Narrowed by `opened(browser, url, width)` at `WIDTHS[2]`**,
      not by clause 14's synthetic divider drag, which now trips the suppression flag —
      and **the wrap is asserted, not assumed**, off a mirror row taller than the shortest
      one, since the height equality holds at any width and a clause that only read it
      could pass without testing the agreement it is named for. **The one-pixel
      tolerance is measured, not assumed**: a textarea and a `pre-wrap` div carrying the
      same font, padding and border-box width over 40 rows of blank lines and soft-wrapped
      paragraphs both report `scrollHeight` 1789 — **Δ 0** — in Chromium and WebKit alike,
      so the historic form-control divergence does not bite at this geometry. **The gutter comparison is deliberately not this
      clause**: `regutter` *assigns* each gutter row's height from the mirror's own
      `offsetHeight`, so a mirror-versus-gutter check holds by construction and proves
      nothing about the textarea. Mutation **`ink-bigger-headings`**.
  20. **The ink draws with `Lines` off, and the gutter does not.** In the default state
      `#mirror` has one child per logical line and carries token spans, while `#lines` is
      `hidden` and empty; `⌘L` then fills `#lines` without touching the ink. Mutation
      **`ink-lines-gated`** — drop `regutter`'s own `if (!shown) return`, so `#lines`
      fills while it is still `hidden`. **It falsifies from the gutter's side, and both
      other shapes were tried and fail.** "Restore the single memo" fails shipped clause
      15's `relined`, which the Scope above argues; "give `remirror` the pre-phase
      `if (lines.hidden) return`" empties `#mirror` in the default state, which is where
      clause 19 reads it, so it fails 19 as well. **Any mutation that removes the ink by
      default kills both clauses that read `#mirror` there** — this one leaves `#mirror`
      alone and fails only clause 20's *"`#lines` is `hidden` and **empty**"* half, with
      clause 15's `relined`, `linesMoved` and `linesMarked` all still true.
  21. **An include marker is not an inline link, and a missing target is neither.** The
      fixture's own marker, its inline link and a typed marker naming a file the panel
      lists `missing` carry three distinct classes, read off the span whose text is the
      destination so the clause encodes no class name. Mutation
      **`ink-include-anywhere`**, which relaxes **both** terms of the predicate — the
      whole-line anchoring *and* the empty link text — because the fixture's inline link
      carries text and is refused on that count too, so a mutation dropping only the
      anchors would change nothing and report NOT ISOLATED for failing no clause at all.
  22. **The band is on the caret's row and on one row.** In `Lines` mode `markLine` marks
      exactly one mirror row and one gutter row, and clears both; with `Lines` off it
      marks neither, the band being the gutter's affordance and not the ink's.
      Mutation **`ink-band-tiles`**, the element form of the `no-repeat` bug Phase 8
      records costing a build. **It tiles the add and leaves the clear alone**, and the
      whole isolation rests on that: `unmark()` takes `.here` off the caret's own row on
      the hide, which is the row the amended clause 15 reads, so 15 survives while 22
      fails. A mutation that broke the clear as well would fail both.

  **One shipped clause is amended, and leaving it would let it pass for the wrong
  reason.** Clause 15's `unbanded = afterHide.band === ''` reads
  `text.style.backgroundImage`, which after this phase is `''` unconditionally — it goes
  **vacuously true** and stops testing that `markLine` ran on the hide. It is re-keyed to
  **the caret's own mirror row** carrying no band class after the hide — the caret's row
  and not *any* marked row, because `markLine`'s clear is the one-element `marked`
  bookkeeping the shipped code chose over a walk, so an assertion reading any row would
  fail under `ink-band-tiles` and cost that mutation its isolation. It is an absence
  assertion again only because the band stayed a `Lines` affordance; had the ink carried
  it in both modes there would have been no reproducible target, and `ink-band-tiles`
  would have failed 15 and 22 together. **The row is indexed the way `markLine` indexes
  it**, off `selectionStart` — `opened()` never focuses the pane, so that is row 0 here,
  and a literal `0` would be the same assertion by accident rather than by construction.
  It goes vacuous under any mutation that stops a row ever being marked, which is what an
  absence assertion is and why clause 22 is the one that asserts the presence.

  **There is no second amendment, and the earlier draft's "clause 6" was two mistakes.**
  *"The pane is Phase 4's textarea again"* is Phase 8's **by-eye** item, `§4` above, which
  §6.1 forbids editing and which this phase's own by-eye list supersedes; and
  `checks.mjs`'s clause 6 is `panelDrawsTheEntries`, which this phase must not touch. The
  sentence that does track the code is `rules/desktop-panes.md`'s *"Off, the pane is the
  plain textarea"*, and it is corrected in the close-out where rules are corrected.

  **One driver item**, `app/driver/drive.mjs` clause 5: `rules/desktop-panes.md` records
  that *"a claim about how the engine that ships renders is the driver's"*, and
  `checks.mjs` records that at narrow widths WebKit agrees with Chromium and not with the
  window. "The ink wraps where the textarea wraps" is exactly such a claim, so clause 19's
  height comparison is taken once in the shipped binary. It **runs last**, after clause 4,
  because it replaces the buffer and types into it and the four before it were not written
  against either. **No mutation of its own**: clause 3 is the precedent.

  **It fills the pane rather than opening `long.md`, and that was discovered by building
  it.** An earlier draft of this clause opened the file. `tests/fixtures/` holds several
  masters, so `open_document` on that path climbs to that root, discovers one of them and
  puts *that* in the pane — the first run measured 27 rows and reported 0 ms with the
  footer naming `multi_file.md`, and the wait was vacuous because the document already
  open satisfied "the rows equal the lines" on its first poll. That is the app working:
  the window finds the document a file belongs to. **It also makes `long.md` unreachable
  as a document from the driver, exactly as it is unreachable from `checks.mjs`, for a
  different reason** — and both are recorded rather than worked around.

  Nothing is lost by filling. What the budget is about is what a 300 KB **buffer** costs
  the pane on a keystroke, and `remirror` reads `text.value` and knows nothing about which
  file it came from; the bytes reach Rust's buffer through `edit` the way typing does, and
  `export` and `save` are the two writers on no path here. The wait is against **the line
  count that buffer really has**, read off the disk, which is what stops it being vacuous
  a second time.

  **And one measurement, because `remirror` is on the keystroke path.** Phase 22's whole
  subject was what a keystroke waits on, and this adds a tokenise to a rebuild that is
  already whole-buffer. **It rides clause 5 rather than being a clause of its own**, the
  document being open there already. On `tests/fixtures/long.md` (300,527 bytes, 1,879
  lines, pure ASCII), median of 20 keystrokes appended at the end of the buffer, **in the
  default state** — a fresh window, `Lines` never pressed, at the driver's own `WIDTH`,
  though the amended body takes no layout reading and so no width can move it: under
  **8 ms**, half a 16.7 ms frame and beside the 23.9 ms `render_project` OQ-14 measured
  over 267 KB.

  **What it is read off is `window.__pane.mirrorMs`, and it has to be said.** `remirror`
  is module-local and the driver's `execute/sync` is a classic script in the global
  context, so *"`performance.now()` around `remirror`"* is only reachable through the
  surface `rules/desktop-geometry.md` already calls *"the surface the pane publishes for
  its own gate"* — one field beside `sizingMs`, `deliveryMs` and `renderMs`, written
  through the existing `since()`, which rounds to 0.1 ms. **A scalar overwritten per
  pass**, so it is sampled after each of the twenty keystrokes and not once at the end, and
  **written only where the pass rebuilt**, so a memo hit leaves the last real figure
  standing. **It stops before the deferred frame**, and that is stated rather than hidden:
  the scroll follow's layout is work this phase **moved** and did not remove, and what the
  budget bounds is what a keystroke waits on synchronously. The frame's own cost is the
  ink layer's layout, which the browser was going to spend to paint it.

  **If it does not, this phase is `cut` and re-specced** — the windowed alternative is
  OQ-15 and not a branch of this gate, because a gate whose failure path is an undesigned
  second design checks nothing. **The cut is the default and an amendment is a person's
  call**, which is what happened once already: round 32 records the budget failing, the
  human choosing the amendment over the cut, and the ground for it, which was that the
  measurement found the gate bounding a quantity that turned out to be free.

  **The first draft of this gate bounded the wrong quantity, and the correction is the
  measurement rather than a second opinion.** It said *"the tokenise-and-build pass"*,
  which is the thing a new lexer was expected to cost. Built and measured — **in
  `app/harness/`'s two engines and not in the driver, which is one engine by
  construction**, over a page it served with the buffer set to that document, the two rigs
  being explicitly not interchangeable and this being a decomposition rather than the
  gate — Chromium / WebKit, the method above:

  | | ms |
  |---|---|
  | the three grammars, whole buffer | **0.1 / 0** |
  | building 1,880 rows, and `replaceChildren` | 1.5 / 4 |
  | `remirror` **as this phase first specced it** | **36.2 / 26** |

  **The tokenise is free and the rebuild is nearly free; what costs is one forced layout,
  and only ever one.** Whichever of `remirror`'s reads comes first after the buffer
  changed pays a reflow of a 300 KB document and the rest are cheap — 16.5 / 8 ms if that
  read is `paneWidth`'s `clientWidth`, 17.6 / 15 ms if it is the mirror's own
  `offsetHeight` sweep, 34.2 / 22 ms if it is the `scrollTop` write, which lays out the
  ink layer `replaceChildren` has just dirtied. Moving them past each other moves the
  number and does not lower it, which was measured twice before it was believed.

  **Against `39a4d6a`, the shipped page, on the same document**: a keystroke cost 1.2 ms
  with `Lines` off and 40.7 ms with it on in Chromium, 1.0 and 36 in WebKit. So the
  40 ms is Phase 8's, already shipped and unchanged; what this phase does is make it
  **unconditional**, and that is the defect the gate found. The cost is linear in the
  buffer at about 0.12 ms/KB and crosses 8 ms near 70 KB, so it is a thesis's problem and
  not a paper's — which is exactly why a gate keyed to `long.md` is the one that catches
  it.

  **Three readings come off the keystroke path, and the Scope above is the one place they
  are specified.** They are not restated here: an earlier draft of this paragraph carried
  its own copy of the list, the two drifted apart across a round, and the copy went on
  naming an assignment of `rows` the Scope had already documented as broken. **A phase
  that specifies the same three changes twice specifies neither.** What belongs here is
  what they are worth, and it is measured rather than projected:

  | | ms |
  |---|---|
  | `remirror`, default state, amended | **1.4 / 4** |
  | the whole `input` handler, default state, amended | 2.9 / 5 |
  | `remirror` in `Lines` mode | 35.6, and it is Phase 8's figure unchanged |

  **`Lines` mode is deliberately not gated here.** That cost predates this phase, this
  phase does not raise it, and a budget this phase invented for a column Phase 8 shipped
  would be this phase legislating for another. It is recorded as **OQ-16** instead.

  By eye, against `tests/fixtures/samples/showcase/showcase.md` — **the full path, the
  short one in Phase 8's gate resolving nowhere** — with `refs.bib` beside it and a
  `refs.yml` added to that folder for the third grammar, noting that dropping one there
  adds it to the walked project — **and that it is removed after the reading and not
  committed**, the showcase being a frozen fixture and this being a file no document names:

  1. The caret sits on its glyph at the end of a long wrapped line, and a selection is
     legible across a token boundary.
  2. `⌘L` on and off leaves the ink exactly where it was.
  3. Dragging the divider: the pane goes plain for the drag and colours a settle later,
     with no frame in which colour sits off its glyphs.
  4. The same at the window's own edge, which arms the same timer by the other route.
  5. The figure surface still covers the column, and the divider still drags from the
     textarea's own box.
  6. Dark and light both read, at the four inks above and no fifth.

- **Close-out:** **`rules/desktop-panes.md`** is where this lands: *"**The text pane is
  plain** — no highlighting, no autocomplete, no formatting commands"* at line 63 stops
  being true, the `--mark` token and the four-ink table are new, and **the in-place counts
  move — "the nineteen clauses" and "the sixteen broken pages" at lines 42–43 and 618–619
  become twenty-three and twenty**, named here rather than left for the linter — and so
  does a third at line 649, *"four clauses and three mutations"* for the driver, which
  clause 5 makes five — **649 and not 645**, which is the *"a claim about how the engine
  that ships renders is the driver's"* sentence this phase quotes separately, two
  paragraphs earlier in the same rule. **Its *"Off, the pane is the plain textarea"* is the sentence the
  earlier draft mis-filed as a shipped harness clause**, and it is corrected here, where
  a rule is corrected against its own sources. Its `max_lines` goes **625 → 720**: the body is at 618, and an ink layer, a token table,
  three grammars, four clauses and an amendment do not fit in seven lines. **700 was the
  estimate and 717 is the measurement** — the section came in eleven lines over, and the
  rule's own duplicated mirror prose was condensed into `## The ink` rather than trimming
  arguments to hit a number that was a guess before the section existed.

  **The four-ink table and the include predicate land there rather than being summarised
  away**, and so do the two figures a later reader would otherwise re-measure: the
  keystroke-path before and after, and `--quiet`'s 4.0:1 over `--band`, which is recorded
  as a known that is `--quiet`'s to answer.

  **`rules/desktop-panel.md`** (233/235) and **`rules/desktop-geometry.md`** (346/370)
  both declare `app/dist/index.html` in `sources`; the panel rule's `covers` names *"the
  surface over the text pane and the three boxes that place it"*, which is the
  `placeViewer` machinery `placeInk` sits beside, and both take a line with a cap raise if
  one is needed. **`rules/desktop.md`** needs nothing — and the reason is Phase 8's
  `covers`-scope one, not "no `.rs` file moves": it sources `app/dist/index.html` too, and
  it sits at **730/730** with no headroom, so anything landing there forces a raise this
  phase has no business making.

  **`README.md`** gains a sentence where `Lines` is described: the pane colours what it is
  holding, in all three kinds, and headings do not grow. §6's hook is not satisfied by a
  spec. **And a fourth in-place count, which is the rule's own by another route**: line
  209's *"breaks the page **sixteen** ways"* is `--falsify`'s number in user-facing
  documentation of a command a reader runs, and becomes twenty. The two other "sixteen"s
  in `rules/desktop-panes.md`, at 137 and 146, are the showcase's own links and do not
  move.

  **`rules/INDEX.md` is regenerated** — `spec-lint --write-index` in the same pass.
  **`specs/INDEX.md` needs nothing**: the rollup is already `partial`, Phase 7 being
  `cut`, and `note` is unchanged. **No `CLAUDE.md` change**: the prefix, the observable
  and the engine boundary are untouched.

  **Commit plan.** One push, five commits: the `relines` split with its two memos, alone
  and unbisectable if merged with what follows; the ink layer with the band moved onto it,
  the textarea transparent and the drag suppression; the three grammars and the token
  table; **the three readings off the keystroke path**, which is its own commit because it
  is the one thing here a measurement asked for and a reader will want to bisect against
  the number; then clauses 19–22 with their mutations, the amendment, the driver item, the
  fixture, and the rule, README and regenerated index.

  **The drafted spec lands first, on its own**, as Phases 21 and 22 did.

  **Three of those are already on `main`, and a fresh context has to be told so** — §3
  asks an implementer to plan from this document alone, and this document is the only
  place that fact lives. `6aa2e8b` is the split, `336625e` the ink layer, `bb8b6d8` the
  grammars; `e7e7751` is the amendment above, a fourth docs commit the plan did not
  foresee because the measurement that asked for it had not been taken. **What is left is
  the fourth commit and the fifth**, plus the corrections this round folded into the three
  that shipped — the sweep moving into `regutter`, `unmark()`, and `placeInk` arming the
  timer, all of which land with the fourth.

### Phase 24 — the pane knows which dialect it is holding

*Produces the observable: **no**.* Phase 23's wording, inherited rather than re-argued:
the page is byte for byte what it was, the compile reads the same buffer through the same
closure, and every clause below is about what the left pane *draws over* text it does not
change. **The reversal Phase 23 owed is not owed again** — the non-goal was reversed there,
with a measurement; this extends the vocabulary of a layer that already ships.

Appended 2026-09-04, per §6.1. **Step 0 says decision**: Phase 23's token table is the list
of what the pane colours, and this changes it. **Step 1 does not fire**: nothing shipped is
removed — the four inks, the three grammars, the include marker, the geometry and every
class stay. **Step 2 puts it here**: `mpdf-003` owns the text pane (Phase 4) and the ink
layer (Phase 23).

**Asked for at the window**: *"are we also highlighting our dialect? or just normal
markdown?"*

**The answer was measured rather than recalled, and it is: mostly normal markdown.** The
shipped lexer was run over a probe carrying every construct the showcase uses. It knows
**three** dialect things — the include marker with its missing-target check, the
`.bib`/`.yml`/`.yaml` grammar switch, and the frontmatter block lexed as YAML — and draws
the CommonMark around them. Drawn as nothing today: `:::` groups and their closing line, a
caption paragraph opening `: `, a name `{#fig:pipeline}`, `[@key]` in its three forms,
`[^note]` and its definition, `$…$` and `$$` blocks, pipe tables and their alignment rows,
`[text][ref]`, `[ref]: url`, autolinks, indented code blocks and a hard break's trailing
`\`.

**And one is drawn wrongly, which is the finding this phase turns on.**
`[](#fig:pipeline)` draws as an ordinary inline link, its destination `--quiet`, the ink a
URL gets. The showcase records that *"it is the **empty** brackets that make a reference"*,
so `[](…)` is **two** dialect constructs: a section include when the destination ends
`.md`, a cross-reference when it is an anchor. Phase 23's predicate caught the first and
let the second fall to the generic branch. **A construct drawn as a different construct is
worse than one drawn as prose**, and it is why this is a phase now rather than a someday.

**The four inks carry all of it, and the sort is over roles rather than constructs.** Every
run below is a **payload** the author chose (`--mark`), a **delimiter** the dialect requires
(`--quiet`), **prose** (`--ink`), or **a refusal the project can see** (`--alarm`). Two
inherited rows sit outside that sort and stay where Phase 23 put them — a code span's body
and an inline link's destination are payloads drawn `--quiet`, because a body the pane does
not speak and a URL are both things a reader skims rather than reads. A fifth ink is
rejected below; that the dialect fits in four is the check on the vocabulary.

- **Scope:** **`app/dist/index.html`** — `markdownRuns`, `inlineRuns`, the two constants
  they gate on, and the `#mirror` ink rules — plus `app/harness/checks.mjs` for the
  clauses, `app/harness/serve.mjs` for their mutations, and `app/driver/drive.mjs`,
  unchanged and named because its clause 5 is what re-asserts the budget.
  **No Rust, no dependency, no bundler, no new field on `Status`, and no new fixture
  file.** The three grammars stay three; `remirror`, `regutter`, `paintRow`, the geometry,
  the suppression and the box cache are untouched.

  **The pipeline is stated in full, because three of the review's findings were about
  where a case goes rather than what it does.** `markdownRuns` walks the buffer once and
  each line takes the first case that matches:

  1. **block state** — frontmatter, a code fence, **and now a `$$` display block**;
  2. **the fast path**, `OPENS.indexOf(line[0]) < 0 && inert(line)`, which returns `null`
     and allocates nothing;
  3. **the block cases** — fence openers, headings, rules, the include marker, a `$$`
     opener, a `:::` line, a table row, a footnote or link definition, a caption, a block
     quote, a list marker;
  4. **`inlineRuns`** over what is left of the line.

  **`$$` joins step 1 and not step 3, and that is the correction that matters**: a display
  body like `a^2 + b^2 = c^2` holds no trigger character, so a `$$` state checked after the
  fast path would let its body fall through to prose. Being a block state, what is between
  the fences is not read as markdown at all — a code fence's rule, applied to the other
  language this dialect embeds.

  **Every new case carries a positional predicate, and they are written down because a
  construct with no predicate is the wrong implementation waiting to happen.** The dialect
  states three of them itself.

  | construct | fires when | runs |
  |---|---|---|
  | `$$` fence | `^\s{0,3}\$\$\s*$` — trailing space allowed, the showcase's own closing fence carries one | fence and body `--quiet` |
  | `:::` | `^:::` at column 0, and the previous line is blank or the buffer's start | colons `--quiet`; the word after an opener `--mark`, a bare closing line taking the colons alone |
  | caption | `^: ` at column 0 | the `: ` `--quiet`, **the rest through `inlineRuns`** |
  | table row | trimmed line begins **and** ends `\|` | **an alignment row** — one whose cells hold only `-`, `:` and space — whole `--quiet`; any other row **scanned with `\|` as one more delimiter** |
  | footnote definition | `^\[\^[^\]]+\]:` | the label `--mark`, the brackets and colon `--quiet`, the rest through `inlineRuns` |
  | link definition | `^\[[^\]^]+\]:` | the label `--mark`, the rest `--quiet` |

  **`:::` gets a positional term because the dialect gives it one**: *"Everywhere but the
  start of a paragraph, `:::` is ordinary text — inside a sentence, on a later line of a
  paragraph, and inside a code block."* The previous-line test is an **approximation** of
  "the start of a paragraph" and is named as one: a per-line lexer holds no paragraph
  state, and the case it gets wrong — a `:::` on a paragraph's second line — is the case
  Phase 23's *"the highlight is a hint and never a claim"* was written for.

  **A table row is the one case that is a scan mode rather than a prefix, and saying so is
  what stops it removing ink that ships.** Every other multi-part case is a prefix — the
  caption and the two definitions each read *"the rest through `inlineRuns`"*, which is a
  concatenation. A row's pipes are **scattered through** its cells, and the cells are not
  prose: `| a *table* | yes |` reaches `inlineRuns` today and its emphasis is drawn.
  Emitting the pipes and stopping would take that away, which §6.1 step 1 forbids; emitting
  them separately and merging would be the second array this phase is built to avoid. So
  `markdownRuns` decides the line **is** a row and hands it to `inlineRuns` with `|` as one
  more delimiter — one scanner, one ascending array, and the cells keep every construct
  they already draw. **An alignment row is the exception and is whole-line `--quiet`**,
  having no cells to keep — *"only `-`, `:` and space between the pipes"* being what tells
  it from a row of prose, and the cost of getting that wrong being one shade of `--quiet`
  rather than a construct drawn as another.

  **A caption's body goes through `inlineRuns` and this is not a detail.** The showcase's
  own caption is `: The conversion pipeline, with the *emitter* in the middle.
  {#fig:pipeline}` — a marker, an emphasis run and a name on one line. **Names and inline
  math therefore live in `inlineRuns` and not in the block chain**, which is what makes the
  three runs one flat ascending array: `paintRow` walks runs in order filling gaps from
  `at = token.to`, so a second scanner producing its own array would have to be merged, and
  an out-of-order run would duplicate text and move `#mirror.scrollHeight` — clause 19's
  subject. One scanner, one array, no merge.

  **`inlineRuns` gains four shapes and keeps two.** The bracket branch decides in this
  order, first match winning:

  | | shape | class | ink |
  |---|---|---|---|
  | cross-reference | `[](#name)` | `ref` | `--mark` |
  | citation | `[@key]`, `[+@key]`, `[@a; @b]` | `cite` on each key; `[`, `+`, `;`, `]` `--quiet` | `--mark` |
  | footnote | `[^label]` | `note` | `--mark` |
  | reference link | `[text][ref]` | `link` on the ref | `--quiet` |
  | inline link | `[text](dest)` | `link`, shipped | `--quiet` |
  | image | `![alt](dest)` | `link`, **shipped and unchanged** | `--quiet` |

  And one shape that opens `{` rather than `[`:

  | | shape | class | ink |
  |---|---|---|---|
  | name | `{#fig:pipeline}`, `{#tab:steps}`, `{#unprefixed}` | braces and `#` `--quiet`, the name **`name`** | `--mark` |

  **The name reuses a shipped class rather than taking a fourth new one**, and that is a
  decision rather than thrift: `#mirror .name` already means *a payload that is not a
  heading* — a YAML sequence marker, a BibTeX field name — and `{#fig:pipeline}` is one
  more of exactly that. So three new classes and not four. **A `{` opening no name stays
  prose**, the same sentence `@`, `:` and `$` each get and for the same reason: `{` enters
  `inert`, so every braced line now reaches the scan, and a lexer colouring a bare `{`
  would paint every brace in a document about code. It takes a clause term with them.

  **The include marker is decided in `markdownRuns` and not here**, which the review is
  right that an earlier draft blurred: it is a whole-line construct, `includeIn` gates it on
  `/\.md$/i`, and `[](#anchor)` can therefore never match it and always falls to the
  cross-reference case. **Phase 23's `INCLUDE` literal is not touched**, and that is
  load-bearing beyond tidiness: the shipped `ink-include-anywhere` mutation patches that
  exact string and `die`s if it is not found once.

  **A texted anchor link stays a link**, and it earns a clause term rather than a sentence:
  the showcase says `[this one](#fig:pipeline)` *"is still an ordinary link rather than a
  cross-reference"*, and a lexer that keyed on `#` alone would reintroduce this phase's own
  defect in mirror image.

  **Inline `$…$` is a code span's twin** — delimiters and body one `--quiet` run, no
  parsing of what is inside — and a lone `$` opening nothing stays prose, which is what
  `$5` needs. **It inherits the twin's own limit, recorded rather than fixed**: two dollars
  on one line pair up, so `$5 and $7` draws as math. A code span has read that shape the
  same way since Phase 23, the dialect escapes a bare `$` for the author anyway, and the
  alternative is a heuristic about what looks like a formula — which is the second parser
  this spec refuses.

  **`--alarm` is spent once and not twice, and the reason is what the page can see.** A
  missing include is red because `Status.entries` says the disk lacks it. **A citation key,
  a footnote label and a cross-reference target cannot be checked here**: the bibliography's
  keys are not in `Status` and adding them is the field this phase refuses; a footnote
  definition *"may sit anywhere in the document, above or below the reference and in any of
  its files"*, and `{#…}` names are spread the same way, while the pane holds one file. So
  all three are drawn and none is judged.

  **An unbracketed `@` stays prose**, and it is stated because it is the wrong
  implementation this phase is most likely to have. The dialect records that *"the brackets
  are required, because an unbracketed `@` is load-bearing in ordinary text"*, and that
  `a@b.com` and `@thing` reach the page as themselves. A lexer that coloured a bare `@`
  would paint every email address in a document. The same holds for a `:` that opens no
  caption and a `$` that opens no math; each gets a clause term.

  **Three new classes and three new CSS rules**, named because the Scope's *"and nothing
  else"* has to admit them: `#mirror .ref`, `.cite` and `.note`, all `color: var(--mark)`,
  beside the nine Phase 23 declared. Without them the classes inherit `#mirror`'s own
  `--ink` and draw as prose — and **no clause would catch it**, clause 23 reading class
  names rather than colour, which is why by-eye item 4 is the one that does.

  **The fast path's cost is measured and not estimated.** `OPENS` gains `$`, `:` and `|`,
  all line-start constructs; `inert` gains `$` and `{`, the two that fire mid-line. Over
  `tests/fixtures/long.md` — 1,880 lines, and it carries a pipe table, an alignment row and
  a caption with a trailing name, which an earlier draft of this phase wrongly said it did
  not — the allocation-free path goes **1,585 → 1,581 lines**. Four. **The scan grows by half,
  from four `indexOf` to six** — not double, which an earlier draft said — and the gate
  re-measures rather than reasoning from either number.

- **Rejected:** *splitting this into two phases.* The seam is real — the bracket family
  against the block family — and it is declined: the two share `inlineRuns`, the caption
  case is only correct because names live there, and a split pays the rule's cap raise and
  the README twice for one subject. **What made Phase 23 large was the layer, the geometry
  and the keystroke path**, none of which this touches; its lexer commit measured 0.1 ms
  and was the part nobody had trouble with.

  *A hard break's trailing `\` and autolinks `<https://…>`.* Both are ordinary CommonMark
  rather than this dialect's, and both are **invisible to the fast path**: `break instead,\`
  and `<you@example.com>` open with a letter and hold no trigger character, so drawing them
  costs `inert` two more whole-line scans on every line of every document for two constructs
  a reader already recognises. That is the trade this phase declines by name.

  *Indented code blocks.* A four-space indent and a list continuation are the same
  characters, so telling them apart needs list state the lexer does not keep — and a wrong
  guess would draw a wrapped list item as code. Recorded as a **known limit**: an indented
  block draws as prose, and the constructs inside one draw as themselves.

  *A fixture file of its own.* An earlier draft added `tests/fixtures/panel/dialect.md`.
  It is refused, and the reason is worth keeping: `document.rs:masters` is every top-level
  `.md` whose `section_paths` is non-empty, so a file carrying the include marker clause 23
  needs **becomes a second master** and fails
  `document.rs:discovery_is_every_markdown_that_names_a_section`; and a twelfth row moves
  `PANEL_ENTRIES`, `tests/fixtures/panel-manifest.txt`, the listing test's literal and a doc
  comment that says the fixture does not grow — against a gate that opens *"no `.rs` file
  being touched"*. **The clauses fill the pane instead**, which is shipped clause 21's own
  idiom, and `PANEL_ENTRIES` already carries both a `sections/text.md` the disk holds and a
  `sections/missing.md` it does not.

  *A fifth ink.* Argued above.

  *Checking a citation key, a footnote label or a cross-reference target.* Argued above.
  **The shape is OQ-17**, not a sentence in this bullet.

  *Bolding `abstract` and `keywords` apart from an author's own group kind.* That list is
  the engine's and would be a fourth thing here to drift; "the word after the colons" is a
  shape.

  *Teaching the pane the eleven frontmatter keys.* Same objection, one level worse: the
  keys are `md2pdf-core`'s and a pane that greyed an unrecognised one would be wrong the day
  the engine gained a twelfth.

- **Exit gate:** `cargo test --workspace` passes, **no `.rs` file being touched and no
  fixture changed** — which the refusal above is what makes true. `bun app/typecheck.mjs`
  passes. `bun app/harness/checks.mjs` passes **in both engines** and `--falsify` passes,
  twenty-three mutations each isolated. **`bun app/driver/drive.mjs` prints five clauses,
  five passed**, and `--falsify` three isolated.

  **Clause 5 re-asserts the 8 ms budget over a lexer that has grown, and its failure path
  is Phase 23's**: if the median misses 8 ms **this phase is `cut` and re-specced**. The
  scan's growth is the thing at risk and the phase says so; a gate whose failure path is an
  undesigned second design checks nothing, and OQ-15's `cut` sentence is written about
  Phase 23's pass rather than about these additions, so it is restated here rather than
  inherited.

  Three clauses appended as **23–25**, the error clause moving to **26**. **They take the
  number the error vacates and the two after it**, which is Phase 23's own arithmetic —
  `checks.mjs` prints twenty-three clauses today with the error at 23 — and is why the
  count is twenty-six and not twenty-seven. **Each fills the
  pane and restores it**, clause 21's idiom, so no fixture and no `.rs` file moves.

  **Three constraints on what they fill, because three isolation properties turn on it**
  and `--falsify` is a slow way to be told: the filled inline link's destination must **not**
  end `.md`, or the shipped `ink-include-anywhere` — whose relaxed pattern is still
  `.md$`-gated — claims it and fails clause 23 as well as 21; no filled line may carry `: `
  before a bracket construct unless it is a definition, or `ink-captions-anywhere` reaches
  clause 23; and **only clause 25 fills math**, which is a constraint on the other two
  rather than a fact about them.

  23. **The bracket family reads five ways, and an unbracketed `@` is none of them.** A
      cross-reference, a citation, a footnote reference, an inline link and an include
      marker carry five distinct classes, read off the span whose text is the destination or
      the label so the clause encodes no class name. **Three negative terms carry equal
      weight**: `a@b.com` and a bare `@thing` carry no span, and `[this one](#fig:x)` — a
      *texted* anchor link — carries the same class as an ordinary link and not the
      cross-reference's.
      Mutation **`ink-anchor-is-a-link`**, which drops the cross-reference case so
      `[](#name)` falls to the link branch — the defect this phase exists to fix, made into
      the thing that fails a clause. **Isolated**: clause 21 reads three spans by
      destination text — `sections/text.md`, `other.md` and a typed `sections/missing.md` —
      none of them an anchor, so its three classes are unmoved; 19, 20, 22 and shipped 15
      read heights, counts, `textContent` and `.here`, none of which a class name moves.
  24. **A group, a caption and a name are drawn, and a `:` inside a sentence is not a
      caption.** The `:::` opener's kind word, a caption's marker and a `{#fig:…}` name each
      carry a span, and the caption's own emphasis run still carries its — which is the
      one-array claim. A colon mid-sentence carries none. Mutation
      **`ink-captions-anywhere`**, dropping the start-of-line term. **Isolated, and the
      caption's body is why**: because that body goes through `inlineRuns`, a spuriously
      captioned line keeps its bracket spans, so clause 23 is unmoved — where a caption
      whose body were prose would have cost 23 its spans and the mutation its isolation.
  25. **Display math is one ink and is not read as markdown.** A `$$` body carries the
      fence's class **even on a line holding no trigger character**, which is the block-state
      claim and the fast-path ordering together; and `$5` in prose carries none. Mutation
      **`ink-math-per-line`**, dropping the block state so the body is lexed as prose.
      **Isolated**: no other clause fills math, and the mutation changes no class any of
      them reads.

  By eye, against `tests/fixtures/samples/showcase/showcase.md` and its five sections,
  which between them carry every construct above:

  1. The five bracket shapes read apart at a glance, and a citation does not read as a link.
  2. A `$$` block reads as a block, and the prose either side of it does not change colour.
  3. A caption reads as a caption, its emphasis and its name inside it, and the sentence
     above it does not.
  4. **The three new classes are `--mark` and not `--ink`** — the one thing no clause here
     asserts, colour being what a class name cannot say.
  5. Dark and light both read, at the four inks and no fifth.

- **Close-out:** **`rules/desktop-panes.md`**'s `## The ink`: the construct table gains the
  rows above, the pipeline's four steps become a stated rule, the bracket family's order
  becomes another, and the three things **drawn and not judged** are named with the reason.
  **Two in-place counts move** and are named here rather than left for the linter — *"the
  twenty-three clauses"* and *"the twenty broken pages"* at lines 51–52 and 720–721 become
  twenty-six and twenty-three. **Its `covers` gains the new constructs**, which §8.1 makes the target `/sync-rules`
  regenerates against — the present enumeration runs down to *"the marker that is the whole
  of its own line"* and would otherwise name none of them. `max_lines` goes **720 → 780**:
  the body is at 717, and
  Phase 23 named a figure and missed it by 17, so this one is sized against a section that
  is being extended rather than written.

  **Three more counts, in files the close-out would otherwise leave false**:
  `app/harness/checks.mjs`'s header *"`--falsify` runs all twenty"* and `README.md`'s
  *"breaks the page twenty ways"* both become twenty-three, and clause 21's own
  *"it is the only clause here that writes into `#text`"* stops being true the moment three
  more fill — one line in a file this phase edits anyway, and in no rule. **`serve.mjs`'s and
  `checks.mjs`'s "eleven rows" do not move**, which is the fixture refusal paying for
  itself.

  **`rules/desktop-panel.md` and `rules/desktop-geometry.md` need nothing** — this phase
  moves no box, no observer and no published figure. **`rules/desktop.md` needs nothing
  either**, and the reason is Phase 8's `covers`-scope one restated: it sources
  `app/dist/index.html` and sits at 730/730, so anything landing there forces a raise this
  phase has no business making.

  **`README.md`**: the sentence Phase 23 added says the pane colours what it is holding; it
  gains that the colours are this dialect's and not markdown's in general — a citation, a
  cross-reference, a caption and a name are told apart — and keeps the sentence that the
  colour is a hint and the page is the verdict.

  **`rules/INDEX.md` is regenerated.** **`specs/INDEX.md` needs nothing**: the rollup stays
  `partial`, Phase 7 being `cut`.

  **Commit plan.** One push, three commits: the bracket family with its five shapes and the
  cross-reference correction; the block family with `$$`, `:::`, captions, names and tables;
  then clauses 23–25 with their mutations, the rule, the README and the regenerated index.
  The drafted spec lands first, on its own.
### Phase 25 — an image on the web, fetched when the author says so

*Produces the observable: **yes**.* A document whose image is named by an http or https
URL shows that image on the page once the author presses the button beside the refusal —
the page the author sees beside their text, carrying a figure it could not carry before.

Appended 2026-09-22, per §6.1. **Step 0 says decision**: §1.1's first non-goal said the
app fetches nothing, and this makes it fetch. **Step 1 fires on prose and not on work**:
nothing shipped is removed — a URL nobody has consented to is refused exactly as it has
been since the engine moved to 0.3, in `core`'s own `no image fetched for '<url>' at line
N` — but the non-goal's sentence is now misleading, so it carries a dated **CORRECTED**
note in place, as does the frontmatter's `reference`. **Step 2 puts it here**: this spec
owns the app's file I/O (§2, *"Why the app owns file I/O, exactly as the CLI does"*), and
a fetch is that I/O's network half.

**Asked for at the window**, with a document whose one image was
`https://cdn.prod.website-files.com/…/6a8739a1b934ffe55bfc9715_44592f18.png`: Letur
refused it, and the engine had just made a URL a name the caller fills (`Ivapo/md2pdf`
`specs/images_spec.md`, Phases 3 and 4). The shape asked for is the email client's *load
remote images*: nothing by default, one button naming the site, and the press is consent.

**Prototyped in the window before it was specced**, on 2026-09-22, and the decisions below
were taken against it rather than against a description of it. Measured there:

- **Press to page, 430–740 ms** for the reported image, over three runs; the page read
  `current` with the image in it, and the author confirmed it by eye.
- **Eight in-place edits of a URL on an allowed site, one per 500 ms — slow enough that
  the 300 ms typing debounce compiled every one — made one request**, for the last.
- **Reopening the document in the same session made none.**
- **A file the CDN does not have is answered `403 Forbidden`**, and the page said
  `cannot fetch <url> for the image at line 7: 403 Forbidden` — the site's word, carried
  in the CLI's sentence.
- **`ureq` adds thirteen crates** to the lock, twelve of them compiled on macOS — OQ-20's
  list.

**And it showed two defects this phase designs out.** While a request was out the line
said *"Fetching 1 image…"* above `core`'s *"no image fetched for …"* — two sentences
contradicting each other — and the line cleared the moment the bytes arrived, a compile
before the page they were for.

#### What was decided at the window (decision, recorded)

1. **Consent is per project folder and per site, and it is remembered across launches.**
   Asking on every launch trains a click that is not read, and consent that is always
   given is not consent. Per *site* keeps it narrow: the button's sentence names the
   sites, and a URL on a site not yet allowed asks again — a `git pull` that brings in a
   tracker's URL is not fetched silently. The site is the URL's host, lower-cased, read
   with `ureq::http::Uri`; a URL with no host to read is its own site.
2. **The fetched bytes are held in memory, for the process, and never on disk.** One
   fetch per URL per launch is cheap; a disk cache is a second store with its own
   staleness, eviction and location, and keeps a site's bytes after the author stops
   trusting it. The CLI caches nothing either, so an export and `md2pdf --fetch` agree
   whenever the site serves the same bytes. **The cost is named**: after a relaunch
   offline, the page says `cannot fetch …` for images it drew yesterday. **Consent and the
   bytes are held apart**: a compile reads only bytes from sites the *open* project
   allows, so a second project that never allowed a site does not draw that site's image
   out of memory while its line says the image is not fetched.
3. **While an image is on its way, the line says so and nothing contradicts it.** `core`'s
   *"no image fetched"* is not shown for a URL that is waiting out the settle, being
   fetched, or fetched and not yet compiled; it **is** shown, exactly as today, for a URL on
   a site not yet allowed — the refusal the button sits beside. The line reads *"Fetching
   …"* from the moment a request goes out until the compile that read the bytes has landed.
   **No placeholder**: a box of a guessed size draws a page that is not the document and
   moves when the real image lands. The last good page stays under the line, marked stale,
   per §2's *"Why the last good page survives an error"*.
4. **The web demo stays without it** and goes on showing `core`'s refusal. In a browser,
   CORS would make a URL work on some sites and not others, and going round it is a proxy,
   which is a server; the demo is `mpdf-006`'s subject in any case.

**Two more, taken from the prototype rather than asked:**

5. **A URL a compile newly names on an allowed site waits one second before it is fetched**
   (`remote::SETTLE`), and is dropped if the text stopped naming it meanwhile. It is what
   made eight edits one request. **Only the press skips it.** The prototype also skipped
   it for an open, and that exception is dropped: every compile path claims through the
   one writer, `Preview::absorb`, which does not know which path called it, and teaching
   it would be a flag threaded through every caller. An open of a project whose sites are
   remembered therefore fetches a second after it compiles.
6. **The client is the CLI's, value for value.** `cli/src/main.rs:fetch_agent` and
   `fetch_image` are copied rather than shared — the two wrappers report errors
   differently, which is `read_assets`' own reason for being duplicated — with the same
   30 s global timeout, the 20 MB cap read with `limit(FETCH_LIMIT + 1)`, ten redirects,
   2xx only through `http_status_as_error(false)`, no gzip, no cookies, no cache, and
   `Content-Type` ignored. **A failed fetch is refused in the CLI's sentence**: `cannot
   fetch <url> for the image at line N: <reason>`.

#### Scope

- **`app/Cargo.toml`** — `ureq = { version = "3.4", default-features = false, features =
  ["rustls"] }`, spelled as `cli/Cargo.toml` spells it, with its cost in the comment as
  every dependency there carries one.
- **`app/src/remote.rs`**, new:
  - the CLI's three constants, and `SETTLE`;
  - `fetch`, which is `fetch_image`;
  - `host`;
  - `Web`, the consent and the bytes (below);
  - `Web::line`, which words `WebLine { sentence, action }` (below).

  **`Web`** holds the sites the open project allows, and one state per URL asked about:
  **`Waiting` → `Fetching` → `Arrived` → `Done`**. The last two each hold the bytes or the
  reason, and a **generation** that is bumped every time a fetch lands.

  **`Web::line`** chooses a sentence and an action, and every word of both is chosen in
  Rust. It takes the **first** of these that applies to the URLs the document names:
  1. **Any URL on a site not allowed** — *"1 image on cdn.example.com is not fetched."*,
     or *"3 images on a.example, b.example and c.example are not fetched."*, counting and
     naming only the URLs on sites not allowed. Its action is **Fetch images from the
     web**.
  2. **Any URL `Fetching` or `Arrived`** — *"Fetching 1 image from cdn.example.com…"*,
     with no action.
  3. **Any URL `Done` with a failure** — *"1 image could not be fetched."*, with the
     action **Try again**.
  4. **Otherwise** no line at all. A URL that is only `Waiting` shows none, which is what
     keeps a URL being typed from flashing a sentence per keystroke.

  **The order is what keeps consent narrow.** Both buttons run the same command, and that
  command allows every site the document names. **Try again** can only appear once no
  site is waiting to be allowed, so pressing it allows nothing new.
- **`app/src/document.rs`**:
  - `Render` gains `urls`, the images named by URL once each in document order — **`None`
    exactly when `md2pdf_core::image_paths` fails**, so a walk that cannot answer leaves the
    caller's list alone, where `assets` may still be `Some(sections)`.
  - It also gains `refused`, the URL the compile was refused on. That is either the one
    `md2pdf_core::Error::UnfetchedImage` names, **read off the typed error before
    `render_with` turns it into a string**, or the one `read_assets_with` refused in the
    CLI's `cannot fetch` sentence. Either one is what lets decision 3 hide one error and no
    other without matching words. That includes a failure's own *"cannot fetch"* while
    **Try again**'s fetch is out.
  - `render_with`, `render_project` and `read_assets_with` gain the finished fetches as a
    parameter; their test call sites pass an empty map. A URL's bytes are supplied under
    the URL itself, a failed fetch is refused in the CLI's sentence, and a URL with neither
    is left for `core`, as now.
  - `sites_file`, `read_sites` and `write_sites` sit beside `store_file` and
    `settings_file`, with the store's forgiving read and reported write. They keep a
    **third** file in the same directory, `sites.json`: a `BTreeMap` from canonical root
    (the store's own `key`) to a sorted list of sites. **A third file and not a member of
    `projects.json`**, for `settings.json`'s reason, which `rules/desktop-project.md`
    states and `document.rs:writing_the_appearance_does_not_touch_the_store` holds: a member
    beside the mains would make every store on disk malformed, and malformed means
    forgotten.
- **`app/src/preview.rs`**:
  - **`Web` is a field of `Preview`**, carried across `Session::open_at`'s rebuild beside
    `started`, by moving it out of the old `Preview` and into the new one. It sits under
    the one lock every step already takes, so there is no second lock and no lock order.
    `open_at` installs the new root's allowed sites, read from `sites.json`, **before**
    `load` compiles. That compile's `absorb` claims and filters against them, so installing
    them after would let the previous project's consent decide the first page.
  - **`Preview::absorb` is the one place a fetch is claimed.** After it writes `urls` it
    marks every named URL on an allowed site that has no state `Waiting`, and sends it to
    the **fetch worker** down `Preview::claims`, a channel sender carried across the rebuild
    as `Web` is. Every compile path — the typing loop, the watch loop, `load`, `reload`,
    `save_as`, the press — reaches `absorb`, so none of them can strand a URL. A `Preview`
    with no sender, as in a test that builds one bare, claims nothing.
  - **The fetch worker** is one thread `Session::new` starts. It holds a `Weak` to the
    state rather than an `Arc`, so a dropped `Session` takes its `Preview` with it; that
    `Preview` holds the channel's only sender, so the worker's `recv` ends and the thread
    exits. The suite builds hundreds of sessions. The worker also holds `on_render`, the
    fetch and the render — **the last two injected**, the render through
    the seam `Session::recompile_with` already takes — so no test in the suite touches the
    network, and a test can hold a compile open. For each claim it starts a thread:
    1. Wait out `SETTLE`, unless the claim came from the press.
    2. Under the lock, move `Waiting` to `Fetching` if the text still names the URL **and
       the open project allows its site**, and otherwise drop its state. Then announce. A
       claim made under one project that settles after another opens is thereby dropped,
       not fetched on the second project's behalf.
    3. Fetch, off the lock.
    4. Under the lock, record `Arrived` with a new generation, and announce.
    5. The typing loop's three steps: plan under the lock, render off it, absorb under it.
       Then announce.
    
    **A keystroke never waits on the network**, which is Phase 22's property extended to a
    new source of work.
  - `Compile` carries the finished fetches, and **only those on sites the open project
    allows**. The bytes are shared, so a plan copies no image. It also records the
    generation of each fetch it read.
  - `Preview::absorb` promotes `Arrived` to `Done` **only for the entries its plan read, at
    the generation it read them**. So an older plan that lands after a retry cannot clear
    the line for bytes it never compiled.
  - `Preview` keeps `refused` from each `Render`, and **clears it on every error it writes
    that did not come from one**: `absorb`'s early `Err` arm and `load`'s. Otherwise a
    stale `refused` would hide a *"cannot read"* about the master.
  - **`Preview::status` gains `web`**. It leaves `error` out **exactly while `refused`
    names a URL whose state is `Waiting`, `Fetching` or `Arrived` and whose site the open
    project allows**. Any other URL shows its error as it always has:
    - one with no state, because its site is not allowed;
    - one that is `Done`;
    - one left `Arrived` by a project that has since closed.
  - **`Session::fetch_images`** is the press:
    - under the lock, allow every site the document names, and write `sites.json`;
    - claim, without the settle, every named URL that has no state or failed;
    - **always send the worker a compile**, even when no fetch starts. The bytes may
      already be in memory, from a project that allowed the site first, and a press that
      only widens consent must still redraw.
    
    **It holds no lock across the network or the render**, since the command that calls it
    holds `Mutex<Session>`, as `edit` does.
  - `Session::new` gains the `sites.json` path and the worker's two seams. Production passes
    `remote::fetch` and `Compile::run`; `tests::counted_with` passes fakes.
  - The typedef test, `the_page_typedefs_name_exactly_the_fields_status_serializes`, moves
    from **12** to **13**. `WebLine` joins the two-declaration check `Anchor` and `Entry`
    already have, with `web: Some(…)` in its literal so the check has a line to compare.
- **`app/src/main.rs`**:
  - `fetch_images` is **the nineteenth command**;
  - `Session::new` takes `document::sites_file(&support)` beside the store and the
    settings, and the real fetch.
- **`app/dist/index.html`**:
  - `#web` is a sentence and one button in `#divergence`'s shape. `report` places it from
    `state.web` and never composes it, and the button is hidden when `action` is `null`.
  - **The stale mark follows `state.state === 'stale'`**, not `state.error !== null &&
    state.page`. The two agree on every page except the one this phase adds: a stale page
    whose error is hidden while its image is on the way.
  - `#error` gains `overflow-wrap: anywhere`, so a long URL wraps inside the pane rather
    than being clipped at its edge, as the reported one was.
  - The `Status` typedef gains `web`, and a `WebLine` typedef is added.
  - The link filter's comment gives §1.1's *"no network"* as its reason, and it is restated:
    the page never navigates out, and the one network use is Rust's, for an image the
    author allowed.
- **`app/harness/stub.mjs`** — `EMPTY` and `OPEN` gain `web: null`, so every existing
  clause sees the line hidden.
- **Two fixtures:**
  - **`tests/fixtures/web/images.md`** names two images on two sites, over the internet,
    and is checked by eye.
  - **`tests/fixtures/web/local.md`** names one image at `http://127.0.0.1:4446/dot.png`,
    and is what driver clause 6 opens.

  Neither disturbs a test that walks `tests/fixtures/`. `masters` does not recurse, the
  panel manifest covers `panel/` alone, and opening `web/local.md` roots at
  `tests/fixtures/web` with the opened file as main.

**Not in scope, each for a reason:**
- **The withdrawal of consent** is OQ-19.
- **The licence notice** is OQ-20.
- **The macOS proxy settings** are a recorded limit. `ureq` honours the environment's
  proxies, and a window launched from Finder has none, so a proxy set in System Settings
  is not used.
- **Noticing that an image changed at its URL** is not done. A URL is not a file and is
  not watched, so a changed image arrives on the next launch.

#### Rejected

- **`NSURLSession`, through `objc2-foundation`**, which this app already depends on. It
  would use the system's proxies and trust store, and cost no crate. It was priced and
  refused:
  - App Transport Security refuses plain `http://`;
  - it always sends `Accept-Encoding` and decompresses;
  - capping the redirects and the body needs a delegate class;
  - its failures are not the CLI's words.
- **Fetching from the page.** WKWebView's `fetch` is subject to CORS like any page's, and
  it would put the network in the front end and send every image across IPC twice.
- **Keeping `Web` on `Session` behind a second lock.** `plan`, `absorb` and `status` all
  read it, and `Preview::compile` runs where no `Session` is in reach, so a separate field
  there would need a lock order that one field on `Preview` does not.
- **Claiming a fetch at each compile path's call site** rather than in `absorb`. That is
  eight call sites to remember, and missing one strands the URL — the watch loop's was
  the one the draft forgot.
- **A placeholder while fetching**, **a disk cache**, **session-only consent** and
  **consent per document** are decisions 3, 2 and 1.
- **Fetching on every compile, with no settle.** The prototype's eight edits would have
  been eight requests, seven of them for paths the author was still typing, and each one
  telling the site what was being typed.

#### Exit gate

**`cargo test --workspace` passes**, with these new cases.
- **No case touches the network.** The fetch is a fake that counts its calls.
- **Cases that need an intermediate state block on a `Condvar` until released.** The fake
  fetch does this, and so does a fake render passed through the worker's seam.
- **A case that waits for the settle waits `SETTLE` plus the suite's usual margin.**

1. **`Web::line`'s precedence and its words.** It covers:
   - a site not allowed, with one, two and three sites;
   - a site not allowed beside a URL being fetched, and beside a failed one — both give
     the first sentence;
   - a URL being fetched beside a failed one — *"Fetching"*;
   - a failure alone — **Try again**;
   - a URL only `Waiting` — no line.
2. A fetched URL is supplied under its own name, and read from nowhere else.
3. A failed fetch is refused in the CLI's sentence.
4. `Render::refused` names the URL `core` refused on, and the URL a failed fetch was
   refused for. `Render::urls` is `None` when
   `image_paths` fails, while `assets` is `Some(sections)` for a master whose section is
   missing.
5. `sites.json` round-trips, a malformed one reads as nothing allowed, and
   `writing_the_sites_does_not_touch_the_store` holds `projects.json` and `settings.json`
   byte for byte.
6. **Nothing is fetched before the press.** Open, wait past `SETTLE`: zero calls,
   `status.error` is `core`'s `no image fetched` refusal, and the line offers **Fetch
   images from the web**.
7. **The press fetches each URL once, writes the site under the root, and the page goes
   `current`.**
8. **Consent carries across launches, and the bytes do not.**
   - A second open in the same `Session` draws `current` at once, with no call.
   - A fresh `Session` over the same `sites.json` draws with no press, after `SETTLE`,
     with one call.
9. **A URL on a site not allowed asks again**, while its neighbour on an allowed site is
   fetched.
10. **The watch loop claims too.** An external write to the master that adds a URL on an
    allowed site is fetched after `SETTLE`, with no press. That goes through
    `Session::on_change_with`, the path the draft forgot.
11. **The settle drops a URL the text stopped naming.** Two edits inside `SETTLE` make
    one call, for the second. **Each edit is waited on until its compile has landed.**
    Otherwise the typing debounce would fold the two into one compile, and the case
    would pass with no settle at all.
12. **The display while an image is on its way.** With the fetch held, `status` carries
    *"Fetching"* and no `error`. Released with the render held, it still carries both, the
    URL now `Arrived`. With the render released, there is no line, no error, and the state
    is `current`.
13. **A retry's line survives an older plan.** After a failure and **Try again**, a plan
    that read the failure and absorbs after the retry has landed leaves *"Fetching"* up,
    and **no error**, including the failure's own *"cannot fetch"*.
14. **A master that stops reading while a fetch is out shows *"cannot read"*.**
    `refused` is cleared on that write.
15. **`edit` returns while the fetch is held, and while the fetch thread's render is
    held** — Phase 22's property, over the new source of work.

**The other rigs:**

- `cargo clippy --workspace --all-targets` is clean, and `bun app/typecheck.mjs` passes.
- **`bun app/harness/checks.mjs` passes in both engines.** A new clause is appended as
  **26**, and the uncaught-error clause moves to **27**, which is `checks.mjs:run`'s own
  rule that that clause *"stays last … its number moves"*. Clause 26 checks three things:
  - the web line shows Rust's sentence, and its button exactly when there is an action;
  - `{ state: 'stale', error: null, page: true }` wears the stale mark;
  - an error naming a 200-character URL wraps inside the pane's width.

  Its mutation, **`web-button-always`**, shows the button when there is no action, and
  `OWNS` gives it to clause 26. `--falsify` passes, twenty-four mutations each isolated.
- **`bun app/driver/drive.mjs` passes six clauses.** The new clause 6 runs last, over the
  shipped binary.

  **Setup, before its launch:**
  - **Prepare `sites.json`.** Read the file, and remove the fixture root's entry. An
    earlier run that was interrupted would otherwise leave `127.0.0.1` allowed, and
    nothing in the app can take it back (OQ-19).
  - **Start a server** on `127.0.0.1:4446` that serves `tests/fixtures/dot.png` and counts
    requests. No other rig uses the port: the driver is on 4445, and the harness binds
    port 0.
  - **Launch the app with the proxies cleared** — `HTTP_PROXY`, `HTTPS_PROXY` and
    `ALL_PROXY` removed, and `NO_PROXY=127.0.0.1`. `ureq` honours those variables with no
    loopback exemption.

  **What it asserts:**
  - **Open `local.md`, and wait past `SETTLE`.** `core`'s refusal and the line are both
    shown, and the server has had zero requests.
  - **Press.** One request, the page `current`, and `sites.json` holding `127.0.0.1` under
    the fixture's canonical root.
  - **Read the mutation counter, then quit.** It must be read here, before the process it
    lives in is gone.
  - **Relaunch and open `local.md` again.** The page is `current` with no press, after
    `SETTLE`, and the server has had one more request.

  **Both processes are killed, whatever fails.** `sites.json` and `settings.json` are
  restored to what the run found.

  **Clause 6 carries no mutation.** Its defects are Rust's, and cases 6–10 falsify them.
  The driver's `--falsify` stays at three mutations, each isolated, and it is part of this
  gate. **The server is local on purpose**: the gate needs no internet, gives the same
  answer every run, and exercises plain `http://`, which the CLI accepts and
  `NSURLSession` would not.

**By eye**, over the internet, with `tests/fixtures/web/images.md`:

1. **Before the press**, `core`'s refusal names the long CDN URL, and it wraps.
2. Both images arrive on one press.
3. Nothing on screen says *"no image fetched"* while the line says *"Fetching"*.
4. Light and dark both read.

#### Close-out

- **`rules/desktop.md` splits, as its own frontmatter already requires.** It is at 730/730
  and records that the next phase needing room there splits it where the watch loop and
  the compile meet.
  - **A new `rules/desktop-compile.md`** takes `## The watch loop` (93 lines), `## The
    state` (76) and `## The rule an external change runs` (27), and adds this phase's
    fetch: consent, the settle, the worker and the line.
    - `sources`: `app/src/preview.rs`, `app/src/watch.rs`, `app/src/document.rs`,
      `app/src/remote.rs`.
    - `covers`: the watch loop and its two debounces, the compile's three steps and the two
      guards on its answer, the state the loop writes, the rule an external change runs,
      and the images fetched by URL — the sites allowed and where they are kept, the one
      place a fetch is claimed, the settle, the worker, and the line that says what is on
      its way.
    - `max_lines`: **300**.
  - **`rules/desktop.md` keeps** the crate, the window, the file I/O, the project, the
    session, the export, the bundle and the document association. That is some 534 lines
    and a pointer to the new file, so its `max_lines` goes to **600**. Its *"last raise"*
    comment is replaced by the record of this split.
    - The commands go from eighteen to **nineteen**, in the body and in `covers`.
    - The file I/O's *"An image named by an http or https URL makes neither journey"*
      becomes: its bytes travel from memory once fetched, and its path still reaches no
      watch.
- **`rules/desktop-project.md`**:
  - a third file, `sites.json`;
  - *"the one fact this app remembers about a folder"* becomes two;
  - `max_lines` goes **180 → 200** — it is at 179, and the third file is some fifteen lines
    written the way the second one is.
- **`rules/desktop-panes.md`**:
  - the web line;
  - the stale mark read off the state;
  - the error that wraps;
  - the link filter's restated reason;
  - **three in-place counts**: the harness's twenty-six clauses become twenty-seven, its
    twenty-three broken pages become twenty-four, and the driver's five clauses become
    six;
  - driver clause 6's server, relaunch and second restored file;
  - `max_lines` goes **780 → 820**: it is at 761, and this is some forty lines.
- **`rules/desktop-geometry.md`, `rules/desktop-panel.md` and `rules/web-demo.md` need
  nothing.** No box, observer or published figure moves. The panel lists files, and a URL
  is not one. The web crate is untouched, which is decision 4.
- **`README.md`**:
  - line 121's *"the app fetches nothing and opens nothing"*, and the opening's *"no
    server, no SaaS"*, keep what is still true and name the one exception;
  - *Use* gains a paragraph on images named by URL;
  - the harness's *"twenty-three ways"* becomes twenty-four;
  - **the licence section** records OQ-20's answer. If OQ-20 is still open when this
    ships, its *"not yet listed anywhere"* sentence names the TLS crates and
    `webpki-roots`' data licence, so the gap is logged rather than silent.
- **The rigs' own headers:**
  - `app/harness/checks.mjs`'s *"`--falsify` runs all twenty-three"* becomes
    twenty-four;
  - `app/driver/drive.mjs`'s *"`settings.json` stays the whole of what is restored"*
    names `sites.json` beside it.
- **The indexes:** `specs/INDEX.md` and `rules/INDEX.md` are regenerated.
- **`CLAUDE.md` needs nothing**: the observable and the flow are unchanged.

**Commit plan.** The drafted spec, with its two CORRECTED notes, lands first on its own
once its review converges. Then one push:

1. the client, the store and `ureq`;
2. the compile path, the worker and the command;
3. the page's line, with harness clause 26;
4. driver clause 6, its server and the two fixtures;
5. the rule split, the rules, the README, the rigs' headers and the indexes.
### Phase 26 — File makes a new file and a new project

*Produces the observable: **yes**.* `New Project…` makes a document that did not exist
and opens it, and **the page beside its text is drawn from the first compile**: the
starter's title, its date and its one heading are set by the article template, with
nothing typed yet. Without this phase an author who starts a document leaves the
window, makes a folder and a file in Finder, and comes back to `Open…` an empty file
that compiles to a blank sheet. `New File…` produces no observable of its own. It is
`specs/file_panel_spec.md`'s field reached from the keyboard, and that spec's Phase 10
argues the pane half.

Appended 2026-10-21, per §6.1. **Step 0 says decision, on four counts:** what Letur
writes when it makes a project, which two chords and where they sit, what `⌘N` does
with no project open, and how a new project treats the pane's unsaved work. **Step 1
does not fire.** Nothing shipped is removed or contradicted, and the one shipped
behaviour this phase repeats, Open's silent discard, it repeats knowingly (below).
**Step 2 puts it here**, because this spec owns the menu (Phases 1, 3, 17 and 21) and
the open (Phases 1 and 5). The field `⌘N` reveals is `mpdf-010`'s, and this phase
changes nothing about what it does.

**Sequenced after `mpdf-010` Phase 10.** `⌘N` works without that phase, but this
phase's window gate expects the new file to land in the pane. The clause counts below
also assume that phase has shipped first, and say so where they are given.

**Asked for at the window**, 2026-10-21: *"we dont have a 'new file' or 'new project'
option, i guess new project creates a new folder with a 'main.md' which includes a
header which includes all default values, and 'new file' just creates a new .md file
in the current folder.. i guess it makes no sense to create a new file if we havent
opened a folder yet"*. In the same conversation the author settled four more things:
the drift risk below is accepted for now, folders may be created inside a project
(`mpdf-010` Phase 10), unsaved changes get Open's treatment, and the web version stays
as it is.

- **Scope:**

  **`app/src/main.rs` — two ids, two items, two names in the filter.**
  `NEW_FILE = "new-file"` and `NEW_PROJECT = "new-project"`, each with a doc comment
  in the shape of its neighbours. `New File…` takes `CmdOrCtrl+N` and `New Project…`
  takes `Shift+CmdOrCtrl+N`. **They head `File`, above `Open…`, with a separator
  between `Open…` and `Save`**, which is the order every macOS document app uses:
  make, open, then act on what is open. `on_menu_event`'s filter grows from six names
  to eight. **The items ask and do not act**, by `OPEN`'s rule: the item emits, and
  the page runs the code path its own gestures run. `main.rs:menu`'s doc comment is
  rewritten for the new chords in the same pass, since Phase 21 left it enumerating
  them.

  **`⇧⌘N` is spent knowingly.** In Finder it is *New Folder*, and in a few editors it
  is *New Window*. Letur has neither a folder command nor a second window, and
  a project *is* a new folder, so the reading a reader brings from Finder is close to
  this one. Nothing in this window has the chord today.

  **`create_project(folder, date) -> Result<PathBuf, String>`, in `app/src/document.rs`.**
  It makes `folder` with `std::fs::create_dir` (not `_all`, because the dialog chose
  an existing parent), then writes `folder/main.md` with `File::create_new`, holding
  `starter(title, date)`. It answers with the path of `main.md`. **A folder that is
  already there is refused** as *"<folder> already exists"*. Any other failure is
  *"cannot create <folder>: <reason>"*, in `Refused::Unwritten`'s shape. **Nothing is
  ever replaced.** The phase expects macOS's save panel to ask *"Replace?"* about a
  folder name that exists, and answering yes reaches this refusal, not a delete. That
  expectation is not measured; gate clause 10 reads it. If the panel does not ask, the
  refusal is the same.

  **CORRECTED 2026-10-21, measured:** gate clause 10 read it at the window. The panel
  does ask *Replace?* about an existing folder name, and answering yes gave the *already
  exists* sheet over an unchanged window. The expectation is now an observation.

  **A failure after the folder is made takes the folder back.** If `create_new` or
  the write fails once `create_dir` has succeeded, the function calls
  `std::fs::remove_dir` on the folder before it answers the refusal. `remove_dir`
  removes only an empty directory, so it cannot take anything the author put there.
  It can fail only if something appeared in the folder in between, and then the folder
  stays. Without this step, a retry with the same name would be refused as *"already
  exists"* over an empty folder Letur made itself. **No gate clause provokes it, and
  that is priced, not overlooked**: making the write fail inside a folder just made
  needs a fault seam `app/src/document.rs` does not have for writes (Phase 3 of
  `mpdf-010` chose plain `std::fs` for the create), and the step is two lines.

  **CORRECTED 2026-10-21, at build:** a write that fails after `create_new` has
  left `main.md` in the folder, so a bare `remove_dir` would always fail on that
  path. The rollback therefore removes the file it just made first, then the
  folder. It still cannot take anything the author put there.

  **It is not confined**, and that is
  Phase 18's decision applied again: the dialog is the author naming a place, and a
  project made where the author did not point is not the gesture its name denotes.
  It is a plain function and not the command, for `asset_bytes`' reason.

  **`starter(title, date) -> String`, in `app/src/document.rs` — what a project
  starts as.** The author asked for a header holding every default value. The text is:

  ```markdown
  ---
  title: <the folder's name>
  author:
  affiliation:
  date: <today, YYYY-MM-DD>
  # article | press-release
  template: article
  # 1 | 2; left out, it follows the template
  # columns: 1
  # plain | numbered
  equations: plain
  # flat | sectioned
  figures: flat
  # plain | 1 to 6
  headings: plain
  # numeric | author-date
  citations: numeric
  bibliography:
  ---

  # Introduction

  Start writing here.
  ```

  Four facts from `md2pdf-core`'s `core/src/frontmatter.rs` decide the shape, and are
  cited so a reviewer can check them:
  - **A comment is a whole line.** `parse` skips a line whose trimmed text starts with
    `#`, and reads everything after a key's colon as its value. A comment after a value
    on the same line would become part of the value and be refused, so each key's
    choices sit on the line above it.
  - **An empty value is the key absent.** `non_empty` means the blank `author:`,
    `affiliation:` and `bibliography:` cost nothing and show the author where each goes.
  - **`columns` is the one default the struct cannot hold alone.**
    `Frontmatter::default`'s own doc comment says it follows the template. Written out,
    it would pin one column under a template change, so it is a comment.
  - **The title is the folder's name and the date is today.** Both are `None` in
    `Frontmatter::default`, and a starter that left them empty would draw a page with
    no title block. That is the one place this departs from "every default", and it
    departs so the first page shows something.

  **The body is `# Introduction` and not `# <name>`**, because the article template
  already sets the title block from `title:`, and a heading of the same words would
  print the name twice.

  **The date comes from the page**: `newProject` composes it from the local
  `getFullYear`, `getMonth` and `getDate`. The app links no date crate, and adding one
  to format today would be the largest dependency this phase adds for its smallest
  job. The page's clock is the same machine's clock.

  **The drift risk is the author's call, and it is recorded here.** The defaults live
  in `md2pdf-core`'s `Frontmatter::default` and in its `parse` match. This copy will go
  stale if the engine changes a default or adds a key. A test comparing the parsed
  starter with `Frontmatter::default()` was proposed and **declined on 2026-10-21**:
  the guard the author wants is the engine supplying the header itself, which is a
  spec in `Ivapo/md2pdf` and a version bump here. That is done when the engine is next
  changed, not now. What this phase does assert (clause 3) is narrower: the starter
  compiles, so a key the engine refuses fails the suite.

  **A `create_project` command in `app/src/main.rs`, the twentieth: it creates, and
  it does not open.** It takes `path` and `date`, calls `document::create_project`, and
  answers the `main.md` path as a `String`. This is `create_file`'s pattern, a command
  and a `document::` function sharing one name. **It touches no session and holds no
  lock**, so a refusal leaves Rust exactly where it was. It is synchronous like
  `create_file`, since it compiles nothing. **The open is then the page's ordinary
  `open_document`**, asked with the path this command returned, so a new project is
  titled, rooted, discovered and armed by the path every open takes, on the async
  command that keeps the compile off the window's thread.
  `document::project_root`'s climb runs over it like any open. A new folder holds only
  `main.md`, so `discover_main` answers it unless the parent's markdown names it as a
  section, which is Open's behaviour too and not a new case.

  **Why two commands and not one (decision, recorded in round 1).** The first draft
  had one `new_project` command that created and opened, and had the page `clear()`
  before calling it. Review found that a refused create then left two halves that
  disagree. The page had emptied `#text`, but Rust never reached `Session::open`, so
  it still held the old project with `edited` set. `Save` is always enabled and
  `saveDocument` sends `text.value` with no guard, so the next `⌘S` would have written
  an empty file over the document that had been open. Splitting the create from the
  open puts the only refusal **before** the page changes anything. The open that
  follows is one that has already succeeded once, the same as Open's.

  **`app/dist/index.html` — two listeners, one new function, and the open's shape
  shared.**
  - `newProject()` asks `save({ title: 'New Project' })`, with no filters and no
    default path (macOS's own last-used location is the right default). A cancel
    returns. Otherwise:
    1. It calls `invoke('create_project', { path, date })` **while the window is
       untouched**.
    2. **On a refusal** it shows the sentence in a native sheet, with
       `message(problem, { title: 'New Project', kind: 'error' })` from the dialog
       plugin, and returns. The page, the pane and Rust's session are as they were.
    3. **On success** it runs **`openDocument`'s sequence** on the path returned:
       `clear()`, `folds.clear()`, then `invoke('open_document', { path })`, and `fail`
       on a throw.

    `openDocument`, `takePendingOpen` and `newProject` then share that last sequence as
    one function, `openAt(path)`. There are three copies, and `takePendingOpen`'s
    comment already argues that the copies must not differ.
  - **Why the refusal is a sheet and not the error bar.** `fail` adds `stale` to a
    page that is still current, which `mpdf-010` Phase 5 round 1 made a blocking
    finding. The panel's field, where the create refusal of `mpdf-010` Phase 3 goes,
    does not exist with no project open. The gesture began in a native dialog, and the
    sheet is the native answer to it. **It costs one capability**, below.
  - **The date is composed exactly**, so two implementations cannot differ:
    `` `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` ``,
    over one `const d = new Date()`. The `+ 1` and the two pads are the ones a hand
    composition gets wrong, and clause 8 compares the whole string, so either mistake
    fails it.
  - `revealNewFile()` is the `new-file` listener. **It is not called `newFile`**:
    that name is already the module-scope `const` for the `#new-file` form, which
    `nameFile` and the submit listener use, and a function of the same name is a
    redeclaration error. **With no document open it calls
    `newProject()`**, using the same `files.hidden` reading `toggleFold` uses. A new
    file needs a project to land in, and `⌘N` in an empty window should start one
    rather than do nothing. With a document open it **unfolds a folded panel**
    (`folded = false; showFold()`), because `#files.collapsed` is `display: none` and
    the field is inside it. Then it shows the field with `nameFile(true)` if it is
    hidden, or **only focuses it** if it is already open, so a second `⌘N` does not
    empty a half-typed path. **Unfolding overrides the reader's fold** on a create's
    behalf, and `mpdf-010` Phase 7 already made that argument for folders: a create
    whose field cannot be seen is no create.
  - `listen('new-file', revealNewFile)` and `listen('new-project', newProject)` join
    the others. The page keeps no `keydown` for either, by Phase 21's argument.

  **Unsaved work is silently discarded, as Open does it, and that is the author's call
  for now.** `specs/file_panel_spec.md` §2 (*"Switching files refuses while the buffer
  is dirty"*) records that Open discards an unsaved edit and calls it *"tolerable
  behind a menu item and a native dialog"*. New Project is both. A refusal for opens
  only would make New Project stricter than Open for no reason the author would see.
  **OQ-21** carries the question for every open at once.

  **One capability is added: `dialog:allow-message`**, in
  `app/capabilities/default.json`, for the refusal sheet. `dialog:allow-save` already
  covers the save panel. The capability file's `description`, *"the core defaults, and
  the two file dialogs"*, gains the sheet. The page's
  `const { open, save } = window['__TAURI__'].dialog` gains `message`.

  **CORRECTED 2026-10-21, at build:** it gains `message: sheet`. `message` is
  already the page's `#message` element (`const message = document.getElementById('message')`),
  so a second binding of the name would be a redeclaration error. This is the same
  trap `revealNewFile`'s name avoids.

  **The rigs:** `app/harness/stub.mjs` gains three things:
  - a `create_project` case. It answers `` `${path}/main.md` ``, and **rejects with
    `` `${path} already exists` `` when the path's last component is `Exists`**, so a
    clause can reach the refusal;
  - `__harness.answerSave(path)`, so the next `dialog.save` answers a path instead of
    cancelling. Today the stub's `save` is `async () => null`, which no clause could
    drive past;
  - `dialog.message`, which records its arguments, read back through a new
    `__harness.messages()`.

  **`README.md`** — *Use* gains `⇧⌘N` beside `⌘O` and says what a new project holds.
  The `+` paragraph gains `⌘N`.

  **Deliberately not in this phase:** a template picker (the header names
  `press-release`, and switching is one word), a new project in the web version, a
  starter for anything but markdown, a recent-projects list (still parked by
  `mpdf-010` §1.2), and any change to how Open treats unsaved work (OQ-21).

- **Exit gate:**

  1. `bun app/typecheck.mjs` exits 0.
  2. `cargo build -p letur` compiles the menu. **No test is added over `main.rs:menu`**,
     for Phase 21's reason: labels and accelerators are declarations, and the event
     reaching the page is clause 8's to check.
  3. **The starter compiles.** In `app/src/document.rs`'s tests,
     `md2pdf_core::md_to_pdf(&starter(name, "2026-10-21"), &[])` returns bytes that
     begin `%PDF`. It runs for `My Paper` and for `Notes: draft 2`: the second has a
     colon inside the value, and `parse` splits at the first colon only. This catches
     an unknown key, a refused value, and a comment on a value's line.
  4. **A project is one folder holding one file.** Over a fresh `scratch_dir`,
     `create_project(<scratch>/My Paper, date)` answers `<scratch>/My Paper/main.md`.
     The folder holds exactly that entry, and its bytes equal
     `starter("My Paper", date)`.
  5. **An existing folder is refused and left as it was.** Over scratch, a folder
     already holding `keep.md` with known bytes gets *"… already exists"*. Afterwards
     it holds `keep.md` with the same bytes and no `main.md`.
  6. **The project opens as its own.** Over scratch, with a parent holding no
     markdown, `document::project_root(main)` is the new folder and
     `document::discover_main` answers `main.md`. This is the half that would catch an
     open landing above the new project.
  7. `cargo test --workspace` passes, with the additions above and nothing else moved.
  8. `bun app/harness/checks.mjs` and `--webkit` each print **twenty-nine clauses,
     twenty-nine passed**. That count assumes `mpdf-010` Phase 10 has shipped; it is
     one more than the count at the time this lands. One clause is added: *the two
     new items reach the page, and `⌘N` with no project starts one.* It is clause 28,
     and the error clause becomes 29. The clause:
     - asserts registration for both names through `__harness.listening()`, for Phase
       21's reason;
     - with a document open and the panel folded, fires `new-file` and requires
       `#files` not to be collapsed, `#new-file` shown, and `#new-name` focused;
     - types `parts/` and fires `new-file` again, and requires the field to still read
       `parts/`;
     - **the refusal half, with a document open**: it puts a known string in `#text`,
       calls `answerSave('/tmp/Exists')` and fires `new-project`. It requires:
       `messages()` to hold `/tmp/Exists already exists`, no `open_document` in
       `invokes()` after the `create_project`, `#text.value` still the known string,
       `#files` not hidden, and `#pages` without `stale`. **This is the half that pins
       round 1's decision.** A page that cleared before creating fails it on
       `#text.value`;
     - after `__harness.reset()` and a `rendered`, which give the empty state, it calls
       `answerSave('/tmp/Fresh')` and fires `new-file`. It requires `invokes()` to end
       with `create_project` (`path` `/tmp/Fresh`, `date` equal to the same
       composition computed in the clause from its own `new Date()`), followed by
       `open_document` with `path` `/tmp/Fresh/main.md`.

     `OWNS` gains `'news-deaf': 28`.
  9. `--falsify` reports **twenty-six mutations, each isolating the clause it owns**,
     in both engines. The mutation added is **`news-deaf`**, which drops the two
     `listen` registrations, Phase 21's `views-deaf` in the same shape.
  10. **The chords are a person's reading**, since neither rig can press a native
      accelerator (Phase 21 clause 5). At the window:
      - `⇧⌘N`, named `Gate Paper` under `$TMPDIR`: the window is titled `main.md`, the
        panel lists `main.md` marked main, and the page shows the title *Gate Paper*,
        today's date and an *Introduction* heading.
      - `⌘N` with the panel folded unfolds it with the field focused. `chapters/one.md`
        then makes the row and the pane holds the new file.
      - Click the `main.md` row so the pane holds it, type a known line, and `⌘S`.
        Then `⇧⌘N` again, naming `Gate Paper`: whether the panel asks *Replace?* is read
        and written down. Answering yes gives a sheet saying *already exists*, and the
        window **still holds `Gate Paper` with `main.md` in the pane, its text and page
        as they were**. `⌘S` straight after leaves `main.md` holding the known line, not
        zero bytes. **The pane must hold `main.md` for this reading**: holding
        `chapters/one.md` from the bullet above, `⌘S` would write that file instead,
        and the reading would pass under the design round 1 refused.
      - `⌘N` at a fresh launch, with no document open, opens the save dialog.
      - **No chord puts a character in the pane**, which is checked with the caret
        placed in the text first.
  11. `bun app/driver/drive.mjs` and `--falsify` pass, **unchanged**.
  12. `git status` is clean after clauses 1–9 and 11. Clause 10 writes only under
      `$TMPDIR`.

- **Close-out:**

  **`rules/desktop.md`** (580 of 600). Its menu paragraph changes: `File` carries the
  two new items at the head, the *"six ids the one filter enumerates"* in both
  `covers:` and the body becomes eight, and **every count of the commands moves**:
  *"registers nineteen commands"*, *"Seventeen of the nineteen commands are
  wrappers…"* (becoming eighteen of twenty, since `create_project` is a wrapper over
  a plain function), *"the newest of the nineteen"*, and `covers:`'s *"the nineteenth
  command"*. The implementer re-greps for `nineteen` before the commit rather than
  trusting this list. The covers clause *"the second writer of a path the author did
  name"* gains `create_project` as the third, unconfined for the same reason. The
  account of the capability file gains `dialog:allow-message` and the sheet it is
  for.

  **`rules/desktop-project.md`** — a paragraph for the project Letur makes: one
  folder, one `main.md`, the starter's four shaping facts, the declined drift guard
  and the day it will be built. **This file's cap is raised**, since `mpdf-010` Phase
  10 has already spent its margin.

  **`rules/desktop-panel.md`** — the field gains its second way in, and the unfold
  `⌘N` makes. It is at its cap, and is raised or trimmed in the commit, by `mpdf-010`
  Phase 10's rule.

  **`rules/desktop-panes.md`** — the clause and mutation counts in `covers:` and the
  body, which are same-length substitutions.

  **This spec's §3 gains OQ-21** at draft time, since a question raised by a phase
  belongs to the spec from the moment it is raised. Phase 21's account of the menu is
  extended, not contradicted, and takes no note. **§2's *"Why an external change waits
  for a clean buffer"* takes a dated `CORRECTED` note** beside its sentence that asking
  needs *"a modal dialog — a UI class this app does not have, and a permission its
  capability file does not carry"*. After this phase the app has both, for the refusal
  sheet. The decision that section records still stands on its other ground, that the
  two-part rule decides the case without losing anything. The note says so, so that a
  reader does not take the stale premise for a reopened decision.

  **`README.md`**, as in scope. The header of `app/harness/checks.mjs` gets its
  counts. **`specs/INDEX.md` and `rules/INDEX.md` are regenerated.** **No `CLAUDE.md`
  change.**

- **Commit plan.** The drafted phase and OQ-21 land first, on their own, once review
  converges. Then one push, three commits:
  1. `starter`, both halves of `create_project`, the two items with their ids, and the
     capability, with clauses 3–6;
  2. the page's `newProject`, `revealNewFile` and `openAt`, the stub's
     `create_project`, `answerSave` and `message`, and harness clause 28 with its
     mutation;
  3. the rules, the README, the rig's header, the indexes and the `shipped` date.

### Phase 27 — the page is saved from the header, and the timing goes

*Produces the observable: **no**, and the argument is made here rather than inherited.*
No Rust compiles differently, so the PDF is byte-identical across the phase. **What it
buys is reaching the page.** The PDF is what this app exists to produce, and after
Phase 16 the only way to save it on the desktop is a `File` item with no chord. The
author had to ask how to do it, and that is the measurement: an app whose output is
hidden one menu deep has hidden the reason to use it.

Appended 2026-10-23, per §6.1. **Step 0 says decision, on four counts:** the export
gets a chord, it gets a mark back in the header, it is renamed `Export PDF…` (OQ-22), and
the compile time stops being drawn.
**Step 1 does not fire as a removal.** No shipped phase is cut. The phase reverses two
recorded arguments, Phase 16's (*"a reader who wants it knows to look in `File`"*) and
Phase 17's (*"an accelerator nobody guesses is not better than the menu item it
duplicates"*), and part of Phase 3's status line. Each takes a dated `CORRECTED` note at
close-out rather than an edit, which is the precedent Phases 18 and 19 set. **Step 2
puts it here**, because this spec owns the header (Phases 11, 16 and 17), the menu
(Phases 3, 17, 21 and 26) and the status line (Phase 3).

**Asked for at the window**, 2026-10-23: *"draft the phase with both the shortcut and
the icon, i would say the icon goes in the top right, where we currently show the timing
i.e. 'current 15ms', this information is not really needed"*.

**Why each reversal is now right:**

- **The chord is no longer one nobody guesses.** `web/host/host.mjs` has bound ⇧⌘E to
  `export` since `ltr-001`, because a tab has no menu. The two windows are the same
  page, so the desktop now carrying no chord for it is a difference between them and no
  longer a choice. ⇧⌘E is free in this app's menu and in macOS's standard items.
- **The mark is not "the header acts" stretched.** Phase 16's argument was that the
  export writes a derived artifact, so it is not one of the two actions on the document
  the author is editing. That still holds, and it is why the mark sits **apart** from
  `#open` and `#save`, at the far end, rather than as a third button beside them. What
  Phase 16 did not weigh is that this derived artifact is the product.
- **The timing is a developer's number.** `current · 15 ms` answers *"how fast was the
  compile"*, which matters to whoever is tuning the engine and not to someone writing.
  **The state word goes with it, because the window already shows each state another
  way**: *stale* dims the page (`#pages.stale`) and puts the error in `#error`, *failed*
  shows `#error` alone, and *empty* shows the empty message. *current* is the absence of
  all three. The line said each thing a second time.

- **Scope:**

  **`app/dist/index.html` — the header.** Its children become `#open`, `#save`,
  `#export`. `#status` leaves the markup, its two CSS rules go, and `report` stops
  writing it. **`clear`'s two lines that empty it become one that dims the mark**,
  `aria-disabled="true"`, and the markup carries `aria-disabled="true"` from the start:
  a window holding no document has nothing to export, and the mark must not keep a
  stale *current* through a refused open until the next `report`. **`margin-left: auto`
  moves to `#export`**, so the mark takes the place the line ends at now. The header's
  right padding goes from 12 to 8. A 4px-padded button then puts its svg box, not its
  ink, at 12px from the edge (the outline ends at x=11.5 of 14), which mirrors the left side and the footer's brand, as the existing padding
  comment says it should. The comment above `<header>` is rewritten: the header is two
  actions on the edited document and, apart, the one that saves the page. The rewrite
  also drops its stale claim that the export keeps `Shift+CmdOrCtrl+S`. That chord has
  been Save as…'s since Phase 17.

  **The mark is drawn by Phase 16's rule**: 14px, `currentColor`, a 1px stroke, every
  coordinate on a half pixel, and two `<path>` elements, the floppy's count (Phase 16
  states it for the floppy; this mark follows it). It must not read as the floppy beside
  it. A page with a folded corner and an arrow down out of it: the page and its fold
  share **one** path, `M2.5 1.5 H8.5 L11.5 4.5 V12.5 H2.5 Z M8.5 1.5 V4.5 H11.5`, and
  the arrow is the second, `M6.5 5.5 V10.5 M4.5 8.5 L6.5 10.5 L8.5 8.5`. **It was prototyped at the window
  before review round 0**, which is this repo's order for UI work, on the throwaway
  branch `proto/phase-27`, in the desktop window and the web tab. The author read it on
  2026-10-23 and these numbers stood unchanged.

  **The mark carries `title` and `aria-label` both**, saying `Export PDF…`,
  the menu item's words (OQ-22).
  Its handler is `exportDocument`, unchanged. That is the function `listen('export',
  …)` already runs.

  **It dims when the export would be refused, and stays pressable.** `report` sets
  `aria-disabled="true"` on `#export` whenever `state.state !== 'current'` and removes
  it otherwise. A CSS rule on `[aria-disabled="true"]` draws it at `opacity: 0.4`, as
  read at the window. `--quiet` would not dim it, since every header mark is already
  drawn in `--quiet`. **Not the `disabled` attribute**, because a disabled button takes
  no click, and with nothing in the bar the click is what gets the reader Rust's
  sentence. `export_path` already refuses a pane that is not current, and `fail` puts
  that refusal in `#error`. So the dim says *not now* and the click says why. **This is
  the one job the status word did that nothing else does**: it said whether the page
  could be saved, and the mark now says that where the saving is.

  **An export over a compile error does nothing, and leaves the error standing.**
  `exportDocument` returns before it asks Rust when `#error` is shown and `refusing` is
  false, which is exactly when the bar holds a compile error and not a refusal. Without
  this, the refusal replaces the error: *"unknown key 'colour'"*, with its line, gives
  way to `project/src/preview.rs:exportable`'s *"the last compile failed, so the page is
  out of date"*, and the reader loses the sentence that says what to fix. **Found at
  the prototype**, 2026-10-23. It sits in `exportDocument` and not in the mark's click,
  so the mark, ⇧⌘E and the menu item all behave the same. A refusal with an empty bar
  (no document open) still reaches the bar as before.

  **`app/src/main.rs` — one accelerator and one name.** The item `Save a Copy…` becomes
  `Export PDF…` and gains `.accelerator("Shift+CmdOrCtrl+E")`. `EXPORT`'s id stays
  `"export"`, so the event the page listens for does not move. **The rename is OQ-22's
  answer**: `Save a Copy…` read too close to `Save as…` two marks away, and Phase 19's
  receipt already calls a Save-as outside the project a copy. `Export PDF…` names what
  it writes. The comment above it and `menu`'s doc comment
  (*"the seven accelerators the app has. `Save a Copy…` is the one item with none"*)
  are rewritten to eight, and the second one keeps Phase 17's history in a sentence:
  the chord was given up there, and Phase 27 took a different one back. **The other
  comments that name the old item are reworded in the same pass**, since a rename that
  leaves its old name in the docs is half done: in `app/src/main.rs`, the `EXPORT` and
  `SAVE_AS` doc comments and `export_path`'s; `app/src/preview.rs:OnDisk::export_file`'s
  and `project/src/preview.rs:export_path`'s. Comments only, and no gate reads them.

  **`web/host/host.mjs` — a comment and nothing else.** The binding stays, because a
  tab still has no menu. The comment *"⇧⌘E is this host's own, and the one chord here
  the desktop menu does not carry"* is no longer true and is rewritten. The web window
  gets the mark for free, because it is the same page.

  **`app/harness/`:**
  - **Clause 4 is replaced, not withdrawn**, so no clause is renumbered. It asserted
    that the status line places Rust's words, and the line is gone. The new clause 4:
    *the header's third mark saves the page, says so, and dims when it cannot.* It
    asserts that the header's **`button`** children are exactly `open`, `save`,
    `export`, in that order, that `#export` is the header's last element child, and
    that `#status` does not exist. **Buttons and the last child, not every child**,
    because `header-wraps` inserts a `<span id="wide">` into the header, and an
    exact-children assertion would fail under it and stop that mutation isolating
    clause 3 (round 1). It asserts both of `#export`'s names are `Export PDF…`, and
    no text. For each of the four `STATES` the clause already sets, it asserts that
    `aria-disabled` is `"true"` exactly when the state is not `current`. Last, it clicks
    the mark, **through the DOM's `.click()` inside `page.evaluate`**, `pressLines`'
    idiom, and not Playwright's `page.click`, whose hit test fails under `header-wraps`
    once the mark wraps beneath `main` (round 2), in the `current` state and requires `invokes()` to contain `export_path`.
    **The error half**: in the `stale` state, with the harness's sentence in `#error`,
    it clicks the mark and fires `export`. It requires no `export_path` in `invokes()`
    after either, and `#error`'s text still the harness's sentence.
  - **Mutation `export-deaf`**, owned by clause 4: the mark's `click` listener is
    dropped. `OWNS` gains `'export-deaf': 4`.
  - **Mutation `export-overwrites`**, owned by clause 4: `exportDocument`'s early return
    is dropped. `OWNS` gains `'export-overwrites': 4`. **It is caught by the
    `invokes()` half, not the `#error` half**: the stub answers `export_path` without
    refusing, so in the rig the dropped guard reaches Rust but no refusal replaces the
    sentence. The `#error` half is a check no mutation falsifies, recorded as one; the
    window reading in gate clause 8 is what sees the replacement itself.
  - **Mutation `header-wraps` is re-keyed** from the `#status` span to the `#export`
    button, so it still inserts its wide child before the header's last element. It
    still belongs to clause 3.
  - `checks.mjs`'s header comment, *"`--falsify` runs all twenty-six"*, becomes
    twenty-eight.

  **`app/driver/drive.mjs`** — `INK_ROWS` drops its `status` field, and the failure
  message that printed it drops that clause. `INK_ROWS` runs through `held.sync`, and
  reading `invoke('status')` would need an async script in `ASK_WEB`'s shape for one
  diagnostic, which buys nothing. No driver clause changes its claim.

  **No change to `project/src/preview.rs:Status` or to `app/src/preview.rs`'s tests.**
  `Status::time`, defined in the first, stays. Nothing draws it after
  this phase, but `the_page_typedefs_name_exactly_the_fields_status_serializes` holds
  the typedef and the serialization to each other from `app/src/preview.rs`, and the
  four state tests read it.
  Removing a field nothing draws is a code-only change for later (§6.1 step 0), not this
  phase's decision.

- **Deliberately not in this phase:** a chord or mark for printing; any change to what
  the export writes or when it refuses (Phase 3); moving the `saved` receipt, which is
  the footer's (Phase 19); renaming the web host's download prompt (*"Save a copy
  as"*), which Save-as shares and which names a filename, not the command.

- **Exit gate:**

  1. `bun app/typecheck.mjs` exits 0.
  2. `cargo build -p letur` compiles the menu. No test is added over `main.rs:menu`,
     for Phase 21's reason.
  3. `cargo test --workspace` passes **unchanged**. No Rust test moves, and that is the
     check that the status *value* survived the line going.
  4. `bun app/harness/checks.mjs` and `--webkit` each print **twenty-nine clauses,
     twenty-nine passed**, with clause 4 as above.
  5. `--falsify` reports **twenty-eight mutations, each isolating the clause it owns**,
     in both engines.
  6. `bun app/driver/drive.mjs` and `--falsify` pass.
  7. `bun web/check.mjs` passes. The web window is the same page, and the check would
     catch a header that broke the tab.
  8. **A person's reading at the window**, since neither rig can press a native
     accelerator or see a native tooltip:
     - The header's right end shows the mark and no text. Hovering it shows `Export
       PDF…`, and `File` lists `Export PDF…` with ⇧⌘E beside it.
     - With a document that compiles, `⇧⌘E` opens the save panel offering
       `<main>.pdf`, and saving writes a PDF that `cmp` finds identical to the file
       the menu item writes for the same document.
     - Clicking the mark does the same.
     - Break the document with an unknown front-matter key (`colour: red`). An
       unclosed fence does not break it: CommonMark runs the block to the end of the
       file. The page dims, the mark dims, and the error bar names the key and its
       line. Clicking the mark and pressing `⇧⌘E` open no panel and leave that
       sentence as it was.
     - With no document open, clicking the mark puts *"no document is open"* in the
       bar.
     - In the web app, `⇧⌘E` and the mark both download the PDF.
  9. `git status` is clean after clauses 1–7.

- **Close-out:**

  **`CORRECTED 2026-10-23, by Phase 27` notes**, each beside the text it corrects, with
  the original kept:
  - Phase 3, beside *"the window then shows what the loop knows: the state, the compile
    time"*. The state and the time are still computed, and the window shows the state
    by other means.
  - Phase 16, beside *"`#export` is neither …"*. The mark is back, apart from the two
    actions, and the argument for the split still holds.
  - Phase 17, beside the chord's surrender. The export took ⇧⌘E rather than its old
    chord.

  **`rules/desktop-panes.md`** — the header's children and the paragraph on
  `#status`'s auto margin; the mark's dim and why it is not `disabled`; clause and
  mutation counts. **`rules/desktop.md`** — the menu paragraph: eight accelerators,
  and the export item is `Export PDF…` with ⇧⌘E; and *"the two halves of Save a
  Copy"* becomes *"of Export PDF"*. **`rules/web-app.md`** — the *"⇧⌘E is the host's
  own"* paragraph: the desktop menu now carries the same chord. At drafting they stand
  at 802/820, 593/600 and 195/220. **`rules/desktop.md` has seven lines of margin**, so
  its edit is a substitution, or it is trimmed or has its cap raised in the commit, by
  `mpdf-010` Phase 10's rule.

  **`README.md`** — the paragraph *"The header says where the page stands — `current`
  with the time the compile took…"* is rewritten. The header's right end saves the
  page, and the mark dims when the page cannot be saved. *"`File → Save a Copy…` writes
  the PDF"* becomes `File → Export PDF…` and gains the chord and the mark. The web section's ⇧⌘E stands.

  **`specs/INDEX.md` and `rules/INDEX.md` are regenerated.** **No `CLAUDE.md` change.**

- **Commit plan.** The drafted phase and OQ-22's resolution land first, on their own,
  ahead of review. Then one push, two commits:
  1. the header, the mark, `report`'s dim, the accelerator, the host's comment, and
     harness clause 4 with its mutations and the driver's field;
  2. the three `CORRECTED` notes, the rules, the README, the indexes and the `shipped`
     date.

### Phase 28 — the footer's name says where the file is

*Produces the observable: **no**, and the argument is made here.* Nothing compiles
differently. **What it buys is telling two files apart.** The footer names the file the
pane holds by its bare name (Phase 15), so a project with `intro.md` at its root and
`chapters/intro.md` shows `intro.md` for both, and the panel's row is the only way to
tell which one the pane holds. A project opened from Finder by double-clicking a
section (Phase 5) also gives no hint in the window of which folder it came from.
Hovering the name now says both.

Appended 2026-10-23, per §6.1. **Step 0 says decision, on two counts:** what the
hover shows on the desktop, and what it shows in a browser tab, where the project has
no folder on disk. **Step 1 does not fire**: the bare name stays as it is, and nothing
shipped is removed. **Step 2 puts it here**, because this spec owns the footer (Phases
11 and 15) and `Status` (Phase 3). `mpdf-010` owns the panel's rows, and this phase does
not touch them.

**Strictly after Phase 27.** It changes nothing Phase 27 does, but the clause and
mutation counts below assume Phase 27 has shipped.

**Asked for at the window**, 2026-10-23: *"when i hover over the file name in the
footer, it shows the full path of the file"*. In the same conversation the author
settled the two counts: the full path on the desktop with the home folder written `~`,
and the project-relative path in the web app.

- **Scope:**

  **`project/src/preview.rs` — one field on `Status`.** `folder: Option<String>`: the
  project's root, worded for the window. **[`Preview::status`] fills `None`, and says
  so where it does it**, for `Status::appearance`'s reason: a `Preview` is shared with
  the web host, which has no folder to name. The doc comment says that the page joins
  it to a root-relative path, and that `None` means *no folder to name*, not *no
  document*.

  **`app/src/preview.rs` — `Session::status` fills it**, beside `appearance`, from
  `OnDisk::root`, through a new plain function `homely(path: &Path, home: Option<&Path>)
  -> String`. It writes `~` for `home` itself and `~/<rest>` for a path under it. A path
  outside `home`, or a `None` home, is written as it is. **`home` is
  `std::env::var_os("HOME")`**, read at the call. macOS sets it for an app launched from
  Finder, and a missing `HOME` costs only the abbreviation. **No new dependency**: one
  `strip_prefix` does not justify one. **The `~` is composed in Rust**, by Phase 3's
  rule that the page places words and does not choose them. The `Session::status` doc
  comment's *"twelve of the thirteen fields"* becomes *"twelve of the fourteen"*. Both
  of the fields that are not the last compile's are the host's. **One guard, bound
  once**: `Session::status` takes `self.preview()` into a local and reads both the root
  and `status()` from it. Writing `folder: self.preview()…, ..self.preview().status()`
  locks the same non-reentrant `Mutex` twice in one expression and hangs.

  **The typedef test moves with it.**
  `the_page_typedefs_name_exactly_the_fields_status_serializes` asserts
  `declared.len()` against a literal `13`, and builds a `Status { … }` literal. The
  literal becomes `14`, the struct literal gains `folder: Some(..)` with any path, so
  the serialized key is present, and the doc comment's history gains *"from thirteen
  to fourteen in `mpdf-003` Phase 28, which added `folder`"*.

  **`web/src/lib.rs` — nothing.** Its `status` spreads `..self.preview.status()`, so it
  inherits `folder: None` from `Preview::status`. That is the web answer: the page
  shows the project-relative path.

  **`app/dist/index.html`:**
  - The `Status` typedef gains `@property {string | null} folder`.
  - `report` holds it beside `editedPath`, as `projectFolder`.
  - **`namePaneFile` writes the title**, since it is already the one writer of the
    cell, called from the status, a figure opening and a figure closing. With `path`
    the figure or the edited file, as now: no path removes the `title` attribute;
    otherwise the title is `` `${projectFolder}/${path}` `` when there is a folder, and
    `path` alone when there is not. **A figure in the pane gets its own path**, not the
    edited file's, because the cell names the figure and the title describes the cell.
  - `title` only, and no `aria-label`. The cell is text, so a screen reader already
    reads the bare name, and the full path is a hover detail, not the cell's name.
    `title` renders in the shipping WKWebView (Phase 16).

  **`app/harness/`:**
  - `stub.mjs`'s **two** status literals, `EMPTY` and `OPEN`, each gain `folder:
    null`, so a run that sets nothing reads as the web host.
  - **Clause 29, new: *the footer's name says where the file is.*** It sets `folder:
    '~/Papers/Gate'`, and `edited` and `main` **both** to `parts/ch1/deep.md`, a
    fixture file in a subfolder, then fires `rendered`. It requires `#edited`'s text
    to be `deep.md` and its `title` to be `~/Papers/Gate/parts/ch1/deep.md`. It clicks
    the `mark.svg` row, the figure clause 11 opens, which is `sections/mark.svg` in
    `tests/fixtures/panel`. With the figure up it reads the cell's text and requires
    the title to be `` `~/Papers/Gate/${p}` ``. Here `p` is `sections/mark.svg` when
    the cell reads `mark.svg`, and `parts/ch1/deep.md` when the cell reads `deep.md`.
    Any other text fails the clause. It presses Escape and requires
    `~/Papers/Gate/parts/ch1/deep.md` back. It sets `folder: null` and requires the
    title to be `parts/ch1/deep.md`. After `__harness.reset()` and a `rendered`, it
    requires no `title` attribute at all. The error clause becomes 30.

    **Two choices here keep the existing mutations isolating**, which gate 7 needs,
    and `rules/desktop-panes.md`'s record of clause 18 is why it is said here:
    - **`main` equals `edited`**, so `cell-main` leaves clause 29 unchanged. That
      mutation rewires the cell to `state.main`, and clause 18 already only notes
      `#edited` for the same reason. This is the precedent at `checks.mjs`'s
      `set({ edited: name, main: name })`.
    - **With the figure up, the clause checks that the title describes whatever the
      cell names**, not that the cell names the figure. `figure-unnamed` leaves the
      cell on `deep.md`, and a title of `…/parts/ch1/deep.md` is then correct, so
      only clause 11 fails, as before. Which name the cell shows is clause 11's job.
      Clause 29's job is that the title follows the cell, and it still fails a title
      left on the edited file under a figure.
  - **Mutation `cell-untitled`**, owned by clause 29: `namePaneFile`'s title write is
    dropped. Its body goes in `serve.mjs`'s `MUTATIONS`, guarded to match exactly once
    like its neighbours, and `checks.mjs`'s `OWNS` gains `'cell-untitled': 29`.
    `checks.mjs`'s header *"`--falsify` runs all twenty-eight"* becomes
    twenty-nine.

- **Deliberately not in this phase:** a click on the name (to reveal it in Finder, or
  to copy the path); the window title, which names the file and keeps doing so; any
  path on the panel's rows.

- **Exit gate:**

  1. `bun app/typecheck.mjs` exits 0.
  2. **`homely` holds its four cases**, in `app/src/preview.rs`'s tests: `home` itself
     gives `~`; a path under it gives `~/Papers/My Paper`; a path outside it is
     unchanged; a `None` home leaves the path unchanged. **A path that only starts with
     the same characters as home**, `/Users/ab` against home `/Users/a`, is also
     unchanged. `strip_prefix` compares components, and this case is the reason to
     use it rather than a string prefix.
  3. **`Session::status` names the folder, and `Preview::status` does not.** Over a
     scratch project, `Session::status().folder` is `Some` of `homely` applied to the
     project root, and `Preview::status().folder` is `None`. **This gate covers only
     the plumbing.** A scratch project sits under `$TMPDIR`, outside `HOME`, so the
     value passes through unchanged. Gate 2 alone holds the `~`.
  4. `the_page_typedefs_name_exactly_the_fields_status_serializes` passes with the
     typedef and its serialized `Status` both carrying `folder`. Its doc comment's count
     moves from thirteen to fourteen.
  5. `cargo test --workspace` passes, with the additions above and nothing else moved.
  6. `bun app/harness/checks.mjs` and `--webkit` each print **thirty clauses, thirty
     passed**.
  7. `--falsify` reports **twenty-nine mutations, each isolating the clause it owns**,
     in both engines.
  8. `bun app/driver/drive.mjs` and `--falsify` pass, unchanged.
  9. `bun web/check.mjs` passes.
  10. **A person's reading at the window**, since neither rig can see a native tooltip:
      - Open a project under your home folder. Hovering the footer's name shows
        `~/…/<file>`. Click a row in a subfolder: the name and the hover both follow.
      - Open a figure row: the hover names the figure's path. Close it: the edited
        file's path comes back.
      - In the web app, hovering shows the project-relative path, with no `~`.
  11. `git status` is clean after clauses 1–9.

- **Close-out:**

  **`rules/desktop-panes.md`** — the footer cell's paragraph gains the title and its
  one writer; *"`Status`'s thirteen fields"* becomes fourteen; clause and mutation
  counts. **It has six lines of room under its `max_lines: 820`**, so the sentence is
  written to fit, and it tightens a neighbour if it does not. **`rules/desktop-compile.md`**
  — *"**Thirteen fields**, the appearance and the web line beside the eleven the last
  compile fills"* is reworded for fourteen, with the folder beside the appearance as
  the host's. **`rules/desktop.md`** — the `main.rs:status` paragraph's *"the first
  knowing a field the second cannot"* becomes two fields. The implementer re-greps
  **case-insensitively** for `thirteen` across `rules/`, `app/src` and `project/src`
  before the commit. **`rules/web-app.md`** — one sentence: the web window's hover
  shows the project-relative path, because `folder` is `None` there.

  **`README.md`** — the footer paragraph gains one sentence: hover the file name to see
  where it is.

  **`specs/INDEX.md` and `rules/INDEX.md` are regenerated.** **No `CLAUDE.md` change.**

- **Commit plan.** The drafted phase lands first, on its own, ahead of review. Then one
  push, two commits:
  1. `Status::folder`, `homely`, `Session::status`, the typedef, `namePaneFile`, the
     stub's field, and harness clause 29 with its mutation, plus gate clauses 2–4;
  2. the rules, the README, the indexes and the `shipped` date.

### Phase 29 — the footer's name turns into its path under the pointer

*Produces the observable: **no**, and the argument is made here.* Nothing compiles
differently. **What it buys is the path where the eye already is.** Phase 28's `title`
is a native tooltip, which shows about a second after the pointer stops and sits
wherever the system puts it. Under this phase the cell's own text becomes the path the
title holds while the pointer is over it, and goes back to the bare name when it leaves.
The tooltip stays.

Appended 2026-10-24, per §6.1. **Step 0 says decision**: what the cell's text is while
the pointer is over it, and which end of a path too long for the cell is cut. **Step 1
does not fire**: the bare name and Phase 28's title both stay, and nothing shipped is
removed. **Step 2 puts it here**, because this spec owns the footer (Phases 11 and 15),
and Phase 28 is its neighbour. **Not folded into Phase 28**: that phase has passed
review and is built, and amending it would void its review for an addition it does
not need.

**Strictly after Phase 28.** It reads the `projectFolder` Phase 28 holds and the title
`namePaneFile` writes, and the clause and mutation counts below assume Phase 28 has
shipped.

**Asked for at the window**, 2026-10-24. After Phase 28 was built the author asked
*"so you say that when the mouse is over the name in the footer, it changes?"*, was
told the text stays and a tooltip appears, and asked *"and is it possible to make it
change?"*. Three costs were put to the author: a long path cut at the wrong end, the bar
shifting under the pointer, and the decision moving. So was a recommendation: keep the
tooltip, add the swap, cut from the start. The author answered *"ok, lets do as you
recommend"*.

- **Scope:**

  **No Rust, no `Status` field, no typedef.** The text the cell takes is the string
  Phase 28 already composes for the title, from fields already sent.

  **`app/dist/index.html`:**
  - **`#edited` holds one child `<span>`**, and `namePaneFile` writes the text into it
    rather than into the cell. The span is what the bidi isolation below needs. The
    cell's `textContent` is unchanged by it, so every clause reading that still reads
    the same string.
  - **A page-state flag, `pointerOnCell`**, beside `figureInPane`, set by
    `pointerenter` on `#edited` and cleared by `pointerleave`. Each handler sets the
    flag and calls `namePaneFile`. **The handlers write nothing themselves.** The cell
    has one writer (Phase 15), and a status or a figure arriving while the pointer is
    over the cell must still land on the right text.
  - **`namePaneFile` composes the title once**, into a local `whole`: `null` with no
    path, otherwise Phase 28's `` `${projectFolder}/${path}` `` or `path`. It writes
    that to `title` with the same two-line `if (whole === null) … removeAttribute('title')`
    / `else … setAttribute('title', whole)` shape Phase 28 used, so a mutation can still
    remove exactly that write. **The text is `whole` while `pointerOnCell` is set**, and
    the bare name otherwise. The cell carries the class `whole` exactly while it shows
    the path. With no path, the flag changes nothing: the cell is empty and has no
    title.
  - **CSS: `#edited.whole { direction: rtl }` and `#edited.whole > span {
    unicode-bidi: isolate; direction: ltr }`.** With `rtl` on the cell, its existing
    `text-overflow: ellipsis` cuts at the left. The isolated `ltr` span keeps the path's
    own order, `~` first. Without the isolation the leading `~` moves to the right
    end. This was measured on a scratch page before it was written: at a 160px bar,
    both Chromium and WebKit draw `…s/ch1/deep.md` with the path's last character
    inside the cell. Outside `whole` the cell is as it is, so a bare name too long for
    the bar is still cut at its end. The sweep (clauses 2 and 3) holds that, and this
    phase does not touch it.
  - **The bar may shift under the pointer, and that is accepted.** The cell sizes to
    its text and only grows on entry, since a path is never shorter than its last
    segment. So the pointer cannot fall out of the cell it just entered, and the swap
    cannot oscillate. A status landing mid-hover can name a shorter path and shrink
    the cell. If the pointer is then outside it, `pointerleave` fires and the bare name
    returns, which is one step and not a loop, since the bare name is shorter still. `#receipt` beside it moves right while the path shows. `#controls`
    keeps its auto margin, so the group on the right stays put until the cell has taken
    all the free space.
  - **No keyboard path and no ARIA change.** The cell is not focusable, and a screen
    reader still reads the bare name, which is Phase 28's reason for `title` without an
    `aria-label`.

  **`app/harness/`:**
  - **Clause 30, new: *the name turns into its path under the pointer.*** It sets
    `folder: '~/Papers/Gate'`, and `edited` and `main` both to `parts/ch1/deep.md`,
    Phase 28's clause 29 fixture and for its reason. Then it fires `rendered` and
    requires the text `deep.md` with no class `whole`. It hovers `#edited` with
    `page.hover` and requires the text `~/Papers/Gate/parts/ch1/deep.md` and the class
    `whole`. **It does not read the `title`.** That is clause 29's, and reading it here
    would make `cell-untitled` fail both clauses. **While still hovering**, it sets `edited`
    and `main` both to `sections/text.md` and fires `rendered`. It then requires
    `~/Papers/Gate/sections/text.md`, so a status that lands mid-hover keeps the path.
    It moves the mouse to `(0, 0)` and requires `text.md` back and no `whole`.

    **The cut half**, in order: it sets the viewport to `WIDTHS`' last width at
    `HEIGHT`, sets `folder` to `` `~/${LONG_NAME}` `` with `edited` and `main` still
    `sections/text.md`, fires `rendered`, and hovers `#edited` again. It requires the
    rect of the path's last character to have **a positive width** and to lie within
    the cell's rect. The rect is taken through a `Range` over the span's text node.
    That is a property and not a metric literal. It *notes* whether the cell overflows
    (`scrollWidth > clientWidth`) and does not require it.

    **Why those two conditions, measured in round 48 and re-measured by the author.**
    WebKit gives every character cut by the ellipsis a zero-width rect at the
    ellipsis point, inside the cell. So "within the cell" alone holds with the
    `#edited.whole` rule dropped there, and only the positive width tells the two apart.
    Chromium puts a cut character's rect outside the cell instead. On a scratch page at
    a 240px bar holding that path, the clean CSS gives a last character 5.6px wide
    inside the cell in both engines. With the rule dropped, Chromium gives x 364 against
    a cell ending at 177.5, and WebKit gives width 0.

    **Why overflow is noted and not required:** `flex-min`. That mutation removes
    `min-width: 0` and `overflow: hidden` from `#edited`, so the cell grows to its text
    and does not overflow. A required overflow would then fail this clause beside
    clause 3, and `flex-min` would stop isolating. In that layout the last character
    is inside the cell and drawn, so the clause passes as it should. **The half is held
    non-vacuous by `whole-cut-at-end`'s falsification instead.** If the clean run ever
    stopped overflowing at this width, that mutation would fail nothing and `--falsify`
    would report it not isolating.

    The error clause becomes 31.

    **No figure is opened in this clause**, and that keeps `figure-unnamed` isolating.
    The text under the pointer comes from the same `path` local the bare name does, so
    the figure is clause 11's to hold, and opening one here would make that mutation
    fail two clauses. **`main` equals `edited` throughout**, for `cell-main`, as in
    clause 29.
  - **Mutation `cell-stays-bare`**, owned by clause 30: the two `addEventListener`
    calls are dropped, so the cell never takes the path. **Mutation `whole-cut-at-end`**,
    owned by clause 30: the `#edited.whole` rule is dropped, so the path is cut at its
    end and the file name is what goes. Two mutations own one clause, the precedent
    being clause 3, because they break its two halves. Each body goes in `serve.mjs`'s
    `MUTATIONS`, guarded to match exactly once, and `checks.mjs`'s `OWNS` gains both.
    `checks.mjs`'s header *"`--falsify` runs all twenty-nine"* becomes thirty-one, and
    `OWNS`'s comment *"clause 3 is where that stands"* names clause 30 beside it.
  - **`cell-untitled` keeps its job and gets its new match text.** Its body matches the
    two title lines `namePaneFile` now writes, over `whole` rather than the inline
    template, and removes them. The text under the pointer still becomes the path,
    and clause 30 reads no title, so the mutation fails clause 29 alone, as before.
  - **Whether another clause leaves the pointer over `#edited` is measured, not
    assumed.** `--falsify` is the check. A clause that does would see the path where it
    expects the bare name, and the clean run would fail. If that happens, the fix goes
    in that clause, as a `page.mouse.move(0, 0)` like clauses 10 and 16 already make,
    and is said in its comment.

- **Deliberately not in this phase:** a click on the name; a path on the panel's rows;
  any change in the web app beyond what the shared page gives it (the path there is
  root-relative, by Phase 28); cutting a bare name at its start.

- **Exit gate:**

  1. `bun app/typecheck.mjs` exits 0.
  2. `cargo test --workspace` passes, unchanged.
  3. `bun app/harness/checks.mjs` and `--webkit` each print **thirty-one clauses,
     thirty-one passed**.
  4. `--falsify` reports **thirty-one mutations, each isolating the clause it owns**, in
     both engines.
  5. `bun app/driver/drive.mjs` and `--falsify` pass, unchanged.
  6. `bun web/check.mjs` passes.
  7. **A person's reading at the window**, since a rig moves no real pointer over a
     real WKWebView:
     - With a project under your home folder, move the pointer onto the footer's name.
       It becomes `~/…/<file>` at once, and the bare name returns when the pointer
       leaves. The tooltip still appears if the pointer stays.
     - Narrow the window until the path does not fit, then hover. The start is cut
       (`…/ch1/deep.md`), not the file name.
     - Type while hovering, so a status lands: the path stays.
  8. `git status` is clean after clauses 1–6.

- **Close-out:**

  **`rules/desktop-panes.md`**: the footer cell's paragraph gains the swap, its flag,
  that the writer is still one, and the start-cut. Clause and mutation counts move to
  31 and 31, and the harness paragraph's *"clause 3 is where that now stands"* names
  clause 30 too. **It has four lines of room under its `max_lines: 820`** once Phase 28's
  close-out has landed, so a neighbour is tightened in the same pass if the sentence
  does not fit. **`README.md`**: Phase 28's footer sentence, *"Hover over the name to
  see where that file is."*, becomes *"Point at the name to see where that file is."* **No other rule moves**: no field, no command and no
  host is touched. **`specs/INDEX.md` and `rules/INDEX.md` are regenerated.** **No
  `CLAUDE.md` change.**

- **Commit plan.** The drafted phase lands first, on its own, ahead of review. Then one
  push, two commits:
  1. the span, the flag, `namePaneFile`, the CSS, harness clause 30 and its two
     mutations;
  2. the rule, the README, the indexes and the `shipped` date.

### Phase 30 — Tab indents the text pane by four spaces

*Produces the observable: **no**, and the argument is made here.* Nothing compiles
differently. **What it buys is the keystroke a nested list needs.** `md2pdf` nests lists
to any depth (checked by rendering a three-level bullet list, an ordered list inside a
bullet and a task list with subtasks), but in the text pane `Tab` is the webview's
default and moves focus to the next control, so an author cannot indent a line without
leaving the pane. The page the author sees is untouched; the way to write the markdown
that draws a nested page is what changes.

Appended 2026-11-05, per §6.1. **Step 0 says decision**: how wide, whether `Shift+Tab`
and a multi-line selection are handled, and whether the key still leaves the pane.
**Step 1 does not fire**: no shipped behaviour is removed, since the focus move was never
a documented feature. **Step 2 puts it here**, because this spec owns the text pane
(Phases 1, 22 and 23).

**Asked for at the window**, 2026-11-05: *"when we press tab we move panels or im not
sure, but we should just move the cursor 3 or 4 spaces"*. Asked to choose, the author
chose **four spaces**, **`Shift+Tab` outdents** and **a multi-line selection indents every
line it touches**. Four is wide enough to nest under `1. ` (3) and under `- ` (2) in
CommonMark, and it is the width the author named.

**CORRECTED 2026-11-05, at build.** The scope below says `Tab` inserts four spaces *at the
caret* and replaces a non-empty single-line selection. Clause 31 and exit-gate item 5
(`- a`, `Tab`, `- b` draws a nested list) need the indent at the **start of the line**, since
after typing `- a` the caret is at its end. The author chose line start. As built, a
single-line `Tab` prefixes the line with four spaces wherever the caret is, replaces nothing,
and moves each end of the selection four columns on.

- **Scope:**

  **No Rust, no `Status` field, no typedef, no new command.** The body of the existing
  `input` listener (the `refusing` reset, `invoke('edit', …)` and `relines()`) becomes a
  function, `noteEdit`, and **it stays the only place `edit` is called from**.

  **One key is one `noteEdit`, and that needs saying**, because `insertText` of four spaces
  fires four `input` events in both engines, and a multi-line insert fires one per line
  and per break (measured in round 1 on a bare textarea in Chromium and WebKit). The
  `input` listener returns at once while the page flag `indenting` is set, and the `Tab`
  handler sets it around its `insertText` and calls `noteEdit` exactly once after. A typed
  character is unaffected, since `indenting` is clear.

  **`app/dist/index.html`:**
  - **One `keydown` listener on `#text`.** It acts on `Tab` with no `Cmd`, `Ctrl` or `Alt`
    held, and not while `e.isComposing`. It calls `preventDefault` only when it acts.
  - **Which lines are touched.** With a collapsed selection or one containing no newline,
    the one line holding the selection. With a selection that contains a newline, every
    line from the one holding `selectionStart` to the one holding `selectionEnd`, **except
    that a last line the selection reaches only at column 0 is left out** (the rule most
    editors use, so a triple-click-and-down selection does not indent the line below it).
  - **`Tab`, collapsed selection:** four spaces at the caret. **`Tab`, a non-empty
    selection with no newline:** replaced by four spaces, as typing would. **`Tab`, a
    selection containing a newline:** four spaces at the start of every touched line.
  - **`Shift+Tab`**, on the touched lines by the same rule: a line starting with a tab
    character loses that one character; otherwise it loses up to four leading spaces. The
    two are not combined, so `  \tx` loses its two spaces and keeps its tab. A line with
    neither is left alone, and nothing is inserted. **The key is still swallowed** when
    nothing came off (`preventDefault` is called, `noteEdit` is not), so `Shift+Tab` on an
    unindented line does not leave the pane.
  - **One key is one undo step.** For a multi-line change the handler selects from the start
    of the first touched line to the end of the last (not including its newline), makes a
    **single** `insertText` of the rewritten block, and leaves that span selected. A
    single-line change touches only the caret or the replaced text. After a single-line
    indent the caret is four columns on. After a single-line outdent each end of the
    selection moves left by the number of characters removed, clamped to the line start.
  - **Every change is made with `document.execCommand('insertText')`**, not
    `setRangeText` or an assignment to `value`, because only that goes onto the
    textarea's undo stack: `Cmd+Z` after an indent must undo the indent. It fires `input`,
    which is why the `edit` call needs no second caller. `execCommand` is deprecated and
    is still the one route both engines keep; the harness clause below is what notices if
    that stops being true.
  - **`Escape` then `Tab` leaves the pane.** A text area that eats `Tab` is a keyboard
    trap, so a flag set by `Escape` in the pane lets the *next* `Tab` through with its
    default. **Any other `keydown` in the pane clears it, except a bare modifier (`Shift`,
    `Control`, `Alt`, `Meta`), and so does the pane losing focus.** **`Escape` already closes a figure** (the
    unconditional listener above) and calls no `preventDefault`, so the two do not
    contend. The flag is page state beside `refusing`.

  **`app/harness/`:**
  - **Clause 31, new: *Tab indents and Shift+Tab outdents, and undo holds.*** It types
    `- a` into `#text`, **waits 600 ms** so the typing and the indent are separate undo
    groups (WebKit merges them otherwise, measured in round 1), presses `Tab` and requires
    the value `    - a` and that focus is still on `#text`, **and exactly one `edit` call
    for the key** (`window.__harness.invokes()`, after `forget()`). It requires `Shift+Tab`
    to give `- a` back. **It then sets the value `x\ny\nz`, waits 600 ms again (an assignment resets Chromium's undo stack, and the settle keeps the two engines alike), selects from the start of `x`
    to the middle of `y`, and presses `Tab`**: lines one and two are indented and `z` is
    not, again with exactly one `edit`. A selection from the start of `x` to column 0 of
    `y` indents `x` alone. It presses **one** `ControlOrMeta+z` and requires the text
    before that indent, so a multi-line indent is one undo step. (The window's own chord is
    `Cmd+Z`; the rig takes whichever its platform has.) Last, `Escape` then `Tab` must move
    focus off `#text`, and `Escape`, `a`, `Tab` must not. **Selections are asserted by the
    text they cover and not by offsets**, since the two engines place the caret differently
    after a multi-line `insertText`. The error clause becomes 32.
  - **Mutation `tab-default`**, owned by clause 31: the listener's `preventDefault` is
    dropped, so the key moves focus. **Mutation `tab-assigns`**, owned by clause 31: the
    `insertText` call becomes an assignment to `value`, with `noteEdit` still called after
    it, so the text and the one `edit` are right and the undo is not. The undo
    assertion fails, and the covered-text assertion may fail with it, since an assignment
    collapses the selection. Isolation is per clause, so both belong to clause 31. Each body goes in `serve.mjs`'s `MUTATIONS`, guarded to match exactly once, and
    `checks.mjs`'s `OWNS` gains both. The header's count becomes thirty-three.
  - **Both engines.** WebKit's `execCommand` and Chromium's differ in where the caret lands
    after a multi-line `insertText`, and the clause asserts the selection by what it covers
    rather than by an offset, for that reason.

- **Deliberately not in this phase:** soft tabs of another width; a setting for the
  width; auto-continuing a list on `Enter`; indenting inside the panel's rename field; any
  change to what the dialect accepts, which is a spec in `Ivapo/md2pdf`.

- **Exit gate:**

  1. `bun app/typecheck.mjs` exits 0.
  2. `cargo test --workspace` passes, unchanged.
  3. `bun app/harness/checks.mjs` and `--webkit` each print **thirty-two clauses, all
     passed**, and `--falsify` reports **thirty-three mutations, each isolating the clause
     it owns**, in both engines.
  4. `bun app/driver/drive.mjs` and `--falsify` pass, unchanged. `bun web/check.mjs`
     passes, since the web app wears this page.
  5. **A person's reading at the window**, since a rig does not use a real WKWebView's
     input method: `Tab` indents; type `- a`, `Tab`, `- b` and the page draws a nested
     list; `Shift+Tab` returns it; `Cmd+Z` undoes one indent; `Escape` then `Tab` reaches
     the next control.
  6. `git status` is clean after the gate.

- **Close-out:** **`rules/desktop-panes.md`** gains the listener and the `Escape` escape
  in the text-pane section, and the clause and mutation counts move. **`README.md`** gains
  a line on `Tab`, `Shift+Tab` and `Escape` then `Tab`. **No other rule moves.**
  **`specs/INDEX.md` and `rules/INDEX.md` are regenerated.** **No `CLAUDE.md` change.**

- **Commit plan.** The drafted phase lands first, on its own, ahead of review. Then one
  push, two commits: (1) the listener, harness clause 31 and its two mutations; (2) the
  rule, the README, the indexes and the `shipped` date.

### Phase 31 — the buffer saves itself after a pause

*Produces the observable: **no**, and the argument is made here.* The page is drawn from
the buffer, not from the file, and that does not change. **What it buys is that the file
catches up with the page.** Today an author who types and does not press `Cmd+S` leaves
the file behind the page for as long as they like (`rules/desktop-compile.md`), and a
crash or a quit loses what the page was showing.

Appended 2026-11-05, per §6.1. **Step 0 says decision, and it reverses one.**
`mpdf-010` §1.2 and Phase 17's *"Deliberately not in this phase"* both record **no
autosave**, and `mpdf-010` gave the reason: the save is deliberate, and the divergence
rule `mpdf-003` OQ-5 settled depends on it. **Step 1 does not fire**, because no
*shipped behaviour* is removed: a deliberate `Cmd+S` still works and still means what it
did. It is `mpdf-010`'s **statement of the decision** that is now misleading, and §6.1
answers that with a dated `CORRECTED` note in place, which this phase's first commit
added beside `mpdf-010`'s non-goal. **Step 2 puts the phase here**, because this spec owns
`save`, `Preview::save` and the divergence rule.

**Strictly after Phase 30.** Its clause and mutation counts below start from the ones
Phase 30 leaves (32 clauses, 33 mutations).

**Asked for at the window**, 2026-11-05: *"we need to add an autosave feature"*. Asked to
choose, the author chose **a save after a typing pause** (about one to two seconds, and on
blur and before a switch), and **that a divergence stops autosave until it is resolved**
rather than letting it overwrite the outside edit.

**Why OQ-5 survives.** The rule was *refuse when the buffer is dirty, take the disk copy
when it is clean*. Autosave keeps the buffer clean more often, which makes the second
half more common, and it never has to override the first: **when the disk holds something
that is neither the buffer nor the last-saved text, autosave writes nothing and raises the
same divergence.**

**Round 52 corrected the first draft here, and the correction is the design.**
`external_change(file, buffer, saved)` never compares `file` to `saved`: a dirty buffer
over a disk still equal to `saved` is `Diverged`, which is the *ordinary* autosave case,
so a draft that asked it "is the disk untouched" would never have written. And its doc
comment already records a limit: an author who keeps typing between a save and that
save's event gets a `Diverged` that was really the app's own write. Under a deliberate
save that costs one extra `Cmd+S`. **Under autosave it would be the common case and it
would stop autosave until one.** Both are one change, below.

- **Scope:**

  **`project/src/preview.rs`** (the crate with no clock and no window, shared by the web
  build):
  - **`external_change` gains one arm, first after `file == buffer`: `file == saved` is
    `Unchanged`.** The disk holds exactly what the app last wrote or read, so nothing
    external has happened, whatever the buffer holds. It changes one case, a dirty buffer
    over an untouched disk, from `Diverged` to `Unchanged`, and every other answer is
    as it was. Its doc comment's first stated limit goes, and the second (an outside
    writer who writes exactly the author's text) stays. **`a_save_as_outside_leaves_an_external_change_diverged_and_not_taken`
    (`app/src/preview.rs`) writes nothing to the disk, so the file still equals `saved` and
    it now answers `Unchanged`.** Its intent, that a dirty buffer is never `Taken`, still
    holds, and the test is corrected to assert `Unchanged` or to write outside bytes
    first. Any other test asserting the old answer is corrected in the same pass. The web app gets the same improvement
    through the shared crate, and that is accepted.
  - **`Preview::autosave(&mut self) -> Autosave`**, with
    `Autosave` one of `Clean`, `Held`, `Suspended`, `Wrote` and `Failed(String)`.
    **The order is the specification**, first match wins:
    1. Nothing open, or no edited file: `Clean`. Nothing is written.
    2. `buffer == saved`: `Clean`. **This is asked before the disk is read**, so a clean
       buffer over a changed disk is the watch loop's `Taken` and not autosave's.
    3. `suspended` (see OQ-B below): `Suspended`.
    4. A divergence already set: `Held`. **`divergence` also carries the refusal sentences
       of a refused switch or trash**, so one of those parks autosave too, until a `Save`
       or an Open clears it. That follows from *a divergence stops autosave*, and is
       accepted.
    5. Read the file. A **missing file** goes on to the write, which recreates it as
       `Save` would. **Any other read error** is `Failed`, with `cannot read …`.
    6. `external_change(file, buffer, saved)`: **`Diverged` sets the divergence exactly as
       `reload` does and answers `Held`.** The disk is left as the outside writer made it.
       `Unchanged` with `file == buffer` moves `saved` to the buffer, writes nothing and
       answers `Clean`. `Unchanged` otherwise, and a missing file, go to the write.
       `Taken` cannot arise here, step 2 having returned, and is treated as `Held`.
    7. The write is `save()`'s own, so `saved` moves with it. **A write error is
       `Failed`** with `save()`'s own sentence and leaves the buffer dirty, so the next
       pause tries again. It never sets the divergence.
  - **`Preview` holds a `suspended` flag**, false by default and rebuilt false by `open()`.
    See OQ-B.

  **`app/src/preview.rs`, `app/src/watch.rs`, `app/src/main.rs`:**
  - **`AUTOSAVE_DEBOUNCE`, 1500 ms**, beside `TYPING_DEBOUNCE` and for the same reason it
    is Rust's: the interval stays on the testable side of the window. It runs on a second
    `watch::debounced` channel that `Session::edit` nudges beside the first, held in a
    field beside `typing` and **dropped in `arm` with it**, so opening a document moves
    both. **Its closure carries the same stale-document guard `recompile_with` applies**,
    so a pause that settles after an open writes nothing into the new document. It is not
    folded into the 300 ms loop, because a compile per pause and a write per pause answer
    different questions.
  - **`Session::autosave`** locks, calls `Preview::autosave` and tells the page through a
    callback: `Wrote` sends the receipt, `Failed` sends its sentence, and `Clean`, `Held`
    and `Suspended` send nothing (a `Held` already drew the divergence bar). **The callback
    is a setter, `Session::set_on_autosave`, called from `main.rs` after `Session::new`**,
    and not a constructor parameter, which would touch every test's `Session::new`. **It is
    called before the first open**, so the closure that `arm` builds can clone the callback. It
    carries two cases that `main.rs` emits as two events, **`autosaved`** (a string, the
    receipt) and **`autosave-failed`** (a string, the sentence). The receipt rides an event
    for the reason `save`'s rides its return (Phase 19): it is an event and not state.
  - **The flush lives in `Session`, never in the crate.** `Session::open`,
    `Session::set_main` and `Session::set_edited` each call a private `Session::flush`
    **first**, which is `Session::autosave` run now. Whatever those three did with a dirty
    buffer before, they still do after a flush that answered `Held`, `Suspended` or
    `Failed`, and a flush that wrote leaves them a clean buffer. For `open` the flush is of
    the *old* preview, before it is replaced. **It is kept out of `Preview::set_edited` and
    `ask_main`** because those are the crate's, which the browser build shares, and a flush
    there would give the browser an autosave nobody decided on.
  - **A quit flushes.** `main.rs`'s `app.run` closure, which today matches only
    `RunEvent::Opened`, gains `RunEvent::ExitRequested`, which calls the same
    `Session::flush` and does not prevent the exit. **That `Cmd+Q` and a last-window close
    both deliver `ExitRequested` is assumed and is checked by the person's reading
    below**; if one does not, `RunEvent::Exit` is the second hook and is measured at plan.
  - **A window `blur` flushes, and an open dialog holds the timer, in Rust.** The page
    invokes a new `autosave` command on `blur`. **A native dialog is not a pause in the
    author's work, and the Rust timer is not the page's**: `saveDocumentAs` invokes `edit`
    before it opens its panel, which nudges the 1500 ms channel, and choosing a path takes
    longer than that, so the timer settles with the panel still open and writes the buffer
    into the very file a Save-as-copy is meant to leave alone (round 53 found this). So a
    second command, **`autosave_hold(held: bool)`**, sets a `Session` flag. `Session::autosave`
    — the timer's and the blur's entry — returns at once while it is set and sends nothing.
    **`Session::flush` ignores it**, because the flushes before `open`, `set_main` and
    `set_edited` are deliberate acts, and an Open's own dialog is still open when it
    reaches `open_at`. Releasing it (`held: false`) **nudges the autosave channel**, so a
    cancelled dialog over a dirty buffer resumes on the next quiet interval and a window
    that is never typed in again is not left unwritten. **The page sets it first in each
    of `openDocument`, `saveDocumentAs` and `exportDocument`, before the `edit` that
    `saveDocumentAs` makes and so before anything that could start the timer, awaits it,
    and clears it in a `finally`**, so a cancel and a thrown error both release it. The
    hold is therefore set before the dialog opens, and the blur the dialog causes finds it.
    **The flag is shared, an `Arc<AtomicBool>` cloned into the timer's closure**, because
    that closure runs on its own thread holding only clones, as `recompile_with`'s does.
    **A dialog that never answers keeps the hold set**, and with it autosave off, until the
    page releases it; that is accepted, the dialog being the author's to answer.
  - **`app/capabilities/default.json`** gains nothing: the build declares no app manifest,
    so a command added to `generate_handler!` is callable like `save`.

  **`app/dist/index.html`:**
  - **`listen('autosaved', …)` beside `listen('save', …)`**, placing the receipt through
    `sayReceipt`, and **`listen('autosave-failed', …)`**, putting the sentence where `fail`
    does. Both read the event's payload.
  - **The blur handler and the hold calls swallow the answer and the rejection**:
    `invoke('autosave').catch(() => {})`, and the same for `autosave_hold`. This matters in the browser: the browser host's
    `invoke` ends in `throw \`${command} is not answered in a browser\``, and every other
    command in the page reaches `fail`, which would draw an error bar on every tab blur.
    **`web/host/host.mjs` is unchanged**, and `autosaved` and `autosave-failed` are events
    it never sends, as it never sends `rendered`. A hold the browser host rejects is
    swallowed too, so the open, save-as and export paths there work as they did.
  - **`app/harness/stub.mjs` answers `autosave` and `autosave_hold`** with nothing, as it
    answers `save`. **Its dialog answer gains a pending form** (today `dialog.open` resolves
    `null` at once), which clause 33 needs.

- **OQ-B, decided: a Save-as outside suspends autosave.** Phase 19 made a save outside the
  project a **copy**: the pane keeps the original, `saved`, `edited` and `divergence` are
  left alone, and the buffer stays dirty against the original. Nothing else tells that
  case from an ordinary dirty buffer, so without a mark autosave would write the buffer
  into the original after the next pause. **`Preview::save_as`'s outside branch sets
  `suspended`.** It is cleared by **`Preview::save`** (the deliberate save, since
  autosave is suspended), by `save_as`'s inside branch, by `Preview::open`, which rebuilds
  it, and by a `set_edited` that moves the pane. Until then `autosave` answers `Suspended`.
  A buffer that becomes clean by `Taken` needs no clear, `Clean` being asked first.
- **OQ-A, the web app.** Whether the browser host autosaves, and into what. A tab's project
  is held in the browser's own storage or a granted folder, so a write there has a different
  cost and failure. *Recommendation: no, and a sentence in the README.* Blocks nothing here.
- **OQ-C, the interval.** One to two seconds was named. 1500 ms is a guess, not a
  measurement. It is tuned at the window, and the rule records the number that shipped.
  **Not blocking.**

- **`app/harness/`: two clauses, new.** **Clause 32, *the two autosave events*:**
  `autosaved` places its receipt, and `autosave-failed` puts its sentence on the page.
  **Clause 33, *the blur flushes, and a dialog holds the timer*:** a `blur` invokes
  `autosave` once; and for each of Open, Save as and Export, with the dialog's answer
  pending, `autosave_hold` has been invoked `true` **before** the dialog and `false`
  **after** it, **on a cancel (`null`) and on a thrown error as well as on a path**. The
  error clause becomes 34. **Five mutations:** `autosaved-unheard` (the receipt listener
  dropped) and `autosave-failure-unheard` (the failure listener dropped), owned by
  clause 32; `blur-unflushed` (the blur handler dropped), `dialog-unheld` (the hold's
  `true` dropped) and `hold-unreleased` (the `finally` that releases it dropped), owned by
  clause 33, **three mutations on one clause, which is the precedent Phase 29 set for two**.
  Each body goes in `serve.mjs`'s `MUTATIONS`, guarded to match exactly once, and `OWNS`
  gains all five.

- **Deliberately not in this phase:** a setting to turn autosave off; backups, history or
  an undo of an autosave; saving a file other than the one in the pane; a merge; autosave
  in the browser (OQ-A). **The divergence rule is unchanged except for the one arm above.**

- **Exit gate:**

  1. `cargo test --workspace` passes, and **adds**, for `Preview::autosave`: a dirty buffer
     over an untouched disk is `Wrote`, `saved` moves and the file's bytes equal the
     buffer's; a clean buffer is `Clean` and writes nothing, **including over a changed
     disk**; **with the file changed on disk under a dirty buffer it is `Held`, the file
     keeps the outside bytes and the divergence is set**, which fails if the check before
     the write is removed; with a divergence already set it is `Held`; `file == buffer`
     under a dirty buffer is `Clean`, writes nothing and moves `saved`; a deleted file is
     recreated; a write into a read-only directory is `Failed` with the buffer still dirty
     and no divergence; nothing open is `Clean`; **after a `save_as` outside it is
     `Suspended` and the original's bytes are unchanged, and after a `save()` it writes
     again**. For `external_change`: the new arm, and **the case the draft would have
     got wrong**, an autosave write followed by more typing and then that write's event,
     which is `Unchanged` with no divergence. For `Session`: the callback fires on `Wrote`
     and `Failed` and not on `Clean`, `Held` or `Suspended`; and `set_edited`, `set_main`
     and `open` each flush first, **and a flush runs while the hold is set**. **And the
     case round 53 found, with a short interval the way `Debounce` takes one:** with the hold
     set, an `edit` and a wait past the interval leave the file unchanged; a `save_as`
     outside and then the release leaves the original's bytes unchanged; and releasing a
     hold over a dirty, unsuspended buffer writes after the interval.
  2. A `watch.rs` test, clockless like `Debounce`'s, shows `AUTOSAVE_DEBOUNCE` folding a
     burst into one call.
  3. `bun app/typecheck.mjs`, `bun app/harness/checks.mjs` (both engines, plus `--falsify`)
     and `bun web/check.mjs` pass, **printing thirty-four clauses and thirty-eight
     mutations**, each isolating the clause it owns. `bun web/check.mjs` must show no
     error bar and no unhandled rejection from a blur.
  4. `bun app/driver/drive.mjs` and `--falsify` pass, and the driver gains **one case**
     through the real binary: type, wait past the interval, and require the file on disk
     equals the pane. Run serially, per the recorded gate flakes.
  5. **A person's reading at the window**: type and wait, and the file changes without a
     `Cmd+S`; change the file from another editor while the pane is dirty, and the
     divergence bar appears and nothing is overwritten; blur the window and the file is
     written at once; **type and press `Cmd+Q` within the interval, reopen, and the text is
     there**; do the same with the red close button; **type, press Save as…,
     and leave the panel open for longer than two seconds before choosing a path outside the
     project: the original file does not change, and keeps not changing as you type on**;
     and **cancel that panel instead, and the original is written after the pause**.
  6. `git status` is clean after the gate.

- **Close-out:** **`rules/desktop-compile.md`** (the interval, the second debounce, the
  flush, the quit hook and the line *"an author who types and does not save leaves the
  file behind"*, which stops being true for the file); **`rules/desktop.md`** (the new
  command, the setter, the two events and the host surface); **whichever rule holds
  `external_change`** gains the new arm and loses the first limit; **`rules/web-app.md`**
  gains that the browser host answers no `autosave` and the page swallows the rejection.
  **`README.md`**'s save paragraph. **`specs/INDEX.md` and `rules/INDEX.md` are
  regenerated.** **No `CLAUDE.md` change.**

- **Commit plan.** One push, three commits: (1) `external_change`'s arm, `Preview::autosave`,
  the `suspended` flag and their tests; (2) the debounce, `Session::flush`, the command,
  the setter, the events, the quit hook, the page, the stub and the harness and driver
  cases; (3) the rules, the README, the indexes and the `shipped` date.

### Phase 32 — Escape in the text pane stays in the pane

*Produces the observable: **no**, and the argument is made here.* Nothing compiles
differently and no page changes. **What it buys is that `Escape` no longer takes the
window out of fullscreen while the author is typing.** The page the author sees is
untouched.

Appended 2026-11-05, per §6.1. **Step 0 says decision, and it reverses a line**: Phase 30's
scope says `Escape` in the pane *"calls no `preventDefault`"*, which was written to say the
figure-closing listener and the new `escaped` flag do not contend. It was not a decision
about fullscreen, which that round never looked at. **Step 1 does not fire**: no documented
behaviour is removed. That `Escape` leaves fullscreen is macOS's own default, written down
nowhere in this repository, and the menu's `Window → Enter Full Screen` (`app/src/main.rs`,
the `.fullscreen()` item) and `⌃⌘F` still leave it. **Step 2 puts the phase here**, because
this spec owns the text pane and Phase 30's `Escape` flag.

**Asked for at the window**, 2026-11-05, after Phase 30 was shipped: *"when I type Escape and
I'm in fullscreen, it escapes fullscreen.. I'm not sure if that's best behavior when I'm
typing"*. The author asked for it to be looked into and agreed to a phase.

**A hypothesis, stated as one.** The app has no code that leaves fullscreen on `Escape`
(`grep` finds only the stock Window-menu item), so this is read as AppKit's default for an
`Escape` the web content did not handle. WKWebView passes a key on to AppKit only when the
page did not `preventDefault` it. **Neither the harness nor `drive.mjs` can show native
fullscreen**, so the claim is checked in two parts, below, and the second is a person's.

- **Scope:**

  **No Rust, no `Status` field, no new command.** In the `keydown` listener on `#text` that
  Phase 30 added, the `Escape` branch (which sets `escaped`) also calls `e.preventDefault()`,
  **except while `e.isComposing`**, where `Escape` cancels the input method's composition and
  is not the page's to take. `Tab`, every other key and the `escaped` flag are unchanged, and
  **the global `Escape` listener that closes a figure is not touched**: `preventDefault`
  stops no listener, so it still runs. `Escape` pressed with focus anywhere else is
  unchanged, and still leaves fullscreen.

  **`app/harness/`:**
  - **Clause 31 gains an assertion and no clause is added**: with focus in `#text`, an
    `Escape` keydown reaches `document` with `defaultPrevented` true (a `keydown` listener the
    clause installs on `document` for the purpose, reading the flag after the page's own has
    run: a bubble-phase listener installed before the first `Escape` press, which either of
    the clause's two presses can be read from; probed in both engines in round 55). The clause already presses `Escape`, so this reads the one it makes. The error
    clause does not move.
  - **Mutation `escape-passes`**, owned by clause 31: the `preventDefault` is dropped from the
    `Escape` branch. Guarded in `serve.mjs`'s `MUTATIONS` to match exactly once, and
    `checks.mjs`'s `OWNS` gains it; its match-once string is the `Escape` branch's own
    `preventDefault` line, whose indent and context are not `tab-default`'s. **The mutation count rises by one and the clause count by
    none, from whichever phase last left them**: Phase 31 is reviewed and unshipped, so this
    phase does not name an absolute number.
  - **Both engines** run it. The assertion is on the event's flag, which both set alike.

- **The `isComposing` carve-out has no harness reading**, said here rather than found:
  Playwright cannot synthesise a composing `Escape`, and the guard protects an input method's
  own cancel rather than the observable. It is the one statement `escape-passes` does not
  reach, and gate item 5 covers it only if a person composes at the window.

- **Deliberately not in this phase:** anything about leaving fullscreen from the keyboard
  another way; `Escape` outside the text pane; the rename field's own `Escape`; any change to
  what the figure surface does with `Escape`.

- **Exit gate:**

  1. `bun app/typecheck.mjs` exits 0.
  2. `cargo test --workspace` passes, unchanged.
  3. `bun app/harness/checks.mjs` and `--webkit` each print every clause passed, with the
     same count as before this phase, and `--falsify` reports one mutation more than before,
     each isolating the clause it owns, in both engines.
  4. `bun app/driver/drive.mjs` and `--falsify` pass, unchanged. Run serially, per the
     recorded gate flakes.
  5. **A person's reading at the window**, since only the shipped binary has a native
     fullscreen: enter fullscreen, put the caret in the text pane and press `Escape`, and the
     window **stays** in fullscreen; then `Escape` then `Tab` still moves to the next control;
     a figure opened over the pane still closes on `Escape`; and `⌃⌘F` or the Window menu
     still leaves fullscreen. **If the window still leaves fullscreen, the hypothesis is
     wrong, and the phase is cut** (`cut` set in `phases[]`) and not shipped.
  6. `git status` is clean after the gate.

- **Close-out:** **`rules/desktop-panes.md`** changes the sentence that `Escape` calls no
  `preventDefault` and its mutation counts, which are read off the tree at build time (the
  `covers` frontmatter and the body's *"broken copies"* and *"broken pages"*). **No other rule moves.** `README.md` needs
  nothing, since no keystroke the reader uses changes meaning. **`specs/INDEX.md` and
  `rules/INDEX.md` are regenerated.** **No `CLAUDE.md` change.**

- **Commit plan.** One push, two commits: (1) the `preventDefault`, the assertion and
  `escape-passes`; (2) the rule, the indexes and the `shipped` date.

### Phase 33 — Option+Up and Option+Down move the line

*Produces the observable: **yes, by the path typing already takes**, and the argument is
made here.* A move is an edit: the buffer changes, `edit` is called once, the page is
recompiled and the author sees the blocks in their new order beside the text. **The phase
draws nothing new and adds no command.** What it buys is the one keystroke that reorders a
list item, a heading or a table row without selecting, cutting and pasting, and the page
that answers it is the page the author already watches.

Appended 2026-12-07, per §6.1. **Step 0 says decision**: which key, what a selection
moves, what the edges do, and what is given up. **Step 1 does not fire**: on macOS,
`Option+Up` and `Option+Down` in a text area natively move the caret to the start or end
of the paragraph, and this phase takes both away in the pane, but that jump is the
platform's and no behaviour this app documents. **It is a cost all the same, named here**,
and the replacement is the common one (VS Code, Sublime and Zed bind the same two
keys to the same move); `Option+Shift+Up`/`Down` (select to the paragraph edge) and
`Cmd+Up`/`Down` (the document's start and end) stay native. **Step 2 puts the phase
here**, because this spec owns the text pane and the `keydown` listener Phase 30 added.

**Asked for in conversation**, 2026-12-07: *"there is a functionality i would like to add to
the editor which is 'alt+up or down arrow' or 'option+ up or down arrow' in my mac, what it
does is moves the line up or down"*. Asked about it, the author agreed to the behaviour
below. **Not asked for, and left out on purpose**: duplicating a line, which VS Code puts on
`Option+Shift+Up`/`Down`, the keys whose native selection this phase keeps.

- **Scope:**

  **No Rust, no `Status` field, no typedef, no new command.** The change is in the one
  `keydown` listener on `#text`, and **`noteEdit` stays the only caller of `edit`**.

  **`app/dist/index.html`:**
  - **When it acts.** `ArrowUp` or `ArrowDown` with `Alt` held and none of `Shift`, `Cmd`
    or `Ctrl`, and not while `e.isComposing`. Any other combination is not this phase's
    and falls through as it does now, including `Option+Shift+Arrow`. The branch sits
    **before** the listener's `Tab` test, and a key that reaches it **clears `escaped`**,
    as any key but a bare modifier does.
  - **What is a line.** The text split on `\n`, **except that the empty piece after a
    final `\n` is not a line**, so the file's trailing newline stays where it is: with
    `a\nb\n`, `b` is the last line and `Option+Down` on it does nothing. A caret on that
    empty piece is on no line, and an empty buffer has none: **the key does nothing there
    and is swallowed**, for the edges' reason below.
  - **Which lines move**: the touched lines of Phase 30, by the same rule and now one
    pure function that both branches call. **A collapsed selection, or one holding no
    newline, touches the one line holding it, wherever in the line it is, column 0
    included.** **A selection holding a newline touches the lines from the one holding
    `selectionStart` to the one holding `selectionEnd`, except that a last line it reaches
    only at column 0 is left out.** (Phase 30's code applies that exception only in its
    multi-line branch, and the function keeps that shape: the carve-out is not the exception's
    to widen.) The function and `lineStart`/`lineEnd` are hoisted out of the `Tab` path and
    take the text as a parameter, since they are closures over `value` there. The block
    moves past **one** neighbour: up, the line above it; down, the line
    below. The block and its neighbour swap, and nothing else changes.
  - **The edges.** `Option+Up` with the block starting at the first line, and `Option+Down`
    with it ending at the last, **do nothing and are swallowed**: `preventDefault` is called
    and `noteEdit` is not, as `Shift+Tab` on an unindented line is. Without that the key
    would run the native paragraph jump at the one place the author is most likely to
    over-press.
  - **One key is one undo step, and one `edit`.** The handler selects the span from the
    start of the upper of the two (block and neighbour) to the end of the lower, **without
    its newline**, and makes a **single** `insertText` of the two swapped, joined by one
    `\n`. A neighbour that is the last line of a buffer with no trailing newline therefore
    needs no special case: no newline is added or removed anywhere. `indenting` is set
    around the call and `noteEdit` is called once after, for Phase 30's reason. **Successive
    moves are one undo step in WebKit, whatever the pause between them**: its consecutive
    `insertText` commands coalesce as typed text does (measured in rounds 56 and 57: up,
    down, down and three `Cmd+Z` presses, at no pause, 700 ms and 2500 ms. Chromium unwinds
    them one at a time and WebKit's first undo reverts all three, the other two doing
    nothing). **A single move is one undo step in both engines**, which is what the claim
    above means and all the clause asserts. The grouping is the engine's and not a defect
    this phase is to fix. **The
    flag keeps its name**: `indenting` now says "a keystroke's own `insertText`", and the
    comment beside its declaration is what changes.
  - **The block stays selected where it went.** Each end of the selection moves by the
    neighbour's length plus one newline, up by that much and down by that much. The
    selection's direction is not promised. A collapsed caret therefore keeps its column in its
    line. The caret is the thing the author's eyes follow.
  - **Its own `execCommand` call, written once and not shared with Tab's.** Phase 30's
    `tab-assigns` mutation turns *that* call into an assignment; a shared route would make
    it break this phase's clause as well, and a mutation that fails two clauses isolates
    neither. The two branches share the pure readings (`lineStart`, `lineEnd` and the
    touched-lines rule) and not the writer. **Each existing mutation's match-once string is
    read against the edited file** (`tab-default`'s string is `e.preventDefault()`, a blank line and `const value = text.value`
    at Tab's indent: **a move branch written with those same lines at that indent would make
    it match twice and die**, so the move branch does not).

  **`app/harness/`:**
  - **Clause 34, new, and the error clause becomes 35**, as Phase 30 did when it added 31:
    that clause *stays last* (its comment in `checks.mjs` and `rules/desktop-panes.md` both
    say so), being the only one that sums the errors of every clause before it, which a
    clause placed after it would escape. The new one is *Option+Up and Option+Down move the
    line, and undo holds.* **It opens its own page** and installs, before the first press, a
    `document`-level `keydown` listener of its own that records `defaultPrevented` for each
    `ArrowUp`/`ArrowDown` it sees (clause 31's records `Escape` only and is not reusable).
    **Each press is preceded by `forget()`**, and **a 600 ms settle follows every assignment
    of `value`**, which resets Chromium's undo stack, for Phase 30's reason. **No assertion
    here depends on how two moves group for undo.** Selections are asserted **by the text
    they cover**, not by offset; **a collapsed caret covers none, so its column is read as
    `selectionStart` minus the start of its line**, which the handler sets explicitly.
    1. `aa\nbb\ncc` with the caret at column 1 of `bb`: `Alt+ArrowUp` gives `bb\naa\ncc`,
       exactly one `edit` call carrying that text, focus still on `#text`, the keydown
       `defaultPrevented`, and the caret at column 1 of `bb`; `Alt+ArrowDown` gives the
       original back. **The same with the caret at column 0 of `bb`**, which moves `bb` and
       not `aa`, since a collapsed caret there is the commonest state a line is in.
    2. `x\ny\nz\nw` with `y\nz` selected: `Alt+ArrowUp` gives `y\nz\nx\nw`, with `y\nz`
       still the selected text; `Alt+ArrowDown` twice gives `x\nw\ny\nz`, the second move
       reaching the last line, which has no trailing newline and gains none.
    3. A selection from the start of `y` to column 0 of `z` moves `y` alone.
    4. **The edges**: the caret on the first line and `Alt+ArrowUp`, and on the last and
       `Alt+ArrowDown`, leave the text unchanged, make **no** `edit` call and report
       `defaultPrevented`. With `a\nb\n`, `Alt+ArrowDown` on `b` is that same no-op, and the
       text still ends in its newline.
    5. **After a fresh assignment of `x\ny\nz\nw` and its settle**, with `y\nz` selected,
       **one** `Alt+ArrowUp` and then **one** `ControlOrMeta+z` give back `x\ny\nz\nw`. It is
       its own sequence and not a continuation of 2.
    6. `Alt+Shift+ArrowUp` and `Meta+ArrowUp` change nothing, call no `edit` and are
       **not** `defaultPrevented`, by the clause's own listener above.
  - **Mutation `move-default`**, owned by clause 34: the move branch's `preventDefault` is
    dropped, so the keydown is not `defaultPrevented` (items 1, 4 and 6 read that), and where the engine
    applies the platform's editing commands the native paragraph jump runs after the move
    and the caret is wrong as well. The `preventDefault` sits **before** the edge test, so
    the edge cases are covered by it.
    **`move-assigns`**: the move's `insertText` becomes an assignment to `value`, with
    `noteEdit` still called, so the text and the one `edit` are right and the undo is not.
    **`move-edge-unguarded`**: the edge test is removed **and a missing neighbour is read as
    an empty line**, so the key at the first line edits and nothing throws (a throw would
    fail the error clause too, and isolate nothing). Each body goes in `serve.mjs`'s `MUTATIONS`, guarded to match exactly once, and
    `checks.mjs`'s `OWNS` gains all three, each to **34**. **The error clause's number
    moves and no other**; `checks.mjs`'s header still says "thirty-eight" mutations where
    `OWNS` holds thirty-nine, which the build corrects with the count it leaves.
  - **Both engines** run it. WebKit's and Chromium's carets differ after a multi-line
    `insertText`, which is why the selection is read by its text.

- **A risk named, and not decided here.** `setSelectionRange` does not scroll, and the
  move leaves the caret one line from where it was. At the top or bottom edge of the
  pane the moved block may therefore sit one line out of view until the next key. **Neither
  engine in the rig scrolls a pane the way a real window does**, so gate item 5 is where it
  shows. If it does, the phase's own fix is to read the caret line's offset and adjust
  `scrollTop` by that one line, and a clause is added for it; if it does not, nothing.

- **Deliberately not in this phase:** duplicating a line; moving a block past more than
  one neighbour; moving into or out of a list's nesting, which is `Tab`'s job; a menu item
  or a setting for the chord; the rename field; any change to what the dialect accepts,
  which is a spec in `Ivapo/md2pdf`. **`Escape` then the key is not special**: the pane is
  not a keyboard trap for an arrow.

- **Exit gate:**

  1. `bun app/typecheck.mjs` exits 0.
  2. `cargo test --workspace` passes, unchanged.
  3. `bun app/harness/checks.mjs` and `--webkit` each print **thirty-five clauses, all
     passed**, and `--falsify` reports **forty-two mutations** (the tree holds thirty-nine
     and thirty-four today), each isolating the clause it owns, in both engines. **Clause 31 and the existing mutations
     pass unchanged**: they are what shows the restructure kept Tab's behaviour.
  4. `bun app/driver/drive.mjs` and `--falsify` pass, unchanged, run serially per the
     recorded gate flakes. `bun web/check.mjs` passes, since the web app wears this page.
  5. **A person's reading at the window**, since a rig does not scroll or compose as a real
     WKWebView does: in a bullet list, `Option+Down` on an item moves it and the page
     redraws with the items in the new order; `Option+Up` returns it; a three-line selection
     moves as a block; `Cmd+Z` after one move undoes it (several successive moves may undo together in
     WebKit, as in the rig, and that is not a failure); at the top and bottom of a pane that
     scrolls, the moved line stays in view; `Option+Shift+Up` still selects to the
     paragraph's start and `Cmd+Up` still jumps to the document's.
  6. `git status` is clean after the gate.

- **Close-out:** **`rules/desktop-panes.md`** gains the move in the text-pane section beside
  the `Tab` paragraph, and its clause and mutation counts, its sentence at line 824
  naming the clauses that own two mutations, and its `covers` line move, read off the tree at
  build time. **That rule is at 835 of 840 lines**: the paragraph does not
  fit, and the plan chooses between condensing what the Tab paragraph says twice and
  raising `max_lines` in the rule's own frontmatter, naming which and why. **`README.md`**
  gains a line on `Option+Up`/`Down`. **No other rule moves.** **`specs/INDEX.md` and
  `rules/INDEX.md` are regenerated.** **No `CLAUDE.md` change.**

- **Commit plan.** The drafted phase lands first, on its own, ahead of review. Then one
  push, two commits: (1) the move branch, clause 34 and its three mutations; (2) the rule,
  the README, the indexes and the `shipped` date.

### Phase 34 — Letur takes md2pdf 0.5.0, and a crash in the converter is an error like any other

*Produces the observable: **yes**.* Today a document that makes the converter panic leaves
the page frozen for good, or closes the app. After this phase the last good page stays
beside the text, the author is told, and the next good text redraws it.

Appended 2026-12-30, per §6.1. **Step 0 says decision**: what a crash is called, what the
author is told, and that every call to the engine goes through one place. **Step 1 does not
fire**: no shipped phase promised a behaviour for a panic. **Step 2 puts the desktop's half
here and the browser's half in `ltr-001`**, and that is a split, stated openly. This spec's
§1.1 says *"Not the browser build"*, and `ltr-001` §2 owns the worker, the module and what
lives in it. The browser cannot catch a panic at all, so its half is a second module
instance in the worker, which is that spec's subject: **`ltr-001` Phase 5, which needs this
phase shipped first**. Until it ships, a crash in the browser is what it is today.

**Two documents crash it**, under 0.4.0 and 0.5.0 alike, and both were reproduced here:

| Name | The text, with escapes | Where it panics | Which calls panic |
|---|---|---|---|
| the reference | `- item\n- [note]:` followed by a backtick, `\n`, six spaces, `\n` | `pulldown-cmark` 0.13.4, `parse.rs` | all four below |
| the diagram | a `mermaid` fence holding `erDiagram`, `A \|\|--o{ B : has` and `A {\u{a0}string name }` | `merman-core` 0.8.0-alpha.6, `er.rs` | all but `section_paths` |

Both faults are other libraries', and `core` has no panic of its own that an author can
reach on purpose: its `expect`s state invariants. **So the phase must not rest on either
fault still being there.**

- **What 0.5.0 changes here, measured 2026-12-30 in a copy:**
  - The whole suite passes with no edit but the version: 191 passed, 2 ignored. No public item
    or `Error` variant changed.
  - **The landing page does not change.** The twelve generated blocks and the three error
    sentences hold, and the nine PDFs are byte-identical, so `web/pages/pages.json` and its
    nine pictures are too. `bun web/hero.mjs` remakes all ten files byte for byte.
  - The two `web/hero-*.png` do come out different, **and not because of 0.5.0**: the 0.4.0
    module draws the same new files. The committed ones are of 2026-09-26 and older than the
    window they show: their header still reads *current · 76 ms*, which Phase 27 took away.
    They are made again here (scope, below).
  - The fonts under the engine's `assets/` did not change, so `web/fonts/` stays.

- **Scope:**

  **The versions.** `md2pdf-core = "0.5"` in `project/Cargo.toml`. In `app/Cargo.toml` the
  line **moves to a new `[dev-dependencies]`**, and in `web/Cargo.toml` it **goes**: with
  the door below, neither crate's shipped code names the engine. Root `Cargo.lock` takes
  `cargo update -p md2pdf-core --precise 0.5.0`; `web/Cargo.lock` is seeded again from the
  published `md2pdf-cli` 0.5.0's (391 shared packages, none different, which is what
  `web/check.mjs:pinned` asks). Also `README.md`'s `cargo install … --version 0.4.0`, and
  the comments in `app/Cargo.toml` and `.github/workflows/pages.yml` that quote `"0.4"`; the
  second also says a new engine arrives through `web/`'s manifest, which is now `project/`'s.
  **These stay**: the font provenance in `web/assemble.sh` and `rules/web-demo.md`, and
  every sentence that tells what 0.3 or 0.4.0 did.

  **`project/src/engine.rs`, new: the one door.** `Engine`, a `Copy` value around a function
  from one question to one answer, with four methods: `section_paths`, `image_paths`,
  `bibliography_path` and `pdf`. Each returns `Result<_, Failed>`, where `Failed` carries
  the sentence, the URL when the engine's error was `UnfetchedImage`, and whether it was a
  crash. **The guard is inside the door, round every question**:
  `catch_unwind(AssertUnwindSafe(…))`, and a caught panic is `Failed` with the sentence.
  `AssertUnwindSafe` is honest because a question only borrows its input and the answer is
  dropped with the panic.
  - **`Engine::default()` asks `md2pdf-core` in this process, on every target**, with no
    `cfg(panic)`. **What the web module gets in this phase is 0.5.0 and the door, and nothing
    else changes there**: it is built with `panic = "abort"`, where `catch_unwind` compiles
    and catches nothing, so its documents convert and a crash traps, as today. A default that
    answered *crashed* wherever a panic aborts would refuse every document on the website.
  - **An `Engine` of another kind goes in by `Engine::new`, which takes that function, and
    `Preview::set_engine`.** The tests use both here, and `ltr-001` Phase 5 uses them next.
  - `Preview` holds the `Engine`,
    carries it across `Preview::open` as it does the timer, and hands it to `Compile`, so
    every path has it: typing, open, set main, a change from outside, the fetch worker.
  - `project/src/document.rs`: `render_with`, `render_project`, `read_sections_with`,
    `read_assets_with`, `masters` and `discover_main` take the `Engine`.
    `app/src/document.rs`: `project_root` and `discover_main` do too, and `Session::open`
    passes the `Preview`'s, as `web/src/lib.rs:Session::open_document` does.
  - **The guard needs a panic that unwinds, and the build says so.** The root `Cargo.toml`
    sets no `panic` today, and Cargo ignores that setting for tests, so a later
    `panic = "abort"` would pass this whole suite and close the installed app again.
    `app/src/main.rs` gains one `#[cfg(not(panic = "unwind"))] compile_error!(…)` that says
    why. It is in `app` and not in `project`, which the browser builds with `abort` on purpose.
  - **The catch is inside every lock**, since the door is called under them. No lock is
    poisoned, and none is cleared.

  **A call past the door does not build.** In `app` and `web` the engine is not a dependency
  of the shipped code, so the compiler refuses. In `project`, `clippy.toml`'s
  `disallowed-methods` gains the engine's seven public functions, under the command
  `rules/desktop.md` already names, with one `allow` on the door's own function.

  **A crash takes the path a compile error takes.** `Preview::absorb` gets an `Err` as it
  does today: `stale` or `failed`, the sentence in `#error`, the page dimmed,
  `Preview::exportable` refusing. No new `Status` field, no change in `app/dist/`.

  **`Render::sections` becomes an `Option`**, as `assets` is, and `None` keeps the list the
  `Preview` has: `section_paths` could not fail before, and an empty list after a crash would
  take the rows of the missing sections off the panel. **With no
  earlier list, which is a project that crashes as it is opened, the panel shows the files on
  the disk and marks none missing**, until a compile answers. `Preview::open` empties the list,
  so no other project's is ever shown.

  **Which file is the main when one crashes.** `section_paths` has never failed, so there is no
  answer to copy, and this rule is new. `masters` passes over a file that crashes. **The file
  the author opened is the one exception**: `discover_main` answers it when three things hold:
  it is a `.md` directly in the root, `section_paths` crashes on it, and **no master that
  answers names it as a section**, compared through `document::beside`. In every other case the
  shipped rule decides, over the masters that answered. Without the exception, opening A beside
  a master B puts B's text in the pane and says nothing. Whether A was a master cannot be
  known, so a loose note that crashes beside a master opens as itself, where a sound one opens
  the master: the author gets the file they asked for, and the sentence. **A section that
  crashes opens what a sound section opens**, in a folder below its master or beside it: its
  master, where there is one, which says the sentence as it does today for a section with an
  error. **A remembered main still comes first**: `Session::open` asks `read_override` before
  this function, so in a folder where the author set B, opening A opens B, crash or no crash.
  The rule is in `project/src/document.rs:discover_main`, so `ltr-001` Phase 5 inherits it.

  **A section opened while its master crashes shows alone, `current`: accepted.** When
  `section_paths` panics on `book.md`, `project_root` passes over it as it does a file that
  will not read, so opening `sections/text.md` roots at `sections/`. Nothing is lost or written
  elsewhere, the footer and the panel name `sections/`, and opening `book.md` says the
  sentence. A section directly beside its crashing master is the same: the shipped rule decides
  over the masters that answered, so it opens alone, or on another master of that folder if
  there is one. It is not made louder, for three reasons: a crash does not say which files the
  master names, so climbing on one would open another folder's project for a loose file;
  reading the markers by hand would be a second parser of the dialect; and a notice over a
  `current` page needs the `Status` field this phase does not add.

  **The sentence** (OQ-23, settled), one constant, `CRASHED`, in the new file:

  > the converter crashed on this document. The fault is in the converter, not in what you
  > wrote. If a page is showing, it is the last good one.

  The *if* is needed: a document that crashes as it is opened has no page. **No panic text
  and no path in it.** The panic's own message goes where Rust's hook puts it, standard
  error, which a developer running the binary sees and an author never does. **Letur installs
  no panic hook on the desktop**, so that stays so.

  **The New Project starter**, `app/src/document.rs:starter`:

  ```
  # article | press-release | book | novel | thesis
  template: article
  # 1 | 2; left out, it follows the template
  # columns: 1
  # spaced | indented
  paragraphs: spaced
  # none | 1 to 6; a depth needs book, novel or thesis
  # contents: none
  ```

  `contents` is a commented line as `columns` is, because a depth under `article` is an
  error. Tried with the 0.5.0 CLI: it compiles under all five templates, and under
  `article` the page is byte-identical to one without the new lines.

  **`README.md`'s "Every PDF changes" after an engine bump** is false of this one and is
  reworded: *may* change, and `web/check.mjs` says which.

  **The two `web/hero-*.png` are made again**, by `bun web/hero.mjs` on this phase's module,
  and go in this phase's push as a commit of their own. The same run rewrites the nine
  pictures and `pages.json`, which come out byte for byte the same.

- **What a prototype showed**, 2026-12-30, 0.5.0, both documents and a converter with a
  fault of its own:
  - Typing, open, a new launch, set main, a change from outside, a good file beside a bad
    one, a section of the main, and the fetch worker's compile: the error is said, the page
    is the same bytes, Export is refused, Save writes, and the text put right redraws.
  - **The next page is the same bytes as a fresh start's.** After forty caught crashes, the
    showcase and a second document hash equal to a process that never crashed. **What that
    does not show**: both documents panic before Typst runs. A panic inside Typst was not
    tried, because no input is known that makes one. `comemo`'s locks do not poison; a few
    of Typst's own (`typst-utils`, `typst-syntax`) are `std`'s and would, and every later
    compile would then answer the sentence until a relaunch. The app would still stand.
  - The guard costs nothing measurable: the showcase takes 6.5 ms with it and 6.4 ms without.
  - **A serial needs no new rule.** A crash lands as an `Err` under its own serial, so an
    older render that finishes later is dropped by `absorb`'s first test, as today.

- **What the guard hides from a developer.** A broken `expect` in the engine used to stop a
  test or the app, and now reads as a sentence. Two things keep it visible: the hook still
  prints file and line, and the tests that call `md2pdf-core` directly are not guarded.
  **Only the engine is guarded**: a panic in Letur's own code still stops the app.

- **Outside this phase, and stated:**
  - **A stack overflow is not a panic and kills the process.** 2,000 nested `\sqrt{` do it on
    a compile thread; 200 compile. Containing it needs another process, not a guard.
  - **A conversion that takes minutes** (5,000 nested `>` ran past 30 s) is not a crash. The
    window lives; the page waits.
  - Either library's fault, which is a spec in `Ivapo/md2pdf`. The browser's half, above.
    `tests/fixtures/samples/`, frozen on purpose.

- **Exit gate:**

  1. `cargo test --workspace` passes with **198 passed and 2 ignored** (133, 12 and 53; it is
     130, 12 and 49 today). The two documents are constants with escapes, not files, since a
     non-breaking space and trailing spaces do not survive an editor.
     - **In `app/src/preview.rs`, three.** (a) *Every way in*, for the reference, the diagram
       and a **faulty engine**, one that panics on text or on a file holding a marker word and
       otherwise answers as the real one: typing; a change from outside; open; a new `Session`
       over the same store; a good file beside a bad one, where the good one is its own main
       and `current`; set main; a section in the pane; **a crashing file that names a section,
       opened beside a sound master**, which stays the main and in the pane. After each:
       `error` is exactly the sentence, the page's bytes are the ones before (`stale`), or none
       for a file that crashes as it is opened (`failed`), `exportable` refuses, `save` writes,
       and the text put right is `current` and exports. **Two cases are not an error**: the
       good file beside a bad one, and, for the reference and the faulty engine, a section
       opened while its master crashes is `current`, rooted at its own folder, and opening the
       master then says the sentence. (b) *The fetch worker*: the fetched bytes carry the
       marker, so the compile that panics is the worker's own. (c) *The quit*: the crash
       arrives as a change from outside over a clean buffer, which `Preview::reload` compiles
       **under the lock**, so an uncaught panic would poison it; then an unsaved edit and
       `Session::flush` put the text on the disk. A crash from typing would prove nothing here,
       since that render holds no lock.
     - **In `project`, four.** (d) A faulty engine answers the sentence from each of the four
       methods, and the sentence holds no `panicked`, no `.rs` and no `/`. (e) An engine that
       fails **only** on `section_paths` makes `render_project` answer the sentence, not a
       missing-section error; a panel that had a missing
       section's row keeps it, and a project opened under that engine lists the disk's files
       and marks none missing. (f) A crash that lands after a newer page is dropped, and a good
       render older than a crash is too; **both plans hold the same buffer** and the engine is
       what changes between them, so the serial does the dropping and not `Preview::current`.
       (g) `discover_main` over a `MemFiles`, the store the browser runs it on, with the
       reference: A crashes and B is a master, where opening A answers A, opening B or B's
       section answers B, and the same with A named to sort after B; a section that crashes
       answers its master, **both in a folder below it and directly beside it**; and a file that crashes in
       a folder below, which no master names, answers B.
     - `the_starter_compiles` also runs the starter with each of the five templates put in.
     - **The fault goes in at the `Engine`, not at Phase 22's `render` seam.** A render handed
       in there *replaces* the door, so it would test nothing, and `open` and `reload` never
       go through that seam.
  2. **Each wrong fix fails, by the case named.** The first three were built and run by the
     prototype, and the four about the opened file during the review.

     | The wrong fix | What catches it |
     |---|---|
     | a guard round `md_to_pdf_with_anchors` only | (a) typing the reference: still `current`, revision 1, no error |
     | a guard round `Compile::render` only | (a) open: `discover_main` panics, in `masters` |
     | a crash counts as a master | (a) the good file beside: the bad one is opened as main |
     | a crash is never a master, the opened file included | (a) and (g): opening A answers B |
     | an opened file that crashes is the main wherever it sits | (g): the section in a folder below |
     | the same, without asking whether a master names it | (g): the section beside its master |
     | the same, without asking whether it is in the root | (g): the file no master names |
     | `Preview::open` drops the `Engine` it was given | (a) with the faulty engine: no error |
     | `Engine::default()` answers a crash where a panic aborts | item 6: `web/check.mjs`, every clause that opens an example |
     | a new typing thread after each crash, nothing caught | (a) typing: no error is said |
     | clearing the lock's poison instead of catching | (a) open: it never answers |
     | a crash in `section_paths` read as "no sections" | (e) |
     | the panic's text put in the sentence | (d) |

  3. `cargo clippy -p letur-project -- -D clippy::disallowed_methods -D
     clippy::disallowed_types` passes, and fails when one `engine.` call in `document.rs` is
     turned into `md2pdf_core::`. `cargo build -p letur` fails when `project_root` is.
     **`cargo check --release -p letur` passes, and fails on the `compile_error!` with
     `panic = "abort"` added to the root `[profile.release]`.** Each try is in a copy.
     `grep -rn set_hook app/src project/src` finds nothing.
  4. `bun app/typecheck.mjs`, and `bun app/harness/checks.mjs` in both engines, pass unchanged.
  5. **The real window.** `app/driver/drive.mjs` gains **clause 8** (7 is Phase 31's), on a
     scratch folder of its own, **run before clause 6**, which quits the window and stays last:
     with each document, type it, then open a file that holds it, then have the script write it
     into the open file. After each, `status` answers with the sentence, the process is alive,
     and good text brings the page back. **It opens a window on the author's screen, so the
     build asks before running it**, and runs it serially.
  6. The web half still builds: `wasm-pack build --target web --release` in `web/`, then `bun
     web/check.mjs` and `--webkit`, 14 clauses each. They need `md2pdf` 0.5.0 on the `PATH`.
     **The module's size is recorded in `rules/web-app.md`, and passes or fails nothing.**
     Predicted, for a local build: **33.28 MB raw and 9.94 MB under `brotli -q 11`**, from
     33,282,098 and 9,935,499 measured in a copy with 0.5.0 and the door; the same machine's
     build of `7e673f0`, on 0.4.0, is 33,239,790 and 9,925,904. **The website's module is not
     the baseline**: CI's build of the same commit is 33,096,351, and the two machines differ by
     more than this phase changes. So a local build is compared with a local build only, and
     the rule says which of the two its figure is.
  7. `bun web/hero.mjs`, after item 6's build: the two `web/hero-*.png` change and nothing else
     does, a second run changes nothing, and both are looked at: the header carries no status
     text, and the page beside the source is drawn.
  8. `git status` is clean after the gate.

- **Close-out.** Margins are body lines against `max_lines`, counted 2026-12-30. **Four files
  are full and nothing fits in them. The plan names, for each, the passage it condenses to
  make room, and raises a cap only where it says why nothing there can go.**
  - **`rules/desktop-compile.md`, 300 of 300**: the door, the guard inside the locks, what a
    crash is, and `Preview::sections`, which every compile no longer assigns.
  - **`rules/desktop.md`, 600 of 600**: the engine at `"0.5"`, *"no dev-dependencies at all"*
    which becomes one, the lint's longer list, the counts of modules and tests.
  - **`rules/desktop-project.md`, 225 of 225**: the starter, `project_root`'s crash rule, and
    `discover_main`'s: *"one is main whatever the author opened"* stops being true.
  - **`rules/web-app.md`, 199 of 220**: the version, the module's size, no direct dependency.
  - **`rules/desktop-panes.md`, 840 of 840**: the driver's count, which says *six clauses* and
    has been seven since Phase 31; it becomes eight, with a line for the new one.
  - `rules/web-demo.md`, 244 of 250: the two hero pictures' bytes. Its two mentions of 0.4.0
    are history and stay. `README.md` as in the scope.
    `specs/INDEX.md` and `rules/INDEX.md` regenerated. No `CLAUDE.md` change.

- **Commit plan.** The drafted phase lands first, on its own, ahead of review. Then one push,
  five commits: (1) 0.5.0, the locks and the version mentions; (2) the door, its lint and its
  tests; (3) the starter; (4) the two hero pictures, alone; (5) the driver's clause, the rules,
  the README, the indexes and the `shipped` date. **The push to `main` touches `web/` and
  `project/`, so it publishes the website**, on 0.5.0 and with the browser's crash still there.
  Building `ltr-001` Phase 5 next keeps that short.

- **What the build measured**, 2026-12-30, against what this phase predicted:

  | Predicted | Measured |
  |---|---|
  | 198 passed, 2 ignored (133, 12, 53) | the same |
  | thirteen wrong fixes, each caught by the case named | thirteen of thirteen, by the case named |
  | `Engine::default()` answering a crash: every clause that opens an example | ten of fourteen in each engine; (a), (b), (l) and (o) open none and pass |
  | the web lock: 391 shared names, none differing | the same, after five moves |
  | the module, 33.28 MB raw | 33,281,816 bytes, 282 under the prototype's |
  | the module, 9.94 MB under `brotli -q 11` | **9,932,689 bytes, which rounds to 9.93: missed by 2,810** |
  | `web/hero.mjs`: the two hero pictures and nothing else, then nothing | the same |
  | the real window | eight clauses of eight; `projects.json`, `settings.json` and `sites.json` unchanged |
  | four full rules files | condensed, and no cap raised |

  **The miss**: the prediction was measured in a copy holding the prototype's door, and the
  code that shipped is not the same text. What in it moved the compressed size was not
  isolated.

  **One test this phase does not touch fails now and then, and did before it**:
  `an_external_write_to_the_file_in_the_pane_runs_the_rule`. It types, waits for the compile
  and writes from outside, and past the 1.5 s autosave pause the buffer is clean, so there is
  nothing to diverge from. Measured, every run past 1,500 ms failed and every run under it
  passed. Alone the wait is some 840 ms on 0.4.0, on 0.5.0 and with the door alike; inside
  the whole suite on a busy machine it reached 2,389 ms at `315e476`. **Case (a) first ran its
  three converters in threads of its own and made that worse**, three failures in three
  against one in three, so it runs them one after another, and the two suites then measure
  alike. The old test is unchanged.

  **The driver's first run ended before any clause**, `window['__TAURI__'].core` undefined on
  its first call, at a load average of 10: the first call races the webview into being, as
  Phase 27 saw. The same driver, unchanged, passed at a load of 5.

<!--
The review record is a sibling file, not a section: it lives at
specs/reviews/mpdf-003.md, append-only, one heading per round. See §7 of the
methodology.
-->
