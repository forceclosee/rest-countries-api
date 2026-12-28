import { describe, expect, it } from "vitest";

import { searchSchema } from "#/lib/schema/search-schema";

describe("searchSchema", () => {
	it("falls back to page 1 and empty filters when params are missing", () => {
		expect(searchSchema.parse({})).toEqual({
			page: 1,
			q: undefined,
			region: undefined,
		});
	});

	it("keeps valid search params", () => {
		expect(
			searchSchema.parse({ page: 3, q: "germany", region: "europe" }),
		).toEqual({
			page: 3,
			q: "germany",
			region: "europe",
		});
	});

	it.each([0, -1, 1.5, "2", Number.NaN, Number.POSITIVE_INFINITY])(
		"falls back to page 1 for invalid page %s",
		(page) => {
			expect(searchSchema.parse({ page }).page).toBe(1);
		},
	);

	it("keeps other params when only page is invalid", () => {
		expect(
			searchSchema.parse({ page: 0, q: "france", region: "europe" }),
		).toEqual({
			page: 1,
			q: "france",
			region: "europe",
		});
	});

	it("drops an unsupported region but keeps page and query", () => {
		expect(
			searchSchema.parse({ page: 2, q: "france", region: "mars" }),
		).toEqual({
			page: 2,
			q: "france",
			region: undefined,
		});
	});

	it.each(["Europe", "", "antarctic_ocean"])(
		"drops region value %j that is not a known slug",
		(region) => {
			expect(searchSchema.parse({ region }).region).toBeUndefined();
		},
	);

	it("drops non-string query values", () => {
		expect(searchSchema.parse({ q: 42 }).q).toBeUndefined();
		expect(searchSchema.parse({ q: null }).q).toBeUndefined();
	});

	it("accepts every supported region slug", () => {
		const regions = [
			"asia",
			"africa",
			"americas",
			"europe",
			"oceania",
			"polar",
			"antarctic",
			"antarctic-ocean",
		];

		for (const region of regions) {
			expect(searchSchema.parse({ region }).region).toBe(region);
		}
	});
});
