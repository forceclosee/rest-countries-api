import type { ComponentPropsWithRef } from "react";
import { createLink, type LinkComponent } from "@tanstack/react-router";

import { cn } from "#/utils/class-helper";

interface Props extends ComponentPropsWithRef<"a"> {
	variant?: "plain" | "primary" | "page-nav";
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
				"flex cursor-pointer items-center justify-center font-medium text-text transition-all duration-200 max-block-max trim-text *:shrink-0 active:scale-95",
				{
					"rounded-lg bg-bg-element px-4 shadow-md shadow-shadow max-block-max min-block-10.75 squircle":
						variant === "primary",
				},
				{
					"gap-2 rounded-xl bg-bg-element py-1 shadow-md shadow-shadow squircle aria-disabled:cursor-not-allowed aria-disabled:opacity-70":
						variant === "page-nav",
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
