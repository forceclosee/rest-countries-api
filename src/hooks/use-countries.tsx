import { useMemo } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";

import type { Region, SearchSchema } from "#/lib/schema/search-schema";
import { normalizeText } from "#/utils/normalize-text";
import { slugify } from "#/utils/slugify";
import { countriesQueryOptions } from "#/query-options/countries-query-options";

const PAGE_SIZE = 24;

interface Params extends Omit<SearchSchema, "page"> {
	page?: number;
}

export function useCountries({ page, q, region }: Params) {
	const pageNumber = page ? page : 1;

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
			population: country.population,
			region: country.region,
			subRegion: country.subregion,
			capital: country.capital,
			topLevelDomain: country.topLevelDomain,
			currencies: country.currencies
				? country.currencies.map((currency) => currency.name)
				: undefined,
			languages: country.languages.map((language) => language.name),
			borderCountries: (country.borders ?? []).flatMap((code) => {
				const name = countryNameByCode.get(code);
				return name ? [{ code: code.toLowerCase(), name }] : [];
			}),
		}));
	}, [data, countryNameByCode]);

	const regionList = useMemo(
		() =>
			Array.from(
				new Map(
					countries.map(
						(country) => [country.regionKey as Region, country.region] as const,
					),
				),
				([value, label]) => ({ value, label }),
			).sort((a, b) => a.label.localeCompare(b.label)),
		[countries],
	);

	const minIndex = pageNumber * PAGE_SIZE - PAGE_SIZE;
	const maxIndex = pageNumber * PAGE_SIZE;

	const filteredCountries = useMemo(() => {
		const normalizedSearch = q ? normalizeText(q.trim()) : undefined;
		const slugifiedRegion = region ? slugify(region) : undefined;

		// filtered by region and search
		if (normalizedSearch && slugifiedRegion) {
			return countries.filter((country) => {
				const searched = country.searchKey.includes(normalizedSearch);
				const matchRegion = country.regionKey === slugifiedRegion;

				return searched && matchRegion;
			});
		}

		// filtered by region
		if (slugifiedRegion) {
			return countries.filter(
				(country) => country.regionKey === slugifiedRegion,
			);
		}

		// filtered by search
		if (normalizedSearch) {
			return countries.filter((country) =>
				country.searchKey.includes(normalizedSearch),
			);
		}

		// all countries
		return countries;
	}, [countries, region, q]);

	const safeCountries = useMemo(
		() => filteredCountries.slice(minIndex, maxIndex),
		[filteredCountries, minIndex, maxIndex],
	);

	const maxPage = useMemo(
		() => Math.max(1, Math.ceil(filteredCountries.length / PAGE_SIZE)),
		[filteredCountries],
	);

	return { countries, safeCountries, maxPage, regionList };
}
