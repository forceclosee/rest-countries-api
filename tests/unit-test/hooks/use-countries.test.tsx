// @vitest-environment jsdom
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { useCountries } from "#/hooks/use-countries";
import type { SearchSchema } from "#/lib/schema/search-schema";
import { createCountriesWrapper } from "../helpers/query";

afterEach(cleanup);

function renderUseCountries(search: SearchSchema) {
	const { Wrapper } = createCountriesWrapper();

	return renderHook(() => useCountries(search), { wrapper: Wrapper });
}

describe("useCountries", () => {
	it("returns the first page of mapped countries and the region options", () => {
		const { result } = renderUseCountries({ page: 1 });

		expect(result.current.safeCountries).toHaveLength(24);
		expect(result.current.maxPage).toBe(11);

		expect(result.current.safeCountries[0]).toMatchObject({
			searchKey: "afghanistan",
			regionKey: "asia",
			name: "Afghanistan",
			code: "afg",
			flag: expect.stringContaining("flagcdn.com/af"),
			population: (42_647_492).toLocaleString(),
			region: "Asia",
			capital: "Kabul",
		});

		expect(result.current.regionList).toEqual([
			{ value: "africa", label: "Africa" },
			{ value: "americas", label: "Americas" },
			{ value: "antarctic", label: "Antarctic" },
			{ value: "antarctic-ocean", label: "Antarctic Ocean" },
			{ value: "asia", label: "Asia" },
			{ value: "europe", label: "Europe" },
			{ value: "oceania", label: "Oceania" },
			{ value: "polar", label: "Polar" },
		]);
	});

	it("slices countries into pages of 24", () => {
		const pageTwo = renderUseCountries({ page: 2 });
		expect(pageTwo.result.current.safeCountries).toHaveLength(24);
		expect(pageTwo.result.current.safeCountries[0].name).toBe("Bermuda");
		expect(
			pageTwo.result.current.safeCountries.some(
				(country) => country.name === "Afghanistan",
			),
		).toBe(false);

		const lastPage = renderUseCountries({ page: 11 });
		expect(lastPage.result.current.safeCountries).toHaveLength(10);
		expect(lastPage.result.current.maxPage).toBe(11);

		const outOfRange = renderUseCountries({ page: 12 });
		expect(outOfRange.result.current.safeCountries).toEqual([]);
		expect(outOfRange.result.current.maxPage).toBe(11);
	});

	it("filters by region without losing the full region option list", () => {
		const pageOne = renderUseCountries({ page: 1, region: "europe" });

		expect(pageOne.result.current.safeCountries).toHaveLength(24);
		expect(pageOne.result.current.maxPage).toBe(3);
		expect(
			pageOne.result.current.safeCountries.every(
				(country) => country.regionKey === "europe",
			),
		).toBe(true);
		expect(pageOne.result.current.regionList).toHaveLength(8);

		const pageThree = renderUseCountries({ page: 3, region: "europe" });
		expect(pageThree.result.current.safeCountries).toHaveLength(5);
	});

	it("keeps optional fields as undefined and handles zero values", () => {
		const polar = renderUseCountries({ page: 1, region: "polar" });
		expect(polar.result.current.safeCountries).toHaveLength(1);
		expect(polar.result.current.safeCountries[0]).toMatchObject({
			name: "Antarctica",
			code: "ata",
			capital: undefined,
			population: (1000).toLocaleString(),
		});

		const bouvet = renderUseCountries({ page: 1, q: "bouvet" });
		expect(bouvet.result.current.safeCountries).toEqual([
			expect.objectContaining({
				name: "Bouvet Island",
				code: "bvt",
				region: "Antarctic Ocean",
				regionKey: "antarctic-ocean",
				population: "0",
			}),
		]);
	});

	it("searches case-, accent- and whitespace-insensitively", () => {
		const germany = renderUseCountries({ page: 1, q: "  GERMANY  " });
		expect(germany.result.current.safeCountries).toHaveLength(1);
		expect(germany.result.current.safeCountries[0]).toMatchObject({
			name: "Germany",
			code: "deu",
			population: (83_516_593).toLocaleString(),
		});
		expect(germany.result.current.maxPage).toBe(1);

		const curacao = renderUseCountries({ page: 1, q: "  CuRaÇao  " });
		expect(curacao.result.current.safeCountries.map((c) => c.name)).toEqual([
			"Curaçao",
		]);

		// Substring match: "aland" is in both "Åland Islands" and "New Zealand".
		const aland = renderUseCountries({ page: 1, q: "aland" });
		expect(aland.result.current.safeCountries.map((c) => c.name)).toEqual([
			"Åland Islands",
			"New Zealand",
		]);
	});

	it("returns no matches for an unknown search but keeps maxPage at 1", () => {
		const { result } = renderUseCountries({ page: 1, q: "zzzzzz" });

		expect(result.current.safeCountries).toEqual([]);
		expect(result.current.maxPage).toBe(1);
	});

	it("treats a whitespace-only search as no search", () => {
		const { result } = renderUseCountries({ page: 1, q: "   " });

		expect(result.current.safeCountries).toHaveLength(24);
		expect(result.current.maxPage).toBe(11);
	});

	it("combines region and search filters", () => {
		const germanyInEurope = renderUseCountries({
			page: 1,
			region: "europe",
			q: "germany",
		});
		expect(
			germanyInEurope.result.current.safeCountries.map((c) => c.name),
		).toEqual(["Germany"]);

		const germanyInAfrica = renderUseCountries({
			page: 1,
			region: "africa",
			q: "germany",
		});
		expect(germanyInAfrica.result.current.safeCountries).toEqual([]);
		expect(germanyInAfrica.result.current.maxPage).toBe(1);
	});
});
