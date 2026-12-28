import { ChevronDown } from "lucide-react";
import { getRouteApi, useNavigate } from "@tanstack/react-router";

import type { Region, SearchSchema } from "#/lib/schema/search-schema";
import { useCountries } from "#/hooks/use-countries";

import { Dropdown } from "#/components/ui/dropdown-menu";

export default function RegionDropdown() {
	type DropdownValue = Region | undefined;

	const { page, q, region } = getRouteApi("/_layout/").useSearch();

	const navigate = useNavigate();

	const { regionList } = useCountries({
		page,
		q,
		region,
	});

	const handleRegionFilter = (value: SearchSchema["region"]) => {
		navigate({
			to: "/",
			search: () => ({
				page: 1,
				region: value,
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
				<Dropdown.RadioGroup
					value={region}
					onValueChange={(value) => handleRegionFilter(value)}>
					<Dropdown.RadioItem<DropdownValue> value={undefined}>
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
