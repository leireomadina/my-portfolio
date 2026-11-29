import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'
import sitemap from '@astrojs/sitemap'

// The end-to-end tests serve the build locally, where Vercel's /_vercel/image
// endpoint doesn't exist, so their build makes the images with Sharp instead
const isE2eBuild = process.env.E2E === '1'

// https://astro.build/config
export default defineConfig({
	site: 'https://leireomadina.vercel.app',
	integrations: [sitemap()],
	vite: {
		build: {
			cssMinify: 'esbuild',
			// Without a target, esbuild rewrites min/max-width media queries into range
			// syntax (`width>=680px`), which Safari < 16.4 ignores, breaking the layout there
			cssTarget: ['chrome105', 'edge105', 'firefox121', 'safari15.4'],
		},
	},
	adapter: vercel({
		imageService: !isE2eBuild,
		devImageService: 'sharp',
	}),
})
