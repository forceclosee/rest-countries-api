import { createFileRoute, Outlet } from "@tanstack/react-router";

import Header from "#/components/layouts/header";
import Footer from "#/components/layouts/footer";

export const Route = createFileRoute("/_layout")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="grid grid-rows-[auto_1fr_auto] min-block-svh">
			<Header />
			<main className="px-fluid-450 py-12">
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}
