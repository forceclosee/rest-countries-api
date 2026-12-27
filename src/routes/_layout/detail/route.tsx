import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Link } from "#/components/ui/link";

export const Route = createFileRoute("/_layout/detail")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="mx-auto grid grid-rows-[auto_1fr] gap-[clamp(3rem,1.8443rem+4.9306vw,5rem)] py-[clamp(0rem,-1.1917rem+5.0847vw,2.0625rem)] inline-full max-inline-(--max-width)">
			<Link
				to="/"
				search={(prev) => ({
					...prev,
					page: 1,
				})}
				className="gap-3 px-9 shadow-sm">
				<ArrowLeft strokeWidth={3} className="block-[1.1em] inline-auto" />
				<span>Back</span>
			</Link>

			<Outlet />
		</div>
	);
}
