import { createServerFn } from "@tanstack/react-start";

import { countriesSchema, type Countries } from "#/lib/schema/countries-schema";
import rawCountries from "#/data/data.json";

export const getCountries = createServerFn().handler(async () => {
	let countries: Countries;

	try {
		const result = countriesSchema.safeParse(rawCountries);

		if (result.error) {
			throw new Error(result.error?.message);
		}

		countries = result.data;
	} catch (error) {
		if (error instanceof Error) {
			throw new Error(error.message);
		} else {
			throw new Error("Something went wrong");
		}
	}

	return countries;
});
