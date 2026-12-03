import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('experience responsibilities have visible outside markers and align with role copy', async ({
  page,
}) => {
  test.setTimeout(120_000)
  for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/experience')
    for (const [role, count] of [
      ['Graduate Research Assistant', 5],
      ['Hardware Engineer Intern', 3],
    ] as const) {
      const article = page.locator('.timeline article').filter({
        has: page.getByRole('heading', { name: role }),
      })
      const list = article.locator('ul.responsibility-list')
      await expect(list).toHaveCount(1)
      await expect(list.locator('li')).toHaveCount(count)
      const geometry = await article.evaluate((node) => {
        const anchor = node.querySelector('p.muted, h3')
        const list = node.querySelector<HTMLUListElement>(
          'ul.responsibility-list',
        )
        const first = list?.querySelector('li')
        if (!anchor || !list || !first) throw new Error('Missing role content')
        return {
          anchorX: anchor.getBoundingClientRect().x,
          itemX: first.getBoundingClientRect().x,
          listStyle: getComputedStyle(list).listStyleType,
          listPosition: getComputedStyle(list).listStylePosition,
          paddingLeft: Number.parseFloat(getComputedStyle(list).paddingLeft),
        }
      })
      expect(geometry.listStyle, `${role} markers at ${width}px`).toBe('disc')
      expect(geometry.listPosition).toBe('outside')
      expect(geometry.paddingLeft).toBe(0)
      expect(
        Math.abs(geometry.itemX - geometry.anchorX),
        `${role} text alignment at ${width}px`,
      ).toBeLessThanOrEqual(1)
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `Experience overflow at ${width}px`,
    ).toBe(true)
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
})

test('portrait caption uses a decorative research icon without a false action', async ({
  page,
}) => {
  test.setTimeout(120_000)
  for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const caption = page.locator('.profile-note')
    await expect(caption).toContainText('Autonomous systems research')
    await expect(caption).toContainText('Autonomy · Security · Embedded AI')
    await expect(caption.locator('.lucide-cpu')).toHaveCount(1)
    await expect(caption.locator('.lucide-cpu')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    await expect(
      caption.locator('.lucide-map-pin, .lucide-arrow-up-right'),
    ).toHaveCount(0)
    await expect(
      caption.locator('a, button, [role="link"], [role="button"]'),
    ).toHaveCount(0)
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `Home overflow at ${width}px`,
    ).toBe(true)
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.getByRole('link', { name: 'Explore research' }).click()
  await expect(page).toHaveURL(/\/research$/)
})
