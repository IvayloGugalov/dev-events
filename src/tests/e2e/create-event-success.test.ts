import { expect, test } from '@playwright/test'

test.describe('Create Event Form - User Interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/create-event')
  })

  test('date picker opens and closes', async ({ page }) => {
    const dateButton = page.locator('button[id="date"]')

    await dateButton.click({ force: true })

    const calendar = page.locator('[data-slot="calendar"]')
    await expect(calendar).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(calendar).not.toBeVisible()
  })

  test('date picker shows selected date', async ({ page }) => {
    const dateButton = page.locator('button[id="date"]')

    await dateButton.click()
    await page.waitForTimeout(200)

    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const day = tomorrow.getDate()

    await page.click(`button:has-text("${day}")`)

    await expect(dateButton).not.toHaveText('Pick a date')
  })

  test('time input accepts values', async ({ page }) => {
    const timeInput = page.locator('input[type="time"]')

    await timeInput.fill('09:00')
    await expect(timeInput).toHaveValue('09:00')

    await timeInput.fill('23:59')
    await expect(timeInput).toHaveValue('23:59')
  })

  test('agenda items can be added and counted', async ({ page }) => {
    const inputs = page.locator('input[placeholder^="Agenda item"]')
    let count = await inputs.count()
    expect(count).toBe(1)

    const addButton = page.locator('button').filter({ hasText: 'Add Agenda Item' })
    await expect(addButton).toBeEnabled()

    await addButton.click()
    await page.waitForTimeout(100)

    count = await inputs.count()
    expect(count).toBe(2)

    await page.locator('button').filter({ hasText: 'Add Agenda Item' }).click()
    await page.waitForTimeout(100)

    count = await inputs.count()
    expect(count).toBe(3)
  })

  test('mode selector is interactive', async ({ page }) => {
    const modeTrigger = page.locator('[role="combobox"]')

    await expect(modeTrigger).toContainText('Offline')

    await modeTrigger.click()

    const options = page.getByRole('option')
    await expect(options.first()).toBeVisible()
  })

  test('form fields retain values after interaction', async ({ page }) => {
    const titleInput = page.locator('#title')
    const descInput = page.locator('#description')

    await titleInput.fill('Test Event')
    await descInput.fill('Test Description')

    await expect(titleInput).toHaveValue('Test Event')
    await expect(descInput).toHaveValue('Test Description')
  })
})

test.describe('Create Event Form - Navigation', () => {
  test('cancel button returns to home', async ({ page }) => {
    await page.goto('/create-event')

    await page.getByRole('link', { name: 'Cancel' }).click()

    await expect(page).toHaveURL('/')
  })

  test('can navigate from home to create event', async ({ page }) => {
    await page.goto('/')

    await page.click('a:has-text("Create Event")')

    await page.waitForURL('/create-event')
    await expect(page.locator('h1')).toContainText('Create New Event')
  })
})

test.describe('Create Event Form - Layout', () => {
  test('form has proper heading', async ({ page }) => {
    await page.goto('/create-event')

    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('h1')).toContainText('Create New Event')
  })

  test('form fields have proper labels', async ({ page }) => {
    await page.goto('/create-event')

    const labelTexts = [
      'Title',
      'Description',
      'Overview',
      'Image URL',
      'Venue',
      'Location',
      'Date',
      'Time',
      'Mode',
      'Audience',
      'Organizer',
      'Agenda',
    ]

    for (const text of labelTexts) {
      await expect(page.locator('label').filter({ hasText: text })).toBeVisible()
    }
  })

  test('character counters are visible', async ({ page }) => {
    await page.goto('/create-event')

    const descCounter = page.locator('#description').locator('..').locator('span:last-child')
    await expect(descCounter).toContainText('0/1000')

    const overviewCounter = page.locator('#overview').locator('..').locator('span:last-child')
    await expect(overviewCounter).toContainText('0/500')
  })
})
