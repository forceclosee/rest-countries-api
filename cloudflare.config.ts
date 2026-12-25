import { defineConfig } from "cf/config";

export default defineConfig((ctx) => {
	if (ctx.isPreview) {
		return {
			worker: {
				name: "rest-countries-api",
				compatibilityDate: "2026-12-24",
				compatibilityFlags: ["nodejs_compat"],
				entrypoint: "@tanstack/react-start/server-entry",
			},
		};
	}
	return {
		worker: {
			name: "rest-countries-api",
			compatibilityDate: "2026-12-24",
			compatibilityFlags: ["nodejs_compat"],
			entrypoint: "@tanstack/react-start/server-entry",
		},
	};
});
