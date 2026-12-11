const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4173'

async function verify(browser, width, colorScheme) {
  const context = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 900 },
    colorScheme,
    permissions: ['clipboard-read', 'clipboard-write']
  })
  try {
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    async function visit(path) {
      const response = await page.goto(base + path)
      assert.equal(response.status(), 200, path)
      await page.waitForFunction(() => {
        const app = document.querySelector('#__nuxt')?.__vue_app__
        return app && !app.config.globalProperties.$nuxt?.isHydrating
      })
    }
    async function checkIcon(name) {
      const icon = page.locator('[class*="' + name + '"]').filter({ visible: true }).first()
      await icon.waitFor()
      await page.waitForFunction(el => {
        const style = getComputedStyle(el)
        return style.maskImage !== 'none' || style.backgroundImage !== 'none'
      }, await icon.elementHandle())
    }
    await visit('/')
    await checkIcon('bx24:outline-compass')
    await checkIcon('lucide:file-code')
    await checkIcon('lucide:git-branch')
    assert.equal(await page.locator('html').getAttribute('lang'), 'ru')
    assert.ok(await page.title())
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await page.keyboard.press('Tab')
    assert.ok(await page.evaluate(() => document.activeElement !== document.body))
    await page.keyboard.press('Control+k')
    const search = page.getByPlaceholder('Найти в документации')
    await search.fill('накладная')
    await page.getByRole('option').filter({ hasText: /Приёмка поставки|Накладная и фактическое количество/ }).first().waitFor()
    await search.fill('Производственная сборка')
    await page.getByRole('option').filter({ hasText: /Производственная сборка/ }).first().click()
    await page.waitForURL(url => url.pathname === '/getting-started/installation')
    const preview = new URL(await page.locator('meta[property="og:image"]').getAttribute('content'))
    assert.equal(preview.origin, 'https://docs.templates.bx-shef.by')
    const png = await page.request.get(base + preview.pathname)
    assert.equal(png.status(), 200)
    const bytes = await png.body()
    assert.equal(bytes.readUInt32BE(16), 1200)
    assert.equal(bytes.readUInt32BE(20), 630)
    await page.getByRole('heading', { name: 'Установка', exact: true }).first().waitFor()
    await page.getByRole('button', { name: 'Скопировать статью', exact: true }).click()
    await page.getByText('Статья скопирована.', { exact: true }).waitFor()
    assert.match(await page.evaluate(() => navigator.clipboard.readText()), /Установка/)
    await checkIcon('bx24:outline-multichoice-on')
    await page.getByRole('button', { name: 'Другие действия со статьёй' }).click()
    await checkIcon('simple-icons:openai')
    await checkIcon('simple-icons:anthropic')
    await page.keyboard.press('Escape')
    const markdown = await page.request.get(base + '/llms-full.txt')
    assert.equal(markdown.status(), 200)
    assert.match(await markdown.text(), /Установка/)
    assert.deepEqual(errors, [])
    console.log('PASS', width, colorScheme)
  } finally {
    await context.close()
  }
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    for (const width of [390, 1440]) {
      for (const theme of ['light', 'dark']) await verify(browser, width, theme)
    }
  } finally {
    await browser.close()
  }
}

run().catch(error => { console.error(error); process.exitCode = 1 })
