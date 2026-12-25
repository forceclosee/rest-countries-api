import type { ComponentPropsWithRef } from "react";
import { createLink, type LinkComponent } from "@tanstack/react-router";

import { cn } from "#/utils/class-helper";

interface Props extends ComponentPropsWithRef<"a"> {
	variant?: "plain" | "primary" | "secondary";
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
				"text-text trim-text flex cursor-pointer items-center justify-center font-medium transition-all duration-200 max-block-max *:shrink-0 active:scale-95",
				{
					"bg-bg-primary squircle hover:bg-bg-primary-hover focus-visible:bg-bg-primary-hover rounded-xl px-4 scheme-dark min-block-10.75":
						variant === "primary",
				},
				{
					"bg-bg-secondary squircle hover:bg-bg-secondary-hover focus-visible:bg-bg-secondary-hover rounded-xl px-4 min-block-10.75":
						variant === "secondary",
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
