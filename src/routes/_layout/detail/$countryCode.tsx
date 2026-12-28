import { createFileRoute, notFound } from "@tanstack/react-router";

import { site } from "#/lib/site";
import { useCountryDetail } from "#/hooks/use-country-detail";
import { countriesQueryOptions } from "#/query-options/countries-query-options";

import { DetailCountryCard } from "#/components/ui/card";

export const Route = createFileRoute("/_layout/detail/$countryCode")({
	loader: async ({ context: { queryClient }, params }) => {
		const countryName = await queryClient.query({
			...countriesQueryOptions(),
			select: (countries) =>
				countries.find(
					(country) =>
						country.alpha3Code.toLowerCase() ===
						params.countryCode.toLowerCase(),
				)?.name,
		});

		if (!countryName) {
			throw notFound();
		}

		return countryName;
	},

	head: ({ loaderData: countryName }) => ({
		meta: [
			{ title: `${countryName ?? "Country not found"} | ${site.title}` },
			{
				property: "og:title",
				content: `${countryName ?? "Country not found"} | ${site.title}`,
			},
		],
	}),

	notFoundComponent: () => {
		return (
			<div className="text-center">
				<h1 className="text-2xl font-medium">Country Not Found</h1>

				<p className="mbs-8">
					We can't find the details of the country You are looking for.
				</p>
			</div>
		);
	},

	component: RouteComponent,
});

function RouteComponent() {
	const { countryCode } = Route.useParams();

	const { countryDetailByCode } = useCountryDetail(countryCode);

	return (
		<>
			{countryDetailByCode !== undefined && (
				<DetailCountryCard
					className="justify-self-center"
					flag={countryDetailByCode.flag}
					name={countryDetailByCode.name}
					nativeName={countryDetailByCode.nativeName}
					population={countryDetailByCode.population}
					region={countryDetailByCode.region}
					subRegion={countryDetailByCode.subRegion}
					capital={countryDetailByCode.capital}
					topLevelDomain={countryDetailByCode.topLevelDomain}
					currencies={countryDetailByCode.currencies}
					languages={countryDetailByCode.languages}
					borderCountries={countryDetailByCode.borderCountries}
				/>
			)}
		</>
	);
}
