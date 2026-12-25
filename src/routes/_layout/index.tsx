import { CountryCard } from "#/components/ui/card";
import { useCountries } from "#/hooks/use-countries";
import { searchSchema } from "#/lib/schema/search-schema";
import { createFileRoute, getRouteApi } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/")({
	validateSearch: searchSchema,
	component: Home,
});

function Home() {
	const { page, q, region } = getRouteApi("/_layout/").useSearch();

	const { safeCountries } = useCountries({
		page,
		q,
		region,
	});

	// dalam useeffect if nilai page dalam search params diatas maxPage ubah menjadi max page atau 1 Math.max(1, maxPage), if region selain dalam enum hapus search param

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
		</div>
	);
}
