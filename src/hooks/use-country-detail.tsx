import { useMemo } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";

import { normalizeText } from "#/utils/normalize-text";
import { slugify } from "#/utils/slugify";
import { countriesQueryOptions } from "#/query-options/countries-query-options";

export function useCountryDetail(countryCode: string) {
	const { data } = useSuspenseQuery(countriesQueryOptions());

	const countryNameByCode = useMemo(() => {
		return new Map(data.map((country) => [country.alpha3Code, country.name]));
	}, [data]);

	const countries = useMemo(() => {
		return data.map((country) => ({
			searchKey: normalizeText(country.name),
			regionKey: slugify(country.region),
			name: country.name,
			nativeName: country.nativeName,
			code: country.alpha3Code.toLowerCase(),
			flag: country.flag,
			population: country.population.toLocaleString(),
			region: country.region,
			subRegion: country.subregion,
			capital: country.capital,
			topLevelDomain: country.topLevelDomain,
			currencies: country.currencies
				? country.currencies.map(
						(currency) => `${currency.name} (${currency.symbol})`,
					)
				: undefined,
			languages: country.languages.map((language) => language.name),
			borderCountries: (country.borders ?? []).flatMap((code) => {
				const name = countryNameByCode.get(code);
				return name ? [{ code: code.toLowerCase(), name }] : [];
			}),
		}));
	}, [data, countryNameByCode]);

	const countryDetailByCode = useMemo(() => {
		return countries.find(
			(country) => country.code === countryCode.toLowerCase(),
		);
	}, [countries, countryCode]);

	return { countryDetailByCode };
}
