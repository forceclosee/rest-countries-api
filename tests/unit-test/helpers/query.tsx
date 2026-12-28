import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";

import rawCountries from "#/data/data.json";
import { countriesSchema, type Countries } from "#/lib/schema/countries-schema";
import { countriesQueryOptions } from "#/query-options/countries-query-options";

export const testCountries: Countries = countriesSchema.parse(rawCountries);

/**
 * Creates a QueryClientProvider wrapper with the countries query already
 * seeded, so hooks using `useSuspenseQuery` resolve synchronously and never
 * call the server function.
 */
export function createCountriesWrapper(countries: Countries = testCountries) {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});

	queryClient.setQueryData(countriesQueryOptions().queryKey, countries);

	// biome-ignore lint/correctness/noComponentHookFactories: test helper; each renderHook call gets its own fresh QueryClient
	function Wrapper({ children }: { children: ReactNode }) {
		return (
			<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
		);
	}

	return { queryClient, Wrapper };
}
