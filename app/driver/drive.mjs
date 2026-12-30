/* What drives the real window — the clauses a person used to read off the glass.

     bun app/driver/drive.mjs [--falsify] [--mutate <name>]

   **A second rig, not a change to the first.** `app/harness/` stubs Rust and
   drives `app/dist/index.html` in Playwright, which is where geometry, the panel
   and the palette are checked. This drives the **shipped binary** and the real
   WKWebView — `browserName: webkit`, the engine that ships — over
   `tauri-plugin-wdio-webdriver`, an in-process W3C WebDriver server on
   `127.0.0.1:4445` that `app/Cargo.toml`'s `driven` feature is the only way to
   get. The two answer different questions and neither replaces the other: a
   claim about the page belongs to the harness, a claim about *the window* — the
   IPC, the stored file, the OS resize — belongs here.

   **Plain `fetch` and no npm client.** `@wdio/tauri-service` is the intended
   client and buys nothing this needs; the routes used are `/status`, `/session`,
   `/session/<id>/execute/sync`, `/session/<id>/execute/async` and
   `/session/<id>/window/rect`. **Both execute routes**, because `invoke` returns
   a promise and the async route is the one with a W3C completion callback to
   settle it on.

   **It launches `target/debug/letur` itself and kills it**, and not through the
   Tauri CLI: `app/Cargo.toml`'s own comment records that `cargo tauri dev`
   rewrites the crate's feature lists on every run, which would dirty the tree in
   the same file this feature was added to. **And it restores what it moved** —
   `set_appearance` writes `settings.json` in the app's Application Support
   directory and clause 6's press writes `sites.json` beside it, so this reads
   both before the launch and puts both back after the kill. A gate that left the appearance where it happened to stop is one of
   the four instrument defects `specs/desktop_app_spec.md` Phase 14 is built on.

   **Falsified before it is trusted.** `--mutate <name>` installs a deliberate
   defect into the live session and judges that **exactly** the clause that owns
   it fails; `--falsify` runs all three, one child process each. The page is compiled
   into the binary — `generate_context!` walks `frontendDist` in — so there is no
   served copy to edit the way `app/harness/serve.mjs` builds one, and a mutation
   is injected instead. **It cannot be the page's own function**: the page has one
   `<script type="module">` and `execute/sync` evaluates a classic script in the
   *global* context, which cannot rebind a module-local name. What it can reach is
   the DOM, so each mutation replaces a method or accessor on one of the two
   objects `wearAppearance` writes through — reached by property lookup at call
   time, so an own property on the instance shadows the prototype and takes.

   **It opens a document, and Phase 14's exclusion is named back rather than
   quietly reversed.** That phase wrote that every converted clause was about the
   window's own chrome, so `open_document` was out of its scope though the driver
   could call it. Clause 4's subject is a control over a pane that does not exist
   until a project is open, so that reason does not reach it: the command takes a
   plain `path: String`, and there is no dialog to drive, no capability to add and
   no change to the plugin's surface. **In place and not a copy** — nothing on the
   open path writes: `app/src/preview.rs` holds two production writers, `export`
   and `save`, and neither is reachable from an open, `projects.json` being
   `set_main`'s. And it leaves nothing behind either: the two toggles clause 4
   presses are page state, so `settings.json` and the `sites.json` beside it —
   which clause 6's press writes, and which nothing in the app can take back
   (OQ-19) — are the whole of what is restored.

   **What this does not reach.** The title bar's own pixels and the launch flash:
   W3C `Take Screenshot` is the viewport and not the OS window, and the session
   only exists after the window is up. Those stay in
   `tests/gates/mpdf-003-phase13.js`, with a person. It makes no claim about the
   seven behaviour defects `rules/desktop-panes.md` lists — the 2026-08-29 spike
   measured the real engine under a driver and got the same 0 Playwright gave.

   **One thing a run needs that a headless browser does not: the window has to be
   being rendered.** A `ResizeObserver` fires on a rendering opportunity, and a
   macOS window nothing can see gets none — clause 3 read 0 out of a flat
   four-second wait once, for that reason and not for a blind listener. It polls
   now, and it says which of the two a 0 was.                                   */

