import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import Link from '@components/Link.astro'

describe('Link', () => {
	it('opens an internal link in the same tab, without rel', async () => {
		const result = await renderAstroComponent(Link, {
			props: { href: '#about', title: 'Go to About' },
			slots: { default: 'About' },
		})

		const link = result.querySelector('a')
		expect(link?.getAttribute('href')).toBe('#about')
		expect(link?.getAttribute('target')).toBe('_self')
		expect(link?.hasAttribute('rel')).toBe(false)
		expect(link?.classList.contains('link')).toBe(true)
	})

	it('opens an external link in a new tab with rel="noopener noreferrer"', async () => {
		const result = await renderAstroComponent(Link, {
			props: {
				href: 'https://example.com',
				title: 'Visit Example',
				isExternalLink: true,
			},
			slots: { default: 'Example' },
		})

		const link = result.querySelector('a')
		expect(link?.getAttribute('target')).toBe('_blank')
		expect(link?.getAttribute('rel')?.split(' ')).toEqual(
			expect.arrayContaining(['noopener', 'noreferrer'])
		)
	})

	it('has an accessible name from its text and title', async () => {
		const result = await renderAstroComponent(Link, {
			props: { href: 'https://example.com', title: 'Visit Example' },
			slots: { default: 'Example' },
		})

		const link = result.querySelector('a')
		expect(link?.textContent?.trim()).toBe('Example')
		expect(link?.getAttribute('title')).toBe('Visit Example')
	})

	it('adds the class passed by the parent', async () => {
		const result = await renderAstroComponent(Link, {
			props: { href: '#', title: 'Link', class: 'menu__link' },
		})

		expect(result.querySelector('a.link.menu__link')).not.toBeNull()
	})

	it('adds the inline modifier only when isInline is set', async () => {
		const inline = await renderAstroComponent(Link, {
			props: { href: '#', title: 'Link', isInline: true },
		})
		const plain = await renderAstroComponent(Link, {
			props: { href: '#', title: 'Link' },
		})

		expect(inline.querySelector('a.link.link--inline')).not.toBeNull()
		expect(plain.querySelector('a.link--inline')).toBeNull()
	})
})
