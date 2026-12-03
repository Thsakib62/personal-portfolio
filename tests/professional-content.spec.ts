import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('confirmed education, appointments, mentoring, and honors appear on Experience', async ({
  page,
}, testInfo) => {
  await page.goto('/experience')
  await expect(page.getByText('May 2024 – Present')).toBeVisible()
  await expect(
    page.getByText('Master of Science in Electrical and Computer Engineering'),
  ).toBeVisible()
  await expect(page.getByText('Expected December 2026')).toBeVisible()
  await expect(page.getByText(/thesis successfully defended/)).toBeVisible()
  await expect(page.getByText(/degree conferral pending/)).toBeVisible()
  await expect(page.getByText(/GPA: 4.00\/4.00/)).toBeVisible()
  await expect(
    page.getByText('Bachelor of Science in Computer Science and Engineering'),
  ).toBeVisible()
  await expect(page.getByText('Graduated August 2021.')).toBeVisible()

  const internship = page.locator('.inner-section').filter({
    has: page.getByRole('heading', { name: 'Internship' }),
  })
  await expect(internship).toContainText('Hardware Engineer Intern')
  await expect(internship).toContainText('December 2019 – January 2020')
  await expect(internship).toContainText('Dhaka, Bangladesh')
  for (const tool of ['MATLAB', 'LTspice', 'Cisco Packet Tracer']) {
    await expect(internship).toContainText(tool)
  }
  const mentoring = page.locator('.inner-section').filter({
    has: page.getByRole('heading', { name: 'Mentoring' }),
  })
  await expect(mentoring).toContainText('Summers 2025 and 2026')
  await expect(mentoring).toContainText('under faculty supervision')
  await expect(
    page.getByRole('heading', { name: 'Treasurer', exact: true }),
  ).toBeVisible()
  await expect(page.getByText('Leading Organizer')).toBeVisible()
  await expect(page.getByText('Co-founder')).toBeVisible()
  await expect(page.locator('.achievement-list li')).toHaveCount(3)
  await expect(page.locator('.achievement-list')).toContainText(
    'Third runner-up',
  )
  await expect(page.locator('.achievement-list')).toContainText(
    'HSC, Dhaka Board',
  )
  await expect(page.locator('.achievement-list')).toContainText(
    'SSC, Dhaka Board',
  )
  for (const skill of [
    'SQL',
    'Assembly language',
    'Embedded Linux',
    'CUDA',
    'TensorRT',
    'Verilog RTL simulation & testbenches',
    'Software testing & debugging',
  ]) {
    await expect(
      page.locator('.skills-grid').getByText(skill, { exact: true }),
    ).toBeVisible()
  }

  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.screenshot({
    path: `test-results/experience-${testInfo.project.name}-light.png`,
    fullPage: true,
  })
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.screenshot({
    path: `test-results/experience-${testInfo.project.name}-dark.png`,
    fullPage: true,
  })
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
})

