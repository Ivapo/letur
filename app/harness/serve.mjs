/* Serves a *copy* of the desktop front end with `stub.mjs` in its head, so a
   driver can open the real `app/dist/index.html` outside a window.

     bun app/harness/serve.mjs [--rev <sha>] [--doc <path>] [--port <n>]
                               [--mutate <name>] [--quiet]

   `app/harness/checks.mjs` imports `serve()` below; the CLI is what an A/B is
   run by hand from, two of them on two ports.

   **It copies rather than edits, and that is a hard rule.**
   `app/typecheck.mjs` dies unless `app/dist/index.html` holds exactly one
   `<script type="module">` line and one `</script>` line, so a stub written into
   the real file breaks the check this repository already runs in CI. `git status`
   clean after a full run is `mpdf-003` Phase 12's exit gate, clause 4.

   **The scratch directory is outside `app/dist/`.** `generate_context!` walks
   `frontendDist` recursively into the shipped binary, so anything written under
   `dist/` is embedded in the app. The precedent is `app/.mirror/`, which
   `typecheck.mjs` writes for the same reason.

   **Prerequisite: a `md2pdf` binary on `PATH`**, beside this rig's other two —
   `bun` and Playwright's Chromium. Every document served here is compiled by
   it, and it is the engine's own CLI rather than anything this repository
   builds:

     cargo install --locked md2pdf-cli

   **`--locked`, and it is not the line the engine's README gives a reader.**
   This rig compiles documents a gate then compares, so it wants the resolve the
   published lockfile pins and not whatever a fresh one picks up — the reason
   `mpdf-011` Phase 3's own gate 2 carries the same flag. That phase put the
   crate on the registry; before it the line named `--git
   https://github.com/Ivapo/md2pdf`.                                          */

import { createServer } from 'node:http'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const APP = dirname(HERE)
const REPO = dirname(APP)
const SCRATCH = join(APP, '.harness')

/* Named once, so the header comment, the README and the failure a missing
   binary dies with cannot drift apart. */
const INSTALL = 'cargo install --locked md2pdf-cli'

const die = (why) => {
  console.error(`serve: ${why}`)
  process.exit(2)
}

/* ------------------------------------------------------------ the document */

/* Which files the pipeline reads, as `app/src/document.rs:kind_of` decides it:
   `.md`, the three bibliography spellings, and `md2pdf_core::IMAGE_EXTENSIONS`
   re-exported from `core/src/emit.rs`. Kept as one table here rather than three
   scattered tests so a new extension is one edit. */
const IMAGES = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'svgz', 'pdf']
const kindOf = (path) => {
  const name = path.split('/').pop()
  const at = name.lastIndexOf('.')
  if (at < 0) return null
  const extension = name.slice(at + 1)
  if (extension.toLowerCase() === 'md') return 'markdown'
  if (['bib', 'yml', 'yaml'].includes(extension.toLowerCase())) return 'bibliography'
  if (IMAGES.includes(extension)) return 'image'
  return null
}

/* **The default fixture's eleven rows are a committed literal, transcribed from
   `tests/fixtures/panel-manifest.txt`, and that is not laziness.** One of them —
   `sections/missing.md` — is a path the master names that the disk does not
   hold, and `book.md` deliberately does not name it: Rust's `document.rs:listing`
   is handed it. **No walk can produce that row.** The manifest is where the
   eleven are pinned and where `mpdf-010` Phase 1's own gate reads them, so it is
   the source here too. */
const PANEL = 'tests/fixtures/panel'
const PANEL_ENTRIES = [
  { path: 'book.md', kind: 'markdown', missing: false },
  { path: 'cover.jpg', kind: 'image', missing: false },
  { path: 'other.md', kind: 'markdown', missing: false },
  { path: 'plan.pdf', kind: 'image', missing: false },
  { path: 'refs.bib', kind: 'bibliography', missing: false },
  { path: 'refs.yml', kind: 'bibliography', missing: false },
  { path: 'loose/orphan.md', kind: 'markdown', missing: false },
  { path: 'parts/ch1/deep.md', kind: 'markdown', missing: false },
  { path: 'sections/mark.svg', kind: 'image', missing: false },
  { path: 'sections/missing.md', kind: 'markdown', missing: true },
  { path: 'sections/text.md', kind: 'markdown', missing: false }
]

/* `mpdf-010` §2's order: within each directory, files byte-wise alphabetically
   first, then subdirectories byte-wise alphabetically, each expanded where it
   sits. Symlinks are not followed — `tests/fixtures/panel/outside` is a symlink
   into a decoy directory, and a walk with no confinement would list it. */
const walk = (root, at = '') => {
  const here = join(root, at)
  let names
  try {
    names = readdirSync(here, { withFileTypes: true })
  } catch {
    return []
  }
  const files = names
    .filter((e) => e.isFile())
    .map((e) => (at ? `${at}/${e.name}` : e.name))
    .filter((path) => kindOf(path) !== null)
    .sort()
    .map((path) => ({ path, kind: kindOf(path), missing: false }))
  const folders = names
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort()
  return [...files, ...folders.flatMap((name) => walk(root, at ? `${at}/${name}` : name))]
}

