// Screenshot the installer's update screen from the vite dev server.
//
// Dev-only: the window itself talks to Tauri; `?fake=update` synthesises the
// manifest/stage/log events in the browser so the details panel can be reviewed
// (and diffed) without running a real update. Usage:
//   node scripts/shot-details.mjs <outDir> [width] [height]
import { chromium } from 'playwright'

const outDir = process.argv[2] ?? '.'
const width = Number(process.argv[3] ?? 1180)
const height = Number(process.argv[4] ?? 820)
const base = process.env.SHOT_BASE ?? 'http://127.0.0.1:5175'

const browser = await chromium.launch()
const context = await browser.newContext({ deviceScaleFactor: 2, viewport: { height, width } })
const page = await context.newPage()

// German, so the shot matches the language the window actually runs in for
// this install — and so the new catalogue keys are what gets proven.
await page.addInitScript(() => window.localStorage.setItem('openamer-setup-language', 'de'))

const errors = []
page.on('console', (msg) => { if (msg.type() === 'error') { errors.push(msg.text()) } })
page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))

await page.goto(`${base}/?fake=update`, { waitUntil: 'networkidle' })

// Let the fake run reach the second stage so the shot shows a live run
// (loader animating, one step done, one running) rather than an empty frame.
await page.waitForSelector('.installer-log ol', { timeout: 15000 }).catch(() => {})
await page.waitForTimeout(2600)

await page.screenshot({ path: `${outDir}/update-details-live-de.png` })

// Wait out the fake run: the finished state is the other half of the story.
await page.waitForFunction(() => document.body.innerText.includes('4 von 4'), null, { timeout: 30000 }).catch(() => {})
await page.waitForTimeout(400)
await page.screenshot({ path: `${outDir}/update-details-de.png` })

// Second shot: filter applied, so the search state is proven too.
const search = page.locator('input[type="text"]').first()
await search.fill('branch')
await page.waitForTimeout(400)
await page.screenshot({ path: `${outDir}/update-details-filter-de.png` })

// Third shot: details collapsed — the footer control must still be there.
await search.fill('')
await page.getByRole('button', { name: /Details ausblenden/ }).click()
await page.waitForTimeout(500)
await page.screenshot({ path: `${outDir}/update-collapsed-de.png` })

console.log(JSON.stringify({ errors, ok: true }, null, 1))
await browser.close()
