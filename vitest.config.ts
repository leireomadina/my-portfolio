/// <reference types="vitest" />
import { getViteConfig } from 'astro/config'

export default getViteConfig({
	test: {
		environment: './test/happy-dom-ssr-environment.ts',
		// Keeps Vitest away from the Playwright specs in e2e/
		include: ['test/**/*.test.ts'],
	},
})
