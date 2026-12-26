import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { noop } from "@tanstack/react-query";

import { searchSchema } from "#/lib/schema/search-schema";
import { useCountries } from "#/hooks/use-countries";
import { countriesQueryOptions } from "#/query-options/countries-query-options";

import PageNavigation from "#/components/homepage/page-navigation";
import { CountryCard } from "#/components/ui/card";

export const Route = createFileRoute("/_layout/")({
	validateSearch: searchSchema,

	loader: async ({ context: { queryClient } }) => {
		void queryClient.query(countriesQueryOptions()).catch(noop);
	},

	component: Home,
});

function Home() {
	const { page, q, region } = Route.useSearch();

	const { safeCountries, maxPage } = useCountries({
		page,
		q,
		region,
	});

	// dalam useeffect if nilai page dalam search params diatas maxPage ubah menjadi max page atau 1 Math.max(1, maxPage), if region selain dalam enum hapus search param

	const navigate = useNavigate();

	useEffect(() => {
		// handle page search param exceed max available page
		if (page > maxPage) {
			navigate({
				to: "/",
				search: (prev) => ({
					...prev,
					page: maxPage,
				}),
			});
		}
	}, [page, maxPage, navigate]);

	return (
		<div className="mx-auto inline-full max-inline-(--max-width)">
			{safeCountries.length === 0 && <p>No countries</p>}

			{safeCountries.length > 0 && (
				<div className="flex flex-wrap justify-center gap-x-(--card-col-gap) gap-y-(--card-row-gap)">
					{safeCountries.map((country) => (
						<CountryCard
							key={country.code}
							flag={country.flag}
							name={country.name}
							population={country.population}
							region={country.region}
							capital={country.capital}
						/>
					))}
				</div>
			)}

			<PageNavigation className="mbs-12" />
		</div>
	);
}
