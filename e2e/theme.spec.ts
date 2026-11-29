import { expect, test } from '@playwright/test'

test.describe('theme toggle', () => {
	test('switches the theme and keeps it after a reload', async ({ page }) => {
		await page.goto('/')
		const html = page.locator('html')
		const toggle = page.getByRole('button', { name: 'Dark theme' })

		const expectTheme = async (theme: 'dark' | 'light') => {
			const isDark = theme === 'dark'
			if (isDark) {
				await expect(html).toHaveClass(/\bdark\b/)
			} else {
				await expect(html).not.toHaveClass(/\bdark\b/)
			}
			await expect(toggle).toHaveAttribute('aria-pressed', String(isDark))
		}

		await expectTheme('light')

		await toggle.click()
		await expectTheme('dark')

		await page.reload()
		await expectTheme('dark')

		await toggle.click()
		await expectTheme('light')

		await page.reload()
		await expectTheme('light')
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
			await expect(
				page.getByRole('button', { name: 'Dark theme' })
			).toHaveAttribute('aria-pressed', String(colorScheme === 'dark'))
		})
	}

	test('a saved choice wins over the system setting', async ({ page }) => {
		await page.emulateMedia({ colorScheme: 'dark' })
		await page.addInitScript(() =>
			window.localStorage.setItem('COLOUR_MODE', 'LIGHT')
		)

		await page.goto('/')

		await expect(page.locator('html')).not.toHaveClass(/\bdark\b/)
	})
})
