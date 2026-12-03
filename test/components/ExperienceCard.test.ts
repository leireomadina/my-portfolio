import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import ExperienceCard from '@components/ExperienceCard.astro'

const PROPS = {
	id: 1,
	title: "Software <i class='experience-card__highlight'>developer</i>",
	company: 'Kaytek',
	url: 'https://www.kaytek.es/',
	date: { start: '2024', end: 'currently' },
	projects: [
		{ id: 1, text: 'First project' },
		{ id: 2, text: 'Second project' },
	],
	tags: [{ id: 1, text: 'Vue.js' }],
}

describe('ExperienceCard', () => {
	it('renders the number, the title with its HTML highlight and the dates', async () => {
		const result = await renderAstroComponent(ExperienceCard, { props: PROPS })

		expect(result.querySelector('.experience-card__number')?.textContent).toBe(
			'01'
		)
		const title = result.querySelector('h3.experience-card__title')
		expect(title?.textContent).toBe('Software developer')
		expect(
			title?.querySelector('i.experience-card__highlight')?.textContent
		).toBe('developer')
		const times = [...result.querySelectorAll('.experience-card__dates time')]
		expect(times.map((time) => time.textContent)).toEqual(['2024', 'currently'])
	})

	it('links the company in a new tab when it has a url', async () => {
		const result = await renderAstroComponent(ExperienceCard, { props: PROPS })

		const link = result.querySelector('.experience-card__company a')
		expect(link?.getAttribute('href')).toBe('https://www.kaytek.es/')
		expect(link?.getAttribute('rel')).toContain('noopener')
		expect(link?.querySelector('h4')?.textContent?.trim()).toBe('Kaytek')
		expect(link?.classList.contains('link--inline')).toBe(true)
		expect(link?.textContent).not.toMatch(/\b(at|as)\b/)
		expect(
			result.querySelector('.experience-card__company')?.textContent
		).toContain('at')
	})

	it('shows a freelance company as plain text, after "as"', async () => {
		const result = await renderAstroComponent(ExperienceCard, {
			props: { ...PROPS, company: 'Freelance', url: undefined },
		})

		const company = result.querySelector('.experience-card__company')
		expect(company?.querySelector('a')).toBeNull()
		expect(company?.querySelector('h4')?.textContent).toBe('Freelance')
		expect(
			company
				?.querySelector('span.experience-card__subtitle')
				?.textContent?.trim()
		).toBe('as')
	})

	it('renders every project and tag', async () => {
		const result = await renderAstroComponent(ExperienceCard, { props: PROPS })

		const projects = [...result.querySelectorAll('.experience-card__project')]
		expect(projects.map((project) => project.textContent)).toEqual([
			'First project',
			'Second project',
		])
		expect(result.querySelectorAll('.experience-card__tags .tag')).toHaveLength(
			1
		)
	})
})
