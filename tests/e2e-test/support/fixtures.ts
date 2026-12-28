import { test as base, expect, type Page } from "@playwright/test";

// Tiny placeholder served for flagcdn.com requests so the suite never depends
// on an external CDN (and doesn't log network errors on CI).
const FLAG_SVG =
	'<svg xmlns="http://www.w3.org/2000/svg" width="320" height="213"></svg>';

type Fixtures = {
	stubFlags: undefined;
};

export const test = base.extend<Fixtures>({
	stubFlags: [
		async ({ page }, use) => {
			await page.route("https://flagcdn.com/**", (route) =>
				route.fulfill({
					status: 200,
					contentType: "image/svg+xml",
					body: FLAG_SVG,
				}),
			);
			await use(undefined);
		},
		{ auto: true },
	],
});

export { expect };

/**
 * Waits until React has hydrated the server-rendered markup.
 *
 * The app is server-rendered, so interactive elements are already in the DOM
 * (and visible/clickable as far as Playwright is concerned) before React
 * attaches event handlers. In dev mode hydration can take ~1s; clicking
 * earlier silently does nothing. React attaches internal `__reactProps$…`
 * keys to hydrated DOM nodes, which gives us a deterministic signal that
 * doesn't depend on sleeps or network idle.
 */
export async function waitForHydration(page: Page) {
	await page.waitForFunction(
		() => {
			const element = document.querySelector("main") ?? document.body;
			return Object.keys(element).some((key) =>
				key.startsWith("__reactProps$"),
			);
		},
		undefined,
		{ timeout: 30_000 },
	);
}

export async function gotoHydrated(page: Page, path: string) {
	await page.goto(path);
	await waitForHydration(page);
}

export function searchInput(page: Page) {
	return page.getByRole("textbox", { name: "Search Country" });
}

export function countryCards(page: Page) {
	return page.locator("main h2");
}

export function countryCard(page: Page, name: string) {
	return page.getByRole("link").filter({
		has: page.getByRole("heading", { level: 2, name, exact: true }),
	});
}

export async function expectSearchParams(
	page: Page,
	expected: { page?: string; q?: string; region?: string },
) {
	await expect
		.poll(() => {
			const params = new URL(page.url()).searchParams;
			return {
				page: params.get("page") ?? undefined,
				q: params.get("q") ?? undefined,
				region: params.get("region") ?? undefined,
			};
		})
		.toEqual({
			page: undefined,
			q: undefined,
			region: undefined,
			...expected,
		});
}
