/*
  `ltr-001` Phase 2's exit gate: Letur's window in a browser tab, driven.

    bun web/check.mjs            Chromium
    bun web/check.mjs --webkit   WebKit
    bun web/check.mjs --only c   one clause (a letter), for a failure being chased

  **One engine per process**, as `app/harness/checks.mjs` records: a second
  launch in one process hangs. **Each clause on a fresh page**, in a fresh
  context, so no clause leans on what another left behind — the appearance in
  `localStorage` least of all.

  **It drives the site `web/assemble.sh` builds**, served on 127.0.0.1 the way
  Pages serves it: `/app` redirected to `/app/`, and `.wasm` as
  `application/wasm` — by `web/serve.mjs`, which `web/hero.mjs` serves it
  through too. So `web/pkg/` must be built first —
  `cd web && wasm-pack build --target web --release`.

  **The reference compiler is pinned, and so is the graph it was built from.**
  Clause (c) compares the page's bytes with what `md2pdf` writes, and that
  comparison means something only if both came from one dependency graph: the
  `md2pdf-core` version `web/Cargo.lock` resolves, and every package the two
  lockfiles share at the CLI's version. Typst breaks lines with
  `icu_segmenter`'s compiled data, so the engine's version alone is not enough.
  The check refuses to compare until both hold, and says which did not.
*/

/*
  **Two clauses hold the landing page rather than the window** — `mpdf-006`
  Phase 6. (a) refuses a request to any other origin, any response that is not
  2xx, any `<script>` whose type would run, and a page wider than a 390 px
  viewport. (o), in both colour schemes, holds every rendered text at 4.5:1
  against the first opaque background from it up, and walks the keyboard
  through every link, each stop showing an outline.

  **And they hold the pictures of the page** — Phase 7. (a) holds each row's
  picture to its own pixels: loaded, and its `width` and `height` 4/9 of them.
  (c) holds each to the PDF it was made from, by `web/pages/pages.json`'s
  SHA-256, so an engine bump that leaves the pictures behind fails here. (o)
  opens every `<details>` first, since three of the page's links live inside
  the plain-HTML columns.
*/

/*
  **Clause (p) crashes the converter** — `ltr-001` Phase 5. A crash costs the
  instance that converts and nothing else, so after each one the page, the
  files and the typed text are asked for again. Its cases are further down,
  each on a page of its own, **and all of them run**: a failure names every
  case that broke, since which one did is what tells two wrong fixes apart.
*/

import { chromium, webkit } from 'playwright'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { serve, TYPES } from './serve.mjs'

const ROOT = resolve(import.meta.dir, '..')
const SITE = join(ROOT, '_site')
const argv = process.argv.slice(2)
const engine = argv.includes('--webkit') ? 'webkit' : 'chromium'
const only = argv.includes('--only') ? argv[argv.indexOf('--only') + 1] : null
const LOAD = 90_000

function die(message) {
  console.error(`check: ${message}`)
  process.exit(2)
}

/* ------------------------------------------------------------- the pinning */

/** Every `[[package]]` of a lockfile, as name → the set of versions. */
function packages(lock) {
  const found = new Map()
  for (const block of readFileSync(lock, 'utf8').split('[[package]]').slice(1)) {
    const name = /name = "([^"]+)"/.exec(block)[1]
    const version = /version = "([^"]+)"/.exec(block)[1]
    if (!found.has(name)) found.set(name, new Set())
    found.get(name).add(version)
  }
  return found
}

function pinned() {
  const ours = packages(join(ROOT, 'web/Cargo.lock'))
  const core = [...(ours.get('md2pdf-core') ?? [])]
  if (core.length !== 1) die(`web/Cargo.lock resolves md2pdf-core ${core.length} ways`)
  const version = core[0]

  const reported = spawnSync('md2pdf', ['--version'], { encoding: 'utf8' })
  if (reported.error) die('no md2pdf on PATH: cargo install --locked md2pdf-cli --version ' + version)
  const said = reported.stdout.trim().split(/\s+/).pop()
  if (said !== version) {
    die(`md2pdf reports ${said}, and web/Cargo.lock resolves md2pdf-core ${version}: ` +
      `cargo install --locked md2pdf-cli --version ${version}`)
  }

  const registry = join(process.env.CARGO_HOME ?? join(homedir(), '.cargo'), 'registry/src')
  const lock = existsSync(registry)
    ? readdirSync(registry).sort()
        .map((index) => join(registry, index, `md2pdf-cli-${version}`, 'Cargo.lock'))
        .find(existsSync)
    : undefined
  if (lock === undefined) die(`no md2pdf-cli-${version}/Cargo.lock under ${registry}`)

  const theirs = packages(lock)
  const differ = [...ours].filter(
    ([name, versions]) => theirs.has(name) && [...versions].some((v) => !theirs.get(name).has(v))
  )
  if (differ.length > 0) {
    die(`web/Cargo.lock and ${lock} differ on ${differ.length} shared packages, ` +
      `among them ${differ.slice(0, 5).map(([name]) => name).join(', ')}`)
  }
  return version
}

/* ---------------------------------------------------------------- the site */

function assemble() {
  const built = spawnSync('bash', [join(ROOT, 'web/assemble.sh')], { encoding: 'utf8' })
  if (built.status !== 0) die(`web/assemble.sh failed:\n${built.stderr}`)
}

