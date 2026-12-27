import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/detail/")({
	beforeLoad: () => {
		throw redirect({
			to: "/",
			search: { page: 1 },
		});
	},
});
