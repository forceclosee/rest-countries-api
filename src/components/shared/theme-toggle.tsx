import { useLocalStorage } from "#/hooks/use-local-storage";
import { useEffect } from "react";
import { Button } from "../ui/button";

import { Sun, Moon } from "lucide-react";
import { theme as themeConfig, type ThemeValue } from "#/lib/theme";

export default function ThemeToggle() {
	const { initialValue, localStorageKey, htmlAttribute } = themeConfig;

	const [theme, setTheme] = useLocalStorage<ThemeValue>(
		localStorageKey,
		initialValue,
	);

	const handleTheme = () => {
		setTheme((current) => (current === "light" ? "dark" : "light"));
	};

	// set html data attribute with selected theme
	useEffect(() => {
		document.documentElement.setAttribute(htmlAttribute, theme);
	}, [theme]);

	const buttonContent = () => {
		switch (theme) {
			case "light":
				return (
					<>
						<Sun className="block-[1.3em] inline-auto" />
						<span>Light Mode</span>
					</>
				);

			case "dark":
				return (
					<>
						<Moon className="block-[1.3em] inline-auto" />
						<span className="text-[clamp(0.875rem,0.8027rem+0.3081vw,1rem)]">
							Dark Mode
						</span>
					</>
				);
		}
	};

	return (
		<Button variant="plain" className="gap-2" onClick={handleTheme}>
			{buttonContent()}
		</Button>
	);
}
