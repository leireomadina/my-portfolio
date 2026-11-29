import { describe, expect, it } from 'vitest'
import { renderAstroPage } from '../helpers.ts'
import BaseLayout from '@layouts/BaseLayout.astro'
import { person } from '@data/person.json'

const SITE = 'https://leireomadina.vercel.app/'

describe('BaseLayout', () => {
	it('sets the language, title and description', async () => {
		const page = await renderAstroPage(BaseLayout)

		expect(page.documentElement.getAttribute('lang')).toBe('en')
		expect(page.title).toBe(`${person.name} | ${person.role}`)
		expect(
			page.querySelector('meta[name="description"]')?.getAttribute('content')
		).toBeTruthy()
	})

	it('points the canonical and Open Graph URLs to the production site', async () => {
		const page = await renderAstroPage(BaseLayout)

		const meta = (property: string) =>
			page
				.querySelector(`meta[property="${property}"]`)
				?.getAttribute('content')
		expect(
			page.querySelector('link[rel="canonical"]')?.getAttribute('href')
		).toBe(SITE)
		expect(meta('og:url')).toBe(SITE)
		expect(meta('og:title')).toBe(page.title)
		expect(meta('og:description')).toBeTruthy()
		expect(meta('og:image')).toBe(`${SITE}og-image.jpg`)
	})

	it('sets the theme in <head> before the first paint', async () => {
		const page = await renderAstroPage(BaseLayout)

		const scripts = [...page.head.querySelectorAll('script:not([type])')]
		expect(
			scripts.some((script) => script.textContent?.includes('COLOUR_MODE'))
		).toBe(true)
	})

	it('builds the Person structured data from person.json', async () => {
		const page = await renderAstroPage(BaseLayout)

		const schema = JSON.parse(
			page.querySelector('script[type="application/ld+json"]')?.textContent ??
				'{}'
		)
		expect(schema['@type']).toBe('Person')
		expect(schema.name).toBe(person.name)
		expect(schema.worksFor.name).toBe(person.employer.name)
	})

	it('starts the body with a skip link to the main content', async () => {
		const page = await renderAstroPage(BaseLayout)

		const skipLink = page.body.firstElementChild
		expect(skipLink?.classList.contains('skip-link')).toBe(true)
		expect(skipLink?.getAttribute('href')).toBe('#main')
	})
})