/** Gate 4: the app page is the window's page and one inserted line. */
function copied() {
  const source = readFileSync(join(ROOT, 'app/dist/index.html'), 'utf8').split('\n')
  const copy = readFileSync(join(SITE, 'app/index.html'), 'utf8').split('\n')
  const at = copy.findIndex((line) => line === '    <script type="module" src="host/host.mjs"></script>')
  if (at < 0 || copy.length !== source.length + 1) return false
  copy.splice(at, 1)
  return copy.every((line, i) => line === source[i]) && source[at].trim() === '</head>'
}

/* ------------------------------------------------------------ the examples */

const LANDING = readFileSync(join(ROOT, 'web/index.html'), 'utf8')

function unescape(text) {
  return text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&amp;/g, '&')
}

/** The same element shape `app/tests/page_examples_test.rs` scans for. */
const EXAMPLES = [...LANDING.matchAll(
  /<script type="text\/markdown" data-example="([^"]+)" data-expect="(ok|error)">([\s\S]*?)<\/script>/g
)].map(([, name, expect, source]) => ({
  name,
  expect,
  source,
  message: expect === 'error'
    ? unescape(new RegExp(`<code data-error-for="${name}">([\\s\\S]*?)</code>`).exec(LANDING)[1])
    : null
}))
if (EXAMPLES.length !== 12) die(`web/index.html carries ${EXAMPLES.length} examples, not 12`)

const ASSETS = [...LANDING.matchAll(/<script type="[^"]+" data-asset="([^"]+)">([\s\S]*?)<\/script>/g)]
  .map(([, name, text]) => ({ name, text }))
if (ASSETS.length !== 2) die(`web/index.html carries ${ASSETS.length} assets, not 2`)

/** Each row's picture, by name, to the SHA-256 of the PDF `web/hero.mjs` rendered it from. */
const MANIFEST = JSON.parse(readFileSync(join(ROOT, 'web/pages/pages.json'), 'utf8'))

/** What the pinned CLI writes for a source, with the page's two files beside it. */
function reference(source) {
  const dir = mkdtempSync(join(tmpdir(), 'letur-check-'))
  writeFileSync(join(dir, 'document.md'), source)
  for (const { name, text } of ASSETS) writeFileSync(join(dir, name), text)
  const run = spawnSync('md2pdf', ['document.md', '-o', 'document.pdf'], { cwd: dir, encoding: 'utf8' })
  if (run.status !== 0) die(`md2pdf refused an ok example:\n${run.stderr}`)
  return readFileSync(join(dir, 'document.pdf'))
}

/** `SWITCHING`, off `project/src/preview.rs`, with its line continuations joined. */
const SWITCHING = /pub const SWITCHING: &str = "([\s\S]*?)";/
  .exec(readFileSync(join(ROOT, 'project/src/preview.rs'), 'utf8'))[1]
  .replace(/\\\n\s*/g, '')

/** `CRASHED`, off `project/src/engine.rs`, the same way. */
const CRASHED = /pub const CRASHED: &str = "([\s\S]*?)";/
  .exec(readFileSync(join(ROOT, 'project/src/engine.rs'), 'utf8'))[1]
  .replace(/\\\n\s*/g, '')

/* ----------------------------------------------------------------- driving */

/*
  The error counters, installed before any script on every page. **Not
  `page.on('pageerror')` alone**: `app/harness/checks.mjs` records it missing
  errors a page-side listener sees.
*/
function counting() {
  window.__checkErrors = []
  addEventListener('error', (event) => window.__checkErrors.push(String(event.message)))
  addEventListener('unhandledrejection', (event) => window.__checkErrors.push(String(event.reason)))
}

async function fresh(browser, path) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 } })
  const page = await context.newPage()
  await page.addInitScript(counting)
  page.errors = []
  page.on('dialog', (dialog) => dialog.accept(dialog.defaultValue()))
  if (path !== null) await page.goto(base + path, { waitUntil: 'load' })
  return page
}

const status = (page) => page.evaluate(() => window.__TAURI__.core.invoke('status'))

async function until(page, predicate, arg, timeout = LOAD) {
  await page.waitForFunction(predicate, arg, { timeout, polling: 50 })
}

/**
 * Poll the session's status from here until `accept` holds.
 *
 * **Not `waitForFunction`**: its predicate is synchronous, and an async one
 * answers a promise, which is truthy, so the wait passes at once.
 */
async function polled(page, accept, timeout = LOAD) {
  const deadline = Date.now() + timeout
  for (;;) {
    const now = await status(page)
    if (accept(now)) return now
    if (Date.now() > deadline) throw new Error(`timed out in state ${now.state}, revision ${now.revision}`)
    await wait(50)
  }
}

/** Wait for the session to hold a document in one of `states`. */
function settled(page, states = ['current', 'failed', 'stale']) {
  return polled(page, (now) => states.includes(now.state))
}

async function pdfBytes(page) {
  return Buffer.from(
    await page.evaluate(async () =>
      Array.from(new Uint8Array(await window.__TAURI__.core.invoke('current_pdf')))
    )
  )
}

