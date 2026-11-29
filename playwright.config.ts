import { defineConfig, devices } from '@playwright/test'

const PORT = 4322
const BASE_URL = `http://localhost:${PORT}`

export default defineConfig({
	testDir: './e2e',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? 'github' : 'list',
	use: {
		baseURL: BASE_URL,
		// Transitions would make class and visibility checks timing-dependent
		reducedMotion: 'reduce',
		colorScheme: 'light',
		trace: 'retain-on-failure',
	},
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
	webServer: {
		// E2E=1 builds the images with Sharp, as /_vercel/image only exists on Vercel
		command: `pnpm build && pnpm preview --port ${PORT} --ignore-lock`,
		url: BASE_URL,
		env: { E2E: '1', ASTRO_PREVIEW_BACKGROUND: '0' },
		reuseExistingServer: false,
		timeout: 120_000,
	},
})
