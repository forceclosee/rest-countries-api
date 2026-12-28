import {
	countryCard,
	countryCards,
	expect,
	expectSearchParams,
	gotoHydrated,
	searchInput,
	test,
} from "./support/fixtures";

test.describe("country detail", () => {
	test("opens a country from the home page and shows its details", async ({
		page,
	}) => {
		await gotoHydrated(page, "/");
		await searchInput(page).fill("germany");

		await countryCard(page, "Germany").click();

		await expect(page).toHaveURL(/\/detail\/deu$/);
		await expect(page).toHaveTitle("Germany | Rest Countries");
		await expect(
			page.getByRole("heading", { level: 1, name: "Germany", exact: true }),
		).toBeVisible();

		const main = page.locator("main");
		await expect(main.getByText("Native Name: Deutschland")).toBeVisible();
		await expect(main.getByText("Population: 83,516,593")).toBeVisible();
		await expect(main.getByText("Region: Europe")).toBeVisible();
		await expect(main.getByText("Sub Region: Central Europe")).toBeVisible();
		await expect(main.getByText("Capital: Berlin")).toBeVisible();
		await expect(main.getByText("Top Level Domain: .de")).toBeVisible();
		await expect(main.getByText("Currencies: Euro (€)")).toBeVisible();
		await expect(main.getByText("Languages: German")).toBeVisible();
		await expect(
			page.getByRole("img", { name: "Germany flag" }),
		).toHaveAttribute("src", /flagcdn\.com\/de\.(svg|png)/);

		await expect(main.locator('a[href^="/detail/"]')).toHaveCount(9);
		await expect(
			main.getByRole("link", { name: "Austria", exact: true }),
		).toHaveAttribute("href", "/detail/aut");
		await expect(
			main.getByRole("link", { name: "France", exact: true }),
		).toHaveAttribute("href", "/detail/fra");
	});

	test("navigates to a border country and back home", async ({ page }) => {
		await gotoHydrated(page, "/detail/deu");

		await page
			.locator("main")
			.getByRole("link", { name: "France", exact: true })
			.click();

		await expect(page).toHaveURL(/\/detail\/fra$/);
		await expect(page).toHaveTitle("France | Rest Countries");
		await expect(
			page.getByRole("heading", { level: 1, name: "France", exact: true }),
		).toBeVisible();
		await expect(
			page.locator("main").getByText("Native Name: France"),
		).toBeVisible();

		await page.getByRole("link", { name: "Back" }).click();

		await expectSearchParams(page, { page: "1" });
		await expect(countryCards(page)).toHaveCount(24);
		await expect(page.getByText("page 1 of 11")).toBeVisible();
	});

	test("returns to the last list state after viewing a country or its border", async ({
		page,
	}) => {
		await gotoHydrated(page, "/?page=2&region=europe");
		await expect(page.getByText("page 2 of 3")).toBeVisible();

		const spain = countryCard(page, "Spain");
		await spain.scrollIntoViewIfNeeded();
		const scrollY = await page.evaluate(() => window.scrollY);
		expect(scrollY).toBeGreaterThan(0);

		await spain.click();
		await expect(page).toHaveURL(/\/detail\/esp$/);

		await page
			.locator("main")
			.getByRole("link", { name: "France", exact: true })
			.click();
		await expect(page).toHaveURL(/\/detail\/fra$/);

		await page.getByRole("link", { name: "Back" }).click();

		await expectSearchParams(page, { page: "2", region: "europe" });
		await expect(page.getByText("page 2 of 3")).toBeVisible();
		await expect(countryCards(page)).toHaveCount(24);
		await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scrollY);
	});

	test("looks up country codes case-insensitively", async ({ page }) => {
		await gotoHydrated(page, "/detail/DEU");

		await expect(page).toHaveTitle("Germany | Rest Countries");
		await expect(
			page.getByRole("heading", { level: 1, name: "Germany", exact: true }),
		).toBeVisible();
	});

	test("hides optional fields that are missing from the data", async ({
		page,
	}) => {
		await gotoHydrated(page, "/detail/ata");

		await expect(
			page.getByRole("heading", { level: 1, name: "Antarctica", exact: true }),
		).toBeVisible();

		const main = page.locator("main");
		await expect(main.getByText("Population: 1,000")).toBeVisible();
		await expect(main.getByText("Region: Polar")).toBeVisible();
		await expect(main.getByText("Sub Region: Antarctica")).toBeVisible();
		await expect(main.getByText("Top Level Domain: .aq")).toBeVisible();
		await expect(main.getByText("Languages: English, Russian")).toBeVisible();

		await expect(main.getByText(/^Capital:/)).toHaveCount(0);
		await expect(main.getByText(/^Currencies:/)).toHaveCount(0);
		await expect(main.getByText(/^Border Countries:/)).toHaveCount(0);
		await expect(main.locator('a[href^="/detail/"]')).toHaveCount(0);
	});

	test("shows a not found state for an unknown country code", async ({
		page,
	}) => {
		await gotoHydrated(page, "/detail/xyz");

		await expect(page).toHaveTitle("Country not found | Rest Countries");
		await expect(
			page.getByRole("heading", { level: 1, name: "Country Not Found" }),
		).toBeVisible();
		await expect(
			page.getByText(
				"We can't find the details of the country You are looking for.",
			),
		).toBeVisible();
		await expect(page.getByRole("link", { name: "Back" })).toBeVisible();
	});

	test("redirects /detail to the home page", async ({ page }) => {
		await gotoHydrated(page, "/detail");

		await expectSearchParams(page, { page: "1" });
		await expect(countryCards(page)).toHaveCount(24);
		await expect(page.getByText("page 1 of 11")).toBeVisible();
	});
});
