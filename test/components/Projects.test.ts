import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import Projects from '@components/Projects.astro'
import { projects } from '@data/projects.json'

describe('Projects', () => {
	it('renders one card per entry in projects.json', async () => {
		const result = await renderAstroComponent(Projects)

		expect(result.querySelector('section#projects')).not.toBeNull()
		const titles = [...result.querySelectorAll('.projects__item .card__title')]
		expect(titles.map((title) => title.textContent)).toEqual(
			projects.map(({ title }) => title)
		)
	})
})
