import {
	expect,
	gotoHydrated,
	test,
	waitForHydration,
} from "./support/fixtures";

test.describe("theme switcher", () => {
	test("toggles between dark and light and persists the choice", async ({
		page,
	}) => {
		await gotoHydrated(page, "/");

		const html = page.locator("html");
		const toggle = page.getByRole("button", { name: /mode/i });

		await expect(html).toHaveAttribute("data-theme", "dark");
		await expect(toggle).toHaveText("Dark Mode");

		await toggle.click();

		await expect(html).toHaveAttribute("data-theme", "light");
		await expect(toggle).toHaveText("Light Mode");
		expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe(
			'"light"',
		);

		await page.reload();
		await waitForHydration(page);

		await expect(html).toHaveAttribute("data-theme", "light");
		await expect(toggle).toHaveText("Light Mode");

		await toggle.click();

		await expect(html).toHaveAttribute("data-theme", "dark");
		await expect(toggle).toHaveText("Dark Mode");
		expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe(
			'"dark"',
		);
	});

	test("applies a stored theme before hydration", async ({ page }) => {
		await page.addInitScript(() => {
			localStorage.setItem("theme", JSON.stringify("light"));
		});

		await page.goto("/", { waitUntil: "domcontentloaded" });

		// The inline theme script sets the attribute before React hydrates.
		await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

		await waitForHydration(page);

		await expect(page.getByRole("button", { name: /mode/i })).toHaveText(
			"Light Mode",
		);
	});
});
