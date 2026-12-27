import { useMemo } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";

import type { Region, SearchSchema } from "#/lib/schema/search-schema";
import { normalizeText } from "#/utils/normalize-text";
import { slugify } from "#/utils/slugify";
import { countriesQueryOptions } from "#/query-options/countries-query-options";

const PAGE_SIZE = 24;

export function useCountries({ page, q, region }: SearchSchema) {
	const { data } = useSuspenseQuery(countriesQueryOptions());

	const countries = useMemo(() => {
		return data.map((country) => ({
			searchKey: normalizeText(country.name),
			regionKey: slugify(country.region),
			name: country.name,
			code: country.alpha3Code.toLowerCase(),
			flag: country.flag,
			population: country.population.toLocaleString(),
			region: country.region,
			capital: country.capital,
		}));
	}, [data]);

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

	const minIndex = page * PAGE_SIZE - PAGE_SIZE;
	const maxIndex = page * PAGE_SIZE;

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

	return { safeCountries, maxPage, regionList };
}
