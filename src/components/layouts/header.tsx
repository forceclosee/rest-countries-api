import ThemeToggle from "../shared/theme-toggle";

export default function Header() {
	return (
		<header className="auto-hide-header flex items-center px-fluid-450 shadow-xs shadow-shadow min-block-20">
			<div className="mx-auto flex items-center justify-between gap-4 inline-full max-inline-(--max-width)">
				<p className="text-[clamp(1.125rem,0.9083rem+0.9244vw,1.5rem)] font-extrabold">
					Where in the world?
				</p>
				<ThemeToggle />
			</div>
		</header>
	);
}
