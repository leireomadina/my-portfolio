import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import Tag from '@components/Tag.astro'

describe('Tag', () => {
	it('renders its text inside the tag block', async () => {
		const result = await renderAstroComponent(Tag, {
			props: { text: 'Astro' },
		})

		const text = result.querySelector('.tag > .tag__text')
		expect(text?.tagName).toBe('P')
		expect(text?.textContent).toBe('Astro')
	})
})
