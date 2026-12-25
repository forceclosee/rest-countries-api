import { z } from "zod";

const currencySchema = z.object({
	code: z.string(),
	name: z.string(),
	symbol: z.string(),
});

const languageSchema = z.object({
	iso639_1: z.string().optional(),
	iso639_2: z.string(),
	name: z.string(),
	nativeName: z.string().optional(),
});

const flagsSchema = z.object({
	svg: z.string(),
	png: z.string(),
});

const regionalBlocSchema = z.object({
	acronym: z.string(),
	name: z.string(),
	otherAcronyms: z.array(z.string()).optional(),
	otherNames: z.array(z.string()).optional(),
});

const translationsSchema = z.object({
	br: z.string(),
	pt: z.string(),
	nl: z.string(),
	hr: z.string(),
	fa: z.string().optional(),
	de: z.string(),
	es: z.string(),
	fr: z.string(),
	ja: z.string(),
	it: z.string(),
	hu: z.string(),
});

export const countrySchema = z.object({
	name: z.string(),
	topLevelDomain: z.array(z.string()),
	alpha2Code: z.string(),
	alpha3Code: z.string(),
	callingCodes: z.array(z.string()),
	capital: z.string().optional(),
	altSpellings: z.array(z.string()).optional(),
	subregion: z.string(),
	region: z.string(),
	population: z.number().int().nonnegative(),
	latlng: z.tuple([z.number(), z.number()]).optional(),
	demonym: z.string(),
	area: z.number().nonnegative().optional(),
	timezones: z.array(z.string()),
	borders: z.array(z.string()).optional(),
	nativeName: z.string(),
	numericCode: z.string(),
	flags: flagsSchema,
	currencies: z.array(currencySchema).optional(),
	languages: z.array(languageSchema),
	translations: translationsSchema,
	flag: z.string(),
	regionalBlocs: z.array(regionalBlocSchema).optional(),
	cioc: z.string().optional(),
	independent: z.boolean(),
	gini: z.number().min(0).max(100).optional(),
});

export type Country = z.infer<typeof countrySchema>;

export const countriesSchema = z.array(countrySchema);

export type Countries = z.infer<typeof countriesSchema>;
