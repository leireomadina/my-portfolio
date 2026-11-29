import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import Socials from '@components/Socials.astro'
import { links } from '@data/socials.json'

describe('Socials', () => {
	it('renders the socials section with its hidden heading', async () => {
		const result = await renderAstroComponent(Socials)

		const section = result.querySelector('#socials')
		expect(section).not.toBeNull()
		expect(section?.querySelector('h2.visually-hidden')?.textContent).toBe(
			'Socials'
		)
	})

	it('renders every social link with an href and a label', async () => {
		const result = await renderAstroComponent(Socials)

		const anchors = [...result.querySelectorAll('#socials nav a')]
		expect(anchors).toHaveLength(links.length)
		for (const anchor of anchors) {
			expect(anchor.getAttribute('href')).toMatch(/^https:\/\//)
			expect(anchor.textContent?.trim()).not.toBe('')
		}
	})

	it('renders the photo with alt text', async () => {
		const result = await renderAstroComponent(Socials)

		const image = result.querySelector('img.socials__image')
		expect(image?.getAttribute('alt')).toBeTruthy()
		expect(image?.getAttribute('width')).toBeTruthy()
		expect(image?.getAttribute('height')).toBeTruthy()
	})
})
