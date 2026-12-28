// @vitest-environment jsdom
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { useCountryDetail } from "#/hooks/use-country-detail";
import type { Countries } from "#/lib/schema/countries-schema";
import { createCountriesWrapper, testCountries } from "../helpers/query";

afterEach(cleanup);

function renderCountryDetail(
	countryCode: string,
	countries: Countries = testCountries,
) {
	const { Wrapper } = createCountriesWrapper(countries);

	return renderHook(() => useCountryDetail(countryCode), { wrapper: Wrapper });
}

describe("useCountryDetail", () => {
	it("maps a country's detail fields and resolves border country names", () => {
		const { result } = renderCountryDetail("deu");
		const detail = result.current.countryDetailByCode;

		expect(detail).toMatchObject({
			searchKey: "germany",
			regionKey: "europe",
			name: "Germany",
			nativeName: "Deutschland",
			code: "deu",
			population: (83_516_593).toLocaleString(),
			region: "Europe",
			subRegion: "Central Europe",
			capital: "Berlin",
			topLevelDomain: [".de"],
			currencies: ["Euro (€)"],
			languages: ["German"],
		});

		expect(detail?.borderCountries).toHaveLength(9);
		expect(detail?.borderCountries[0]).toEqual({
			code: "aut",
			name: "Austria",
		});
		expect(detail?.borderCountries).toContainEqual({
			code: "fra",
			name: "France",
		});
	});

	it("looks up the alpha3 code case-insensitively", () => {
		const lower = renderCountryDetail("deu");
		const upper = renderCountryDetail("DEU");

		expect(lower.result.current.countryDetailByCode?.name).toBe("Germany");
		expect(upper.result.current.countryDetailByCode?.name).toBe("Germany");
	});

	it("returns undefined for an unknown alpha3 code", () => {
		const { result } = renderCountryDetail("xyz");

		expect(result.current.countryDetailByCode).toBeUndefined();
	});

	it("handles missing optional fields gracefully", () => {
		const antarctica = renderCountryDetail("ata");
		const antarcticaDetail = antarctica.result.current.countryDetailByCode;

		expect(antarcticaDetail).toMatchObject({
			name: "Antarctica",
			nativeName: "Antarctica",
			region: "Polar",
			subRegion: "Antarctica",
			capital: undefined,
			currencies: undefined,
			languages: ["English", "Russian"],
			topLevelDomain: [".aq"],
			population: (1000).toLocaleString(),
			borderCountries: [],
		});

		// Åland Islands has no `borders` property at all in the data.
		const aland = renderCountryDetail("ala");
		expect(aland.result.current.countryDetailByCode?.borderCountries).toEqual(
			[],
		);
		expect(aland.result.current.countryDetailByCode?.capital).toBe("Mariehamn");
	});

	it("drops border codes that do not match any country", () => {
		const countries = testCountries.map((country) =>
			country.alpha3Code === "DEU"
				? { ...country, borders: ["FRA", "ZZZ"] }
				: country,
		);

		const { result } = renderCountryDetail("deu", countries);

		expect(result.current.countryDetailByCode?.borderCountries).toEqual([
			{ code: "fra", name: "France" },
		]);
	});
});