import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { homedir, tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const argv = process.argv.slice(2)
const has = (name) => argv.includes(`--${name}`)
const flag = (name, fallback = null) => {
  const at = argv.indexOf(`--${name}`)
  return at < 0 ? fallback : argv[at + 1]
}

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = resolve(HERE, '..', '..')
const BINARY = join(REPO, 'target', 'debug', 'letur')
const CONFIG = join(REPO, 'app', 'tauri.conf.json')

/* The plugin's own default, and it is not configurable from here: nothing but
   `TAURI_WEBDRIVER_PORT` moves it, and moving it would make the number in
   `rules/desktop.md` a lie. */
const PORT = 4445
const BASE = `http://127.0.0.1:${PORT}`

const APPEARANCES = ['system', 'light', 'dark']

/* The bar's two view toggles, in the order the footer carries them. */
const MARKS = ['views-files', 'views-lines']

/* The width clause 2 measures at. **An input and not a reading** — nothing below
   is keyed to it, and the driver converges on it by reading `innerWidth` back
   rather than by arithmetic, `window/rect` being physical pixels where
   `tauri.conf.json`'s `width` is logical. */
const WIDTH = 600

/* The document clause 4 opens, because a control over a pane needs the pane.
   **Opened in place**, for the reason the header gives — nothing on this path
   writes, so there is no copy to make and nothing under `tests/` for
   `.gitignore` to cover. */
const DOCUMENT = join(REPO, 'tests', 'fixtures', 'panel', 'book.md')

/* The buffer clause 5 measures. **300,527 bytes, 1,879 lines, pure ASCII** — the
   size `mpdf-003` Phase 23's budget is about, and the one document in this
   repository that is that size.

   **It is put in the pane and not opened, because it cannot be opened.**
   `tests/fixtures/` holds several masters, so `open_document` on this path
   climbs to that root, discovers one of them and puts *that* in the pane — a
   first run of this clause measured 27 rows and reported 0 ms with the footer
   naming `multi_file.md`. That is the app working: the window finds the document
   a file belongs to. It also makes this document unreachable as a document from
   here, exactly as `app/harness/checks.mjs` records it being unreachable there,
   for a different reason.

   **And nothing is lost by filling instead.** What the budget is about is what a
   300 KB *buffer* costs the pane on a keystroke; `remirror` reads `text.value`
   and knows nothing about which file it came from. The bytes reach Rust's buffer
   through `edit` the way typing does and no disk is written — `export` and `save`
   are the two writers and neither is on this path. */
const LONG = join(REPO, 'tests', 'fixtures', 'long.md')
const LONG_TEXT = readFileSync(LONG, 'utf8')
const LONG_LINES = LONG_TEXT.split('\n').length

/* The document clause 6 opens, the image it names, and the server this file
   starts to serve it.

   **Local on purpose**, `mpdf-003` Phase 25: the gate needs no internet, gives
   the same answer every run, and exercises plain `http://`, which the CLI
   accepts. **No other rig uses 4446** — this driver is on 4445 and
   `app/harness/serve.mjs` binds port 0. */
const LOCAL = join(REPO, 'tests', 'fixtures', 'web', 'local.md')
const LOCAL_ROOT = realpathSync(dirname(LOCAL))
const LOCAL_PORT = 4446
const LOCAL_IMAGE = `http://127.0.0.1:${LOCAL_PORT}/dot.png`
const DOT = join(REPO, 'tests', 'fixtures', 'dot.png')

/* `app/src/remote.rs:SETTLE`, which a URL newly named on an allowed site waits
   out before it is fetched. Mirrored rather than read: this file drives a
   binary, not the crate. */
const SETTLE = 1000

/* `project/src/engine.rs:CRASHED`, word for word, for `SETTLE`'s reason: what
   the window has to say is the whole of clause 8's claim about it. */
const CRASHED =
  'the converter crashed on this document. The fault is in the converter, not in what you wrote. ' +
  'If a page is showing, it is the last good one.'

/* The two documents known to crash the converter, `mpdf-003` Phase 34. **Escapes
   and not files**: six trailing spaces and a non-breaking space do not survive an
   editor. If the engine ever takes either, clause 8 says the sentence was never
   said, and the suite's converter with a fault of its own is what still holds. */
const CRASHING = {
  reference: '- item\n- [note]:`\n      \n',
  diagram: '```mermaid\nerDiagram\n  A ||--o{ B : has\n  A {\u00a0string name }\n```\n'
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

/* The IPC round trip and a paint, which is what `set_appearance` costs: it
   announces without compiling and the page's `refresh` guards on the revision,
   so this is not `watch.rs:DEBOUNCE` plus a compile. The figure is
   `tests/gates/mpdf-003-phase13.js`'s, measured in the window. */
const settled = () => wait(400)

/* Exit 2 is the rig, exit 1 is a clause — `app/harness/serve.mjs` and
   `app/typecheck.mjs` both spell it this way. */
const die = (why) => {
  console.error(`drive: ${why}`)
  process.exit(2)
}

/* -------------------------------------------------------------- the ledger */

let passed = 0
let failed = 0
const owned = []

const ok = (n, name, good, detail) => {
  good ? passed++ : (failed++, owned.push(n))
  console.log(`${good ? 'PASS' : 'FAIL'}  ${String(n).padStart(2)}. ${name}${detail ? '\n          ' + detail : ''}`)
}
const note = (s) => console.log(`....  ${s}`)

/* ------------------------------------------------------------- the mutants */

/* Which clause each mutation owns. A mutation that fails a second clause is a
   check measuring something it does not claim to; a mutation that fails none is a
   check that would pass on a page the scope forbids.

   Clause 1 does not assert the mark and clause 2 does not assert the attribute,
   which is the sentence that buys those two their isolation. **Neither of them
   asserts the view toggles at all**, which is what buys the third its own: one is
   the appearance value reaching Rust, the other the appearance marks at a width
   the driver set. */
const OWNS = {
  'attribute-always-set': 1,
  'third-mark': 2,
  'marks-unlit': 4
}

/* **Each mutation counts its own invocations**, which is `serve.mjs`'s rule that
   a replacement matching nothing has falsified nothing, in this rig's terms: the
   counter is a page global, reset where the mutation is installed, and one
   mutation is live per run — each `--falsify` child launches its own app. A
   counter still at zero when the run ends is the instrument broken, not a clause
   failed, so it is `die` and not `ok`. */
const MUTATIONS = {
  /* Owns clause 1. `wearAppearance`'s only `removeAttribute` is the `system`
     branch, and its only `setAttribute` for this attribute is the other one.

     **It writes a value rather than doing nothing**, and the difference is not
     cosmetic: doing nothing leaves whatever was already there, so a walk reaching
     `system` while the attribute happens to be absent — the state a launch on a
     stored `system` produces — would find clause 1's assertion holding and this
     mutation passing, with its counter incremented so the counter rule would not
     catch it either.

     **The value is a sentinel outside the appearance vocabulary.** Writing
     `"system"` is the one choice that collides with what clause 1 asserts about,
     and a permissive reading of that clause would let it through. A value no
     appearance is named by cannot be read either way.

     It fails clause 1 alone. `data-theme="mutated"` matches neither
     `:root[data-theme='dark']` nor `:root[data-theme='light']` and does match the
     media query's `:not([data-theme='light'])` — the page carries no bare
     `[data-theme]` presence selector at all — so it is palette-identical to the
     attribute being absent; and independently the mark is
     `APPEARANCE_MARK[inEffect(next)]`, which reads `matchMedia`, which no
     `data-theme` affects. Clause 2 stands on either argument alone. */
  'attribute-always-set': `
    window.__mutation = { name: 'attribute-always-set', count: 0 }
    const root = document.documentElement
    const original = Element.prototype.removeAttribute
    root.removeAttribute = function (name) {
      if (name !== 'data-theme') return original.call(this, name)
      window.__mutation.count++
      return this.setAttribute('data-theme', 'mutated')
    }
    return true
  `,

  /* Owns clause 2. An own accessor on the button shadows `Node.prototype`'s, and
     `wearAppearance` assigns `textContent` by property lookup at call time, so it
     takes.

     **It delegates to the original setter and actually puts the glyph in the
     DOM.** Clause 2 measures with `getBoundingClientRect`, and an accessor that
     lied about what it wrote would change no rendered width and falsify nothing.

     It fails clause 2's "exactly two distinct glyphs" alone: `title` and
     `aria-label` are written on their own lines from `APPEARANCE_SAYS` and are
     untouched, and clause 1 does not assert the mark. */
  'third-mark': `
    window.__mutation = { name: 'third-mark', count: 0 }
    const button = document.getElementById('theme')
    const original = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent')
    Object.defineProperty(button, 'textContent', {
      configurable: true,
      get() {
        return original.get.call(this)
      },
      set(value) {
        if (document.documentElement.hasAttribute('data-theme')) return original.set.call(this, value)
        window.__mutation.count++
        return original.set.call(this, '◐')
      }
    })
    return true
  `,

  /* Owns clause 4. **The rig's form of the harness's `marks-unlit`, and a
     different mechanism rather than a different taste.** That one replaces the
     stylesheet's mark rule in `app/harness/serve.mjs`; this page was walked into
     the binary by `generate_context!`, so there is no sheet to edit and what is
     left is the DOM — Phase 14's own mechanism at the instance level, an own
     method shadowing `Element.prototype`'s by property lookup at call time, which
     is how `showFold` and the gutter's handler both reach it.

     **It swallows the state attribute and delegates everything else.** The ink
     rule selects on `aria-expanded` for the panel's control and `aria-pressed`
     for the gutter's, so a write that never lands leaves each mark painted as it
     loaded: `#views-files` lit in both readings, `#views-lines` quiet in both.

     **`hidden` is deliberately untouched**, which is what keeps this a mark
     defect rather than a visibility one — `offerFold` writes the IDL property,
     and the reflection that sets the attribute is internal and does not come back
     through this method. So the buttons are still there to be pressed and still
     press; only the ink stops moving.

     It fails clause 4's inks alone. Clauses 1 and 2 assert the appearance, whose
     writes go to `documentElement` and to `#theme`, and clause 3 builds its own
     box out of nothing this touches. */
  'marks-unlit': `
    window.__mutation = { name: 'marks-unlit', count: 0 }
    for (const [id, state] of [['views-files', 'aria-expanded'], ['views-lines', 'aria-pressed']]) {
      const button = document.getElementById(id)
      const original = Element.prototype.setAttribute
      button.setAttribute = function (name, value) {
        if (name !== state) return original.call(this, name, value)
        window.__mutation.count++
      }
    }
    return true
  `
}

/* ------------------------------------------------------------- the endpoint */

const call = async (method, path, body) => {
  const answer = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  })
  const said = await answer.json()
  if (said.value && said.value.error) throw new Error(`${said.value.error}: ${said.value.message}`)
  return said.value
}

/** Is anything answering on the port at all? */
const answering = async () => {
  try {
    await fetch(`${BASE}/status`, { signal: AbortSignal.timeout(500) })
    return true
  } catch {
    return false
  }
}

