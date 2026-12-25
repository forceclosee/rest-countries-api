import z from "zod";

export const searchSchema = z.object({
	page: z.number().int().min(1).catch(1),
	q: z.string().optional(),
	region: z
		.enum([
			"asia",
			"africa",
			"americas",
			"europe",
			"oceania",
			"polar",
			"antarctic",
			"antarctic ocean",
		])
		.optional(),
});

export type SearchSchema = z.infer<typeof searchSchema>;

export type Region = NonNullable<SearchSchema["region"]>;
