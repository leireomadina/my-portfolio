import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import Menu from '@components/Menu.astro'
import { links } from '@data/menu.json'

describe('Menu', () => {
	it('renders a labelled nav with one link per menu.json entry', async () => {
		const result = await renderAstroComponent(Menu)

		expect(result.querySelector('nav.menu')?.getAttribute('aria-label')).toBe(
			'Main'
		)
		const anchors = [...result.querySelectorAll('#main-menu a.menu__link')]
		expect(anchors.map((anchor) => anchor.getAttribute('href'))).toEqual(
			links.map(({ href }) => href)
		)
		for (const anchor of anchors) {
			expect(anchor.textContent?.trim()).not.toBe('')
		}
	})

	it('starts with a closed toggle button that controls the menu list', async () => {
		const result = await renderAstroComponent(Menu)

		const toggle = result.querySelector('button.menu__toggle')
		expect(toggle?.getAttribute('type')).toBe('button')
		expect(toggle?.getAttribute('aria-expanded')).toBe('false')
		expect(toggle?.getAttribute('aria-label')).toBe('Menu')
		const controlsId = toggle?.getAttribute('aria-controls') ?? ''
		expect(result.getElementById(controlsId)?.tagName).toBe('UL')
	})

	it('places the slot between the links and the toggle', async () => {
		const result = await renderAstroComponent(Menu, {
			slots: { default: '<button class="slotted">Theme</button>' },
		})

		const children = [...(result.querySelector('nav.menu')?.children ?? [])]
		expect(children.map((child) => child.className.split(' ')[0])).toEqual([
			'menu__list',
			'slotted',
			'menu__toggle',
		])
	})
})
