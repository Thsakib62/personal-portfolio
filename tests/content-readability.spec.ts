import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('professional experience covers verified responsibilities and affiliations', async ({
  page,
}) => {
  await page.goto('/experience')
  const research = page.locator('.timeline article').filter({
    has: page.getByRole('heading', { name: 'Graduate Research Assistant' }),
  })
  await expect(research.locator('.responsibility-list li')).toHaveCount(5)
  await expect(research).toContainText('C++/Python')
  await expect(research).toContainText('ROS 2 configurations on QCar2')
  await expect(research).toContainText('approximately 30 Hz')
  await expect(research).toContainText('selected interface testing')
  await expect(research).toContainText('TensorRT')
  await expect(research).toContainText('safety fallback')
  await expect(research).toContainText('secure ROS 2/DDS')
  await expect(research).toContainText('physical testbed validation')
  const internship = page.locator('.timeline article').filter({
    has: page.getByRole('heading', { name: 'Hardware Engineer Intern' }),
  })
  await expect(internship.locator('.responsibility-list li')).toHaveCount(3)
  for (const term of [
    'AVR/Arduino',
    'MATLAB',
    'LTspice',
    'Cisco Packet Tracer',
    'Documented test configurations',
  ]) {
    await expect(internship).toContainText(term)
  }
  await expect(page.getByText('Summers 2025 and 2026')).toBeVisible()
  await expect(page.getByText('Bangladeshi Students Association')).toBeVisible()
  await expect(page.getByText('2025–2026')).toBeVisible()
  await expect(
    page.getByText('Member and Treasurer during senior year'),
  ).toBeVisible()
  await expect(page.getByText('Graduate Student Member')).toBeVisible()
  await expect(page.getByText('Since 2024')).toBeVisible()
  await expect(
    page.getByText('32-bit five-stage pipelined RISC processor'),
  ).toBeVisible()
  await expect(
    page.getByText('Icarus Verilog testbenches', { exact: false }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', {
      name: 'Digital VLSI and microprocessor systems',
    }),
  ).toBeVisible()
  await expect(page.locator('.engineering-work')).toContainText(
    'Cadence EDA digital-logic design and simulation',
  )
  for (const skill of [
    'GitHub',
    'YOLOv5 / YOLOv8',
    'Object detection & image processing',
    'Sensor fusion',
    'RealSense & CSI cameras',
    'RTL design',
    'Circuit analysis',
  ]) {
    await expect(
      page.locator('.skills-grid').getByText(skill, { exact: true }),
    ).toBeVisible()
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
})

test('public headings communicate their subjects without old taglines', async ({
  page,
}) => {
  const obsolete = [
    'Research with purpose. Engineering with care.',
    'Ideas become better together',
    'Let’s build what’s next.',
    'Three perspectives. One connected focus.',
    'Exploring the systems we rely on.',
    'Research, in writing.',
    'A path shaped by learning.',
    'Curiosity, grounded in the real world.',
    'From perception to protection.',
  ]
  for (const route of [
    '/',
    '/research',
    '/projects',
    '/experience',
    '/cv',
    '/contact',
  ]) {
    await page.goto(route)
    for (const phrase of obsolete) {
      await expect(page.getByText(phrase, { exact: true })).toHaveCount(0)
    }
  }
  await page.goto('/')
  await expect(page.getByText(/Making autonomous systems/)).toBeVisible()
  for (const heading of [
    'Research Interests',
    'Selected Research & Engineering Projects',
    'Publications',
    'Education & Background',
    'Research Collaboration & Engineering Opportunities',
  ]) {
    await expect(page.getByRole('heading', { name: heading })).toBeVisible()
  }
  await page.goto('/contact')
  await expect(page.getByText(/open to nationwide relocation/)).toBeVisible()
})

test('body copy and layout remain readable at representative widths and text resizing', async ({
  page,
}, testInfo) => {
  test.setTimeout(120_000)
  for (const width of [360, 390, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of [
      '/',
      '/research',
      '/projects',
      '/experience',
      '/cv',
      '/contact',
      '/projects/redap',
    ]) {
      await page.goto(route)
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${route} at ${width}px`,
      ).toBe(true)
    }
    await page.goto('/experience')
    const size = await page
      .locator('.responsibility-list')
      .first()
      .evaluate((element) =>
        Number.parseFloat(getComputedStyle(element).fontSize),
      )
    expect(size).toBeGreaterThanOrEqual(15)
    await page.screenshot({
      path: `test-results/readability-${width}-${testInfo.project.name}-light.png`,
      fullPage: true,
    })
    if ((await page.locator('html').getAttribute('data-theme')) === 'dark') {
      await page.getByRole('button', { name: 'Switch to light theme' }).click()
    }
    await page.getByRole('button', { name: 'Switch to dark theme' }).click()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    await page.screenshot({
      path: `test-results/readability-${width}-${testInfo.project.name}-dark.png`,
      fullPage: true,
    })
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '32px'
    })
    const enlarged = await page.evaluate(() => ({
      fits: document.documentElement.scrollWidth <= innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      offenders: [...document.querySelectorAll<HTMLElement>('body *')]
        .filter((element) => element.scrollWidth > element.clientWidth + 1)
        .slice(0, 8)
        .map((element) => ({
          tag: element.tagName,
          className: element.className,
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth,
        })),
    }))
    expect(
      enlarged.fits,
      `200% text size at ${width}px: ${JSON.stringify(enlarged)}`,
    ).toBe(true)
    await page.screenshot({
      path: `test-results/readability-text-200-${width}-${testInfo.project.name}.png`,
      fullPage: true,
    })
  }
})
