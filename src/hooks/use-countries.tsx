import type { Region, SearchSchema } from "#/lib/schema/search-schema";
import { getCountries } from "#/utils/countries.functions";
import { normalizeText } from "#/utils/normalize-text";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo } from "react";

const PAGE_SIZE = 24;

export function useCountries({ page, q, region }: SearchSchema) {
	const { data } = useSuspenseQuery({
		queryKey: ["countries"],
		queryFn: () => getCountries(),
	});

	const countryNameByCode = useMemo(() => {
		return new Map(data.map((country) => [country.alpha3Code, country.name]));
	}, [data]);

	const countries = useMemo(() => {
		return data.map((country) => ({
			searchKey: normalizeText(country.name),
			regionKey: country.region.toLowerCase(),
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

	const minIndex = page * PAGE_SIZE - PAGE_SIZE;
	const maxIndex = page * PAGE_SIZE;

	const filteredCountries = useMemo(() => {
		const normalizedSearch = q ? normalizeText(q.trim()) : undefined;
		const normalizedRegion = region ? normalizeText(region) : undefined;

		// filtered by region and search
		if (normalizedSearch && normalizedRegion) {
			return countries.filter((country) => {
				const searched = country.searchKey.includes(normalizedSearch);
				const matchRegion = country.regionKey === normalizedRegion;

				return searched && matchRegion;
			});
		}

		// filtered by region
		if (normalizedRegion) {
			return countries.filter(
				(country) => country.regionKey === normalizedRegion,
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

	return {
		safeCountries,
		maxPage,
		regionList,
	};
}
