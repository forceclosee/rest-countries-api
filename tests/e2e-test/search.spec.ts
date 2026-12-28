import {
	countryCards,
	expect,
	expectSearchParams,
	gotoHydrated,
	searchInput,
	test,
} from "./support/fixtures";

test.describe("search", () => {
	test("filters countries by name and updates the URL", async ({ page }) => {
		await gotoHydrated(page, "/");

		await searchInput(page).fill("germany");

		await expectSearchParams(page, { page: "1", q: "germany" });
		await expect(countryCards(page)).toHaveText(["Germany"]);
		await expect(page.getByText("page 1 of 1")).toBeVisible();
	});

	test("matches names regardless of case and diacritics", async ({ page }) => {
		await gotoHydrated(page, "/");

		await searchInput(page).fill("curacao");
		await expectSearchParams(page, { page: "1", q: "curacao" });
		await expect(countryCards(page)).toHaveText(["Curaçao"]);

		// Substring match: "aland" matches both "Åland Islands" and "New Zealand".
		await searchInput(page).fill("ALAND");
		await expect(countryCards(page)).toHaveText([
			"Åland Islands",
			"New Zealand",
		]);
	});

	test("shows an empty state and clears the search with the clear button", async ({
		page,
	}) => {
		await gotoHydrated(page, "/");
		const input = searchInput(page);

		await input.fill("atlantis");
		await expectSearchParams(page, { page: "1", q: "atlantis" });
		await expect(
			page.getByText("No countries match your search"),
		).toBeVisible();
		await expect(countryCards(page)).toHaveCount(0);
		await expect(page.getByText("page 1 of 1")).toBeVisible();

		const clearButton = page.getByRole("button", { name: "Clear search" });
		await expect(clearButton).toBeVisible();
		await clearButton.click();

		await expectSearchParams(page, { page: "1" });
		await expect(input).toHaveValue("");
		await expect(input).toBeFocused();
		await expect(countryCards(page)).toHaveCount(24);
		await expect(clearButton).toHaveCount(0);
	});

	test("preserves the region filter and resets to page 1 while searching", async ({
		page,
	}) => {
		await gotoHydrated(page, "/?page=2&region=europe");
		await expect(page.getByText("page 2 of 3")).toBeVisible();

		await searchInput(page).fill("germany");

		await expectSearchParams(page, {
			page: "1",
			q: "germany",
			region: "europe",
		});
		await expect(countryCards(page)).toHaveText(["Germany"]);
	});

	test("restores the search from the URL on load", async ({ page }) => {
		await gotoHydrated(page, "/?q=curacao");

		await expect(searchInput(page)).toHaveValue("curacao");
		await expect(countryCards(page)).toHaveText(["Curaçao"]);
		await expect(
			page.getByRole("button", { name: "Clear search" }),
		).toBeVisible();
	});
});
