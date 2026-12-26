declare module "react" {
	// add custom properties to type CSSProperties
	interface CSSProperties {
		[key: `--${string}`]: string | number;
	}
}

export {};
