import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import Card from '@components/Card.astro'

const PROPS = {
	id: 1,
	title: 'My project',
	subtitle: 'A subtitle',
	text: 'What it does',
	tags: [
		{ id: 1, text: 'Astro' },
		{ id: 2, text: 'CSS' },
	],
	links: [
		{
			href: 'https://github.com/example',
			title: 'See the code',
			icon: 'github',
		},
		{ href: 'https://example.com', title: 'Visit the page' },
	],
}

describe('Card', () => {
	it('renders the number, title, subtitle, text and tags', async () => {
		const result = await renderAstroComponent(Card, { props: PROPS })

		expect(result.querySelector('article.card')).not.toBeNull()
		expect(result.querySelector('.card__number')?.textContent).toBe('01')
		expect(result.querySelector('h3.card__title')?.textContent).toBe(
			'My project'
		)
		expect(result.querySelector('h4.card__subtitle')?.textContent).toBe(
			'A subtitle'
		)
		expect(result.querySelector('.card__text')?.textContent).toBe(
			'What it does'
		)
		const tags = [...result.querySelectorAll('.tag__text')].map(
			(tag) => tag.textContent
		)
		expect(tags).toEqual(['Astro', 'CSS'])
	})

	it('renders each link as an external link with an accessible name', async () => {
		const result = await renderAstroComponent(Card, { props: PROPS })

		const links = [...result.querySelectorAll('a.card__link')]
		expect(links).toHaveLength(2)
		for (const link of links) {
			expect(link.getAttribute('target')).toBe('_blank')
			expect(link.getAttribute('rel')).toContain('noopener')
			expect(link.getAttribute('title')).toBeTruthy()
		}
	})

	it('leaves out the optional parts when they are not given', async () => {
		const result = await renderAstroComponent(Card, {
			props: { title: 'Only a title', tags: [] },
		})

		expect(result.querySelector('.card__number')).toBeNull()
		expect(result.querySelector('.card__subtitle')).toBeNull()
		expect(result.querySelector('.card__text')).toBeNull()
		expect(result.querySelector('a')).toBeNull()
	})
})
