import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check } from "lucide-react";

import { cn } from "#/utils/class-helper";

import { Button } from "#/components/ui/button";

interface ClassNameProps {
	className?: string;
}

const Root = (props: BaseMenu.Root.Props) => {
	return <BaseMenu.Root {...props} />;
};

interface TriggerProps
	extends Omit<BaseMenu.Trigger.Props, "className">,
		ClassNameProps {}

const Trigger = (props: TriggerProps) => {
	return (
		<BaseMenu.Trigger
			render={<Button />}
			style={{
				anchorName: "--dropdown-trigger",
			}}
			{...props}
		/>
	);
};

interface ContentProps
	extends Omit<BaseMenu.Popup.Props, "className">,
		Pick<
			BaseMenu.Positioner.Props,
			"align" | "alignOffset" | "side" | "sideOffset"
		>,
		ClassNameProps {
	positionerClassName?: string;
}

const Content = ({
	className,
	positionerClassName,
	align = "start",
	alignOffset = 0,
	side,
	sideOffset = 4,
	...props
}: ContentProps) => {
	return (
		<BaseMenu.Portal data-ui="dropdown-menu-portal">
			<BaseMenu.Positioner
				align={align}
				alignOffset={alignOffset}
				side={side}
				sideOffset={sideOffset}
				className={cn("inline-[anchor-size(width)]", positionerClassName)}
				style={{
					positionAnchor: "--dropdown-trigger",
				}}>
				<BaseMenu.Popup
					{...props}
					className={cn(
						"origin-(--transform-origin) rounded-lg bg-bg-element px-2 py-3.75 shadow-sm shadow-shadow transition-[width,height,opacity,scale] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] squircle data-ending-style:scale-90 data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-90 data-starting-style:opacity-0",
						className,
					)}
				/>
			</BaseMenu.Positioner>
		</BaseMenu.Portal>
	);
};

interface RadioGroupProps<T extends string>
	extends Omit<BaseMenu.RadioGroup.Props, "className" | "value">,
		ClassNameProps {
	value: T;
}

function RadioGroup<T extends string>({
	className,
	...props
}: RadioGroupProps<T>) {
	return (
		<BaseMenu.RadioGroup
			{...props}
			className={cn("grid gap-0.75", className)}
		/>
	);
}

interface RadioItemProps<T extends string>
	extends Omit<BaseMenu.RadioItem.Props, "className" | "value">,
		ClassNameProps {
	value: T;
}

function RadioItem<T extends string>({
	children,
	className,
	...props
}: RadioItemProps<T>) {
	return (
		<BaseMenu.RadioItem
			closeOnClick
			{...props}
			className={cn(
				"flex cursor-pointer items-center justify-between gap-2 rounded-lg px-4 text-sm leading-8 transition-all duration-200 squircle trim-text *:shrink-0 hover:text-amber data-checked:text-amber",
				className,
			)}>
			{children}

			<BaseMenu.RadioItemIndicator>
				<Check className="block-[1.3em] inline-auto" />
			</BaseMenu.RadioItemIndicator>
		</BaseMenu.RadioItem>
	);
}

export const Dropdown = { Root, Trigger, Content, RadioGroup, RadioItem };
