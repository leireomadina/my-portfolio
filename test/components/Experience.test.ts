import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import Experience from '@components/Experience.astro'
import { experience } from '@data/experience.json'

// "currently" sorts first, then later years before earlier ones
const toSortableYear = (year: string) =>
	year === 'currently' ? Infinity : Number(year)

describe('Experience', () => {
	it('renders the experience section with its hidden heading', async () => {
		const result = await renderAstroComponent(Experience)

		const section = result.querySelector('section#experience')
		expect(section?.querySelector('h2.visually-hidden')?.textContent).toBe(
			'Experience'
		)
	})

	it('renders one card per entry in experience.json, in data order', async () => {
		const result = await renderAstroComponent(Experience)

		const companies = [
			...result.querySelectorAll(
				'.experience__item h4.experience-card__subtitle'
			),
		].map((company) => company.textContent)
		expect(companies).toEqual(experience.map(({ company }) => company))
	})

	it('lists the entries from newest to oldest', async () => {
		const result = await renderAstroComponent(Experience)

		const dates = [...result.querySelectorAll('.experience-card__dates')].map(
			(dates) => {
				const [start, end] = [...dates.querySelectorAll('time')].map(
					(time) => time.textContent ?? ''
				)
				return [toSortableYear(end), toSortableYear(start)]
			}
		)
		const sorted = [...dates].sort((a, b) => b[0] - a[0] || b[1] - a[1])
		expect(dates).toEqual(sorted)
	})
})

describe('Experience with no entries', () => {
	afterEach(() => {
		vi.doUnmock('@data/experience.json')
		vi.resetModules()
	})

	it('renders the section and an empty list, with no broken cards', async () => {
		vi.resetModules()
		vi.doMock('@data/experience.json', () => ({ experience: [] }))
		const { default: EmptyExperience } =
			await import('@components/Experience.astro')

		const result = await renderAstroComponent(EmptyExperience)

		expect(result.querySelector('section#experience h2')).not.toBeNull()
		expect(result.querySelector('ul.experience__list')?.children).toHaveLength(
			0
		)
		expect(result.querySelector('.experience-card')).toBeNull()
	})
})
