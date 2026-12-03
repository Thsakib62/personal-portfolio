import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { resumeDocument } from '../src/data/portfolio'
import { publicPdfPath } from '../src/data/models'
import { approvedResume } from './fixtures/approvedResume'

const sha256 = (bytes: Buffer) =>
  createHash('sha256').update(bytes).digest('hex').toUpperCase()
const path = `/documents/${approvedResume.filename}`

test('the single approved resume is previewed and downloadable without altering bytes', async ({
  page,
}, testInfo) => {
  await page.goto('/cv')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Resume' }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: approvedResume.title }),
  ).toBeVisible()
  expect(resumeDocument.pdfUrl).toBe(path)
  expect(() => publicPdfPath('//example.com/file.pdf')).toThrow()
  expect(() => publicPdfPath('/documents/../private.pdf')).toThrow()

  const downloadLink = page.getByRole('link', { name: approvedResume.label })
  const openLink = page.getByRole('link', { name: /Open PDF.*new tab/ })
  await expect(downloadLink).toHaveAttribute('href', path)
  await expect(downloadLink).toHaveAttribute('download', '')
  await expect(openLink).toHaveAttribute('href', path)
  await expect(openLink).toHaveAttribute('target', '_blank')
  await expect(openLink).toHaveAttribute('rel', 'noopener noreferrer')
  const viewer = page.getByTitle(
    "Preview of Tahmid Hasan Sakib's engineering resume PDF",
  )
  await expect(viewer).toHaveAttribute('src', path)
  if (testInfo.project.name !== 'desktop') {
    await expect(viewer).toBeHidden()
    await expect(page.locator('.resume-mobile-note')).toBeVisible()
  } else {
    await expect(viewer).toBeVisible()
  }

  const response = await page.request.get(path)
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('application/pdf')
  const bytes = await response.body()
  expect(bytes.subarray(0, 5).toString()).toBe('%PDF-')
  expect(sha256(bytes)).toBe(approvedResume.sha256)
  expect(sha256(readFileSync(`public${path}`))).toBe(approvedResume.sha256)
  expect(sha256(readFileSync(`dist${path}`))).toBe(approvedResume.sha256)

  const builtFiles = readdirSync('dist', { recursive: true }).map((file) =>
    String(file).replaceAll('\\', '/'),
  )
  expect(builtFiles.filter((file) => /\.pdf$/i.test(file))).toEqual([
    `documents/${approvedResume.filename}`,
  ])
  expect(
    builtFiles.filter((file) =>
      /\.docx$|\.map$|\.tex$|\.bib$|\.log$|transcript|private|PUBLIC_DOCUMENT_RELEASE_MANIFEST|PUBLIC_DOCUMENT_RELEASE_CHECKLIST/i.test(
        file,
      ),
    ),
  ).toEqual([])

  await downloadLink.focus()
  await expect(downloadLink).toBeFocused()
  const downloadPromise = page.waitForEvent('download')
  await page.keyboard.press('Enter')
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe(approvedResume.filename)
  expect(sha256(readFileSync((await download.path())!))).toBe(
    approvedResume.sha256,
  )
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
  await page.screenshot({
    path: `test-results/resume-${testInfo.project.name}-light.png`,
    fullPage: true,
  })
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.screenshot({
    path: `test-results/resume-${testInfo.project.name}-dark.png`,
    fullPage: true,
  })
  const experienceLink = page.getByRole('link', {
    name: 'Explore education & experience',
  })
  await experienceLink.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/experience')
})