/** Put the caret at the end of the text pane and type a line there. */
async function typeLine(page, line) {
  await page.evaluate(() => {
    const text = document.getElementById('text')
    text.focus()
    text.selectionStart = text.selectionEnd = text.value.length
  })
  await page.keyboard.type(`\n${line}`)
}

function wait(ms) {
  return new Promise((done) => setTimeout(done, ms))
}

/* ----------------------------------------------------------------- clauses */

const byName = Object.fromEntries(EXAMPLES.map((example) => [example.name, example]))
const app = (name) => `/app/#example=${encodeURIComponent(name)}`
const textIs = (page, source) =>
  until(page, (source) => document.getElementById('text').value === source, source)

function check(condition, message) {
  if (!condition) throw new Error(message)
}

const CLAUSES = {
  async a(browser) {
    const page = await fresh(browser, null)
    const asked = []
    const refused = []
    page.on('request', (request) => asked.push(request.url()))
    page.on('response', (response) => {
      if (response.status() < 200 || response.status() > 299) refused.push(`${response.status()} ${response.url()}`)
    })
    await page.goto(base + '/', { waitUntil: 'networkidle' })
    const wasm = asked.filter((url) => url.endsWith('.wasm'))
    check(wasm.length === 0, `the landing page requested ${wasm.join(', ')}`)
    // `mpdf-006` Phase 6: the fonts are self-hosted, so nothing leaves this origin.
    const elsewhere = asked.filter((url) => /^https?:/.test(url) && new URL(url).origin !== base)
    check(elsewhere.length === 0, `the landing page asked another origin for ${elsewhere.join(', ')}`)
    const executable = await page.$$eval('script', (scripts) =>
      scripts.map((script) => script.getAttribute('type')).filter((type) =>
        type === null || /^(|module|(text|application)\/(x-)?(java|ecma)script)$/i.test(type.trim())))
    check(executable.length === 0, `the landing page carries ${executable.length} script(s) that would run`)
    const links = await page.$$eval('a.open', (links) => links.map((a) => a.getAttribute('href')))
    check(links.length === 12, `the landing page carries ${links.length} links into the app`)

    // `mpdf-006` Phase 7: each row's picture loads, and is drawn at 4/9 of its pixels.
    const shots = page.locator('figure.shot img')
    const count = await shots.count()
    check(count === 9, `the landing page carries ${count} pictures of the page, not 9`)
    for (let i = 0; i < count; i++) {
      await shots.nth(i).scrollIntoViewIfNeeded()
      const shot = await shots.nth(i).evaluate(async (img) => {
        if (!img.complete) {
          await new Promise((done) => {
            img.addEventListener('load', done, { once: true })
            img.addEventListener('error', done, { once: true })
          })
        }
        return {
          src: img.getAttribute('src'), naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight,
          width: Number(img.getAttribute('width')), height: Number(img.getAttribute('height'))
        }
      })
      check(shot.naturalWidth > 0, `${shot.src} did not load`)
      const [width, height] = [Math.round(shot.naturalWidth * 4 / 9), Math.round(shot.naturalHeight * 4 / 9)]
      check(shot.width === width && shot.height === height,
        `${shot.src} is written ${shot.width} × ${shot.height}, and its pixels make it ${width} × ${height}`)
    }
    check(refused.length === 0, `the landing page was answered ${refused.join(', ')}`)

    const phone = await browser.newContext({ viewport: { width: 390, height: 844 } })
    const narrow = await phone.newPage()
    await narrow.goto(base + '/', { waitUntil: 'networkidle' })
    const [scroll, inner] = await narrow.evaluate(() => [document.documentElement.scrollWidth, innerWidth])
    await phone.close()
    check(scroll <= inner, `at 390 px the landing page is ${scroll} px wide`)
    return page
  },

  async b(browser) {
    const pages = []
    for (const { name, source } of EXAMPLES) {
      const page = await fresh(browser, '/')
      pages.push(page)
      const href = await page.$eval(`a.open[href="app/#example=${name}"]`, (a) => a.href)
      await page.goto(href, { waitUntil: 'load' })
      await textIs(page, source)
    }
    // The `hashchange` → `opened` path, on an app page that is already open.
    const page = await fresh(browser, app('caption-table'))
    pages.push(page)
    await textIs(page, byName['caption-table'].source)
    await page.evaluate(() => (location.hash = '#example=footnote'))
    await textIs(page, byName.footnote.source)
    return pages
  },

  async c(browser) {
    const pages = []
    const ok = EXAMPLES.filter(({ expect }) => expect === 'ok').map(({ name }) => name)
    const named = Object.keys(MANIFEST)
    check(named.length === ok.length && ok.every((name) => named.includes(name)),
      `web/pages/pages.json names ${named.join(', ')}, not the ${ok.length} ok examples`)
    for (const { name, source } of EXAMPLES.filter(({ expect }) => expect === 'ok')) {
      const page = await fresh(browser, app(name))
      pages.push(page)
      await settled(page, ['current'])
      await until(page, () => document.getElementById('pages').childElementCount > 0)
      const ours = await pdfBytes(page)
      const theirs = reference(source)
      check(ours.equals(theirs), `${name}: the page's PDF (${ours.length} bytes) is not md2pdf's (${theirs.length})`)
      const hash = createHash('sha256').update(ours).digest('hex')
      check(hash === MANIFEST[name], `web/pages/${name}.png was made from another PDF: run bun web/hero.mjs`)
    }
    return pages
  },

  async d(browser) {
    const pages = []
    for (const { name } of EXAMPLES.filter(({ expect }) => expect === 'ok')) {
      const page = await fresh(browser, app(name))
      pages.push(page)
      await settled(page, ['current'])
      const shown = await page.evaluate(() =>
        ['error', 'divergence', 'web'].filter((id) => !document.getElementById(id).hidden)
      )
      check(shown.length === 0, `${name}: ${shown.join(', ')} shown on an ok example`)
    }
    return pages
  },

  async e(browser) {
    const pages = []
    for (const { name, message } of EXAMPLES.filter(({ expect }) => expect === 'error')) {
      const page = await fresh(browser, app(name))
      pages.push(page)
      await settled(page, ['failed', 'stale'])
      await until(page, () => !document.getElementById('error').hidden)
      const said = await page.$eval('#error', (error) => error.textContent)
      check(said === message, `${name}: the error bar reads ${JSON.stringify(said)}`)
    }
    return pages
  },

  async f(browser) {
    const page = await fresh(browser, app('caption-table'))
    await settled(page, ['current'])
    const before = (await status(page)).revision
    await typeLine(page, 'More text.')
    const typed = Date.now()
    await polled(page, (now) => now.revision > before, 2000).catch(() => {
      throw new Error(`revision still ${before} ${Date.now() - typed} ms after typing`)
    })
    const risen = (await status(page)).revision
    await wait(2000)
    const still = (await status(page)).revision
    check(still === risen, `revision moved from ${risen} to ${still} with no typing`)
    return page
  },

  async g(browser) {
    const page = await fresh(browser, app('caption-table'))
    await settled(page, ['current'])
    await page.click('#new-toggle')
    await page.fill('#new-name', 'notes.md')
    await page.press('#new-name', 'Enter')
    // The pane takes what a create made (`mpdf-010` Phase 10), so the row is the
    // held one and titled with its bare path, not `Edit notes.md`. That title is
    // only the row's for the one rebuild before the pane moves.
    const row = '#parts li.holding[title="notes.md"]'
    await page.waitForSelector(row, { timeout: 10_000 })
    // The row's controls are drawn only under the pointer, as a reader meets them.
    await page.hover(row)
    await page.click(`${row} button.trash`)
    await page.waitForSelector(row, { state: 'detached', timeout: 10_000 })
    return page
  },

  async h(browser) {
    const page = await fresh(browser, app('caption-table'))
    await settled(page, ['current'])
    await typeLine(page, 'Saved text.')
    await page.keyboard.press('ControlOrMeta+S')
    await until(page, () => document.getElementById('receipt').textContent === 'saved', null, 10_000)
    return page
  },

  async i(browser) {
    const page = await fresh(browser, app('caption-table'))
    await settled(page, ['current'])
    await typeLine(page, 'Unsaved text.')
    const edited = (await status(page)).edited
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 10_000 }),
      page.keyboard.press('Shift+ControlOrMeta+S')
    ])
    const name = download.suggestedFilename()
    check(name === 'document.md', `the download is named ${name}`)
    const bytes = readFileSync(await download.path())
    const text = await page.$eval('#text', (text) => text.value)
    check(bytes.equals(Buffer.from(text)), 'the download is not the pane\'s text')
    await until(page, (name) => document.getElementById('receipt').textContent === `downloaded ${name}`, name, 10_000)
    const after = (await status(page)).edited
    check(after === edited, `the pane moved from ${edited} to ${after}`)
    await page.click('#parts li[title="Edit refs.yml"] button.name')
    await until(page, () => !document.getElementById('divergence').hidden, null, 10_000)
    const said = await page.$eval('#divergence-text', (span) => span.textContent)
    check(said === SWITCHING, `the divergence reads ${JSON.stringify(said)}`)
    return page
  },

  async j(browser) {
    const page = await fresh(browser, app('caption-table'))
    await settled(page, ['current'])
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 10_000 }),
      page.keyboard.press('Shift+ControlOrMeta+E')
    ])
    const name = download.suggestedFilename()
    check(name === 'document.pdf', `the export is named ${name}`)
    const bytes = readFileSync(await download.path())
    check(bytes.equals(await pdfBytes(page)), 'the export is not the page\'s bytes')
    return page
  },

  async k(browser) {
    const page = await fresh(browser, app('caption-table'))
    await settled(page, ['current'])
    const mine = '# Mine\n\nWritten somewhere else.\n'
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.click('#open')])
    await chooser.setFiles({ name: 'mine.md', mimeType: 'text/markdown', buffer: Buffer.from(mine) })
    await textIs(page, mine)
    return page
  },

  async l(browser) {
    const page = await fresh(browser, '/app/')
    await textIs(page, byName['caption-table'].source)
    await until(page, () => document.title === 'document.md', null, 10_000)
    return page
  },

  async m(browser) {
    const page = await fresh(browser, app('caption-table'))
    await settled(page, ['current'])
    await page.evaluate(() => window.__TAURI__.core.invoke('set_appearance', { appearance: 'dark' }))
    page.errors.push(...(await page.evaluate(() => window.__checkErrors)))
    await page.reload({ waitUntil: 'load' })
    await settled(page, ['current'])
    const worn = (await status(page)).appearance
    check(worn === 'dark', `after a reload the appearance is ${worn}`)
    return page
  },

  async o(browser) {
    const pages = []
    for (const colorScheme of ['light', 'dark']) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 860 }, colorScheme })
      const page = await context.newPage()
      await page.addInitScript(counting)
      page.errors = []
      pages.push(page)
      await page.goto(base + '/', { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      // Phase 7: the plain-HTML columns stay under both walks, and three links live in them.
      await page.$$eval('details', (all) => all.forEach((details) => (details.open = true)))
      const low = await page.evaluate(contrasts)
      check(low.length === 0, `${colorScheme}: ${low.length} text below 4.5:1, among them ${low.slice(0, 3).join('; ')}`)

      // WebKit on macOS moves focus between links only with Alt+Tab.
      const key = engine === 'webkit' ? 'Alt+Tab' : 'Tab'
      const count = await page.$$eval('a[href]', (links) => links.length)
      // Chromium also stops on a scrolling source block; every stop needs an outline.
      const seen = new Set()
      for (let stop = 1; seen.size < count && stop <= count * 3; stop++) {
        await page.keyboard.press(key)
        const at = await page.evaluate(() => {
          const here = document.activeElement
          const links = [...document.querySelectorAll('a[href]')]
          return { index: links.indexOf(here), tag: here.tagName, outline: getComputedStyle(here).outlineStyle }
        })
        check(at.tag !== 'BODY', `${colorScheme}: Tab stop ${stop} left the page`)
        check(at.outline !== 'none', `${colorScheme}: Tab stop ${stop}, a ${at.tag}, is focused with no outline`)
        if (at.index >= 0) seen.add(at.index)
      }
      check(seen.size === count, `${colorScheme}: Tab reached ${seen.size} of ${count} links`)
    }
    return pages
  },

  async p(browser) {
    const wrong = []
    for (const { name, changed, run } of crashing()) {
      const expect = (holds, message) => {
        if (!holds) wrong.push(`${name}: ${message}`)
      }
      const page = await fresh(browser, null)
      try {
        const seen = await watched(page, changed)
        await run(page, expect, seen)
        if (changed !== undefined) expect(seen.served > 0, 'the changed copy was never asked for')
      } catch (error) {
        expect(false, error.message.split('\n')[0])
      }
      // (n), read here: sixteen pages held open are sixteen pairs of instances.
      const errors = await page.evaluate(() => window.__checkErrors).catch(() => [])
      expect(errors.length === 0, `(n) uncaught: ${errors.join(', ')}`)
      await page.context().close()
    }
    check(wrong.length === 0, wrong.join(' | '))
    return []
  }
}

