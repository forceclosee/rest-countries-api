import { searchSchema, type SearchSchema } from "#/lib/schema/search-schema";

declare module "@tanstack/react-router" {
	interface HistoryState {
		listSearch?: SearchSchema;
		detailDepth?: number;
	}
}

export interface ListSearchState {
	listSearch: SearchSchema;
	detailDepth: number;
}

export function createListSearchState(search: SearchSchema): ListSearchState {
	return { listSearch: search, detailDepth: 1 };
}

export function getListSearchState(state: unknown): ListSearchState | null {
	if (typeof state !== "object" || state === null || !("listSearch" in state)) {
		return null;
	}

	const parsed = searchSchema.safeParse(state.listSearch);
	if (!parsed.success) {
		return null;
	}

	const detailDepth =
		"detailDepth" in state &&
		typeof state.detailDepth === "number" &&
		Number.isInteger(state.detailDepth) &&
		state.detailDepth > 0
			? state.detailDepth
			: 1;

	return { listSearch: parsed.data, detailDepth };
}
