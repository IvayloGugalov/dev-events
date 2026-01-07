import { AxeBuilder } from '@axe-core/playwright'
import { expect, type Page } from '@playwright/test'

import { A11Y_TAGS } from '../constants'

type Options = {
  page: Page
}

/**
 * Runs accessibility audit using axe-core
 * @param options - Options containing the page to audit
 * @throws Will fail the test if accessibility violations are found
 */
export async function a11y(options: Options): Promise<void> {
  const { page } = options

  const accessibilityScanResults = await new AxeBuilder({ page })
    .disableRules(['color-contrast']) // Disable color contrast check for now
    .withTags(A11Y_TAGS)
    .analyze()

  const violations = accessibilityScanResults.violations

  if (violations.length > 0) {
    console.log(
      violations
        .map((violation) => {
          return `
==================================================
Description: ${violation.description}
Impact: ${violation.impact}
Help: ${violation.help}
Help URL: ${violation.helpUrl}
Failure Summary: ${violation.nodes[0]?.failureSummary}
HTML: ${violation.nodes[0]?.html}
==================================================
      `
        })
        .join('\n'),
    )
  }

  expect(violations.length).toBe(0)
}
