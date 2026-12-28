import { useMemo } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";

import type { Region, SearchSchema } from "#/lib/schema/search-schema";
import {
	getCleanCountries,
	getFilteredCountries,
	PAGE_SIZE,
} from "#/utils/countries";
import { countriesQueryOptions } from "#/query-options/countries-query-options";

export function useCountries({ page, q, region }: SearchSchema) {
	const { data } = useSuspenseQuery(countriesQueryOptions());

	const countries = useMemo(() => {
		return getCleanCountries(data);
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
		return getFilteredCountries({ countries, q, region });
	}, [countries, region, q]);

	const safeCountries = useMemo(
		() => filteredCountries.slice(minIndex, maxIndex),
		[filteredCountries, minIndex, maxIndex],
	);

	const maxPage = useMemo(() => {
		return Math.max(1, Math.ceil(filteredCountries.length / PAGE_SIZE));
	}, [filteredCountries]);

	return { safeCountries, maxPage, regionList };
}
