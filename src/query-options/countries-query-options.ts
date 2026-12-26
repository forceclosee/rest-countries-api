import { queryOptions } from "@tanstack/react-query";

import { getCountries } from "#/utils/countries.functions";

export const countriesQueryOptions = () => {
	return queryOptions({
		queryKey: ["countries"],
		queryFn: () => getCountries(),
		refetchOnWindowFocus: false,
		refetchOnMount: false,
		staleTime: Infinity,
	});
};
