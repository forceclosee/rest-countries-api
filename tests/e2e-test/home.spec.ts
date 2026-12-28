import {
	countryCard,
	countryCards,
	expect,
	expectSearchParams,
	gotoHydrated,
	test,
} from "./support/fixtures";

test.describe("home page", () => {
	test("shows the first page of countries with pagination controls", async ({
		page,
	}) => {
		await gotoHydrated(page, "/");
		await expectSearchParams(page, { page: "1" });
		await expect(
			page.getByRole("heading", { level: 1, name: "Countries List" }),
		).toBeAttached();
		await expect(countryCards(page)).toHaveCount(24);

		const afghanistan = countryCard(page, "Afghanistan");
		await expect(afghanistan).toContainText("Population: 42,647,492");
		await expect(afghanistan).toContainText("Region: Asia");
		await expect(afghanistan).toContainText("Capital: Kabul");
		await expect(afghanistan).toHaveAttribute("href", "/detail/afg");
		await expect(
			page.getByRole("img", { name: "Afghanistan flag" }),
		).toHaveAttribute("src", /flagcdn\.com\/af\.(svg|png)/);

		await expect(page.getByText("page 1 of 11")).toBeVisible();

		const previous = page.getByRole("link", { name: /previous page/i });
		const next = page.getByRole("link", { name: /next page/i });

		await expect(previous).toHaveAttribute("aria-disabled", "true");
		await expect(previous).not.toHaveAttribute("href");
		await expect(next).not.toHaveAttribute("aria-disabled");
		await expect(next).toHaveAttribute("href", "/?page=2");
	});

	test("navigates to the next and previous page", async ({ page }) => {
		await gotoHydrated(page, "/");

		await page.getByRole("link", { name: /next page/i }).click();
		await expectSearchParams(page, { page: "2" });
		await expect(page.getByText("page 2 of 11")).toBeVisible();
		await expect(countryCards(page).first()).toHaveText("Bermuda");
		await expect(
			page.getByRole("link", { name: /previous page/i }),
		).toHaveAttribute("href", "/?page=1");

		await page.getByRole("link", { name: /previous page/i }).click();
		await expectSearchParams(page, { page: "1" });
		await expect(page.getByText("page 1 of 11")).toBeVisible();
		await expect(countryCards(page).first()).toHaveText("Afghanistan");
	});

	test("shows the remaining countries on the last page and disables next", async ({
		page,
	}) => {
		await gotoHydrated(page, "/?page=11");

		await expectSearchParams(page, { page: "11" });
		await expect(countryCards(page)).toHaveCount(10);
		await expect(page.getByText("page 11 of 11")).toBeVisible();
		await expect(
			page.getByRole("link", { name: /next page/i }),
		).toHaveAttribute("aria-disabled", "true");
		await expect(
			page.getByRole("link", { name: /previous page/i }),
		).toHaveAttribute("href", "/?page=10");
	});

	test("clamps an out-of-range page to the last available page", async ({
		page,
	}) => {
		await gotoHydrated(page, "/?page=999");

		await expectSearchParams(page, { page: "11" });
		await expect(page.getByText("page 11 of 11")).toBeVisible();
		await expect(countryCards(page)).toHaveCount(10);
	});

	test("falls back to defaults for invalid search params", async ({ page }) => {
		await gotoHydrated(page, "/?page=0&region=mars");

		await expectSearchParams(page, { page: "1" });
		await expect(page.getByText("page 1 of 11")).toBeVisible();
		await expect(countryCards(page)).toHaveCount(24);
	});
});