/**
 * Clause (o)'s walk, run in the page: every rendered element with a text node
 * of its own, its `color` against the first opaque `background-color` from the
 * element itself up, by the WCAG 2 formula. Answers the ones under 4.5:1.
 */
function contrasts() {
  const rgb = (value) => value.match(/[\d.]+/g).map(Number)
  const channel = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  const luminance = ([r, g, b]) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
  const low = []
  for (const element of document.body.querySelectorAll('*')) {
    const own = [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim() !== '')
    if (!own || element.closest('picture') !== null) continue
    if (element.getClientRects().length === 0) continue
    let back = null
    for (let at = element; at !== null && back === null; at = at.parentElement) {
      const value = getComputedStyle(at).backgroundColor
      if (rgb(value)[3] !== 0) back = value
    }
    back ??= getComputedStyle(document.documentElement).backgroundColor
    const [a, b] = [luminance(rgb(getComputedStyle(element).color)), luminance(rgb(back))]
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
    if (ratio < 4.5) low.push(`${element.tagName.toLowerCase()} "${element.textContent.trim().slice(0, 30)}" ${ratio.toFixed(2)}:1`)
  }
  return low
}

/* ----------------------------------------------- clause (p): the crashes */

/*
  **Two documents known to crash the converter**, `mpdf-003` Phase 34's, written
  with escapes because an editor drops what makes them do it. Both faults are
  other libraries' and may be mended there, so the marker case below makes one
  of its own.

  **Two ways in do not exist in a browser, and no case stands for them**: a tab
  watches nothing, so no change comes from outside, and a new launch opens an
  example of the landing page until `ltr-001` Phase 3 keeps projects. That
  phase's gate takes the launch.
*/
const CRASHES = {
  reference: '- item\n- [note]:`\n      \n',
  diagram: '```mermaid\nerDiagram\n  A ||--o{ B : has\n  A {\u00a0string name }\n```\n'
}
/** Not a panic but a stack overflow, which the desktop cannot contain. */
const OVERFLOW = '$$' + '\\sqrt{'.repeat(200) + 'x' + '}'.repeat(200) + '$$\n'
const SOUND = '# Sound\n\nA page that works.\n'
const MARKER = 'MARKERWORD'
/** How long a case waits for what it expects before it says it did not come. */
const SOON = 15_000

