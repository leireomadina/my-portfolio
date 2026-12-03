import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const VIEWPORTS = {
	mobile: { width: 375, height: 740 },
	desktop: { width: 1440, height: 900 },
}

for (const colorScheme of ['light', 'dark'] as const) {
	for (const [viewportName, viewport] of Object.entries(VIEWPORTS)) {
		test(`home has no serious or critical axe violations (${colorScheme}, ${viewportName})`, async ({
			page,
		}) => {
			await page.setViewportSize(viewport)
			await page.emulateMedia({ colorScheme })
			await page.goto('/')
			await expect(page.locator('html')).toHaveClass(
				colorScheme === 'dark' ? /\bdark\b/ : /^(?!.*\bdark\b)/
			)

			const { violations } = await new AxeBuilder({ page }).analyze()
			const blocking = violations.filter(({ impact }) =>
				['serious', 'critical'].includes(impact ?? '')
			)

			expect(
				blocking.map(({ id, help, nodes }) => ({
					id,
					help,
					targets: nodes.map(({ target }) => target.join(' ')),
				}))
			).toEqual([])
		})
	}
}
