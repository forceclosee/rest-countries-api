import Header from "#/components/layouts/header";
import { Outlet } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="grid grid-rows-[auto_1fr_auto] min-block-svh">
			<Header />
			<main className="p-fluid-450">
				<div className="mx-auto inline-full max-inline-7xl">
					<Outlet />
				</div>
			</main>
			<footer>footer</footer>
		</div>
	);
}
