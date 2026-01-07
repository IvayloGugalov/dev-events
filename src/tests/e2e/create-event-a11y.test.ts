import { expect, test } from '@playwright/test'

import { a11y } from './utils/a11y'

test.describe('Create Event Page - Accessibility', () => {
  test.skip('audits accessibility issues on create event page', async ({ page }) => {
    await page.goto('/create-event')

    await a11y({ page })
  })

  test('can navigate to create event page', async ({ page }) => {
    await page.goto('/create-event')

    await expect(page.locator('h1')).toContainText('Create New Event')
  })

  test('form fields have accessible labels', async ({ page }) => {
    await page.goto('/create-event')

    const titleInput = page.locator('#title')
    await expect(titleInput).toBeVisible()

    const titleId = await titleInput.getAttribute('id')
    const label = page.locator(`label[for="${titleId}"]`)
    await expect(label).toBeVisible()
  })

  test('date picker is accessible via keyboard', async ({ page }) => {
    await page.goto('/create-event')

    const dateButton = page.locator('button[id="date"]')
    await dateButton.focus()

    await expect(dateButton).toBeFocused()
  })

  test('submit button is accessible', async ({ page }) => {
    await page.goto('/create-event')

    const submitButton = page.locator('button[type="submit"]')
    await expect(submitButton).toBeVisible()
    await expect(submitButton).toContainText('Create Event')
  })

  test('cancel button is accessible', async ({ page }) => {
    await page.goto('/create-event')

    const cancelButton = page.locator('a:has-text("Cancel")')
    await expect(cancelButton).toBeVisible()
  })
})
