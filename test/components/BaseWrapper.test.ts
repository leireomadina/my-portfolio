import { describe, expect, it } from 'vitest'
import { renderAstroComponent } from '../helpers.ts'
import BaseWrapper from '@components/BaseWrapper.astro'

describe('BaseWrapper', () => {
	it('renders a div with the wrapper class and its slot', async () => {
		const result = await renderAstroComponent(BaseWrapper, {
			slots: { default: 'Wrapped content' },
		})

		const wrapper = result.querySelector('div')
		expect(wrapper?.classList.contains('wrapper')).toBe(true)
		expect(wrapper?.textContent).toContain('Wrapped content')
	})

	it('adds the class passed by the parent', async () => {
		const result = await renderAstroComponent(BaseWrapper, {
			props: { class: 'parent-class' },
		})

		expect(result.querySelector('.wrapper.parent-class')).not.toBeNull()
	})
})