/** A session over one window, and the two script routes it needs.

    **`execute/sync` for anything the DOM can answer at once, `execute/async` for
    anything that awaits.** Both take a *function body*, so a value wants an
    explicit `return`; the async one is handed a `done(result, error)` as its last
    argument, which is where a promise is settled. */
const session = async () => {
  const made = await call('POST', '/session', {
    capabilities: { alwaysMatch: { browserName: 'tauri' } }
  })
  const id = made.sessionId
  return {
    id,
    engine: `${made.capabilities.browserName} ${made.capabilities.browserVersion} on ${made.capabilities.platformName}`,
    setWindowRect: made.capabilities.setWindowRect === true,
    sync: (script, args = []) => call('POST', `/session/${id}/execute/sync`, { script, args }),
    async: (script, args = []) => call('POST', `/session/${id}/execute/async`, { script, args }),
    rect: () => call('GET', `/session/${id}/window/rect`),
    resize: (width) => call('POST', `/session/${id}/window/rect`, { width })
  }
}

/* ------------------------------------------------------------------ the app */

/** One of the files this app keeps in its Application Support directory. The
    identifier is read rather than written down, so a rename in
    `tauri.conf.json` moves these too instead of silently restoring nothing. */
const supportFile = (name) => {
  const identifier = JSON.parse(readFileSync(CONFIG, 'utf8')).identifier
  if (!identifier) die(`${CONFIG} names no identifier`)
  return join(homedir(), 'Library', 'Application Support', identifier, name)
}

/** Where the one thing this app remembers about its appearance lives. */
const settingsFile = () => supportFile('settings.json')

/** Where the sites each folder's author allowed images to be fetched from
    live. Clause 6 presses the button that writes it. */
const sitesFile = () => supportFile('sites.json')

/** Take the fixture's own folder out of `sites.json`, before the app is
    launched.

    **A run that was interrupted after the press would otherwise leave
    `127.0.0.1` allowed**, and clause 6's first half — nothing is fetched before
    the press — would pass on a window that had never asked. Nothing in the app
    can take consent back; `specs/desktop_app_spec.md` OQ-19 is that question. A
    file that will not parse is left alone: the app reads a malformed one as
    nothing allowed, which is the state this wants. */
const forgetTheFixtureRoot = (sites) => {
  if (!existsSync(sites)) return
  try {
    const held = JSON.parse(readFileSync(sites, 'utf8'))
    delete held[LOCAL_ROOT]
    writeFileSync(sites, JSON.stringify(held, null, 2))
  } catch {
    /* Malformed is nothing allowed. */
  }
}

/** The one server in this rig: `tests/fixtures/dot.png` over the loopback, and
    a count of what it was asked for. */
const imageServer = async () => {
  const bytes = readFileSync(DOT)
  let served = 0
  const server = createServer((request, response) => {
    served++
    if (request.url === '/dot.png') {
      response.writeHead(200, { 'Content-Type': 'image/png', 'Content-Length': bytes.length })
      response.end(bytes)
    } else {
      response.writeHead(404)
      response.end()
    }
  })
  await new Promise((settled, failed) => {
    server.once('error', failed)
    server.listen(LOCAL_PORT, '127.0.0.1', settled)
  })
  return {
    served: () => served,
    close: () => new Promise((closed) => server.close(closed))
  }
}

/** The app, up and answering. Preflight first, because both failures below are
    silent otherwise: a plain build opens no port at all, and a stranger already
    on 4445 would be driven instead of this one. */
const launch = async () => {
  if (!existsSync(BINARY)) die(`no ${BINARY} — run: cargo build -p letur --features driven`)

  /* A sibling `--falsify` child may still be letting go of the port, so this
     waits before it complains. */
  for (let i = 0; i < 6 && (await answering()); i++) await wait(500)
  if (await answering()) die(`something is already answering on ${PORT} — quit it, or this drives the wrong window`)

  /* **The proxies are cleared, and the loopback exempted.** `ureq` honours
     `ALL_PROXY`, `HTTPS_PROXY` and `HTTP_PROXY` with no exemption of its own, so
     a machine that names one would send clause 6's fetch through it and the
     server here would count nothing. */
  const env = { ...process.env, NO_PROXY: '127.0.0.1' }
  for (const named of ['HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY']) {
    delete env[named]
    delete env[named.toLowerCase()]
  }

  const app = spawn(BINARY, [], { stdio: ['ignore', 'pipe', 'pipe'], env })
  const log = []
  app.stdout.on('data', (d) => log.push(String(d)))
  app.stderr.on('data', (d) => log.push(String(d)))

  /* **`ready` and not a 200.** The server answers as soon as it is up and reports
     `ready: false` until a webview window exists, so a session created on the
     status code alone races the window into being. */
  for (let i = 0; i < 60; i++) {
    try {
      const said = await (await fetch(`${BASE}/status`, { signal: AbortSignal.timeout(1000) })).json()
      if (said.value?.ready) {
        return { app, log }
      }
    } catch {
      /* Not up yet. The loop is the timeout. */
    }
    await wait(500)
  }

  app.kill('SIGKILL')
  die(`nothing became ready on ${PORT} in 30s — is this a --features driven build?\n${log.join('').slice(-2000)}`)
}

/* -------------------------------------------------------------- the reading */

/** Everything the bar can be read for, in one round trip.

    **Every field is copied out by name.** The server serializes own enumerable
    properties, and a `DOMRect`'s are all on its prototype — returned whole it
    comes back as an empty object. */
const BAR = `
  const button = document.getElementById('theme')
  const brand = document.getElementById('brand')
  const mark = button.getBoundingClientRect()
  const name = brand.getBoundingClientRect()
  return {
    mark: button.textContent,
    title: button.title,
    label: button.getAttribute('aria-label'),
    attribute: document.documentElement.getAttribute('data-theme'),
    width: mark.width,
    brandLeft: name.left,
    innerWidth: window.innerWidth,
    ratio: window.devicePixelRatio
  }
`

const ASK_STATUS = `
  const done = arguments[arguments.length - 1]
  window['__TAURI__'].core.invoke('status').then(
    (state) => done(state.appearance),
    (problem) => done(null, String(problem))
  )
`

const SET_APPEARANCE = `
  const done = arguments[arguments.length - 1]
  window['__TAURI__'].core.invoke('set_appearance', { appearance: arguments[0] }).then(
    () => done(true),
    (problem) => done(null, String(problem))
  )
`

/** Everything clause 4 reads, in one round trip, and every field copied out by
    name for `BAR`'s reason.

    **The marks are measured against what they declare**, the `width` and `height`
    attributes on each `svg`, so there is no metric literal here any more than in
    clause 2 — the page moving to a 14px mark would move both sides of the
    comparison, which is right: the claim is that the engine that ships draws them
    at the size they ask for.

    **`:hover` is read beside the ink and is not commentary.** A mark carries no
    text, so its only visible difference between on and off is that colour, and
    `#views button:hover` paints it with the ink `on` uses. In a real window the
    pointer is wherever the person left it, which the harness answers by moving it
    to 0,0 and this rig cannot: it reports, and the clause refuses to read.

    **The footer's declared height comes off the stylesheet, not off
    `getComputedStyle`.** That one resolves to the *used* height, so it grows with
    the content and an equality against it would hold however tall the bar got.
    The rule's own `height` is what Phase 11 wrote, and the border is beside it
    because the page sets no global `box-sizing`, so the 1px rule is outside the
    box. */