/** `converter.mjs` as the site serves it, with one thing changed in it. */
function copyOf(from, to) {
  const source = readFileSync(join(SITE, 'app/host/converter.mjs'), 'utf8')
  if (source.split(from).length !== 2) die(`converter.mjs does not hold ${from} once: the changed copy is no copy`)
  return source.replace(from, () => to)
}

/** Every case of clause (p): a name, the copy of `converter.mjs` it is served, and what it does. */
function crashing() {
  const cases = []
  for (const [name, crash] of Object.entries(CRASHES)) {
    cases.push(
      { name: `typing the ${name}`, run: typing(crash, true) },
      { name: `Open… on the ${name}`, run: opening(crash) },
      { name: `a good file beside the ${name}`, run: beside(crash) },
      { name: `Set main to the ${name}`, run: mainSet(crash) },
      { name: `the ${name} in a section`, run: section(crash) },
      { name: `nothing lost to the ${name}`, run: kept(crash) }
    )
  }
  cases.push(
    // Not the diagram: it does not crash `section_paths`, so there the master opens.
    { name: 'the reference beside a sound master', run: besideMaster(CRASHES.reference) },
    { name: 'a stack overflow', run: overflowing },
    {
      name: 'a throw of our own',
      // In front of the call, and no panic: nothing here rests on a library's fault.
      changed: copyOf('wasm.converter_answer()', `(marked(question), wasm.converter_answer())`) +
        `\nfunction marked(question) {\n` +
        `  if (new TextDecoder().decode(question).includes('${MARKER}')) throw new Error('marked')\n}\n`,
      run: typing(`A ${MARKER} here.\n`, false)
    },
    {
      name: 'the instances made',
      // A running number, and the highest is read: WebKit folds a worker's equal lines into one.
      changed: copyOf('function start(module) {',
        'let made = 0\nfunction start(module) {\n  console.log(`instances made: ${++made}`)'),
      run: counted
    }
  )
  return cases
}