/* **`--doc` takes a directory or a file**, which is not looseness but the app's
   own project model: `mpdf-010`'s one level of climb resolves either into a root
   and a document.

   **The climb itself is deliberately not reimplemented here.**
   `app/src/document.rs:project_root` answers "does a markdown file above name
   this one" by reading text through `md2pdf_core::section_paths`, and a
   JavaScript copy of that is exactly the drift a committed rig must not add.
   Naming the *directory* is how you get the climb's answer; naming a file roots
   at its own parent, which is `watch::root` unchanged and is every single-file
   document. */
const project = (doc) => {
  const path = resolve(REPO, doc)
  if (!existsSync(path)) die(`no such document: ${doc}`)

  if (statSync(path).isDirectory()) {
    const relative_ = relative(REPO, path)
    const entries = relative_ === PANEL ? PANEL_ENTRIES : walk(path)
    const main = entries.find((e) => e.kind === 'markdown' && !e.missing)
    if (!main) die(`${doc} holds no markdown to compile`)
    return { root: path, document: join(path, main.path), main: main.path, entries }
  }

  const root = dirname(path)
  const main = path.slice(root.length + 1)
  return { root, document: path, main, entries: [{ path: main, kind: 'markdown', missing: false }] }
}

/* ------------------------------------------------------------- the mutants */

/* `mpdf-003` Phase 12's exit gate, clause 3: the suite is falsified before it is
   trusted. Each of these is applied to the *copy*, and each is asserted to apply
   exactly once — a mutation that silently matched nothing would make the clause
   pass on a page nothing was done to.

   The clause each one owns is declared in `checks.mjs`, beside the checks. */