const VIEWS = `
  const seen = {}
  for (const id of ['views-files', 'views-lines']) {
    const button = document.getElementById(id)
    const svg = button.querySelector('svg')
    const box = svg.getBoundingClientRect()
    seen[id] = {
      shown: !button.hidden,
      hovered: button.matches(':hover'),
      ink: getComputedStyle(button).color,
      width: box.width,
      height: box.height,
      saysWide: Number(svg.getAttribute('width')),
      saysHigh: Number(svg.getAttribute('height'))
    }
  }

  const footer = document.querySelector('footer')
  let declared = null
  for (const sheet of document.styleSheets) {
    for (const rule of sheet.cssRules) {
      if (rule.selectorText === 'footer' && rule.style.height) declared = parseFloat(rule.style.height)
    }
  }

  return {
    marks: seen,
    footer: {
      height: footer.getBoundingClientRect().height,
      declared,
      border: parseFloat(getComputedStyle(footer).borderTopWidth)
    }
  }
`

const OPEN_DOCUMENT = `
  const done = arguments[arguments.length - 1]
  window['__TAURI__'].core.invoke('open_document', { path: arguments[0] }).then(
    () => done(true),
    (problem) => done(null, String(problem))
  )
`

const PRESS = `
  document.getElementById(arguments[0]).click()
  return true
`

/* What clauses 6 and 8 read: the status Rust answers, and what the page drew from it.
   **Both**, because the claim spans the two: Rust words the line and the page
   places it, and a clause that read only one could not tell a window that says
   nothing from one that was told nothing.

   **`Status::error` is carried back as `refused`**, and the rename is not
   cosmetic: `call` reads `value.error` as the WebDriver protocol's own failure,
   so a status carrying `core`'s refusal would be thrown as if the script had
   broken. */
const ASK_WEB = `
  const done = arguments[arguments.length - 1]
  window['__TAURI__'].core.invoke('status').then(
    (state) => {
      const line = document.getElementById('web')
      const button = document.getElementById('fetch')
      const error = document.getElementById('error')
      done({
        state: state.state,
        refused: state.error,
        web: state.web,
        shown: !line.hidden,
        sentence: document.getElementById('web-text').textContent,
        label: button.hidden ? null : button.textContent,
        refusal: error.hidden ? null : error.textContent
      })
    },
    (problem) => done(null, String(problem))
  )
`

/* Put a buffer in the pane the way typing puts one there: `edit` reaches Rust and
   the page's own `input` listener runs `relines`, so what follows is measured on
   the path a keystroke takes rather than on a function called out of context. */
const INK_FILL = String.raw`
  const text = document.getElementById('text')
  text.value = arguments[0]
  text.dispatchEvent(new Event('input', { bubbles: true }))
  return true
`

/* Whether the ink has caught up with the buffer. **A row count against a line
   count and not "more than none"**: the pass still showing the last document has
   rows too, and a wait that took them would measure the wrong file. */
const INK_ROWS = String.raw`
  const text = document.getElementById('text')
  return {
    rows: document.getElementById('mirror').children.length,
    lines: text.value.split('\n').length,
    foot: (document.getElementById('edited').textContent || '').trim()
  }
`

/* Clause 19's reading, taken once in the engine that ships. **Every field copied
   out by name**, this file's rule: a `DOMRect` returned whole serializes empty,
   and the same caution is cheap here.

   **No padding term**, and subtracting one would fail correct code by 24px:
   `#mirror` carries `#text`'s own `padding: 12px 14px` over the same content
   width, so the two `scrollHeight`s are directly comparable. **The wrap is
   read rather than assumed** — the equality holds at any width, so a row taller
   than the shortest is what says the fixture wrapped and the reading means
   something. */
const INK_HEIGHT = String.raw`
  const text = document.getElementById('text')
  const mirror = document.getElementById('mirror')
  const heights = Array.prototype.map.call(mirror.children, function (row) { return row.offsetHeight })
  return {
    ink: mirror.scrollHeight,
    pane: text.scrollHeight,
    rows: mirror.children.length,
    lines: text.value.split('\n').length,
    width: Math.round(text.clientWidth),
    wrapped: Math.max.apply(null, heights) > Math.min.apply(null, heights)
  }
`

/* Twenty keystrokes at the end of the buffer, and what each cost `remirror`.

   **A real `input` event and not a call**: `setRangeText` moves the value the way
   typing does and the page's own listener is what runs `relines`, so what is
   measured is the path a keystroke takes rather than a function called out of
   context. One synchronous script, so nothing preempts a write and its read.

   **`window.__pane.mirrorMs` is a scalar overwritten per pass**, which is why it
   is read inside the loop and not once after it, and why the page writes it only
   where the pass rebuilt — a memo hit would otherwise report a stale figure as a
   fresh one. */
const INK_COST = String.raw`
  const text = document.getElementById('text')
  text.focus()
  const seen = []
  for (let i = 0; i < 20; i++) {
    const at = text.value.length
    text.setRangeText('x', at, at, 'end')
    text.dispatchEvent(new Event('input', { bubbles: true }))
    seen.push(window.__pane.mirrorMs)
  }
  return seen
`

/** Ask Rust for an appearance, wait for Rust to say it has it, let the page
    place it, and read the bar. The wait is on `status` rather than on the DOM
    deliberately: the DOM is what the clauses judge, so waiting on it would be
    waiting for the answer. */
const wear = async (held, appearance) => {
  await held.async(SET_APPEARANCE, [appearance])

  let said = null
  for (let i = 0; i < 15; i++) {
    said = await held.async(ASK_STATUS)
    if (said === appearance) break
    await wait(200)
  }
  await settled()

  return { appearance, said, ...(await held.sync(BAR)) }
}

const walk = async (held) => {
  const seen = []
  for (const appearance of APPEARANCES) seen.push(await wear(held, appearance))
  return seen
}

/* ------------------------------------------------------------- the clauses */

/* 1. **The value reaches Rust and the page places it.** All three appearances
      through the real command over the real bridge.

      `data-theme` is spelled **absent for `system`, equal to the appearance
      otherwise** — that way round and not as "the value or absent", which is
      permissive enough for a mutation writing `data-theme="system"` to satisfy.

      **It does not assert the mark**, which is clause 2's. Two clauses asserting
      one reading is two clauses that cannot be told apart by a mutation. */
const valueReachesRustAndThePagePlacesIt = async (held) => {
  const seen = await walk(held)

  for (const state of seen) {
    note(
      `${state.appearance}: status says ${JSON.stringify(state.said)}, ` +
        `attribute ${JSON.stringify(state.attribute)}, ` +
        `title ${JSON.stringify(state.title)}, label ${JSON.stringify(state.label)}`
    )
  }

  const moved = seen.every((s) => s.said === s.appearance)
  const misplaced = seen.filter(
    (s) =>
      s.attribute !== (s.appearance === 'system' ? null : s.appearance) ||
      s.title !== s.label ||
      !/appearance/i.test(s.label || '')
  )

  ok(
    1,
    'the value reaches Rust and the page places it, in all three appearances',
    moved && misplaced.length === 0,
    `values ${moved ? 'moved' : 'DID NOT MOVE'}` +
      (misplaced.length
        ? `; MISPLACED: ${misplaced
            .map(
              (s) =>
                `${s.appearance} had attribute ${JSON.stringify(s.attribute)} ` +
                `wanted ${s.appearance === 'system' ? 'none' : JSON.stringify(s.appearance)}, ` +
                `title ${JSON.stringify(s.title)} label ${JSON.stringify(s.label)}`
            )
            .join(' | ')}`
        : '; every attribute and label as spelled')
  )
}

