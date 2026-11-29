import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import SocialsNav from '@components/SocialsNav.astro'
import { links } from '@data/socials.json'

describe('SocialsNav', () => {
	it('renders one link per social profile, with href and label', async () => {
		const result = await renderAstroComponent(SocialsNav)

		const anchors = [...result.querySelectorAll('nav a.socials-nav__link')]
		expect(anchors).toHaveLength(links.length)
		anchors.forEach((anchor, index) => {
			expect(anchor.getAttribute('href')).toBe(links[index].href)
			expect(anchor.textContent?.trim()).toBe(links[index].text)
			expect(anchor.getAttribute('title')).toBe(links[index].title)
		})
	})

	it('opens the profiles in a new tab with rel="noopener"', async () => {
		const result = await renderAstroComponent(SocialsNav)

		for (const anchor of result.querySelectorAll('a.socials-nav__link')) {
			expect(anchor.getAttribute('target')).toBe('_blank')
			expect(anchor.getAttribute('rel')).toContain('noopener')
		}
	})
})