const MUTATIONS = {
  /* Moves the footer past the module script, which is the one placement the
     element-order check forbids. A `<script>` is `display: none`, so this
     changes no geometry — it fails that check and nothing else. */
  'footer-last': (page) => {
    const footer = page.match(/\n( *)<footer>[\s\S]*?<\/footer>\n/)
    if (!footer) die('the mutation footer-last found no <footer> block')
    const without = page.replace(footer[0], '\n')
    const close = '\n    </script>\n'
    if (without.split(close).length !== 2) die('the mutation footer-last found no single </script>')
    return without.replace(close, `${close}${footer[0].slice(1)}`)
  },

  /* **Both declarations, because dropping either alone changes nothing.** Each
     independently zeroes `#edited`'s flex automatic minimum size, so they are
     redundant with each other — measured at a 240px viewport with a
     58-character name, identical in both engines. Phase 11's claim that
     `min-width: 0` was load-bearing by itself is what that falsified. */
  'flex-min': (page) => {
    const rule = page.match(/\n( *)#edited \{\n[\s\S]*?\n\1\}\n/)
    if (!rule) die('the mutation flex-min found no #edited rule')
    const dropped = rule[0]
      .replace(/^ *min-width: 0;\n/m, '')
      .replace(/^ *overflow: hidden;\n/m, '')
    if (dropped === rule[0]) die('the mutation flex-min dropped neither declaration')
    return page.replace(rule[0], dropped)
  },

  /* **A pinned header whose children have left it.** `flex-wrap: wrap` and one
     child too wide for the line, and the header still reads its own 28: a flex
     container with an explicit `height` does not grow when its line wraps, its
     content overflows instead. That is exactly what the height half of clause 3
     cannot see and the second half is there for — measured in the shipping
     WKWebView, the header's last child 34px below the bar's own bottom edge and
     the wide child 14px, where the unmutated header has no child outside it at
     all. The wide child goes in before `#export`, the last child since
     `mpdf-003` Phase 27, as it went in before `#status` until then.

     Two edits, because either alone is inert: the wrap without a wide child has
     nothing to wrap, and the wide child without the wrap makes one long line. */
  'header-wraps': (page) => {
    const rule = page.match(/\n( *)header \{\n[\s\S]*?\n\1\}\n/)
    if (!rule) die('the mutation header-wraps found no header rule')
    const wrapped = rule[0].replace(/^( *)display: flex;\n/m, '$1display: flex;\n$1flex-wrap: wrap;\n')
    if (wrapped === rule[0]) die('the mutation header-wraps found no display: flex to wrap')

    const last = '      <button id="export" '
    if (page.split(last).length !== 2) die('the mutation header-wraps found no single #export')
    return page
      .replace(rule[0], wrapped)
      .replace(last, '      <span id="wide" style="flex: none; width: 900px; height: 14px"></span>\n' + last)
  },

  /* The header's third mark, heard by nothing. It is still drawn, still named
     and still dims; `⇧⌘E` and the menu item still export. Only the click is
     gone, which is what clause 4 drives. `mpdf-003` Phase 27. */
  'export-deaf': (page) => {
    const line = "      exportButton.addEventListener('click', exportDocument)\n"
    if (page.split(line).length !== 2) die('the mutation export-deaf found no single export click listener')
    return page.replace(line, '')
  },

  /* An export over a compile error asks Rust anyway. **The guard line and
     nothing else**: the comment that argues for it stays, for `divider-selects`'
     reason. In this rig `export_path` answers rather than refusing, so what
     falsifies is the command reaching the boundary, not the sentence being
     replaced — that half is the window's to see. `mpdf-003` Phase 27. */
  'export-overwrites': (page) => {
    const line = '        if (!error.hidden && !refusing) return\n'
    if (page.split(line).length !== 2) die('the mutation export-overwrites found no single export guard')
    return page.replace(line, '')
  },

  /* The header's second mark says one thing to a sighted reader and another to
     a screen reader: `title` keeps `Save as…` while `aria-label` goes back to
     the `Save` this button said before `mpdf-003` Phase 17 renamed it. **The
     half of the clause a single-name check would miss**, and the shape of the
     defect Phase 16 deferred the rename to avoid — a button naming an action it
     does not perform. */
  'save-as-mislabelled': (page) => {
    const both = '<button id="save" type="button" title="Save as…" aria-label="Save as…">'
    if (page.split(both).length !== 2) die('the mutation save-as-mislabelled found no single #save button')
    return page.replace(both, '<button id="save" type="button" title="Save as…" aria-label="Save">')
  },

  /* Rewires the footer's cell to the file that compiles rather than the file
     the pane is holding. The two are equal at every open, so this passes
     everything until a row is clicked. */
  'cell-main': (page) => {
    const line = 'editedPath = state.edited ?? null'
    if (page.split(line).length !== 2) die('the mutation cell-main found no single cell line')
    return page.replace(line, 'editedPath = state.main ?? null')
  },

  /* Drops the attribute block that opts *in* under a light system, leaving the
     media query's `:not([data-theme='light'])` to carry both directions — which
     it cannot. Under a dark system nothing changes, which is the half a suite
     driven in one colour scheme would miss. */
  'theme-dark-attr': (page) => {
    const rule = page.match(/\n( *):root\[data-theme='dark'\] \{\n[\s\S]*?\n\1\}\n/)
    if (!rule) die('the mutation theme-dark-attr found no :root[data-theme=dark] block')
    return page.replace(rule[0], '\n')
  },

  /* Lets the page decide instead of asking. The attribute still moves and the
     mark still follows, so everything a check reads off the DOM alone is
     unchanged — the boundary is the only thing that moved. */
  'theme-click-direct': (page) => {
    const call = `invoke('set_appearance', {
          appearance: inEffect(worn) === 'dark' ? 'light' : 'dark'
        }).catch(fail)`
    if (page.split(call).length !== 2) die('the mutation theme-click-direct found no single invoke')
    return page.replace(
      call,
      `Promise.resolve(wearAppearance(inEffect(worn) === 'dark' ? 'light' : 'dark'))`
    )
  },

  /* The bar's marks paint the same in both states — on and off alike — which
     is the failure an icon invites and a word does not: every ARIA reading
     still agrees, the pane still follows, and a reader cannot see which way
     either toggle is set. **It owns clause 10 alone**, since the header gave
     its worded copies up and `views-one-way` — the sync between two controls
     that can no longer disagree — went with them. */
  'marks-unlit': (page) => {
    const block =
      "      #views button:hover,\n" +
      "      #views button[aria-expanded='true'],\n" +
      "      #views button[aria-pressed='true'] {\n"
    if (page.split(block).length !== 2) die('the mutation marks-unlit found no single mark rule')
    return page.replace(block, '      #views button:hover {\n')
  },

  /* A figure goes up and the bar goes on naming the markdown file — which is
     the shipped behaviour this changed, so the mutation is the page as it was.
     The `saySoInstead` write is left alone: one of the two is enough, and
     removing both would not say which. */
  'figure-unnamed': (page) => {
    const block = '        figureInPane = path\n        namePaneFile()\n\n        viewer.hidden = false\n'
    if (page.split(block).length !== 2) die('the mutation figure-unnamed found no single figure naming')
    return page.replace(block, '        viewer.hidden = false\n')
  },

  /* The receipt appears and never leaves. **The failure a clause reading only
     "it appeared" would miss**, which is why that clause reads the cell's
     emptiness afterwards and not the timer's length: with the re-arm dropped the
     sentence is correct, placed in the right cell, and permanent — a bar that
     says what the last save did for the rest of the session.

     Both statements go, the `clearTimeout` with the `setTimeout` it was paired
     with, because the clear alone would leave a timer nothing cancels and a
     second save could then blank the first's sentence — a different defect, and
     not this one. */
  'receipt-sticks': (page) => {
    const block =
      '        clearTimeout(receiptClock)\n' +
      '        receiptClock = setTimeout(() => {\n' +
      "          receiptCell.textContent = ''\n" +
      '        }, RECEIPT_MS)\n'
    if (page.split(block).length !== 2) die('the mutation receipt-sticks found no single re-arm')
    return page.replace(block, '')
  },

  /* Puts the auto margin back where Phase 11 had it. **This changes nothing
     about `#brand`'s own rect** — an auto margin absorbs exactly the free space
     in total, so a last child with no right margin cannot move, which is what
     falsified this mutation's first draft. What moves is the group. */
  'controls-auto-margin': (page) => {
    const controls = page.match(/\n( *)#controls \{\n[\s\S]*?\n\1\}\n/)
    const brand = page.match(/\n( *)#brand \{\n[\s\S]*?\n\1\}\n/)
    if (!controls) die('the mutation controls-auto-margin found no #controls rule')
    if (!brand) die('the mutation controls-auto-margin found no #brand rule')

    const moved = controls[0].replace(/^ *margin-left: auto;\n/m, '')
    if (moved === controls[0]) die('the mutation controls-auto-margin moved no margin')

    return page
      .replace(controls[0], moved)
      .replace(brand[0], brand[0].replace('flex: none;', 'flex: none;\n        margin-left: auto;'))
  },

  /* The divider's press keeps its default action. **One statement and nothing
     else**: the capture above it stays taken, so the drag still tracks and the
     pane still resizes — which is the whole reason a clause asserting only that
     the pane resized would pass against this page.

     The comment above the statement stays too. It is a comment, and a mutation
     that took prose out with the code would be falsifying the page's
     documentation rather than its behaviour.

     **The match is the whole indented statement, not the bare word.** The
     paragraph directly above the line says `preventDefault` in prose, and two
     other handlers in the file call it on their own events. */
  'divider-selects': (page) => {
    const statement = '        down.preventDefault()\n'
    if (page.split(statement).length !== 2) die('the mutation divider-selects found no single cancelled default')
    return page.replace(statement, '')
  },

  /* The page hears neither menu event. **The two registrations and nothing
     else**: `toggleFold` and `toggleLines` stay, so both buttons in the bar work
     exactly as they did and clause 10 still passes against this page — which is
     what makes this reach the clause that drives the events and no other.

     The comment above the pair stays, for `divider-selects`' reason: a mutation
     that took prose out with the code would be falsifying the page's
     documentation rather than its behaviour. */
  'views-deaf': (page) => {
    const block =
      "      listen('view-files', toggleFold)\n" +
      "      listen('view-lines', toggleLines)\n"
    if (page.split(block).length !== 2) die('the mutation views-deaf found no single pair of view listens')
    return page.replace(block, '')
  },

  /* `File`'s two news, heard by nothing: `views-deaf` in the same shape. Both
     items still exist in the menu and still emit; the page is deaf to them.
     `mpdf-003` Phase 26. */
  'news-deaf': (page) => {
    const block =
      "      listen('new-file', revealNewFile)\n" +
      "      listen('new-project', newProject)\n"
    if (page.split(block).length !== 2) die('the mutation news-deaf found no single pair of new listens')
    return page.replace(block, '')
  },

  /* The cell names the file and says nothing on hover. **The title write and
     nothing else**: the text is still the bare name, still follows a figure,
     still empties when nothing is open, so every clause about what the cell
     reads passes and only the one about where the file is fails. */
  'cell-untitled': (page) => {
    const block =
      "        if (whole === null) editedCell.removeAttribute('title')\n" +
      "        else editedCell.setAttribute('title', whole)\n"
    if (page.split(block).length !== 2) die('the mutation cell-untitled found no single title write')
    return page.replace(block, '')
  },

  /* The cell never takes the path. **The two listeners and nothing else**: the
     title is still written, the bare name still follows a figure, and the
     start-cut's rule is still there to wear — so only the clause about what the
     pointer turns the name into fails. `mpdf-003` Phase 29. */
  'cell-stays-bare': (page) => {
    const block =
      "      editedCell.addEventListener('pointerenter', () => ((pointerOnCell = true), namePaneFile()))\n" +
      "      editedCell.addEventListener('pointerleave', () => ((pointerOnCell = false), namePaneFile()))\n"
    if (page.split(block).length !== 2) die('the mutation cell-stays-bare found no single pair of listeners')
    return page.replace(block, '')
  },

  /* The path is cut at its end, so the file name is what goes. **The `rtl` rule
     and nothing else**: the cell still takes the path and still wears `whole`,
     and the isolated span inside it now changes nothing, so the clause's swap
     half passes and its cut half fails. `mpdf-003` Phase 29. */
  'whole-cut-at-end': (page) => {
    const rule = page.match(/\n( *)#edited\.whole \{\n[\s\S]*?\n\1\}\n/g)
    if (rule?.length !== 1) die('the mutation whole-cut-at-end found no single #edited.whole rule')
    return page.replace(rule[0], '\n')
  },

  /* `Tab` is left to the webview, so the key moves focus. **The `preventDefault`
     and nothing else.** `mpdf-003` Phase 30. */
  'tab-default': (page) => {
    const call = '        e.preventDefault()\n\n        const value = text.value\n'
    if (page.split(call).length !== 2) die('the mutation tab-default found no single Tab preventDefault')
    return page.replace(call, '        const value = text.value\n')
  },

  /* `Escape` in the text pane is left to the webview, which hands it to the
     window and leaves fullscreen. **The `preventDefault` and nothing else.**
     `mpdf-003` Phase 32. */
  'escape-passes': (page) => {
    const call =
      '          escaped = true\n' +
      '          /* `mpdf-003` Phase 32. An `Escape` the page handled is not passed\n' +
      '             on to AppKit, which would leave fullscreen. A composing one\n' +
      "             cancels the input method's composition and is not ours. */\n" +
      '          if (!e.isComposing) e.preventDefault()\n'
    if (page.split(call).length !== 2) die('the mutation escape-passes found no single Escape preventDefault')
    return page.replace(call, '          escaped = true\n')
  },

  /* The change is an assignment to `value`, with `noteEdit` still called after
     it: the text and the one `edit` are right and the undo is not. `mpdf-003`
     Phase 30. */
  'tab-assigns': (page) => {
    const call =
      "            if (s === '') document.execCommand('delete')\n" +
      "            else document.execCommand('insertText', false, s)\n"
    if (page.split(call).length !== 2) die('the mutation tab-assigns found no single insertText call')
    return page.replace(
      call,
      '            text.value = text.value.slice(0, text.selectionStart) + s + text.value.slice(text.selectionEnd)\n'
    )
  },

  /* `Option+Up` and `Option+Down` are left to the webview, whose paragraph
     jump runs. **The branch's `preventDefault` and nothing else.** `mpdf-003`
     Phase 33. */
  'move-default': (page) => {
    const call =
      '          escaped = false\n' +
      '          e.preventDefault()\n' +
      '          const value = text.value\n' +
      '          const start = text.selectionStart\n'
    if (page.split(call).length !== 2) die('the mutation move-default found no single move preventDefault')
    return page.replace(
      call,
      '          escaped = false\n          const value = text.value\n          const start = text.selectionStart\n'
    )
  },

  /* The move is an assignment to `value`, with `noteEdit` still called after
     it: the text and the one `edit` are right and the undo is not. `mpdf-003`
     Phase 33. */
  'move-assigns': (page) => {
    const call =
      "            document.execCommand('insertText', false, up ? moved + '\\n' + other : other + '\\n' + moved)\n"
    if (page.split(call).length !== 2) die('the mutation move-assigns found no single move insertText')
    return page.replace(
      call,
      "            const swapped = up ? moved + '\\n' + other : other + '\\n' + moved\n" +
        '            text.value = text.value.slice(0, text.selectionStart) + swapped + text.value.slice(text.selectionEnd)\n'
    )
  },

  /* The edge test is gone and a missing neighbour is read as an empty line, so
     the key at the first or last line edits and nothing throws (a throw would
     fail the error clause too and isolate nothing). `mpdf-003` Phase 33. */
  'move-edge-unguarded': (page) => {
    const call =
      '          if (neighbour === null) return\n' + '          const [nFrom, nTo] = neighbour\n'
    if (page.split(call).length !== 2) die('the mutation move-edge-unguarded found no single edge test')
    return page.replace(call, '          const [nFrom, nTo] = neighbour ?? [from, from]\n')
  },

  /* The selection is put back and the pane is left where it was, so a block
     carried past the pane's foot or head is out of sight. **The reveal and
     nothing else.** `mpdf-003` Phase 33. */
  'move-unscrolled': (page) => {
    const block =
      "          const edge = mirror.children[text.value.slice(0, up ? nFrom : nTo).split('\\n').length - 1]\n" +
      '          if (edge instanceof HTMLElement) {\n' +
      '            const bottom = edge.offsetTop + edge.offsetHeight\n' +
      '            if (!up && bottom > text.scrollTop + text.clientHeight) text.scrollTop = bottom - text.clientHeight + 12\n' +
      '            else if (up && edge.offsetTop < text.scrollTop) text.scrollTop = edge.offsetTop - 12\n' +
      '          }\n'
    if (page.split(block).length !== 2) die('the mutation move-unscrolled found no single reveal')
    return page.replace(block, '')
  },

  /* The row's delete draws its mark and names nothing explicitly. **The
     `aria-label` write and nothing else**: the mark still resolves, still wears
     its two inks, still deletes, and the button is left with `title` alone —
     accname's last resort, which is exactly the difference between a name made
     explicit and a name that happens to be found.

     **It is the paint rule's alternative, and the choice is on merits rather
     than on reach.** With the stroke reading in clause 16 either mutation
     isolates; the explicit name is what this change newly put at risk, and no
     rig in this repository reads a panel control's name. */
  'trash-unnamed': (page) => {
    const statement = "          button.setAttribute('aria-label', title)\n"
    if (page.split(statement).length !== 2) die('the mutation trash-unnamed found no single explicit name')
    return page.replace(statement, '')
  },

  /* The fold's prefix test becomes a parent test. **A folder still folds and
     still comes back** — `loose` collapsed still hides `loose/orphan.md`, whose
     parent it is — so this is the *plausible* wrong implementation rather than
     an obviously broken one: what it loses is a heading taken with its parent,
     `parts` collapsed leaving `parts/ch1/deep.md` drawn under a `ch1` heading
     that is gone.

     **It is reachable by no other clause.** Every other check opens a page with
     the fold set empty, where the predicate is never consulted, so clause 6's
     own derivation of the same rows is untouched. */
  'folds-one-level': (page) => {
    const line = '      const inAFold = (path) => [...folds].some((folder) => path.startsWith(`${folder}/`))\n'
    if (page.split(line).length !== 2) die('the mutation folds-one-level found no single prefix test')
    return page.replace(line, "      const inAFold = (path) => folds.has(path.slice(0, path.lastIndexOf('/')))\n")
  },

  /* `opens` goes back to markdown alone, which is the page exactly as it stood
     before `mpdf-010` Phase 8 — the *previous* implementation rather than an
     invented one, which is the strongest shape a mutation takes.

     **The title's own kind test is deliberately left widened.** The two are
     separate terms in the page and this reverts one of them, so the clause's
     first reading fails — the row draws a `<span>` and no click reaches
     `set_edited` — while its title reading goes on passing. That is the point:
     it says the clause is anchored on the gesture and not on the sentence
     beside it, and a mutation reverting both would not tell the two apart. */
  'bib-opens-nothing': (page) => {
    const term =
      '        const opens =\n' +
      "          (entry.kind === 'markdown' || entry.kind === 'bibliography') && !entry.missing && !holding\n"
    if (page.split(term).length !== 2) die('the mutation bib-opens-nothing found no single opens term')
    return page.replace(term, "        const opens = entry.kind === 'markdown' && !entry.missing && !holding\n")
  },

  /* Headings a size the textarea's own glyphs are not. **The one thing the pane
     cannot offer a heading**, and it is measured rather than assumed:
     `font-weight: 700` drifts 0.000px in both engines over a 64-character
     monospace sample, where `font-size: 14px` drifts 77.063 in Chromium and
     79.125 in WebKit. The ink then wraps where the textarea does not and stands
     taller than it.

     **A declaration added rather than a value changed**, so the rule keeps its
     colour and its weight and only the forbidden property is what differs. */
  'ink-bigger-headings': (page) => {
    const rule = '      #mirror .head {\n'
    if (page.split(rule).length !== 2) die('the mutation ink-bigger-headings found no single heading ink rule')
    return page.replace(rule, `${rule}        font-size: 15px;\n`)
  },

  /* The gutter fills while it is still hidden — `regutter`'s own gate dropped,
     which is the one seam the two memo pairs exist to keep apart.

     **It falsifies from the gutter's side, and both other shapes were tried and
     fail.** Restoring the single memo fails shipped clause 15's `relined`;
     giving `remirror` the pre-phase `if (lines.hidden) return` empties `#mirror`
     in the default state, which is where clause 19 reads it, so it fails 19 as
     well. This one leaves `#mirror` alone and fails only clause 20's "`#lines`
     is `hidden` and **empty**" half — `#lines[hidden] { display: none }` means a
     filled-but-hidden gutter still takes no width, so no geometry clause moves. */
  'ink-lines-gated': (page) => {
    const gate = '      function regutter() {\n        if (!shown) return\n'
    if (page.split(gate).length !== 2) die('the mutation ink-lines-gated found no single gutter gate')
    return page.replace(gate, '      function regutter() {\n')
  },

  /* A marker anywhere on a line rather than the whole of its own.

     **It relaxes both terms of the predicate, and that is not belt-and-braces**:
     the fixture's inline `[another file](other.md)` is refused by the anchors
     *and* by the empty-text requirement, so a mutation dropping only the anchors
     would change nothing and report NOT ISOLATED for failing no clause at all.

     `includeIn` derives the destination's offset from where the pattern matched
     rather than writing it down, which is what lets an unanchored pattern answer
     correctly here instead of throwing. */
  'ink-include-anywhere': (page) => {
    const anchored = String.raw`const INCLUDE = /^\[\]\(([^()\s"]+)\)$/`
    if (page.split(anchored).length !== 2) die('the mutation ink-include-anywhere found no single include pattern')
    return page.replace(anchored, String.raw`const INCLUDE = /\[[^\]]*\]\(([^()\s"]+)\)/`)
  },

  /* Every row wears the band. **The element form of the `no-repeat` bug Phase 8
     records costing a build**: that gradient was sized to one measured row and a
     background repeats by default, so without `no-repeat` the band tiled down
     the pane and every line wore one.

     **It tiles the add and leaves `unmark()` alone**, and the whole isolation
     rests on that. The clear is still one element — the caret's own row, which
     is the row the re-keyed clause 15 reads after the hide — so 15 goes on
     passing while clause 22's "on one row" fails. A mutation that broke the
     clear as well would fail both and tell the two apart from neither. */
  /* A cross-reference falls back to the link branch — **the defect `mpdf-003`
     Phase 24 exists to fix, made into the thing that fails a clause**. Before
     that phase `[](#fig:pipeline)` drew with its destination at `link`, the ink a
     URL gets, where the dialect records that it is the empty brackets that make a
     reference.

     **It cannot reach clause 21**: that clause reads three spans by destination
     text — `sections/text.md`, `other.md` and a typed `sections/missing.md` —
     and none of them is an anchor. */
  'ink-anchor-is-a-link': (page) => {
    const term = "              const cls = empty && target[0] === '#' ? 'ref' : 'link'\n"
    if (page.split(term).length !== 2) die('the mutation ink-anchor-is-a-link found no single cross-reference term')
    return page.replace(term, "              const cls = 'link'\n")
  },

  /* A caption anywhere on a line rather than at the start of one, so a `:` in a
     sentence opens one.

     **It cannot reach clause 23, and the caption's body is why**: that body goes
     through `inlineRuns`, so a spuriously captioned line keeps every bracket span
     it had. The footnote and link definitions also sit ahead of the caption in
     the chain, so neither `[^note]: …` nor `[ref]: url` reaches this arm. */
  'ink-captions-anywhere': (page) => {
    const term = "          if (line.startsWith(': ')) {\n"
    if (page.split(term).length !== 2) die('the mutation ink-captions-anywhere found no single caption test')
    return page.replace(term, "          if (line.includes(': ')) {\n")
  },

  /* Display math per line rather than as block state, which is the defect a
     per-line fence lexer would have in the construct where it is cheapest to
     see: the body is lexed as prose, so a line inside `$$` holding no trigger
     character falls through the fast path and draws as nothing. */
  'ink-math-per-line': (page) => {
    const term =
      '          if (math) {\n' +
      '            if (MATH.test(line)) math = false\n' +
      "            out.push(whole(line, 'quiet'))\n" +
      '            continue\n' +
      '          }\n'
    if (page.split(term).length !== 2) die('the mutation ink-math-per-line found no single math state')
    return page.replace(term, '          if (math && MATH.test(line)) math = false\n')
  },

  'ink-band-tiles': (page) => {
    const pair =
      "          lines.children[i]?.classList.add('here')\n" +
      "          mirror.children[i]?.classList.add('here')\n"
    if (page.split(pair).length !== 2) die('the mutation ink-band-tiles found no single pair of band marks')
    return page.replace(
      pair,
      "          for (const row of lines.children) row.classList.add('here')\n" +
        "          for (const row of mirror.children) row.classList.add('here')\n"
    )
  },

  /* The button beside the web line is drawn whether or not there is anything to
     press. The line itself still says what is happening, so the page reads right
     until you look at the button — which then offers a press that would allow
     sites nobody was asked about. `mpdf-003` Phase 25, clause 26. */
  'web-button-always': (page) => {
    const guard = 'fetchButton.hidden = !state.web?.action'
    if (page.split(guard).length !== 2) die('the mutation web-button-always found no single button guard')
    return page.replace(guard, 'fetchButton.hidden = false')
  },

  /* The create stops where Phase 3 left it: the file is made and the pane
     stays where it was. **The statement and nothing else is dropped** — the
     row's own call is `openInPane(entry.path)` and the definition is
     `async function openInPane(path) {`, so this text occurs once.

     **`Escape`'s hand-off to the text has no mutation**, and `mpdf-010` Phase
     10 says so: it is one statement, which clause 27 reads directly. */
  'create-stays-put': (page) => {
    const statement = '        await openInPane(path)\n'
    if (page.split(statement).length !== 2) die('the mutation create-stays-put found no single openInPane after a create')
    return page.replace(statement, '')
  },

  /* The receipt listener is gone: Rust's `autosaved` reaches a page that never
     hears it. The failure listener beside it stays, so only the first half of
     clause 32 fails. `mpdf-003` Phase 31. */
  'autosaved-unheard': (page) => {
    const line = "      listen('autosaved', (event) => sayReceipt(event.payload))\n"
    if (page.split(line).length !== 2) die('the mutation autosaved-unheard found no single autosaved listener')
    return page.replace(line, '')
  },

  /* And the other: the failure is never drawn. `mpdf-003` Phase 31. */
  'autosave-failure-unheard': (page) => {
    const line = "      listen('autosave-failed', (event) => fail(event.payload))\n"
    if (page.split(line).length !== 2) die('the mutation autosave-failure-unheard found no single failure listener')
    return page.replace(line, '')
  },

  /* A `blur` writes nothing: the handler keeps its `escaped` reset and loses
     the command. `mpdf-003` Phase 31. */
  'blur-unflushed': (page) => {
    const line = "        invoke('autosave').catch(() => {})\n"
    if (page.split(line).length !== 2) die('the mutation blur-unflushed found no single blur command')
    return page.replace(line, '')
  },

  /* **Every `true` is dropped at its one source**: the three dialogs all send
     it through `holdAutosave`, so one edit there leaves Open, Save as and
     Export each unheld, which is what clause 33 reads for each. `mpdf-003`
     Phase 31. */
  'dialog-unheld': (page) => {
    const head = '      async function holdAutosave(held) {\n        try {\n'
    if (page.split(head).length !== 2) die('the mutation dialog-unheld found no single holdAutosave')
    return page.replace(head, '      async function holdAutosave(held) {\n        if (held) return\n        try {\n')
  },

  /* The release is dropped at the same source, so a cancel, a throw and a path
     all leave autosave off for the rest of the session. `mpdf-003` Phase 31. */
  'hold-unreleased': (page) => {
    const head = '      async function holdAutosave(held) {\n        try {\n'
    if (page.split(head).length !== 2) die('the mutation hold-unreleased found no single holdAutosave')
    return page.replace(head, '      async function holdAutosave(held) {\n        if (!held) return\n        try {\n')
  }
}

/* ------------------------------------------------------------- the scratch */

const git = (args) => {
  const run = spawnSync('git', args, { cwd: REPO, maxBuffer: 1 << 28 })
  if (run.status !== 0) die(`git ${args.join(' ')} — ${run.stderr}`)
  return run.stdout
}

/** The page and the renderer beside it, from the working tree or from a named
    revision. **`--rev` is what an A/B between two revisions needs**, and it is
    the one thing this rig has historically been used for. */
const takePage = (scratch, rev) => {
  if (!rev) {
    writeFileSync(join(scratch, 'index.html'), readFileSync(join(APP, 'dist', 'index.html')))
    mkdirSync(join(scratch, 'pdfjs'), { recursive: true })
    for (const name of readdirSync(join(APP, 'dist', 'pdfjs'))) {
      writeFileSync(join(scratch, 'pdfjs', name), readFileSync(join(APP, 'dist', 'pdfjs', name)))
    }
    return readFileSync(join(scratch, 'index.html'), 'utf8')
  }

  const page = git(['show', `${rev}:app/dist/index.html`]).toString('utf8')
  writeFileSync(join(scratch, 'index.html'), page)
  mkdirSync(join(scratch, 'pdfjs'), { recursive: true })
  const listed = git(['ls-tree', '-r', '--name-only', rev, '--', 'app/dist/pdfjs'])
    .toString('utf8')
    .split('\n')
    .filter(Boolean)
  if (listed.length === 0) die(`${rev} carries no app/dist/pdfjs — the page cannot render there`)
  for (const path of listed) {
    writeFileSync(join(scratch, 'pdfjs', path.split('/').pop()), git(['show', `${rev}:${path}`]))
  }
  return page
}

/* ---------------------------------------------------------------- the copy */

const HEAD = '</head>'

export async function serve({ rev = null, doc = PANEL, port = 0, mutate = null, quiet = false } = {}) {
  if (mutate && !MUTATIONS[mutate]) die(`no such mutation: ${mutate} — ${Object.keys(MUTATIONS).join(', ')}`)

  const slug = [rev ? rev.replace(/[^\w.^~-]/g, '_') : 'tree', doc.replace(/[^\w-]/g, '_'), mutate ?? 'clean'].join('-')
  const scratch = join(SCRATCH, slug)
  rmSync(scratch, { recursive: true, force: true })
  mkdirSync(scratch, { recursive: true })

  const here = project(doc)

  /* **`-o` into the scratch directory, and the flag is not optional.**
     `md2pdf` writes beside its input by default and `.gitignore` covers PDFs
     under `/tests/fixtures/samples/` and nowhere else, so a compile without it
     leaves an untracked PDF in `tests/fixtures/` and fails the gate's own
     "`git status` is clean".

     **The binary comes off `PATH`, not out of this workspace**, and that is the
     one wire `mpdf-011` Phase 1 had to move rather than carry. This was
     `cargo run -p md2pdf-cli`, which reaches workspace *members* only; the
     engine left with that split and `app` is now this workspace's one member,
     so the old spelling would die at the message below before a single clause
     ran. The install line is at the head of this file and in the README. */
  const pdf = join(scratch, 'document.pdf')
  const compile = spawnSync(
    'md2pdf',
    [here.document, '-o', pdf],
    { cwd: REPO, stdio: quiet ? ['ignore', 'ignore', 'pipe'] : 'inherit' }
  )
  if (compile.status !== 0) {
    die(
      `the CLI would not compile ${here.document}\n` +
        `${compile.error?.code === 'ENOENT' ? `no \`md2pdf\` on PATH — ${INSTALL}\n` : ''}` +
        `${compile.stderr ?? ''}`
    )
  }

  let page = takePage(scratch, rev)
  if (mutate) page = MUTATIONS[mutate](page)

  /* **Into `<head>`, and the position is load-bearing.** The page reads
     `window['__TAURI__']` at module top level, so the stub must run first — and
     a `<script>` injected into `<body>` would sit between `</main>` and the
     module script, changing the very element order the first check asserts.

     The config is a classic inline script and so runs at parse time; the stub is
     a module and so runs after parsing but before the page's own module, module
     scripts executing in document order. */
  if (page.split(HEAD).length !== 2) die('the page does not hold exactly one </head>')
  /* **The project's figures, copied in so a figure can actually be drawn.**
     `asset_bytes` used to be refused outright — the stub's own comment said
     nothing in the checks clicked an image row, which stopped being true — and
     a refusal reaches the surface through `saySoInstead`, so every image row
     landed on a sentence and the drawn-figure path was unreachable. A clause
     about a figure on screen has to be able to get one there.

     **Copied rather than served from the tree**, for the server's one rule:
     nothing outside the scratch directory is served, however the URL is
     spelled. The missing row is skipped for the same reason Rust would refuse
     it, and the map is what the stub refuses an unknown path against. */
  const assets = {}
  mkdirSync(join(scratch, 'assets'), { recursive: true })
  for (const entry of here.entries) {
    if (entry.kind !== 'image' || entry.missing) continue
    const from = join(here.root, entry.path)
    if (!existsSync(from)) continue
    const to = join(scratch, 'assets', entry.path)
    mkdirSync(dirname(to), { recursive: true })
    writeFileSync(to, readFileSync(from))
    assets[entry.path] = `assets/${entry.path}`
  }

  const config = {
    entries: here.entries,
    main: here.main,
    pdf: 'document.pdf',
    assets,
    text: readFileSync(here.document, 'utf8')
  }
  const inject =
    `    <script>window.__HARNESS_CONFIG = ${JSON.stringify(config)}</script>\n` +
    `    <script type="module" src="./stub.mjs"></script>\n  ${HEAD}`
  writeFileSync(join(scratch, 'index.html'), page.replace(HEAD, inject))
  writeFileSync(join(scratch, 'stub.mjs'), readFileSync(join(HERE, 'stub.mjs')))

  const TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.pdf': 'application/pdf',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.png': 'image/png'
  }

  const server = createServer((request, answer) => {
    const path = new URL(request.url, 'http://localhost').pathname
    const file = join(scratch, path === '/' ? 'index.html' : path.replace(/^\/+/, ''))
    // Nothing outside the scratch directory is served, however the URL is spelled.
    if (!file.startsWith(scratch) || !existsSync(file) || statSync(file).isDirectory()) {
      answer.writeHead(404).end('not here')
      return
    }
    answer.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
    answer.end(readFileSync(file))
  })

  await new Promise((ready) => server.listen(port, '127.0.0.1', ready))
  const url = `http://127.0.0.1:${server.address().port}/`
  if (!quiet) {
    console.log(`serve: ${url}`)
    console.log(`serve: ${relative(REPO, scratch)}${rev ? `  ·  ${rev}` : ''}${mutate ? `  ·  ${mutate}` : ''}`)
    console.log(`serve: ${relative(REPO, here.document)}, ${here.entries.length} entries, main ${here.main}`)
  }

  return {
    url,
    scratch,
    project: here,
    close: () => new Promise((done) => server.close(done))
  }
}

/* ----------------------------------------------------------------- the CLI */

const flag = (name, fallback = null) => {
  const at = process.argv.indexOf(`--${name}`)
  return at < 0 ? fallback : process.argv[at + 1]
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  const held = await serve({
    rev: flag('rev'),
    doc: flag('doc', PANEL),
    port: Number(flag('port', 0)),
    mutate: flag('mutate')
  })
  console.log('serve: ^C to stop')
  process.on('SIGINT', async () => {
    await held.close()
    process.exit(0)
  })
}
