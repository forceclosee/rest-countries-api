import { describe, expect, it } from "vitest";

import rawCountries from "#/data/data.json";
import { countriesSchema } from "#/lib/schema/countries-schema";
import { searchSchema } from "#/lib/schema/search-schema";
import { slugify } from "#/utils/slugify";

describe("countries data", () => {
	it("matches the countries schema", () => {
		const result = countriesSchema.safeParse(rawCountries);

		expect(result.success).toBe(true);
		if (!result.success) return;

		expect(result.data).toHaveLength(250);
	});

	function parsedCountries() {
		return countriesSchema.parse(rawCountries);
	}

	it("has unique names and alpha3 codes", () => {
		const countries = parsedCountries();

		expect(new Set(countries.map((country) => country.name)).size).toBe(
			countries.length,
		);
		expect(new Set(countries.map((country) => country.alpha3Code)).size).toBe(
			countries.length,
		);
	});

	it("only references existing countries in border lists", () => {
		const countries = parsedCountries();
		const codes = new Set(countries.map((country) => country.alpha3Code));
		const danglingBorders = countries.flatMap((country) =>
			(country.borders ?? []).filter((border) => !codes.has(border)),
		);

		expect(danglingBorders).toEqual([]);
	});

	it("only uses regions accepted by the search schema", () => {
		const countries = parsedCountries();
		const regionSlugs = [
			...new Set(countries.map((country) => slugify(country.region))),
		].sort();

		expect(regionSlugs).toEqual([
			"africa",
			"americas",
			"antarctic",
			"antarctic-ocean",
			"asia",
			"europe",
			"oceania",
			"polar",
		]);

		for (const region of regionSlugs) {
			expect(searchSchema.parse({ region }).region).toBe(region);
		}
	});
});
