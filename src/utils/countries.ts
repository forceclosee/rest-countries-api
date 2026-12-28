import type { Countries } from "#/lib/schema/countries-schema";
import type { SearchSchema } from "#/lib/schema/search-schema";
import { normalizeText } from "./normalize-text";
import { slugify } from "./slugify";

export const PAGE_SIZE = 24;

interface CleanCountry {
	searchKey: string;
	regionKey: string;
	name: string;
	code: string;
	flag: string;
	population: string;
	region: string;
	capital: string | undefined;
}

export function getCleanCountries(rawCountries: Countries): CleanCountry[] {
	return rawCountries.map((country) => ({
		searchKey: normalizeText(country.name),
		regionKey: slugify(country.region),
		name: country.name,
		code: country.alpha3Code.toLowerCase(),
		flag: country.flag,
		population: country.population.toLocaleString(),
		region: country.region,
		capital: country.capital,
	}));
}

interface GetFilteredCountriesParams
	extends Pick<SearchSchema, "q" | "region"> {
	countries: CleanCountry[];
}

export function getFilteredCountries({
	countries,
	q,
	region,
}: GetFilteredCountriesParams) {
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
		return countries.filter((country) => country.regionKey === slugifiedRegion);
	}

	// filtered by search
	if (normalizedSearch) {
		return countries.filter((country) =>
			country.searchKey.includes(normalizedSearch),
		);
	}

	// all countries
	return countries;
}