/** Open the app on `page`, with what it asks for and prints kept from the start. */
async function watched(page, changed) {
  const seen = { wasm: 0, errors: [], made: 0, served: 0 }
  page.context().on('request', (request) => {
    if (request.url().endsWith('.wasm')) seen.wasm++
  })
  page.on('console', (message) => {
    if (message.type() === 'error') seen.errors.push(message.text())
    const made = /^instances made: (\d+)$/.exec(message.text())
    if (made !== null) seen.made = Math.max(seen.made, Number(made[1]))
  })
  if (changed !== undefined) {
    // The import is the worker's, a module's, and the context's route reaches it.
    await page.context().route('**/app/host/converter.mjs', (route) => {
      seen.served++
      return route.fulfill({ contentType: TYPES['.mjs'], body: changed })
    })
  }
  await page.goto(`${base}/app/`, { waitUntil: 'load' })
  const { state, error } = await settled(page)
  check(state === 'current', `the example opened ${state}, saying ${JSON.stringify(error)}`)
  await until(page, () => document.querySelector('#pages canvas') !== null, null, SOON)
  // The window's own event, by the call the window makes: what says a compile ended.
  await page.evaluate(async () => {
    window.__rendered = 0
    await window.__TAURI__.event.listen('rendered', () => window.__rendered++)
  })
  return seen
}

/** The status, or a state that says there was none: a dead session refuses even that. */
function answer(page) {
  return status(page).catch((problem) => ({
    state: `no status (${problem.message.split('\n')[0]})`, revision: -1, entries: []
  }))
}

/** The status once `accept` holds, or the last one there was. */
async function reached(page, accept) {
  const deadline = Date.now() + SOON
  for (;;) {
    const now = await answer(page)
    if (accept(now) || Date.now() > deadline) return now
    await wait(50)
  }
}

/** Put `text` in the pane as typing does, wait for its compile, and answer the status. */
async function typed(page, text) {
  const before = await page.evaluate(() => window.__rendered)
  await page.fill('#text', text)
  await until(page, (before) => window.__rendered > before, before, SOON).catch(() => {})
  return answer(page)
}

/** What the window shows, once it shows `wanted`, or the last it showed. */
async function shown(page, wanted) {
  const deadline = Date.now() + SOON
  for (;;) {
    const now = await page.evaluate(() => {
      const [error, pages] = ['error', 'pages'].map((id) => document.getElementById(id))
      return {
        error: error.hidden ? null : error.textContent,
        hidden: pages.hidden,
        stale: pages.classList.contains('stale'),
        drawn: pages.querySelector('canvas') !== null
      }
    })
    if (Object.entries(wanted).every(([key, value]) => now[key] === value) || Date.now() > deadline) return now
    await wait(50)
  }
}

/** One command, as the panel sends it: `null`, or the refusal. */
function refusal(page, command, args = {}) {
  return page.evaluate(
    ([command, args]) => window.__TAURI__.core.invoke(command, args).then(() => null, String),
    [command, args]
  )
}

/** The text of one of the project's files, or `null`. */
function held(page, path) {
  return page.evaluate(
    (path) => window.__TAURI__.core.invoke('asset_bytes', { path })
      .then((bytes) => new TextDecoder().decode(bytes), () => null),
    `/project/${path}`
  )
}

/**
 * A file made with the commands the panel sends, typed into and saved.
 *
 * **`open_document` with nothing staged then opens the same project on it**,
 * which no reader can do yet: Open… stages one file alone. The two *beside*
 * cases need it, and hold the rule for `ltr-001` Phase 3's import.
 */
