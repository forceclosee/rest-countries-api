import type { ComponentPropsWithRef } from "react";
import { createLink, type LinkComponent } from "@tanstack/react-router";

import { cn } from "#/utils/class-helper";

interface Props extends ComponentPropsWithRef<"a"> {
	variant?: "plain" | "primary" | "page-nav" | "country-card";
}

const BaseLink = ({
	ref,
	variant = "primary",
	children,
	className,
	...props
}: Props) => {
	return (
		<a
			ref={ref}
			className={cn(
				"active:not-aria-disabled:scale-95",
				{
					"flex cursor-pointer items-center justify-center font-medium text-text transition-[scale] duration-200 max-block-max max-inline-max trim-text *:shrink-0":
						variant !== "country-card",
				},
				{
					"rounded-lg bg-bg-element px-4 shadow-sm shadow-shadow max-block-max min-block-10 squircle":
						variant === "primary",
				},
				{
					"gap-2 rounded-xl bg-bg-element py-1 shadow-sm shadow-shadow squircle aria-disabled:cursor-not-allowed aria-disabled:opacity-70":
						variant === "page-nav",
				},
				{
					"overflow-clip rounded-lg bg-bg-element inline-full max-inline-(--max-card-width) squircle":
						variant === "country-card",
				},
				className,
			)}
			{...props}>
			{children}
		</a>
	);
};

const CreatedLinkComponent = createLink(BaseLink);

export const Link: LinkComponent<typeof BaseLink> = (props) => {
	return <CreatedLinkComponent preload={"intent"} {...props} />;
};