/* 2. **The marks, measured at a width the driver set.** `tests/gates/mpdf-003-phase13.js`'s
      clause 2, moved whole — the two glyphs agreeing with each other and the
      brand not moving as they swap, with no metric literal anywhere.

      **The resize is part of the clause and not a setup step.** Moving the window
      is the reason this is a driver rather than a script: the page cannot do it,
      `core:default` granting the window's getters and no setter. A rig that
      shipped `setWindowRect` structurally present and never exercised would be
      claiming the thing it did not check, so the conjunction below carries it. */
const marksAtAWidthTheDriverSet = async (held) => {
  if (!held.setWindowRect) die('the session does not offer setWindowRect — this rig has nothing to stand on')

  /* **Converged by reading back, not by arithmetic.** `window/rect` is physical
     pixels where `tauri.conf.json`'s `width` is logical, and the window's own
     chrome is in between; 700 physical gave `innerWidth` 350 at a
     `devicePixelRatio` of 2 when this was measured. */
  let inner = await held.sync('return window.innerWidth')
  for (let i = 0; i < 12 && inner !== WIDTH; i++) {
    const ratio = await held.sync('return window.devicePixelRatio')
    const rect = await held.rect()
    await held.resize(Math.round(rect.width + (WIDTH - inner) * ratio))
    await wait(400)
    inner = await held.sync('return window.innerWidth')
  }
  note(`the driver moved the window to an innerWidth of ${inner}, asked for ${WIDTH}`)

  const seen = await walk(held)

  const widths = seen.map((s) => s.width)
  const spread = Math.max(...widths) - Math.min(...widths)
  const marks = new Set(seen.map((s) => s.mark))
  const brands = new Set(seen.map((s) => s.brandLeft.toFixed(2)))
  const drawn = widths.every((w) => w > 4 && w < 20)
  const sized = inner === WIDTH

  ok(
    2,
    'the marks are alike at a width the driver set, and the brand does not move as they swap',
    sized && spread < 1 && brands.size === 1 && drawn && marks.size === 2,
    `${sized ? 'sized' : 'NOT SIZED'} to ${inner}; ` +
      `widths ${widths.map((w) => w.toFixed(2)).join(' / ')} — spread ${spread.toFixed(2)}px; ` +
      `${marks.size} distinct marks ${JSON.stringify([...marks])}; brand at ${[...brands].join(', ')}`
  )
}

/* 3. **The instrument can see what it reports the absence of.** A deliberate
      `ResizeObserver` loop — a callback that resizes the box it observes — must
      be caught. The 2026-08-29 spike is why this is a clause and not a habit: its
      0 meant nothing until 242 caught errors made it a measurement.

      **It tears itself down, which is what lets a clause follow it.** The loop
      is self-perpetuating by construction, and one left firing would sit under
      every measurement taken after it — so the observer is disconnected, the box
      removed and the listener taken off before this returns. Clause 4 runs after
      it for a reason of its own: it opens a document, and the panel and text pane
      that appear are not what clauses 1 and 2 were written against. */
const theInstrumentSeesALoop = async (held) => {
  await held.sync(`
    window.__loop = { errors: 0, callbacks: 0, spoken: [] }
    window.__loopHeard = (e) => {
      const what = String(e.message || e.error || '')
      if (!what.includes('ResizeObserver')) return
      window.__loop.errors++
      if (window.__loop.spoken.length < 3) window.__loop.spoken.push(what.slice(0, 120))
    }
    addEventListener('error', window.__loopHeard)

    const box = document.createElement('div')
    box.style.cssText = 'position:fixed;left:-9999px;top:0;width:10px;height:10px'
    document.body.appendChild(box)
    window.__loopRo = new ResizeObserver(() => {
      window.__loop.callbacks++
      if (window.__loop.callbacks < 400) box.style.width = 10 + (window.__loop.callbacks % 50) + 'px'
    })
    window.__loopRo.observe(box)
    window.__loopBox = box
    return true
  `)

  /* **Polled to a ceiling rather than waited out flat**, and the callback count
     is read beside the errors. A `ResizeObserver` fires on a rendering
     opportunity, and the loop wants a few hundred of them; a flat wait reports 0
     for "the window was not being rendered" and for "the listener is blind" in
     the same words, which is exactly the ambiguity this clause exists to remove. */
  let heard = { errors: 0, callbacks: 0, spoken: [] }
  for (let i = 0; i < 40; i++) {
    await wait(500)
    heard = await held.sync('return window.__loop')
    if (heard.errors > 0) break
  }

  await held.sync(`
    window.__loopRo.disconnect()
    window.__loopBox.remove()
    removeEventListener('error', window.__loopHeard)
    return true
  `)

  ok(
    3,
    'the instrument catches a ResizeObserver loop it made itself',
    heard.errors > 0,
    `${heard.errors} caught in ${heard.callbacks} observer callbacks` +
      (heard.spoken.length ? ` — ${heard.spoken.join(' | ')}` : '') +
      (heard.errors > 0
        ? ''
        : heard.callbacks === 0
          ? '; the observer never ran at all, so the window was not being rendered — ' +
            'bring it to the front and run this again'
          : '; the loop ran and the listener heard nothing, so a 0 from this rig would mean nothing')
  )
}

/* 4. **The view marks in the engine that ships.** Two drawn marks, each 12px,
      each lit when its pane is shown and quiet when it is not — and a drawn mark
      is exactly the thing neither Playwright engine can answer for, which is
      OQ-12's precedent: the shipping engine is asked about a mark, and the
      machine that already drives it is what asks.

      **The document is part of the clause and not a setup step.** `#views-files`
      ships `hidden` and `parts` keeps it hidden while the state is `empty`, so
      with nothing open its rect is 0x0 and it cannot be pressed into a second
      ink. The clause as first drafted would have failed on correct code.

      **The footer's height rides here rather than in a clause of its own.** It is
      the whole of what this bar costs `main`, and the two things this phase put in
      it — a 12px mark and a `select` — are exactly what would spend it. */
const marksInTheEngineThatShips = async (held) => {
  const opened = await held.async(OPEN_DOCUMENT, [DOCUMENT])
  if (opened !== true) throw new Error(`open_document refused ${DOCUMENT}: ${opened}`)

  /* Waited on the control rather than on a timer: the status crosses the bridge,
     `report` places it and `parts` decides whether there is a panel to fold. */
  let shown = false
  for (let i = 0; i < 25 && !shown; i++) {
    shown = await held.sync(`return !document.getElementById('views-files').hidden`)
    if (!shown) await wait(200)
  }
  if (!shown) throw new Error(`${DOCUMENT} is open and #views-files is still hidden — there is nothing to press`)
  note(`the driver opened ${DOCUMENT.replace(`${REPO}/`, '')}, and the bar offers the fold`)

  /* Each toggle pressed once, and read on both sides of its own press. Nothing
     here presses the header's copies — that the two agree is the harness's
     clause, and a second reading of it would be a second clause no mutation
     could tell apart from this one. */
  const readings = [{ when: 'opened', ...(await held.sync(VIEWS)) }]
  for (const id of MARKS) {
    await held.sync(PRESS, [id])
    await settled()
    readings.push({ when: `after ${id}`, ...(await held.sync(VIEWS)) })
  }

  /* **The pointer is the vacuity control, and it is an instrument failure rather
     than a failed clause.** Thrown and not `die`d, so the `finally` below still
     puts `settings.json` back. */
  const hovered = readings.flatMap((r) => MARKS.filter((id) => r.marks[id].hovered).map((id) => `${id} ${r.when}`))
  if (hovered.length) {
    throw new Error(
      `the pointer is over ${hovered.join(', ')} — :hover paints a mark with the ink 'on' uses, ` +
        'so the inks below would read alike whatever the toggles did. Move it off the window and run again'
    )
  }

  const bar = readings[readings.length - 1].footer
  if (bar.declared === null) throw new Error('no `footer` rule declares a height — the reading this clause takes is not in the sheet')

  const off = (a, b) => Math.abs(a - b) > 0.5

  /* Each mark's two inks: as the document opened, and after its own press. */
  const inks = (id) => new Set([readings[0].marks[id].ink, readings[MARKS.indexOf(id) + 1].marks[id].ink])
  const lit = MARKS.every((id) => inks(id).size === 2)
  const sized = readings.every((r) =>
    MARKS.every((id) => !off(r.marks[id].width, r.marks[id].saysWide) && !off(r.marks[id].height, r.marks[id].saysHigh))
  )
  const kept = readings.every((r) => !off(r.footer.height, r.footer.declared + r.footer.border))

  for (const r of readings)
    note(
      `${r.when}: ` +
        MARKS.map((id) => `${id} ${r.marks[id].width}x${r.marks[id].height} ${r.marks[id].ink}`).join(', ') +
        `; the bar ${r.footer.height}`
    )

  ok(
    4,
    'the two marks are drawn at the size they declare, each in two inks, and the bar is the height it declares',
    lit && sized && kept,
    `${sized ? 'both marks at their declared' : 'MISDRAWN'} ` +
      `${readings[0].marks[MARKS[0]].saysWide}x${readings[0].marks[MARKS[0]].saysHigh}; ` +
      MARKS.map((id) => `${id} ${[...inks(id)].join(' / ')}`).join(', ') +
      `; the bar ${kept ? 'kept' : 'DID NOT KEEP'} ${bar.declared} plus its ${bar.border} rule, read ${bar.height}`
  )
}

