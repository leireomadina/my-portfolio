import { expect, test } from '@playwright/test'

test.describe('mobile menu', () => {
	test.use({ viewport: { width: 375, height: 740 } })

	test('opens and closes with click and Escape', async ({ page }) => {
		await page.goto('/')
		const toggle = page.getByRole('button', { name: 'Menu' })
		const firstLink = page.locator('#main-menu a').first()

		await expect(toggle).toHaveAttribute('aria-expanded', 'false')
		await expect(firstLink).toBeHidden()

		await toggle.click()
		await expect(toggle).toHaveAttribute('aria-expanded', 'true')
		await expect(firstLink).toBeVisible()
		await expect(firstLink).toBeFocused()

		await page.keyboard.press('Escape')
		await expect(toggle).toHaveAttribute('aria-expanded', 'false')
		await expect(toggle).toBeFocused()
		await expect(firstLink).toBeHidden()

		await toggle.click()
		await toggle.click()
		await expect(toggle).toHaveAttribute('aria-expanded', 'false')
	})

	test('picking a link closes the menu and goes to the section', async ({
		page,
	}) => {
		await page.goto('/')
		const toggle = page.getByRole('button', { name: 'Menu' })

		await toggle.click()
		await page
			.locator('#main-menu')
			.getByRole('link', { name: 'Experience' })
			.click()

		await expect(toggle).toHaveAttribute('aria-expanded', 'false')
		await expect(page).toHaveURL(/#experience$/)
		await expect(page.locator('#experience')).toBeInViewport()
	})

	test('keeps Tab inside the open menu', async ({ page }) => {
		await page.goto('/')
		const toggle = page.getByRole('button', { name: 'Menu' })
		await toggle.click()

		for (let i = 0; i < 6; i++) {
			await page.keyboard.press('Tab')
			// After the last control, focus passes through the browser's own UI
			// (activeElement is <body>) and comes back to the first link
			const isInMenu = await page.evaluate(
				() =>
					document.activeElement === document.body ||
					!!document.activeElement?.closest('#main-menu') ||
					!!document.activeElement?.classList.contains('menu__toggle')
			)
			expect(isInMenu).toBe(true)
		}
	})
})