async function made(page, path, text) {
  for (const [command, args] of [
    ['create_file', { path: `/project/${path}` }],
    ['set_edited', { path: `/project/${path}` }],
    ['edit', { text }],
    ['save', {}]
  ]) {
    const problem = await refusal(page, command, args)
    check(problem === null, `${command} for ${path} was refused: ${problem}`)
  }
}

const reopened = (page, path) => refusal(page, 'open_document', { path: `/project/${path}` })

/** The page kept and dimmed under the sentence, as after any compile error. */
async function dimmed(page, expect) {
  const now = await shown(page, { error: CRASHED, stale: true, hidden: false, drawn: true })
  expect(now.error === CRASHED, `the error bar reads ${JSON.stringify(now.error)}`)
  expect(now.stale && !now.hidden && now.drawn, 'the last good page is not kept and dimmed')
}

/** No page under the sentence: the window clears it before it opens anything. */
async function cleared(page, expect) {
  const now = await shown(page, { error: CRASHED, hidden: true, drawn: false })
  expect(now.error === CRASHED, `the error bar reads ${JSON.stringify(now.error)}`)
  expect(now.hidden && !now.drawn, 'a page is shown for a file that never had one')
}

/** Good text typed after a crash: `current`, a page, and nothing said. */
async function putRight(page, expect, text = `${SOUND}\nPut right.\n`) {
  const right = await typed(page, text)
  expect(right.state === 'current', `put right, it is ${right.state}`)
  const now = await shown(page, { error: null, stale: false, hidden: false, drawn: true })
  expect(now.error === null, `put right, the error bar still reads ${JSON.stringify(now.error)}`)
  expect(!now.stale && !now.hidden && now.drawn, 'put right, no page is drawn')
  return right
}

function typing(crash, panics) {
  return async (page, expect, seen) => {
    const sound = await typed(page, SOUND)
    expect(sound.state === 'current', `good text is ${sound.state}`)

    const text = `${SOUND}\n${crash}`
    const crashed = await typed(page, text)
    expect(crashed.state === 'stale', `the crash left it ${crashed.state}`)
    await dimmed(page, expect)
    expect((await refusal(page, 'export_path')) !== null, 'an export was offered over a crash')
    const unsaved = await refusal(page, 'save')
    expect(unsaved === null, `a save was refused: ${unsaved}`)
    expect((await held(page, 'document.md')) === text, 'the save did not write the pane')

    const right = await putRight(page, expect)
    expect(right.revision > sound.revision, `put right, the revision is ${right.revision}, from ${sound.revision}`)
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: SOON }).catch(() => null),
      page.keyboard.press('Shift+ControlOrMeta+E')
    ])
    expect(download !== null, 'put right, the export downloaded nothing')
    if (download !== null) {
      const bytes = readFileSync(await download.path())
      expect(bytes.equals(await pdfBytes(page)), 'the export is not the page\'s bytes')
    }

    // Three questions of a compile crash on the reference: some sixty instances.
    for (let edit = 1; edit <= 20; edit++) {
      const now = await typed(page, `${SOUND}\nEdit ${edit}.\n\n${crash}`)
      if (now.state === 'stale') continue
      expect(false, `crash ${edit} of twenty in a row left it ${now.state}`)
      break
    }
    await putRight(page, expect, SOUND)

    if (panics) {
      expect(seen.errors.some((text) => text.includes('panicked at')), 'no console error holds the panic\'s own text')
    }
    expect(seen.wasm === 1, `the page asked for ${seen.wasm} .wasm, not one`)
  }
}

function opening(crash) {
  return async (page, expect) => {
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.click('#open')])
    await chooser.setFiles({ name: 'bad.md', mimeType: 'text/markdown', buffer: Buffer.from(crash) })
    const now = await reached(page, (now) => now.main === 'bad.md' && now.state === 'failed')
    expect(now.main === 'bad.md' && now.state === 'failed', `it opened ${now.main}, ${now.state}`)
    await cleared(page, expect)
    await putRight(page, expect)
  }
}

function beside(crash) {
  return async (page, expect) => {
    await made(page, 'bad.md', crash)
    await made(page, 'good.md', SOUND)
    const problem = await reopened(page, 'good.md')
    expect(problem === null, `the open was refused: ${problem}`)
    const now = await answer(page)
    expect(now.main === 'good.md' && now.edited === 'good.md' && now.state === 'current',
      `it opened ${now.main}, ${now.state}`)
  }
}

function mainSet(crash) {
  return async (page, expect) => {
    await made(page, 'bad.md', crash)
    await made(page, 'good.md', SOUND)
    await reopened(page, 'good.md')
    const set = async (path) => {
      const row = `#parts li[title="Edit ${path}"]`
      // The row's controls are drawn only under the pointer.
      await page.hover(row, { timeout: SOON })
      await page.click(`${row} button.set`, { timeout: SOON })
      return reached(page, (now) => now.main === path && now.state !== 'empty')
    }
    const bad = await set('bad.md')
    expect(bad.main === 'bad.md' && bad.state === 'failed', `the main is ${bad.main}, ${bad.state}`)
    await cleared(page, expect)
    const good = await set('good.md')
    expect(good.main === 'good.md' && good.state === 'current', `back, the main is ${good.main}, ${good.state}`)
    const now = await shown(page, { error: null, hidden: false, drawn: true })
    expect(now.error === null && !now.hidden && now.drawn, 'back, no page is drawn')
  }
}

