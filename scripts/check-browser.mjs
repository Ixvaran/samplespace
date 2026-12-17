import { existsSync, mkdirSync } from 'node:fs'
mkdirSync('.qa', { recursive: true })
import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { titles } from '../src/model.js'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1536, height: 1024 } })
const errors = []
page.on('pageerror', (e) => {
  console.log(e.message)
  errors.push(e.message)
})
page.setDefaultTimeout(15000)
const url = pathToFileURL(process.cwd() + '/dist/index.html').href
const jump = async (hash) => {
  await page.goto(url + '#' + hash)
  await page.waitForTimeout(140)
}
const btn = (name) => page.getByRole('button', { name, exact: true })
const click = async (s) => page.getByText(s, { exact: true }).first().click()
const snap = async (name) => {
  await page.waitForTimeout(1150)
  await page.screenshot({ path: '.qa/' + name + '.png' })
}
const body = () => page.locator('body').innerText()
try {
  await jump('')
  await page.waitForSelector('.globe')
  await page.evaluate(() => document.fonts.ready)
  await snap('desktop')
  let before = await page.locator('.picked').innerHTML()
  await click('Acak sampel')
  assert.notEqual(before, await page.locator('.picked').innerHTML())
  await btn('Mode gelap').click()
  await page.reload()
  await btn('Mode terang').waitFor()
  await snap('dark')
  await btn('Mode terang').click()
  await click('Mulai latihan')
  await page.locator('.numeric input').fill('0,500')
  await click('Cek jawaban')
  await page.getByText('Benar', { exact: true }).waitFor()
  await click('Selanjutnya')
  await page.locator('.exam').waitFor()
  console.log('Latihan ok')
  await jump('bank')
  await page.getByLabel('Tahun').selectOption('2024/2025')
  assert.equal(await page.locator('.questionRow').count(), 8)
  await click('Taksiran jumlah penyu')
  if (existsSync('src/papers/4.jpg')) {
    await page.locator('.paper').waitFor({ state: 'attached' })
    assert.ok(await page.locator('.paper').evaluate((img) => img.naturalWidth === 1350))
  }
  await page.locator('.numeric input').fill('1')
  await click('Cek jawaban')
  await page.getByText('Perlu diulang', { exact: true }).waitFor()
  await jump('progres')
  await click('Ulangi soal')
  await page.getByText('Taksiran jumlah penyu').waitFor()
  await jump('bank/asistensi')
  assert.equal(await page.locator('.questionRow').count(), 20)
  console.log('Arsip ok')
  await jump('simulasi')
  await click('Mulai simulasi')
  await page.locator('input[type=radio]').nth(1).check()
  await click('Selanjutnya')
  await page.reload()
  await btn('Sebelumnya').click()
  assert.ok(await page.locator('input[type=radio]').nth(1).isChecked())
  await click('Selesaikan')
  await click('Kumpulkan')
  await page.getByText('Hasil simulasi').waitFor()
  console.log((await body()).slice(0, 220))
  await jump('materi/ratio')
  await click('Simpan ke Cheat Sheet')
  await click('Selanjutnya')
  await jump('cheat')
  await click('Pilihanku (1)')
  assert.equal(await page.locator('.formulas section').count(), 1)
  await page.locator('textarea').first().fill('Estimasi')
  await page.reload()
  await click('Pilihanku (1)')
  assert.equal(await page.locator('textarea').first().inputValue(), 'Estimasi')
  console.log('Notes ok')
  await jump('lab/two')
  await click('1. Undi desa')
  await click('2. Undi rumah')
  await click('Jalankan 1.000 kali')
  await page.locator('.hist').waitFor()
  await page.locator('.calc summary').click()
  console.log((await body()).slice(-550))
  for (const key of Object.keys(titles)) {
    await jump('lab/' + key)
    await page.locator('.canvas').waitFor()
    const slider = page.locator('input[type=range]').first()
    if (await slider.count()) await slider.press('ArrowRight')
  }
  await page.setViewportSize({ width: 390, height: 844 })
  for (const target of [
    '',
    'lab/ratio',
    'lab/population',
    'lab/two',
    'lab/strata',
    'bank',
    'bank/asistensi',
    'materi',
    'materi/two',
    'materi/ratio',
    'simulasi',
    'cheat',
    'latihan',
    'progres',
  ]) {
    await jump(target)
    if (!target) await snap('mobile')
    const width = await page.evaluate(() => document.body.scrollWidth)
    assert.ok(width <= 390, target)
  }
  console.log('Errors', errors)
  assert.equal(errors.length, 0)
} finally {
  await browser.close()
}
