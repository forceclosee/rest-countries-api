interface CountryCardProps {
	flag: string;
	name: string;
	population: number;
	region: string;
	capital?: string;
}

export function CountryCard({
	flag,
	name,
	population,
	region,
	capital,
}: CountryCardProps) {
	return (
		<div className="overflow-clip rounded-lg bg-bg-element inline-full max-inline-(--max-card-width) squircle">
			<img
				src={flag}
				alt={`${name} flag`}
				className="origin-center object-cover block-40 inline-full"
			/>

			<div className="grid px-6 pbs-7.5 pbe-10.25 text-sm">
				<h2 className="text-lg font-bold">{name}</h2>

				<span className="mbs-3.5 leading-6">
					<span className="font-medium">Population:</span>{" "}
					<span className="text-text-muted">{population}</span>
				</span>

				<span className="leading-6">
					<span className="font-medium">Region:</span>{" "}
					<span className="text-text-muted">{region}</span>
				</span>

				{capital !== undefined && (
					<span className="leading-6">
						<span className="font-medium">Capital:</span>{" "}
						<span className="text-text-muted">{capital}</span>
					</span>
				)}
			</div>
		</div>
	);
}

export function DetailCountryCard() {
	return (
		<div>
			<div>detail country card</div>
		</div>
	);
}
