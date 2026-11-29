import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import Header from '@components/Header.astro'
import { person } from '@data/person.json'

describe('Header', () => {
	it('renders one h1 with the name and role', async () => {
		const result = await renderAstroComponent(Header)

		const headings = result.querySelectorAll('h1')
		expect(headings).toHaveLength(1)
		expect(headings[0].querySelector('.header__role')?.textContent).toBe(
			person.role
		)
	})

	it('renders the tagline as a paragraph, with spaces kept around the highlights', async () => {
		const result = await renderAstroComponent(Header)

		const tagline = result.querySelector('p.header__title')
		expect(tagline?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
			'I build digital products with intention and care'
		)
	})

	it('puts the theme toggle inside the menu, before the hamburger', async () => {
		const result = await renderAstroComponent(Header)

		const buttons = [...result.querySelectorAll('nav.menu button')]
		expect(buttons.map((button) => button.className.split(' ')[0])).toEqual([
			'theme-toggle',
			'menu__toggle',
		])
	})

	it('gives every menu link an href and a label', async () => {
		const result = await renderAstroComponent(Header)

		for (const anchor of result.querySelectorAll('header a')) {
			expect(anchor.getAttribute('href')).toBeTruthy()
			expect(anchor.textContent?.trim()).not.toBe('')
		}
	})
})