function section(crash) {
  return async (page, expect) => {
    await made(page, 'text.md', SOUND)
    await made(page, 'book.md', '# Book\n\n[](text.md)\n')
    await reopened(page, 'book.md')
    await refusal(page, 'set_edited', { path: '/project/text.md' })
    const before = await answer(page)
    expect(before.main === 'book.md' && before.edited === 'text.md' && before.state === 'current',
      `the pane holds ${before.edited} of ${before.main}, ${before.state}`)
    const now = await typed(page, crash)
    expect(now.main === 'book.md' && now.state === 'stale', `the crash left ${now.main} ${now.state}`)
    await dimmed(page, expect)
    await putRight(page, expect)
  }
}

function kept(crash) {
  return async (page, expect) => {
    await made(page, 'made.md', 'Made since the open.\n')
    await made(page, 'gone.md', 'Deleted since the open.\n')
    await refusal(page, 'set_edited', { path: '/project/document.md' })
    const problem = await refusal(page, 'trash_file', { path: '/project/gone.md' })
    expect(problem === null, `the delete was refused: ${problem}`)
    await typed(page, SOUND)
    await refusal(page, 'save')

    const whole = async (when) => {
      const listed = (await answer(page)).entries.map(({ path }) => path)
      expect(listed.includes('made.md'), `${when}, the file made since the open is gone`)
      expect((await held(page, 'made.md')) === 'Made since the open.\n', `${when}, the made file lost its bytes`)
      expect((await held(page, 'document.md')) === SOUND, `${when}, the saved file lost its bytes`)
      expect(!listed.includes('gone.md'), `${when}, the deleted file is back`)
    }
    await typed(page, `${SOUND}\n${crash}`)
    await dimmed(page, expect)
    await whole('after the crash')
    await putRight(page, expect)
    await whole('put right')
  }
}

function besideMaster(crash) {
  return async (page, expect) => {
    await made(page, 'text.md', SOUND)
    await made(page, 'book.md', '# Book\n\n[](text.md)\n')
    await made(page, 'bad.md', crash)
    // The master is one: its section opens it.
    await reopened(page, 'text.md')
    const sound = await answer(page)
    expect(sound.main === 'book.md' && sound.state === 'current', `the section opened ${sound.main}, ${sound.state}`)
    await reopened(page, 'bad.md')
    const now = await answer(page)
    expect(now.main === 'bad.md' && now.edited === 'bad.md', `the master opened in its place: ${now.main}`)
    expect(now.state === 'failed' && now.error === CRASHED, `it is ${now.state}, saying ${JSON.stringify(now.error)}`)
  }
}

async function overflowing(page, expect) {
  await typed(page, SOUND)
  const now = await typed(page, `${SOUND}\n${OVERFLOW}`)
  expect(now.state === 'stale', `the overflow left it ${now.state}`)
  await dimmed(page, expect)
  await putRight(page, expect)
}

async function counted(page, expect, seen) {
  for (let edit = 1; edit <= 3; edit++) await typed(page, `${SOUND}\nGood ${edit}.\n`)
  // A worker's console reaches this process on its own time.
  await wait(500)
  const before = seen.made
  expect(before === 1, `${before} instances after three good edits, not one`)
  await typed(page, `${SOUND}\n${CRASHES.reference}`)
  await putRight(page, expect)
  const deadline = Date.now() + SOON
  while (seen.made <= before && Date.now() < deadline) await wait(50)
  expect(seen.made > before, `still ${seen.made} after a crash and the text put right`)
}

/* -------------------------------------------------------------------- main */

const version = pinned()
if (!argv.includes('--no-assemble')) assemble()
if (!copied()) die('_site/app/index.html is not app/dist/index.html and one inserted line')

const { url: base, server } = await serve(SITE)
const browser = await (engine === 'webkit' ? webkit : chromium).launch({ headless: true })
console.log(`${engine}, md2pdf ${version}, ${base}`)

let failed = 0
for (const [letter, clause] of Object.entries(CLAUSES)) {
  if (only !== null && letter !== only) continue
  const started = Date.now()
  let pages = []
  let problem = null
  try {
    pages = [(await clause(browser))].flat()
  } catch (error) {
    problem = error.message.split('\n')[0]
  }
  // (n): no clause records an uncaught page error.
  for (const page of pages) {
    const errors = [...page.errors, ...(await page.evaluate(() => window.__checkErrors).catch(() => []))]
    if (errors.length > 0 && problem === null) problem = `(n) uncaught: ${errors.join(' | ')}`
    await page.context().close()
  }
  const took = ((Date.now() - started) / 1000).toFixed(1)
  if (problem === null) console.log(`PASS ${letter}  ${took}s`)
  else {
    failed++
    console.log(`FAIL ${letter}  ${took}s  ${problem}`)
  }
}

await browser.close()
server.close()
console.log(failed === 0 ? `all clauses pass in ${engine}` : `${failed} clause(s) failed in ${engine}`)
process.exit(failed === 0 ? 0 : 1)
