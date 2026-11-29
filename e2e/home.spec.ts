import { expect, test } from '@playwright/test'

test('home loads with no console errors and no failed requests', async ({
	page,
}) => {
	const errors: string[] = []
	page.on('console', (message) => {
		if (message.type() === 'error') errors.push(message.text())
	})
	page.on('pageerror', (error) => errors.push(error.message))
	page.on('requestfailed', (request) =>
		errors.push(`${request.url()} failed: ${request.failure()?.errorText}`)
	)
	page.on('response', (response) => {
		if (response.status() >= 400)
			errors.push(`${response.url()} returned ${response.status()}`)
	})

	await page.goto('/')
	// The photo is lazy-loaded, so scroll to it before checking it loaded
	const photo = page.locator('img.socials__image')
	await photo.scrollIntoViewIfNeeded()
	await expect(photo).toHaveJSProperty('complete', true)
	expect(
		await photo.evaluate((img: HTMLImageElement) => img.naturalWidth)
	).toBeGreaterThan(0)
	await page.waitForLoadState('networkidle')

	await expect(page).toHaveTitle(/Leire Ordeñana Madina/)
	expect(errors).toEqual([])
})
