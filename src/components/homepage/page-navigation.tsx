import { getRouteApi } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { useCountries } from "#/hooks/use-countries";
import { cn } from "#/utils/class-helper";

import { Link } from "#/components/ui/link";

interface Props {
	className?: string;
}

export default function PageNavigation({ className }: Props) {
	const { page, q, region } = getRouteApi("/_layout/").useSearch();

	const { maxPage } = useCountries({
		page,
		q,
		region,
	});

	return (
		<div
			className={cn(
				"flex flex-wrap items-center justify-end gap-6",
				className,
			)}>
			<div aria-live="polite">
				page {page} of {maxPage}
			</div>

			<div className="flex gap-4 *:shrink-0">
				<Link
					variant="page-nav"
					to="/"
					search={(prev) => ({
						...prev,
						page: page - 1,
					})}
					className="ps-2 pe-4"
					disabled={page <= 1}>
					<ChevronLeft strokeWidth={3} className="block-[1.3em] inline-auto" />
					<span>Previous Page</span>
				</Link>

				<Link
					variant="page-nav"
					to="/"
					search={(prev) => ({
						...prev,
						page: page + 1,
					})}
					className="ps-4 pe-2"
					disabled={page >= maxPage}>
					<span>Next Page</span>
					<ChevronRight strokeWidth={3} className="block-[1.3em] inline-auto" />
				</Link>
			</div>
		</div>
	);
}
