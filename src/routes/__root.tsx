import {
	HeadContent,
	Scripts,
	createRootRouteWithContext,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";

import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";

import favicon from "/icon.svg";
import globalCss from "#/styles/global.css?url";

import type { QueryClient } from "@tanstack/react-query";
import { site } from "#/lib/site";

interface MyRouterContext {
	queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1.0",
			},
			{
				title: `${site.title} | ${site.tagline}`,
			},
			{
				name: "author",
				content: site.author,
			},
			{
				name: "description",
				content: site.description,
			},

			// OG Tags
			{
				property: "og:title",
				content: `${site.title} | ${site.tagline}`,
			},
			{
				property: "og:description",
				content: site.description,
			},
			{
				property: "og:image",
				content: site.ogImage,
			},
			{
				property: "og:url",
				content: site.ogUrl,
			},
			{
				property: "og:type",
				content: "website",
			},
			{
				property: "og:site_name",
				content: site.title,
			},
		],
		links: [
			// favicon
			{
				rel: "icon",
				href: favicon,
				type: "image/svg+xml",
			},

			// css
			{
				rel: "stylesheet",
				href: globalCss,
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
						TanStackQueryDevtools,
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
