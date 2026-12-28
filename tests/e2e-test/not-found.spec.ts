import {
	countryCards,
	expect,
	expectSearchParams,
	gotoHydrated,
	test,
} from "./support/fixtures";

test.describe("not found page", () => {
	test("renders a 404 page for unknown paths and links back home", async ({
		page,
	}) => {
		await gotoHydrated(page, "/this-page-does-not-exist");

		await expect(page.getByText("404")).toBeVisible();
		await expect(
			page.getByRole("heading", { level: 1, name: "Page Not Found" }),
		).toBeVisible();

		await page.getByRole("link", { name: "Back To Homepage" }).click();

		await expectSearchParams(page, { page: "1" });
		await expect(countryCards(page)).toHaveCount(24);
		await expect(page.getByText("page 1 of 11")).toBeVisible();
	});
});
