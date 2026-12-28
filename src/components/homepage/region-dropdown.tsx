import { ChevronDown } from "lucide-react";
import { getRouteApi, useNavigate } from "@tanstack/react-router";

import type { Region } from "#/lib/schema/search-schema";
import { useCountries } from "#/hooks/use-countries";

import { Dropdown } from "#/components/ui/dropdown-menu";

export default function RegionDropdown() {
	type DropdownValue = Region | "all-region";

	const { page, q, region } = getRouteApi("/_layout/").useSearch();

	const navigate = useNavigate();

	const { regionList } = useCountries({
		page,
		q,
		region,
	});

	const handleRegionFilter = (value: DropdownValue) => {
		navigate({
			to: "/",
			search: (prev) => ({
				...prev,
				page: 1,
				region: value === "all-region" ? undefined : value,
			}),
			replace: true,
		});
	};

	return (
		<Dropdown.Root>
			<Dropdown.Trigger className="gap-11 ps-6 pe-3.75 text-sm font-normal min-block-[clamp(3rem,2.7110rem+1.2326vw,3.5rem)]">
				<span>Filter by Region</span>
				<ChevronDown className="block-[1.3em] inline-auto" />
			</Dropdown.Trigger>

			<Dropdown.Content>
				<Dropdown.RadioGroup<DropdownValue>
					value={region === undefined ? "all-region" : region}
					onValueChange={(value) => handleRegionFilter(value)}>
					<Dropdown.RadioItem<DropdownValue> value={"all-region"}>
						All Region
					</Dropdown.RadioItem>

					{regionList.map((reg) => (
						<Dropdown.RadioItem<DropdownValue>
							key={reg.value}
							value={reg.value}>
							{reg.label}
						</Dropdown.RadioItem>
					))}
				</Dropdown.RadioGroup>
			</Dropdown.Content>
		</Dropdown.Root>
	);
}
