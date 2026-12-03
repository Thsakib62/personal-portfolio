import { expect, test } from '@playwright/test'

const routes: { path: string; selectors: [string, number][] }[] = [
  {
    path: '/',
    selectors: [
      ['.hero-eyebrow', 12],
      ['.hero-summary', 15],
      ['.hero-affiliation strong', 13],
      ['.hero-affiliation div > span', 13],
      ['.profile-note p', 15],
      ['.project-card .card-kicker', 12],
      ['.project-description', 15],
    ],
  },
  {
    path: '/research',
    selectors: [
      ['.publication-year', 13],
      ['.publication-entry .card-kicker', 12],
      ['.publication-entry p.muted', 15],
      ['.draft-label', 12],
      ['.filter-panel label', 13],
    ],
  },
  {
    path: '/projects',
    selectors: [
      ['.project-card .card-kicker', 12],
      ['.project-description', 15],
      ['.project-card .tag', 12],
    ],
  },
  {
    path: '/experience',
    selectors: [
      ['.timeline .card-kicker', 12],
      ['.responsibility-list', 15],
      ['.coursework-details summary', 15],
    ],
  },
  {
    path: '/projects/redap',
    selectors: [
      ['.case-section p', 16],
      ['.case-section li', 16],
    ],
  },
  {
    path: '/contact',
    selectors: [
      ['.page-intro > p:last-child', 16],
      ['.footer-contact span', 12],
      ['.footer-email', 14],
    ],
  },
]

test('important text remains readable across pages and widths', async ({
  page,
}) => {
  test.setTimeout(120_000)
  for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    for (const { path, selectors } of routes) {
      await page.goto(path)
      for (const [selector, minimum] of selectors) {
        const element = page.locator(selector).first()
        await expect(element, `${path} ${selector} exists`).toHaveCount(1)
        const size = await element.evaluate((node) =>
          Number.parseFloat(getComputedStyle(node).fontSize),
        )
        expect(
          size,
          `${path} ${selector} at ${width}px`,
        ).toBeGreaterThanOrEqual(minimum)
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${path} has no horizontal overflow at ${width}px`,
      ).toBe(true)
    }
  }
})
