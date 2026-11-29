import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import SkipLink from '@components/SkipLink.astro'

describe('SkipLink', () => {
	it('renders a "Skip to content" link to the given target', async () => {
		const result = await renderAstroComponent(SkipLink, {
			props: { href: '#main' },
		})

		const link = result.querySelector('a.skip-link')
		expect(link?.getAttribute('href')).toBe('#main')
		expect(link?.textContent?.trim()).toBe('Skip to content')
	})
})