/* 5. **The ink wraps where the textarea wraps, in the engine that ships, and a
      keystroke rebuilds it inside a frame.** `mpdf-003` Phase 23 laid the ink
      over `#text`'s own box in one element, and `rules/desktop-panes.md` records
      that **a claim about how the shipping engine *renders* is this rig's** —
      `app/harness/checks.mjs` says in its own header that at narrow widths its
      WebKit agrees with its Chromium and not with the window, which is exactly
      the disagreement a wrap could hide. Clause 19 makes the same comparison
      there; this makes it once here.

      **And the budget rides it rather than being a clause of its own**, the
      document being open by then. Phase 22's whole subject was what a keystroke
      waits on, and Phase 23 put a whole-buffer rebuild on that path — measured at
      36.2 ms in Chromium and 26 in WebKit before three readings came off it, and
      gated at 8.

      **`window.__pane.mirrorMs` is how a classic script reaches a module-local
      function.** `execute/sync` evaluates in the global context, so the page
      publishes the figure on the surface `rules/desktop-geometry.md` already
      calls the one the pane publishes for its own gate. It is a scalar
      overwritten per pass, so it is read after each keystroke rather than once at
      the end, and it is written only where the pass rebuilt.

      **It runs last, and opens a document of its own.** `long.md` is 300,527
      bytes — the one document in this repository at the size the budget is about
      — and it is neither `DOCUMENT` nor a document clauses 1 to 4 were written
      against. It types twenty characters into a buffer Rust holds and no disk
      sees: `edit` sets that buffer and nothing else, `export` and `save` are the
      two writers and neither is on this path, and the run kills the app. */
const theInkWrapsWhereTheTextareaDoes = async (held, scratch) => {
  /* **A scratch document is opened first, and since Phase 31 that is not
     optional.** This clause types 300 KB into the pane, and the pane's file is
     now written after a pause and before the next open: left on
     `tests/fixtures/panel/book.md` it would have rewritten a tracked fixture
     and dirtied the tree. The measurement is of a buffer and knows nothing of
     which file holds it, so it loses nothing. */
  const opened = await held.async(OPEN_DOCUMENT, [scratch.long])
  if (opened !== true) throw new Error(`open_document refused ${scratch.long}: ${opened}`)

  await held.sync(INK_FILL, [LONG_TEXT])

  /* Waited on the ink rather than on a timer, and **against the line count that
     buffer really has**: the document clause 4 left open satisfies "the rows
     equal the lines" on the first poll, which is how the first run of this clause
     measured the wrong file. */
  const caught = (r) => r.lines === LONG_LINES && r.rows === r.lines
  let built = { rows: 0, lines: -1 }
  for (let i = 0; i < 40 && !caught(built); i++) {
    built = await held.sync(INK_ROWS)
    if (!caught(built)) await wait(250)
  }
  if (!caught(built)) {
    throw new Error(
      `the pane was given ${LONG_LINES} lines and holds ${built.lines}, ` +
        `the ink ${built.rows} rows; the foot names ${JSON.stringify(built.foot)}`
    )
  }
  note(`the pane holds ${LONG.replace(`${REPO}/`, '')}'s ${built.lines} lines, and the ink ${built.rows} rows`)

  /* The height first, because the timing appends to the buffer. */
  const laid = await held.sync(INK_HEIGHT)
  const cost = await held.sync(INK_COST)

  const sorted = [...cost].sort((a, b) => a - b)
  const median = (sorted[9] + sorted[10]) / 2

  const agrees = Math.abs(laid.ink - laid.pane) <= 1
  const whole = laid.rows === laid.lines
  const inside = median < 8

  note(`the ink ${laid.ink} against the pane's ${laid.pane}, ${laid.rows} rows for ${laid.lines} lines`)
  note(`the fixture ${laid.wrapped ? 'wraps' : 'DOES NOT WRAP'} at ${laid.width}px of pane`)
  note(`remirror over twenty keystrokes: ${sorted[0]} min, ${median} median, ${sorted[19]} max`)

  ok(
    5,
    'the ink lays out to the pane in the engine that ships, and a keystroke rebuilds it inside a frame',
    agrees && whole && laid.wrapped && inside,
    [
      agrees ? null : `the ink stands ${laid.ink} against the pane's ${laid.pane}`,
      whole ? null : `${laid.rows} rows for ${laid.lines} lines`,
      laid.wrapped ? null : 'no row is taller than the shortest, so nothing wrapped and the reading is vacuous',
      inside ? null : `remirror's median is ${median} ms against the 8 ms this phase is gated at — see OQ-15`
    ]
      .filter(Boolean)
      .join('; ') || `both ${laid.ink} over ${laid.rows} wrapped rows, and remirror at ${median} ms`
  )
}


/* 7. **The buffer reaches the disk without a save, in the binary that ships.**
      `mpdf-003` Phase 31. The suite proves `Preview::autosave` and
      `Session`'s timer in Rust and the page's three listeners and two holds in
      Playwright; neither can show that the **real window's `input` event, the
      real IPC and the real 1500 ms timer** end in bytes on a disk. This types,
      waits past the interval, and requires the file to equal the pane.

      **The file is a scratch copy**, never a fixture: a clause whose subject is
      a write must not have a tracked file for a target. **It polls the file
      and never reads the interval**, so retuning `AUTOSAVE_DEBOUNCE` (OQ-C)
      moves nothing here; the bound is generous and is a bound on wiring.
      **The file is read before the wait and must still be the original**, so a
      page that wrote at once, on the input, would not pass for a timer. */
