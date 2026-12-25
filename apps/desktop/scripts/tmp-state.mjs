import { chromium } from 'playwright'
const browser = await chromium.connectOverCDP('http://127.0.0.1:9333')
const page = browser.contexts()[0].pages()[0]

// 1) dismiss the toast, 2) press Escape, 3) retry gateway
for (const sel of ['button[aria-label="Dismiss notification"]']) {
  if (await page.locator(sel).count()) { await page.locator(sel).first().click().catch(() => {}); await page.waitForTimeout(500) }
}
await page.keyboard.press('Escape')
await page.waitForTimeout(500)
const retry = page.getByRole('button', { name: 'Retry' })
if (await retry.count()) { await retry.first().click().catch(() => {}); await page.waitForTimeout(6000) }

const state = await page.evaluate(() => {
  const overlays = Array.from(document.querySelectorAll('div')).filter(d => /fixed inset-0/.test(d.className) && d.getBoundingClientRect().width > 800).map(d => ({
    cls: d.className.slice(0, 60), text: (d.textContent || '').trim().slice(0, 160)
  }))
  const btn = document.querySelector('button[aria-label="Add context"], button[aria-label="Kontext hinzufügen"]')
  const r = btn?.getBoundingClientRect()
  const hit = r ? document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) : null
  return { overlays, hit: hit ? (hit.tagName + ':' + (hit.getAttribute('aria-label') || hit.className.slice(0,40))) : 'none', bodyStart: (document.body.innerText||'').slice(0,200) }
})
console.log(JSON.stringify(state, null, 1))
await page.screenshot({ path: 'C:/Users/damir/AppData/Local/Temp/state_now.png' })
await browser.close()
