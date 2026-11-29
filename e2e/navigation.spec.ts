import { expect, test } from '@playwright/test'

const SECTIONS = ['About', 'Socials', 'Experience']

test.describe('navigation', () => {
	test.use({ viewport: { width: 1440, height: 900 } })

	test('header links reach each section', async ({ page }) => {
		await page.goto('/')
		const nav = page.getByRole('navigation', { name: 'Main' })

		for (const name of SECTIONS) {
			await nav.getByRole('link', { name }).click()
			await expect(page).toHaveURL(new RegExp(`#${name.toLowerCase()}$`))
			// The section headings are visually hidden, so check the section itself
			await expect(page.locator(`#${name.toLowerCase()}`)).toBeInViewport()
		}
	})

	test('the skip link is the first tab stop and moves focus to the main content', async ({
		page,
	}) => {
		await page.goto('/')

		await page.keyboard.press('Tab')
		const skipLink = page.getByRole('link', { name: 'Skip to content' })
		await expect(skipLink).toBeFocused()
		await expect(skipLink).toBeInViewport()

		await page.keyboard.press('Enter')
		await expect(page.locator('main')).toBeFocused()

		// The next tab stop is inside main, past the header's links
		await page.keyboard.press('Tab')
		const isInMain = await page.evaluate(
			() => !!document.activeElement?.closest('main')
		)
		expect(isInMain).toBe(true)
	})
})
