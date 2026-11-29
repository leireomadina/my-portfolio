import { expect, test, type Page } from '@playwright/test'

test.describe('theme toggle', () => {
	const getToggle = (page: Page) =>
		page.getByRole('button', { name: 'Dark theme' })

	const expectTheme = async (page: Page, theme: 'dark' | 'light') => {
		const isDark = theme === 'dark'
		const html = page.locator('html')
		if (isDark) {
			await expect(html).toHaveClass(/\bdark\b/)
		} else {
			await expect(html).not.toHaveClass(/\bdark\b/)
		}
		await expect(getToggle(page)).toHaveAttribute(
			'aria-pressed',
			String(isDark)
		)
	}

	test('switches the theme and keeps it after a reload', async ({ page }) => {
		await page.goto('/')
		const toggle = getToggle(page)

		await expectTheme(page, 'light')

		await toggle.click()
		await expectTheme(page, 'dark')

		await page.reload()
		await expectTheme(page, 'dark')

		await toggle.click()
		await expectTheme(page, 'light')

		await page.reload()
		await expectTheme(page, 'light')
	})

	for (const colorScheme of ['light', 'dark'] as const) {
		test(`first paint follows a ${colorScheme} system setting`, async ({
			page,
		}) => {
			await page.emulateMedia({ colorScheme })
			// Records the class as soon as <body> exists, before any module script runs
			await page.addInitScript(() => {
				new MutationObserver((_, observer) => {
					if (!document.body) return
					;(window as Window & { firstPaintClass?: string }).firstPaintClass =
						document.documentElement.className
					observer.disconnect()
				}).observe(document, { childList: true, subtree: true })
			})

			await page.goto('/')

			const firstPaintClass = await page.evaluate(
				() => (window as Window & { firstPaintClass?: string }).firstPaintClass
			)
			expect(firstPaintClass?.split(' ').includes('dark')).toBe(
				colorScheme === 'dark'
			)
			await expectTheme(page, colorScheme)
		})
	}

	test('a saved choice wins over the system setting', async ({ page }) => {
		await page.emulateMedia({ colorScheme: 'dark' })
		await page.addInitScript(() =>
			window.localStorage.setItem('COLOUR_MODE', 'LIGHT')
		)

		await page.goto('/')

		await expectTheme(page, 'light')
	})
})