const theBufferReachesTheDiskWithoutASave = async (held, scratch) => {
  const opened = await held.async(OPEN_DOCUMENT, [scratch.typed])
  if (opened !== true) throw new Error(`open_document refused ${scratch.typed}: ${opened}`)

  const TYPED = '# Typed, and never saved\n\nA paragraph the author did not press Cmd+S for.\n'
  const original = readFileSync(scratch.typed, 'utf8')
  await held.sync(INK_FILL, [TYPED])
  await wait(200)
  const early = readFileSync(scratch.typed, 'utf8')

  let onDisk = early
  for (let i = 0; i < 40 && onDisk !== TYPED; i++) {
    await wait(250)
    onDisk = readFileSync(scratch.typed, 'utf8')
  }
  const pane = await held.sync(`return document.getElementById('text').value`)

  note(`the file after 200 ms: ${early === original ? 'unchanged' : 'CHANGED'}; later: ${onDisk === pane ? 'equals the pane' : 'DIFFERS from the pane'}`)

  ok(
    7,
    'typing and pausing writes the pane to its file, without a save and not at once',
    early === original && pane === TYPED && onDisk === pane,
    `after 200 ms the file ${early === original ? 'was still the original' : 'had already changed'}; ` +
      `at the end it held ${JSON.stringify(onDisk.slice(0, 40))} against the pane's ${JSON.stringify(pane.slice(0, 40))}`
  )
}


/* 8. **A crash in the converter is a sentence, and the window outlives it.**
      `mpdf-003` Phase 34. The suite puts every way in through `Session`; what it
      cannot show is that the **binary** is built with a panic that unwinds, that
      the sentence crosses the real IPC into `#error`, and that the process is
      still there afterwards — which is the half an author lost.

      For each of the two documents, three ways in: typed into a good file,
      opened, and written into the open file from outside. After each, Rust
      answers the sentence and the page places it, the process is alive, and good
      text is drawn again.

      **The outside write waits for the pane's own autosave**, because over a
      dirty buffer it would rightly be a divergence and not a compile.

      **In scratch folders of its own, before clause 6**, which quits the window
      and stays last. It opens and never sets a main, so `projects.json` is not
      written. **It carries no mutation**, for clause 6's reason: its defects are
      Rust's, and the suite's own cases falsify those. */
const aCrashIsASentenceAndTheWindowOutlivesIt = async (held, scratch, alive) => {
  const good = (n) => `# Good, ${n}\n\nA page that works.\n`
  const name = 'a document that crashes the converter says so, the window lives, and good text is drawn again'
  const wrong = []
  let step = 'the start'

  const opens = async (file) => {
    const opened = await held.async(OPEN_DOCUMENT, [file])
    if (opened !== true) throw new Error(`open_document refused ${file}: ${opened}`)
  }
  const crashed = async (state) => {
    const said = await untilSaid(held, (s) => s.refused === CRASHED && (s.refusal ?? '').includes(CRASHED))
    const right = said.refused === CRASHED && (said.refusal ?? '').includes(CRASHED) && said.state === state
    if (!right) wrong.push(`${step}: wanted ${state} and the sentence, got ${JSON.stringify(said)}`)
    if (!alive()) wrong.push(`${step}: the process ended`)
    note(`${step}: ${said.state}, ${said.refused === CRASHED ? 'the sentence' : JSON.stringify(said.refused)}`)
  }
  const drawn = async () => {
    const said = await untilSaid(held, (s) => s.state === 'current' && s.refused === null)
    if (said.state !== 'current' || said.refused !== null) {
      wrong.push(`${step}, put right: got ${JSON.stringify(said)}`)
    }
  }

  try {
    for (const [document, text] of Object.entries(CRASHING)) {
      const typed = join(dirname(scratch.crash), document, 'typed', 'typed.md')
      const holds = join(dirname(scratch.crash), document, 'holds', 'holds.md')
      for (const [file, first] of [[typed, good(1)], [holds, text]]) {
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, first)
      }

      step = `the ${document}, typed`
      await opens(typed)
      await drawn()
      await held.sync(INK_FILL, [text])
      await crashed('stale')
      await held.sync(INK_FILL, [good(2)])
      await drawn()

      step = `the ${document}, opened`
      await opens(holds)
      await crashed('failed')
      await held.sync(INK_FILL, [good(3)])
      await drawn()

      step = `the ${document}, written from outside`
      for (let i = 0; i < 40 && readFileSync(holds, 'utf8') !== good(3); i++) await wait(250)
      if (readFileSync(holds, 'utf8') !== good(3)) throw new Error(`${holds} was never autosaved, so there is no clean buffer to write under`)
      writeFileSync(holds, text)
      await crashed('stale')
      writeFileSync(holds, good(4))
      await drawn()
    }
  } catch (problem) {
    if (alive()) throw problem
    wrong.push(`${step}: the process ended (${problem.message})`)
  }

  ok(8, name, wrong.length === 0, wrong.join('; ') || 'two documents, three ways in each, one process throughout')
}

/** Poll what the window says until it says this, or give up and answer what it
    last said. */
const untilSaid = async (held, done) => {
  let said = {}
  for (let i = 0; i < 40; i++) {
    said = await held.async(ASK_WEB)
    if (done(said)) return said
    await wait(250)
  }
  return said
}

/* 6. **An image on the web is fetched when the author says so, and the site is
      remembered across a launch.** `mpdf-003` Phase 25, over the shipped binary
      and the real client — which is what puts it here rather than in the suite:
      the fifteen Rust cases hand `Session::new` a fake fetch, and nothing in
      them proves that `remote::fetch` reaches a server, that the button in the
      page reaches the command, or that `sites.json` in Application Support is
      read at the next launch.

      **The server is local on purpose**: the gate needs no internet, gives the
      same answer every run, and exercises plain `http://`, which the CLI accepts
      and `NSURLSession` would not — the reason `specs/desktop_app_spec.md`
      Phase 25 records for refusing it.

      **It runs last, and it is the one clause that outlives its own window.**
      The mutation counter is read before the quit, because the page holding it
      goes with the process; `relaunch` is the run's, since the app and its log
      are the run's to kill and to print.

      **It carries no mutation**, and that is deliberate rather than an omission:
      every defect this clause could catch is Rust's, and the suite's cases 6 to
      10 falsify those. What a page-level mutation would reach here is the line
      and the button, which `app/harness/checks.mjs` clause 26 owns. */
const theSiteIsAllowedOnceAndRememberedAcrossALaunch = async (held, server, relaunch) => {
  const sites = sitesFile()
  const opened = await held.async(OPEN_DOCUMENT, [LOCAL])
  if (opened !== true) throw new Error(`open_document refused ${LOCAL}: ${opened}`)

  /* Past the settle, which is what makes "nothing is fetched" a claim about
     consent rather than about the second it takes to ask. */
  await wait(SETTLE + 1000)
  const before = await held.async(ASK_WEB)
  const asked = before.state !== 'current' &&
    before.shown &&
    before.label === 'Fetch images from the web' &&
    (before.refusal ?? '').includes(`no image fetched for '${LOCAL_IMAGE}'`)
  const quiet = server.served() === 0
  note(`before the press: ${JSON.stringify(before.sentence)} | ${JSON.stringify(before.label)} | ${server.served()} requests`)

  await held.sync(PRESS, ['fetch'])
  const drawn = await untilDrawn(held)
  const fetched =
    server.served() === 1 && drawn.state === 'current' && drawn.web === null && drawn.refused === null
  note(`the press: ${drawn.state}, ${server.served()} request(s), the line ${JSON.stringify(drawn.sentence)}`)

  let remembered = []
  try {
    remembered = JSON.parse(readFileSync(sites, 'utf8'))[LOCAL_ROOT] ?? []
  } catch {
    /* A file that will not parse remembers nothing, which the check below says. */
  }
  const kept = remembered.includes('127.0.0.1')
  note(`sites.json holds ${JSON.stringify(remembered)} under ${LOCAL_ROOT}`)

  /* The counter, then the quit, then a second window over the same file. */
  const second = await relaunch()
  const reopened = await second.async(OPEN_DOCUMENT, [LOCAL])
  if (reopened !== true) throw new Error(`open_document refused ${LOCAL} on the relaunch: ${reopened}`)
  const atOpen = server.served()
  const again = await untilDrawn(second)
  const carried = again.state === 'current' && again.web === null && server.served() === 2 && atOpen === 1
  note(`the relaunch: ${again.state} with no press, ${server.served()} requests in all`)

  ok(
    6,
    'nothing is fetched before the press, the press fetches once and draws, and the site is still allowed at the next launch',
    asked && quiet && fetched && kept && carried,
    [
      asked ? null : `before the press the window said ${JSON.stringify(before)}`,
      quiet ? null : `${server.served()} requests before the press`,
      fetched ? null : `the press left ${drawn.state} after ${server.served()} request(s): ${JSON.stringify(drawn)}`,
      kept ? null : `sites.json holds ${JSON.stringify(remembered)} under ${LOCAL_ROOT}`,
      carried
        ? null
        : `the relaunch drew ${again.state} with ${server.served()} requests in all (${atOpen} before the settle)`
    ]
      .filter(Boolean)
      .join('; ') ||
      `refused, then one request on the press, then a second window that needed none`
  )
}

