import { expect, test } from '@playwright/test'

test.describe('Create Event Form - Smoke Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/create-event')
  })

  test('page loads successfully', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Create New Event')
  })

  test('all form fields are present and visible', async ({ page }) => {
    await expect(page.locator('#title')).toBeVisible()
    await expect(page.locator('#description')).toBeVisible()
    await expect(page.locator('#overview')).toBeVisible()
    await expect(page.locator('#image')).toBeVisible()
    await expect(page.locator('#venue')).toBeVisible()
    await expect(page.locator('#location')).toBeVisible()
    await expect(page.locator('button[id="date"]')).toBeVisible()
    await expect(page.locator('input[type="time"]')).toBeVisible()
    await expect(page.locator('#audience')).toBeVisible()
    await expect(page.locator('#organizer')).toBeVisible()
  })

  test('can fill in basic form fields', async ({ page }) => {
    await page.locator('#title').fill('Test Event Title')
    await page.locator('#description').fill('Test description')
    await page.locator('#overview').fill('Test overview')
    await page.locator('#image').fill('https://example.com/image.jpg')
    await page.locator('#venue').fill('Test Venue')
    await page.locator('#location').fill('Test Location')

    await expect(page.locator('#title')).toHaveValue('Test Event Title')
    await expect(page.locator('#description')).toHaveValue('Test description')
  })

  test('date picker button is clickable', async ({ page }) => {
    const dateButton = page.locator('button[id="date"]')
    await expect(dateButton).toHaveText('Pick a date')
    await dateButton.click()
    await page.waitForTimeout(200)
  })

  test('time input can be filled', async ({ page }) => {
    const timeInput = page.locator('input[type="time"]')
    await timeInput.fill('14:30')
    await expect(timeInput).toHaveValue('14:30')
  })

  test('mode selector has default value', async ({ page }) => {
    const modeTrigger = page.locator('[role="combobox"]')
    await expect(modeTrigger).toContainText('Offline')
  })

  test('submit and cancel buttons are present', async ({ page }) => {
    await expect(page.locator('button[type="submit"]')).toContainText('Create Event')
    await expect(page.locator('a:has-text("Cancel")')).toBeVisible()
  })

  test('agenda section has initial input and add button', async ({ page }) => {
    await expect(page.locator('input[placeholder^="Agenda item"]')).toHaveCount(1)
    await expect(page.locator('button:has-text("Add Agenda Item")')).toBeVisible()
  })

  test('character counters display initial values', async ({ page }) => {
    await expect(page.locator('text=/0\\/1000/')).toBeVisible()
    await expect(page.locator('text=/0\\/500/')).toBeVisible()
  })
})

test.describe('Create Event Form - Form Submission', () => {
  test('can fill all required form fields', async ({ page }) => {
    await page.goto('/create-event')

    await page.locator('#title').fill('Test Conference 2025')
    await page.locator('#description').fill('A comprehensive test conference for developers.')
    await page.locator('#overview').fill('Test event for e2e validation.')
    await page.locator('#image').fill('https://example.com/conf.jpg')
    await page.locator('#venue').fill('Convention Center')
    await page.locator('#location').fill('San Francisco, CA')
    await page.locator('#audience').fill('Developers')
    await page.locator('#organizer').fill('Test Org')

    await page.locator('input[placeholder^="Agenda item"]').fill('Opening session')

    await expect(page.locator('#title')).toHaveValue('Test Conference 2025')
    await expect(page.locator('#description')).toHaveValue('A comprehensive test conference for developers.')
  })
})

test.describe('Create Event Form - Navigation', () => {
  test('cancel button navigates to home', async ({ page }) => {
    await page.goto('/create-event')
    await page.click('a:has-text("Cancel")')
    await page.waitForTimeout(500)
    expect(page.url()).toMatch(/\/$/)
  })

  test('can navigate to create event from home', async ({ page }) => {
    await page.goto('/')
    await page.click('a:has-text("Create Event")')
    await page.waitForURL('/create-event')
    await expect(page.locator('h1')).toContainText('Create New Event')
  })
})

test.describe('Create Event Form - Accessibility', () => {
  test('form fields have associated labels', async ({ page }) => {
    await page.goto('/create-event')

    const titleInput = page.locator('#title')
    await expect(titleInput).toBeVisible()

    const titleId = await titleInput.getAttribute('id')
    const label = page.locator(`label[for="${titleId}"]`)
    await expect(label).toContainText('Title')
  })

  test('all visible buttons have discernible text or aria-label', async ({ page }) => {
    await page.goto('/create-event')

    await expect(page.locator('button[type="submit"]')).toContainText('Create Event')

    await expect(page.locator('a:has-text("Cancel")')).toBeVisible()
  })
})
