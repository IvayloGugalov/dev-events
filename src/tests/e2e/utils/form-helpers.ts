import { expect, Locator, type Page } from '@playwright/test'

/**
 * Helper functions for form interactions in e2e tests
 */

export async function fillInput(page: Page, selector: string, value: string): Promise<void> {
  // Support both name and id selectors
  let actualSelector = selector
  if (selector.startsWith('input[name=')) {
    // Convert input[name="title"] to #title
    const name = selector.match(/input\[name="([^"]+)"\]/)?.[1]
    if (name) {
      actualSelector = `#${name}`
    }
  } else if (selector.startsWith('textarea[name=')) {
    // Convert textarea[name="description"] to #description
    const name = selector.match(/textarea\[name="([^"]+)"\]/)?.[1]
    if (name) {
      actualSelector = `#${name}`
    }
  }

  const input = page.locator(actualSelector)
  // Use fill() directly which replaces the content, avoiding clear() timeout issues in Firefox
  await input.fill(value)
  await input.blur() // Trigger validation
}

export async function fillTextarea(page: Page, selector: string, value: string): Promise<void> {
  // Support both name and id selectors
  let actualSelector = selector
  if (selector.startsWith('textarea[name=')) {
    // Convert textarea[name="description"] to #description
    const name = selector.match(/textarea\[name="([^"]+)"\]/)?.[1]
    if (name) {
      actualSelector = `#${name}`
    }
  }

  const textarea = page.locator(actualSelector)
  // Use fill() directly which replaces the content, avoiding clear() timeout issues in Firefox
  await textarea.fill(value)
  await textarea.blur() // Trigger validation
}

export async function selectDate(page: Page, date: string): Promise<void> {
  // Format: YYYY-MM-DD
  const dateObj = new Date(date)
  if (Number.isNaN(dateObj.getTime())) {
    throw new Error(`Invalid date: ${date}`)
  }

  // Click the date picker trigger
  await page.click('button[id="date"]')

  // Select the date in the calendar
  // The calendar uses date-fns format (PPP) but accepts Date objects

  // Navigate to the correct year and month if needed
  // The calendar has dropdowns for month and year selection
  await page.click('[aria-label="Choose date"] [role="combobox"]') // Month dropdown trigger

  // Select the correct day
  const daySelector = `[aria-label="${dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })}"]`
  await page.click(daySelector)
}

export async function selectTime(page: Page, time: string): Promise<void> {
  // Format: HH:MM
  const timeInput = page.locator('input[type="time"]')
  await timeInput.fill(time)
  await timeInput.blur()
}

export async function selectMode(page: Page, mode: 'online' | 'offline' | 'hybrid'): Promise<void> {
  // Click the select trigger
  await page.click('[role="combobox"]')

  // Click the appropriate option
  await page.click(`[data-value="${mode}"]`)
}

export async function addAgendaItem(page: Page, text: string) {
  const inputs = page.locator('input[placeholder^="Agenda item"]')

  const before = await inputs.count()

  // Find the Add Agenda Item button directly - use text content for more reliable selection
  const addButton = page.getByRole('button', { name: 'Add Agenda Item' })
  await addButton.waitFor({ state: 'visible' })

  // Check if button is disabled before clicking
  const isDisabled = await addButton.isDisabled()
  if (isDisabled) {
    throw new Error('Cannot add agenda item: button is disabled (max 20 items reached)')
  }

  // Click the button
  await addButton.click()

  // Wait for the DOM to update and count to increase
  await page.waitForTimeout(100)

  // Wait for the new input to appear with a retry
  await expect(async () => {
    const count = await inputs.count()
    expect(count).toBe(before + 1)
  }).toPass({ timeout: 5000 })

  // Get the LAST input (the newly added one) - use nth(before) which is now the new item
  const newInput = inputs.nth(before)
  await newInput.click()
  await newInput.fill(text)

  await expect(newInput).toHaveValue(text)
}

export async function removeAgendaItem(page: Page, index: number): Promise<void> {
  const removeButtons = page.locator('button:has-text("Remove")')
  await removeButtons.nth(index).click()
}

export async function waitForValidationErrors(page: Page): Promise<void> {
  // Wait a bit for async validation to complete
  await page.waitForTimeout(100)
}

export async function getCharacterCount(page: Page, fieldSelector: string): Promise<number> {
  // Get the character count from the text display
  const field = page.locator(fieldSelector)
  const parent = field.locator('..')

  // The character count is in a span with format "123/1000"
  const countText = await parent.locator('span:last-child').textContent()
  const match = countText?.match(/(\d+)\//)
  return match ? Number.parseInt(match[1], 10) : 0
}

export function agendaSection(page: Page): Locator {
  // Use .first() to get the primary section if multiple matches exist
  // Also use a more specific filter - look for the button within a form or specific context
  return page.locator('div', {
    has: page.getByRole('button', { name: 'Add Agenda Item' }),
  }).first()
}

export function agendaInputs(page: Page): Locator {
  return agendaSection(page).locator('input[placeholder^="Agenda item"]')
}

export async function getAgendaItemCount(page: Page): Promise<number> {
  const inputs = page.locator('input[placeholder^="Agenda item"]')
  await expect(inputs.first()).toBeVisible()
  return await inputs.count()
}

export async function getAgendaItemText(page: Page, index: number): Promise<string> {
  const inputs = page.locator('input[placeholder^="Agenda item"]')
  await expect(inputs).toHaveCount(index + 1)
  return inputs.nth(index).inputValue()
}

export async function isSubmitButtonDisabled(page: Page): Promise<boolean> {
  const button = page.locator('button[type="submit"]')
  const isDisabled = await button.isDisabled()
  return isDisabled
}

export async function getErrorMessages(page: Page): Promise<string[]> {
  const errors = page.locator('.text-destructive')
  const count = await errors.count()
  const messages: string[] = []

  for (let i = 0; i < count; i++) {
    const text = await errors.nth(i).textContent()
    if (text) {
      messages.push(text.trim())
    }
  }

  return messages
}

export async function hasErrorMessage(page: Page, expectedMessage: string): Promise<boolean> {
  const errors = page.locator('.text-destructive')
  const count = await errors.count()

  for (let i = 0; i < count; i++) {
    const text = await errors.nth(i).textContent()
    if (text?.includes(expectedMessage)) {
      return true
    }
  }

  return false
}

export async function waitForNavigation(page: Page, timeout = 5000): Promise<void> {
  await page.waitForURL('**', { timeout })
}

export async function waitForSuccessToast(page: Page): Promise<void> {
  // Wait for any toast notification to appear
  await page.waitForSelector('li[data-sonner-toast]', { timeout: 5000 })
}

export async function submitForm(page: Page): Promise<void> {
  await page.click('button[type="submit"]')
}

export async function cancelForm(page: Page): Promise<void> {
  await page.click('a:has-text("Cancel")')
}
