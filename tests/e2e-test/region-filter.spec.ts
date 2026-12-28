import {
	countryCards,
	expect,
	expectSearchParams,
	gotoHydrated,
	test,
} from "./support/fixtures";

function openRegionMenu(page: import("@playwright/test").Page) {
	return page.getByRole("button", { name: /filter by region/i }).click();
}

test.describe("region filter", () => {
	test("lists all regions with the current selection checked", async ({
		page,
	}) => {
		await gotoHydrated(page, "/");
		await openRegionMenu(page);

		await expect(page.getByRole("menuitemradio")).toHaveText([
			"All Region",
			"Africa",
			"Americas",
			"Antarctic",
			"Antarctic Ocean",
			"Asia",
			"Europe",
			"Oceania",
			"Polar",
		]);
		await expect(
			page.getByRole("menuitemradio", { name: /^All Region$/ }),
		).toHaveAttribute("aria-checked", "true");
	});

	test("filters by region, paginates the results and resets the page", async ({
		page,
	}) => {
		await gotoHydrated(page, "/?page=2");
		await expect(page.getByText("page 2 of 11")).toBeVisible();

		await openRegionMenu(page);
		await page.getByRole("menuitemradio", { name: /^Europe$/ }).click();

		await expectSearchParams(page, { page: "1", region: "europe" });
		await expect(page.getByText("page 1 of 3")).toBeVisible();
		await expect(countryCards(page)).toHaveCount(24);
		await expect(page.locator("main").getByText("Region: Europe")).toHaveCount(
			24,
		);

		await page.getByRole("link", { name: /next page/i }).click();
		await expect(page.getByText("page 2 of 3")).toBeVisible();
		await expect(page.locator("main").getByText("Region: Europe")).toHaveCount(
			24,
		);

		await page.getByRole("link", { name: /next page/i }).click();
		await expect(page.getByText("page 3 of 3")).toBeVisible();
		await expect(countryCards(page)).toHaveCount(5);
		await expect(
			page.getByRole("link", { name: /next page/i }),
		).toHaveAttribute("aria-disabled", "true");
	});

	test("marks the active region as checked and clears the filter", async ({
		page,
	}) => {
		await gotoHydrated(page, "/?region=europe");
		await expect(page.getByText("page 1 of 3")).toBeVisible();

		await openRegionMenu(page);
		const europe = page.getByRole("menuitemradio", { name: /^Europe$/ });
		await expect(europe).toHaveAttribute("aria-checked", "true");

		await page.getByRole("menuitemradio", { name: /^All Region$/ }).click();

		await expectSearchParams(page, { page: "1" });
		await expect(page.getByText("page 1 of 11")).toBeVisible();
		await expect(countryCards(page)).toHaveCount(24);

		await openRegionMenu(page);
		await expect(
			page.getByRole("menuitemradio", { name: /^All Region$/ }),
		).toHaveAttribute("aria-checked", "true");
	});

	test("supports deep-linking a multi-word region slug from the URL", async ({
		page,
	}) => {
		await gotoHydrated(page, "/?region=antarctic-ocean");

		await expectSearchParams(page, { page: "1", region: "antarctic-ocean" });
		await expect(page.getByText("page 1 of 1")).toBeVisible();
		await expect(countryCards(page)).toHaveText(["Bouvet Island"]);

		await openRegionMenu(page);
		await expect(
			page.getByRole("menuitemradio", { name: /^Antarctic Ocean$/ }),
		).toHaveAttribute("aria-checked", "true");
	});
});
