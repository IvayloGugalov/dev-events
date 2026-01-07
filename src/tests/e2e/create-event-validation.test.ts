import { expect, test } from '@playwright/test'

import { addAgendaItem, getAgendaItemCount } from './utils/form-helpers'

test.describe('Create Event Form - Basic Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/create-event')
  })

  test('page loads successfully', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Create New Event')
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('all form fields are present', async ({ page }) => {
    // Check all main form fields exist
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

  test('can fill in title field', async ({ page }) => {
    const input = page.locator('#title')
    await input.fill('Test Event Title')
    await expect(input).toHaveValue('Test Event Title')
  })

  test('can fill in description field', async ({ page }) => {
    const textarea = page.locator('#description')
    await textarea.click()
    await textarea.pressSequentially('This is a test description', { delay: 5 })

    await expect(textarea).toHaveValue('This is a test description')
    await expect(page.getByText('26/1000')).toBeVisible()
  })

  test('can fill in overview field', async ({ page }) => {
    const textarea = page.locator('#overview')
    const overviewBlock = page.locator('div', { has: textarea })
    const counter = overviewBlock.getByText(/\d+\/500/)

    await textarea.pressSequentially('Test overview', { delay: 10 })
    await expect(textarea).toHaveValue('Test overview')

    // Check character count updates
    await expect(counter).toContainText('13/500')
  })

  test('can open date picker', async ({ page }) => {
    const dateButton = page.locator('button[id="date"]')
    await dateButton.click({ force: true })

    // Calendar should appear - check for the popover content with data-state=open
    // The calendar from react-day-picker renders a table within the popover
    const popover = page.locator('[data-slot="popover-content"][data-state="open"]')
    await expect(popover).toBeVisible()

    // Also verify the calendar/table is visible within the popover
    const calendar = popover.locator('table')
    await expect(calendar).toBeVisible()
  })

  test('can fill time input', async ({ page }) => {
    const timeInput = page.locator('input[type="time"]')
    await timeInput.fill('14:30')
    await expect(timeInput).toHaveValue('14:30')
  })

  test('mode selector shows default value', async ({ page }) => {
    const modeTrigger = page.locator('[role="combobox"]')
    await expect(modeTrigger).toContainText('Offline')
  })

  test('can add agenda items', async ({ page }) => {
    let count = await getAgendaItemCount(page)
    expect(count).toBe(1)

    await addAgendaItem(page, 'Second agenda item')

    count = await getAgendaItemCount(page)
    expect(count).toBe(2)
  })

  test('agenda item counter updates', async ({ page }) => {
    const countText = page.locator('text=/\\d+\\/20 items/')
    await expect(countText).toContainText('1/20 items')

    await addAgendaItem(page, 'New item')
    await expect(countText).toContainText('2/20 items')
  })

  test('submit button is present', async ({ page }) => {
    const submitButton = page.locator('button[type="submit"]')
    await expect(submitButton).toBeVisible()
    await expect(submitButton).toContainText('Create Event')
  })

  test('cancel button navigates to home', async ({ page }) => {
    await page.getByRole('link', { name: 'Cancel' }).click()

    await expect(page).toHaveURL('/')
  })

  test('description character count works in real-time', async ({ page }) => {
    const textarea = page.locator('#description')
    const descBlock = page.locator('div', { has: textarea })
    const counter = descBlock.getByText(/\d+\/1000/)

    await expect(counter).toHaveText('0/1000')

    await textarea.click()
    await page.keyboard.type('Hello')
    await expect(counter).toHaveText('5/1000')

    await textarea.press(process.platform === 'darwin' ? 'Meta+A' : 'Control+A')
    await textarea.press('Backspace')
    await page.keyboard.type('A'.repeat(100))
    await expect(counter).toHaveText('100/1000')
  })

  test('overview character count works in real-time', async ({ page }) => {
    const textarea = page.locator('#overview')

    const overviewBlock = page.locator('div', { has: textarea })
    const counter = overviewBlock.getByText(/\d+\/500/)

    await expect(counter).toHaveText('0/500')

    await textarea.click()
    await textarea.pressSequentially('Hello', { delay: 10 })
    await expect(counter).toHaveText('5/500')

    await textarea.press(process.platform === 'darwin' ? 'Meta+A' : 'Control+A')
    await textarea.press('Backspace')
    await textarea.pressSequentially('A'.repeat(50), { delay: 0 })
    await expect(counter).toHaveText('50/500')
  })
})

test.describe('Create Event Form - Form Submission', () => {
  test('fills form with valid data', async ({ page }) => {
    await page.goto('/create-event')

    // Fill in the form with valid data
    await page.locator('#title').fill('Test Developer Conference 2025')
    await page
      .locator('#description')
      .fill('A comprehensive conference covering the latest in web development.')
    await page
      .locator('#overview')
      .fill('Premier developer conference featuring talks on React and Node.js.')
    await page.locator('#image').fill('https://example.com/event-image.jpg')
    await page.locator('#venue').fill('Tech Convention Center')
    await page.locator('#location').fill('San Francisco, CA')

    await page.click('button[id="date"]')
    const popover = page.locator('[data-slot="popover-content"][data-state="open"]')
    await expect(popover).toBeVisible()
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const day = tomorrow.getDate()
    await popover.locator(`button:has-text("${day}")`).first().click()

    await page.locator('input[type="time"]').fill('09:00')
    await page.locator('#audience').fill('Full-stack Developers')
    await page.locator('#organizer').fill('DevEvents Inc.')

    // Add agenda item
    const firstAgendaInput = page.locator('input[placeholder^="Agenda item"]').first()
    await firstAgendaInput.fill('Opening keynote')

    // Verify form is filled
    await expect(page.locator('#title')).toHaveValue('Test Developer Conference 2025')
  })
})
