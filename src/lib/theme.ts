export type ThemeValue = "light" | "dark";

interface Theme {
	initialValue: ThemeValue;
	localStorageKey: string;
	htmlAttribute: string;
}

export const theme = {
	initialValue: "dark",
	localStorageKey: "theme",
	htmlAttribute: "data-theme",
} as const satisfies Theme;
