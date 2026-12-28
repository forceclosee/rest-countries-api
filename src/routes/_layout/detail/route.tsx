import type { MouseEvent } from "react";
import {
	createFileRoute,
	Outlet,
	useLocation,
	useRouter,
} from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { getListSearchState } from "#/lib/list-search-state";

import { Link } from "#/components/ui/link";

export const Route = createFileRoute("/_layout/detail")({
	component: RouteComponent,
});

function RouteComponent() {
	const { state } = useLocation();
	const router = useRouter();

	const listState = getListSearchState(state);
	const listSearch = listState?.listSearch ?? { page: 1 };
	const historyIndex = state.__TSR_index;
	const canGoBackToList =
		listState !== null &&
		typeof historyIndex === "number" &&
		historyIndex >= listState.detailDepth;

	const handleBack = (event: MouseEvent<HTMLAnchorElement>) => {
		if (!canGoBackToList) return;

		if (
			event.defaultPrevented ||
			event.button !== 0 ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey
		) {
			return;
		}

		event.preventDefault();
		router.history.go(-listState.detailDepth);
	};

	return (
		<div className="mx-auto grid grid-rows-[auto_1fr] gap-[clamp(3rem,1.8443rem+4.9306vw,5rem)] py-[clamp(0rem,-1.1917rem+5.0847vw,2.0625rem)] inline-full max-inline-(--max-width)">
			<Link
				to="/"
				search={listSearch}
				onClick={handleBack}
				className="gap-3 px-9 shadow-sm"
				aria-label="Back to Country list page">
				<ArrowLeft strokeWidth={3} className="block-[1.1em] inline-auto" />
				<span>Back</span>
			</Link>

			<Outlet />
		</div>
	);
}
