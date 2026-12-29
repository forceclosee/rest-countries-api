import { createFileRoute, redirect } from "@tanstack/react-router";

import { searchSchema } from "#/lib/schema/search-schema";
import { createListSearchState } from "#/lib/list-search-state";
import { useCountries } from "#/hooks/use-countries";
import { countriesQueryOptions } from "#/query-options/countries-query-options";

import PageNavigation from "#/components/homepage/page-navigation";
import { CountryCard } from "#/components/ui/card";
import RegionDropdown from "#/components/homepage/region-dropdown";
import Search from "#/components/homepage/search";
import {
	getCleanCountries,
	getFilteredCountries,
	PAGE_SIZE,
} from "#/utils/countries";

export const Route = createFileRoute("/_layout/")({
	validateSearch: searchSchema,

	beforeLoad: ({ search }) => {
		return search;
	},

	loader: async ({ context: { queryClient, page, q, region } }) => {
		const rawCountries = await queryClient.query(countriesQueryOptions());

		const countries = getCleanCountries(rawCountries);

		const filteredCountries = getFilteredCountries({ countries, q, region });

		const maxPage = () => {
			return Math.max(1, Math.ceil(filteredCountries.length / PAGE_SIZE));
		};

		// handle page search param exceed max available page
		if (page > maxPage()) {
			throw redirect({
				to: "/",
				search: { page: maxPage() },
			});
		}
	},

	component: Home,
});

function Home() {
	const { page, q, region } = Route.useSearch();

	const { safeCountries } = useCountries({
		page,
		q,
		region,
	});

	return (
		<div className="mx-auto grid grid-rows-[auto_1fr_auto] gap-12 inline-full max-inline-(--max-width) min-block-full">
			<div className="flex flex-wrap items-center justify-between gap-10 *:shrink-0">
				<Search />
				<RegionDropdown />
			</div>

			<h1 className="sr-only">Countries List</h1>

			{safeCountries.length === 0 && q === undefined && (
				<p className="text-text-muted">No countries</p>
			)}

			{safeCountries.length === 0 && q !== undefined && (
				<p className="text-text-muted">No countries match your search</p>
			)}

			{safeCountries.length > 0 && (
				<div className="mx-auto grid gap-x-(--card-col-gap) gap-y-(--card-row-gap) inline-full max-block-max max-inline-max min-[40.5rem]:grid-cols-2 min-[62.75rem]:grid-cols-3 min-[84rem]:grid-cols-4">
					{safeCountries.map((country) => (
						<CountryCard
							key={country.name}
							flag={country.flag}
							name={country.name}
							code={country.code}
							population={country.population}
							region={country.region}
							capital={country.capital}
							state={createListSearchState({ page, q, region })}
						/>
					))}
				</div>
			)}

			<PageNavigation />
		</div>
	);
}