/** Poll until the page is drawn, or give up and answer what it last said.
    Bounded on the settle rather than on a compile: the second window fetches a
    second after it opens, with nobody pressing anything. */
const untilDrawn = async (held) => {
  let said = {}
  for (let i = 0; i < 40; i++) {
    said = await held.async(ASK_WEB)
    if (said.state === 'current') return said
    await wait(250)
  }
  return said
}


/* ----------------------------------------------------------------- the run */

const run = async ({ mutate }) => {
  passed = 0
  failed = 0
  owned.length = 0

  if (mutate && !MUTATIONS[mutate]) die(`no such mutation: ${mutate} — ${Object.keys(MUTATIONS).join(', ')}`)

  /* **Two files are moved and both are put back.** `set_appearance` writes the
     first and clause 6's press the second, and a gate that left either where it
     happened to stop is one of the four instrument defects
     `specs/desktop_app_spec.md` Phase 14 is built on. */
  const settings = settingsFile()
  const sites = sitesFile()
  const found = {
    settings: existsSync(settings) ? readFileSync(settings) : null,
    sites: existsSync(sites) ? readFileSync(sites) : null
  }
  forgetTheFixtureRoot(sites)

  /* Where the three clauses that type put their files. **Under the system's
     temporary directory and removed in the `finally`**, and a folder each: a
     folder holding two masters would make `open_document` choose between them. */
  const scratchRoot = mkdtempSync(join(tmpdir(), 'letur-drive-'))
  const scratch = {
    long: join(scratchRoot, 'long', 'long.md'),
    typed: join(scratchRoot, 'typed', 'typed.md'),
    crash: join(scratchRoot, 'crash', 'crash.md')
  }
  for (const file of Object.values(scratch)) {
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, '# Scratch\n\nBefore anything is typed.\n')
  }

  const server = await imageServer()
  let { app, log } = await launch()
  let fired = null
  /* **Kept and rethrown after the `finally`, never `process.exit`ed inside the
     `try`.** An exit there terminates the process before the block below runs,
     and the block below is what puts the author's appearance back. */
  let broke = null

  try {
    const driven = await session()
    console.log(`\n${driven.engine} | ${BINARY.replace(`${REPO}/`, '')}${mutate ? ` | MUTATED ${mutate}` : ''}\n`)

    if (mutate) {
      await driven.sync(MUTATIONS[mutate])
      note(`${mutate} installed, and it owns clause ${OWNS[mutate]}`)
    }

    await valueReachesRustAndThePagePlacesIt(driven)
    await marksAtAWidthTheDriverSet(driven)
    await theInstrumentSeesALoop(driven)
    await marksInTheEngineThatShips(driven)
    /* These three open scratch documents and type into them, and the four above
       were written against neither. Each says why it is not on a fixture. */
    await theInkWrapsWhereTheTextareaDoes(driven, scratch)
    await theBufferReachesTheDiskWithoutASave(driven, scratch)
    await aCrashIsASentenceAndTheWindowOutlivesIt(
      driven,
      scratch,
      () => app.exitCode === null && app.signalCode === null
    )

    /* **Last, and it quits this window in the middle of itself.** The mutation
       counter is read here, before the process holding it is gone. */
    await theSiteIsAllowedOnceAndRememberedAcrossALaunch(driven, server, async () => {
      if (mutate) fired = (await driven.sync('return window.__mutation')).count
      app.kill('SIGKILL')
      await wait(500)
      ;({ app, log } = await launch())
      return await session()
    })
  } catch (problem) {
    broke = problem
  } finally {
    app.kill('SIGKILL')
    await server.close()
    rmSync(scratchRoot, { recursive: true, force: true })
    /* The port is the next child's preflight, so it is let go of before this
       process is. */
    await wait(500)

    for (const [file, kept] of [
      [settings, found.settings],
      [sites, found.sites]
    ]) {
      if (kept === null) rmSync(file, { force: true })
      else writeFileSync(file, kept)
    }
  }

  if (broke) {
    console.error(log.join('').slice(-2000))
    die(broke.message)
  }

  const back = existsSync(settings) ? JSON.parse(readFileSync(settings, 'utf8')).appearance : null
  note(`settings.json is back at ${JSON.stringify(back)}, where the run found it`)
  note(`sites.json is back at ${found.sites === null ? 'no file at all' : `${found.sites.length} bytes`}`)

  if (mutate && !fired) {
    die(`the mutation ${mutate} was never invoked — it has falsified nothing, whatever the clauses said`)
  }

  console.log(`\n${passed + failed} clauses: ${passed} passed, ${failed} failed`)
  return { passed, failed, owned: [...owned], fired }
}

/* ----------------------------------------------------------------- the CLI */

if (has('falsify')) {
  /* Each mutation must fail exactly the clause that owns it and no other.

     **One child process per mutation, and one app per child.** The mutations
     patch the live DOM and there is no uninstall worth trusting, so a second
     mutation in the same window would be running under the first. Each child is
     this file with `--mutate`, so the forked path and the single-mutation path
     are one path, and its exit code already means "isolated". */
  const rest = argv.filter((a) => a !== '--falsify')
  const verdicts = Object.keys(OWNS).map((mutate) => {
    const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), ...rest, '--mutate', mutate], {
      stdio: 'inherit'
    })
    return { mutate, clause: OWNS[mutate], isolated: child.status === 0 }
  })
  console.log('\nfalsification in the window:')
  for (const v of verdicts) {
    console.log(`  ${v.isolated ? 'ISOLATED    ' : 'NOT ISOLATED'}  ${v.mutate} owns clause ${v.clause}`)
  }
  process.exit(verdicts.every((v) => v.isolated) ? 0 : 1)
}

const mutate = flag('mutate')
const answer = await run({ mutate })

if (mutate) {
  /* **Clause 3 is not a mutation and is not optional.** A run where the
     deliberate loop went uncaught puts 3 in `owned` and is not isolated, whatever
     the mutation's own clause did. */
  const isolated = answer.owned.length === 1 && answer.owned[0] === OWNS[mutate]
  console.log(
    `${isolated ? 'ISOLATED' : 'NOT ISOLATED'}  ${mutate} owns clause ${OWNS[mutate]}, ` +
      `failed [${answer.owned.join(', ')}], fired ${answer.fired}×`
  )
  process.exit(isolated ? 0 : 1)
}

process.exit(answer.failed === 0 ? 0 : 1)
