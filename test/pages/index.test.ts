import { describe, expect, it } from 'vitest'
import { renderAstroPage } from '../helpers.ts'
import Index from '@pages/index.astro'

describe('Home page', () => {
	it('has exactly one h1', async () => {
		const page = await renderAstroPage(Index)

		expect(page.querySelectorAll('h1')).toHaveLength(1)
	})

	it('has the skip link target and every menu target', async () => {
		const page = await renderAstroPage(Index)

		expect(page.querySelector('main#main')?.getAttribute('tabindex')).toBe('-1')
		for (const anchor of page.querySelectorAll('#main-menu a')) {
			const id = anchor.getAttribute('href')?.slice(1) ?? ''
			expect(page.getElementById(id)).not.toBeNull()
		}
	})

	it('underlines only the links inside running text', async () => {
		const page = await renderAstroPage(Index)

		const inlineLinks = [...page.querySelectorAll('a.link--inline')]
		expect(inlineLinks.length).toBeGreaterThan(1)
		for (const link of inlineLinks) {
			expect(
				link.closest('.about__intro--job, .experience-card__company')
			).not.toBeNull()
		}
		expect(
			page.querySelectorAll('.menu a.link--inline, .socials-nav a.link--inline')
		).toHaveLength(0)
	})
})
