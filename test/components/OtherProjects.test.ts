import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import OtherProjects from '@components/OtherProjects.astro'
import { projects } from '@data/otherProjects.json'

describe('OtherProjects', () => {
	it('renders its heading and one card per entry in otherProjects.json', async () => {
		const result = await renderAstroComponent(OtherProjects)

		expect(result.querySelector('h2.other-projects__title')?.textContent).toBe(
			'Other projects'
		)
		const titles = [
			...result.querySelectorAll('.other-projects__item .card__title'),
		]
		expect(titles.map((title) => title.textContent)).toEqual(
			projects.map(({ title }) => title)
		)
	})
})
