import { useId, useRef } from "react";
import { getRouteApi, useNavigate } from "@tanstack/react-router";
import { SearchIcon, X } from "lucide-react";

import { Button } from "#/components/ui/button";

export default function Search() {
	const inputRef = useRef<HTMLInputElement>(null);

	const inputId = useId();
	const inputAnchor = `--${useId()}`;

	const { q } = getRouteApi("/_layout/").useSearch();

	const navigate = useNavigate();

	const handleSearch = (value: string) => {
		// remove search params if input is empty
		if (value.length === 0) {
			navigate({
				to: "/",
				search: (prev) => ({
					...prev,
					page: 1,
					q: undefined,
				}),
				replace: true,
			});
			return;
		}

		// update search params with input value
		navigate({
			to: "/",
			search: (prev) => ({
				...prev,
				page: 1,
				q: value,
			}),
			replace: true,
		});
	};

	const handleClearInput = () => {
		navigate({
			to: "/",
			search: (prev) => ({
				...prev,
				page: 1,
				q: undefined,
			}),
			replace: true,
		});

		inputRef.current?.focus();
	};

	return (
		<search className="text-sm inline-full max-inline-120">
			<label htmlFor={inputId} className="sr-only">
				Search Region
			</label>
			<input
				ref={inputRef}
				id={inputId}
				type="text"
				placeholder="Search for a country..."
				value={q ? q : ""}
				onChange={(e) => handleSearch(e.target.value)}
				onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
				className="rounded-lg bg-bg-element ps-19 pe-13 shadow-sm shadow-shadow outline-transparent inline-full min-block-[clamp(3rem,2.7110rem+1.2326vw,3.5rem)] squircle"
				style={{
					anchorName: inputAnchor,
				}}
			/>

			<SearchIcon
				className="absolute inset-s-8 text-text-muted block-[1.3em] inline-auto"
				style={{
					positionAnchor: inputAnchor,
					positionArea: "center center",
				}}
			/>

			{/* clear input */}
			{q !== undefined && (
				<Button
					variant="plain"
					type="button"
					onClick={handleClearInput}
					className="absolute inset-e-4 cursor-pointer p-1"
					style={{
						positionAnchor: inputAnchor,
						positionArea: "center center",
					}}
					aria-label="Clear search">
					<X strokeWidth={3} className="block-4 inline-auto" />
				</Button>
			)}
		</search>
	);
}
