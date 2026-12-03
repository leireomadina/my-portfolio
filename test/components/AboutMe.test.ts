import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import AboutMe from '@components/AboutMe.astro'
import { person } from '@data/person.json'

describe('AboutMe', () => {
	it('renders the about section with its hidden heading', async () => {
		const result = await renderAstroComponent(AboutMe)

		const about = result.querySelector('#about')
		expect(about).not.toBeNull()
		expect(about?.querySelector('h2.visually-hidden')?.textContent).toBe(
			'About'
		)
	})

	it('links to the employer from person.json, in a new tab', async () => {
		const result = await renderAstroComponent(AboutMe)
		const { name, url, description } = person.employer

		const job = result.querySelector('.about__intro--job')
		const link = job?.querySelector('a')
		expect(link?.getAttribute('href')).toBe(url)
		expect(link?.textContent?.trim()).toBe(name)
		expect(link?.getAttribute('title')).toBe(`Visit ${name}'s website`)
		expect(link?.getAttribute('target')).toBe('_blank')
		expect(link?.getAttribute('rel')).toContain('noopener')
		expect(link?.classList.contains('link--inline')).toBe(true)
		expect(job?.textContent).toContain(description)
	})

	it('renders the years of experience and the specialities', async () => {
		const result = await renderAstroComponent(AboutMe)

		const titles = [...result.querySelectorAll('h3.about__title')].map(
			(title) => title.textContent
		)
		expect(titles).toEqual(['Years of experience', 'Specialized in'])
		expect(
			result.querySelectorAll('.about__list .about__content')
		).toHaveLength(3)
	})
})
