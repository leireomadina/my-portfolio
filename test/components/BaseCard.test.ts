import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import BaseCard from '@components/BaseCard.astro'

describe('BaseCard', () => {
	it('renders an article with the base-card class and its slot', async () => {
		const result = await renderAstroComponent(BaseCard, {
			slots: { default: 'Card content' },
		})

		const article = result.querySelector('article')
		expect(article?.classList.contains('base-card')).toBe(true)
		expect(article?.textContent).toContain('Card content')
	})

	it('adds the class passed by the parent', async () => {
		const result = await renderAstroComponent(BaseCard, {
			props: { class: 'parent-class' },
		})

		const article = result.querySelector('article')
		expect(article?.classList.contains('base-card')).toBe(true)
		expect(article?.classList.contains('parent-class')).toBe(true)
	})
})
