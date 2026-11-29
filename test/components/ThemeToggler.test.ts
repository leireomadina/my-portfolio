import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import ThemeToggler from '@components/ThemeToggler.astro'

describe('ThemeToggler', () => {
	it('starts as an unpressed, labelled button', async () => {
		const result = await renderAstroComponent(ThemeToggler)

		const button = result.querySelector('button.theme-toggle')
		expect(button?.getAttribute('aria-pressed')).toBe('false')
		expect(button?.getAttribute('aria-label')).toBe('Dark theme')
	})

	it('hides the icon from screen readers', async () => {
		const result = await renderAstroComponent(ThemeToggler)

		const icon = result.querySelector('svg.theme-toggle__icon')
		expect(icon?.getAttribute('aria-hidden')).toBe('true')
		expect(icon?.querySelector('.theme-toggle__sun')).not.toBeNull()
		expect(icon?.querySelector('.theme-toggle__moon')).not.toBeNull()
	})
})
