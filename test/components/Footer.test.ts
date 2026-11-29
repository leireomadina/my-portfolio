import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import Footer from '@components/Footer.astro'

describe('Footer', () => {
	it('renders a footer with the location', async () => {
		const result = await renderAstroComponent(Footer)

		const footer = result.querySelector('footer.footer')
		expect(footer).not.toBeNull()
		expect(footer?.textContent).toContain('Getxo')
	})
})
