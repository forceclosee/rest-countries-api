import {
	HeadContent,
	Outlet,
	ScriptOnce,
	Scripts,
	createRootRouteWithContext,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import "@fontsource-variable/nunito-sans";

import TanStackQueryDevtools from "#/integrations/tanstack-query/devtools";
import { theme } from "#/lib/theme";
import { site } from "#/lib/site";

import globalCss from "#/styles/global.css?url";
import favicon from "/icon.svg";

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
				name: "theme-color",
				media: "(prefers-color-scheme: light)",
				content: site.themeColor.light,
			},
			{
				name: "theme-color",
				media: "(prefers-color-scheme: dark)",
				content: site.themeColor.dark,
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
	component: RootComponent,
});

function RootComponent() {
	return (
		<RootDocument>
			<ThemeProvider>
				<Outlet />
			</ThemeProvider>
		</RootDocument>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className="bg-bg-page text-text root-scroll">
			<head>
				<HeadContent />
			</head>
			<body suppressHydrationWarning>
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

const themeScript = `(function() {
  try {
    const raw = localStorage.getItem(${JSON.stringify(theme.localStorageKey)});
    const savedTheme =  raw ? JSON.parse(raw) : ${JSON.stringify(theme.initialValue)};
		document.documentElement.setAttribute(${JSON.stringify(theme.htmlAttribute)}, savedTheme);
  } catch (e) {}
})();`;

function ThemeProvider({ children }: { children: React.ReactNode }) {
	return (
		<>
			<ScriptOnce>{themeScript}</ScriptOnce>
			{children}
		</>
	);
}