test('transcript-backed coursework is grouped, keyboard accessible, and keeps degree status separate', async ({
  page,
}, testInfo) => {
  await page.goto('/experience')
  const graduate = page.locator('.inner-section').filter({
    has: page.getByRole('heading', { name: 'Graduate education', exact: true }),
  })
  const undergraduate = page.locator('.inner-section').filter({
    has: page.getByRole('heading', {
      name: 'Undergraduate education',
      exact: true,
    }),
  })
  await expect(graduate).toContainText('GPA: 4.00/4.00')
  await expect(graduate).toContainText('degree conferral pending')
  await expect(graduate).toContainText('Research & Thesis')
  const gradDetails = graduate.locator('details')
  const undergradDetails = undergraduate.locator('details')
  await expect(gradDetails).not.toHaveAttribute('open')
  await expect(undergradDetails).not.toHaveAttribute('open')
  const gradSummary = gradDetails.locator('summary')
  await gradSummary.focus()
  await expect(gradSummary).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(gradDetails).toHaveAttribute('open', '')
  for (const course of [
    'Linear Systems Analysis',
    'Introduction to Digital VLSI',
    'Machine Learning',
    'Trustworthy Artificial Intelligence',
    'Microprocessor Systems',
    'Edge AI Security',
    'Securing Autonomous Vehicle Sensors',
    'Cyber-Physical Systems: Security, Vulnerabilities, and Defense',
    'Introduction to Graduate Research',
  ]) {
    await expect(
      gradDetails.getByRole('listitem').filter({ hasText: course }),
    ).toBeVisible()
  }
  await expect(gradDetails).not.toContainText(/ST:|Special Topics:/)
  await undergradDetails.locator('summary').click()
  await expect(undergradDetails).toHaveAttribute('open', '')
  for (const course of [
    'Electrical Circuit Analysis',
    'Digital Logic Design',
    'VLSI Design',
    'Microprocessors and Microcontrollers',
    'Computer Interfacing',
    'Numerical Analysis',
    'Computer Architecture',
    'Computer Graphics',
    'Artificial Intelligence',
    'Pattern Recognition',
    'Software Engineering',
    'Applied Statistics and Queuing Theory',
    'Operating Systems',
    'Data Structures',
    'Algorithms',
    'Computer Networks',
    'Digital System Design',
    'Electronic Devices and Circuits',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Data Communication',
    'Data and Network Security',
    'Assembly Language Programming',
    'Digital Electronics and Pulse Technique',
    'Compiler',
    'Theory of Computation',
    'Discrete Mathematics',
    'Structured Programming Language',
    'Electrical Drives and Instrumentation',
    'System Analysis, Design and Development',
    'Mathematical Analysis for Computer Science',
    'Engineering Ethics',
  ]) {
    await expect(
      undergradDetails.getByRole('listitem').filter({ hasText: course }),
    ).toBeVisible()
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
  await page.screenshot({
    path: `test-results/coursework-${testInfo.project.name}-light.png`,
    fullPage: true,
  })
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.screenshot({
    path: `test-results/coursework-${testInfo.project.name}-dark.png`,
    fullPage: true,
  })
})

test('research entries keep accepted, published, poster, review, and registration states distinct', async ({
  page,
}, testInfo) => {
  await page.goto('/research')
  await expect(page.locator('.publication-entry')).toHaveCount(7)
  const access = page.locator('#access-manuscript')
  await expect(access).toContainText('Published journal article')
  await expect(access).toContainText('Published in IEEE Access, 2026')
  await expect(access).toContainText(
    'Tahmid Hasan Sakib, Abhijeet Solanki, Wesam Al Amiri, Syed Rafay Hasan, Syed Ali Asad Rizvi, Terry N. Guo',
  )
  await expect(access).toContainText('10.1109/ACCESS.2026.3756624')
  await expect(
    access.getByRole('link', { name: 'IEEE Xplore record' }),
  ).toHaveAttribute('href', 'https://ieeexplore.ieee.org/document/11810615/')

  const mecc = page.locator('#mecc-2025')
  await expect(mecc).toContainText('Conference extended abstract / poster')
  await expect(mecc).toContainText('personally presented')
  await expect(mecc).toContainText('October 5–8, 2025')
  await expect(mecc).toContainText('10.5281/zenodo.17497276')
  await expect(
    mecc.getByRole('link', { name: 'Zenodo record' }),
  ).toHaveAttribute('href', 'https://zenodo.org/records/17497276')

  const pulse = page.locator('#pulse-manuscript')
  await expect(pulse).toContainText('Manuscript under review')
  await expect(pulse).toContainText(
    'Submitted and under review, IEEE VTC 2027-Spring',
  )
  const redap = page.locator('#redap-manuscript')
  await expect(redap).toContainText('Registered / in preparation')
  await expect(redap).toContainText(
    'CVPR 2027 registered; full submission pending',
  )
  await expect(redap).not.toContainText('under review')
  await expect(page.locator('a[href$=".pdf"], a[download]')).toHaveCount(0)
  for (const id of ['satc-2026', 'milcom-2025', 'acmi-2021']) {
    await expect(page.locator(`#${id}`)).toContainText(
      'Published conference papers',
    )
    await expect(page.locator(`#${id} .text-link`)).toHaveAttribute(
      'href',
      /https:\/\/doi.org\/10.1109\//,
    )
  }
  for (const [id, url] of [
    ['satc-2026', 'https://doi.org/10.1109/SATC69565.2026.11542547'],
    ['milcom-2025', 'https://doi.org/10.1109/MILCOM64451.2025.11309897'],
    ['acmi-2021', 'https://doi.org/10.1109/ACMI53878.2021.9528252'],
  ]) {
    await expect(page.locator(`#${id} .text-link`)).toHaveAttribute('href', url)
  }
  await page.getByLabel('Category').selectOption('Published journal article')
  await expect(page.locator('.publication-entry')).toHaveCount(1)
  await expect(access).toBeVisible()
  await page.getByLabel('Category').selectOption('Manuscript under review')
  await expect(page.locator('.publication-entry')).toHaveCount(1)
  await expect(pulse).toBeVisible()
  await page.getByLabel('Category').selectOption('Registered / in preparation')
  await expect(page.locator('.publication-entry')).toHaveCount(1)
  await expect(redap).toBeVisible()
  await page.getByLabel('Category').selectOption('All')

  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.screenshot({
    path: `test-results/research-${testInfo.project.name}-light.png`,
    fullPage: true,
  })
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.screenshot({
    path: `test-results/research-${testInfo.project.name}-dark.png`,
    fullPage: true,
  })
})

test('independent IoT work and earlier project sources preserve deep links', async ({
  page,
}, testInfo) => {
  await page.goto('/projects')
  const earlier = page.locator('#undergraduate')
  await expect(
    earlier.getByRole('heading', { name: 'Independent & earlier projects' }),
  ).toBeVisible()
  await expect(earlier.locator('.project-card')).toHaveCount(6)
  const iotCard = earlier.locator('.project-card').filter({
    has: page.getByRole('link', {
      name: 'Network intrusion detection for IoT devices',
    }),
  })
  await expect(iotCard).toContainText('Independent project')
  await expect(iotCard).not.toContainText('Undergraduate project')
  await page.screenshot({
    path: `test-results/projects-${testInfo.project.name}-light.png`,
    fullPage: true,
  })
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.screenshot({
    path: `test-results/projects-${testInfo.project.name}-dark.png`,
    fullPage: true,
  })

  await page.goto('/projects/iot')
  await expect(page.locator('.case-hero')).toContainText('Independent project')
  await expect(page.locator('#approach')).toContainText('CICIoT2023')
  await expect(page.locator('#resources a')).toHaveAttribute(
    'href',
    'https://github.com/Thsakib62/IoT-IDS-with-ML-and-DL',
  )
  await expect(page.locator('#resources a')).toHaveAttribute(
    'rel',
    'noopener noreferrer',
  )
  await page.goto('/projects/angthas')
  await expect(page.locator('#resources a')).toHaveCount(0)
  await page.goto('/projects/recommendation')
  await expect(page.locator('#resources a')).toHaveAttribute(
    'href',
    'https://www.kaggle.com/tahmidhasansakib/visual-product-recommendation-system-using-cnn',
  )
  await page.goto('/projects/metro')
  await expect(page.locator('#resources a')).toHaveAttribute(
    'href',
    'https://github.com/Thsakib62/MetroRail-Management-System',
  )
  await page.goto('/projects/tweet-classification')
  await expect(page.locator('#resources a')).toHaveAttribute(
    'href',
    'https://www.kaggle.com/tahmidhasansakib/suicidal-ideation-prediction-from-twitter',
  )
  await page.goto('/projects/ideation')
  await expect(page.locator('#resources a')).toHaveAttribute(
    'href',
    '/research#acmi-2021',
  )
  await page.goto('/projects/physical-attacks')
  await expect(page.locator('#resources')).toContainText('IEEE Access')
  await expect(page.locator('#resources a')).toHaveAttribute(
    'href',
    '/research#access-manuscript',
  )
  for (const route of [
    '/projects/iot',
    '/projects/recommendation',
    '/projects/metro',
    '/projects/tweet-classification',
  ]) {
    await page.goto(route)
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      route,
    ).toBe(true)
  }
})
