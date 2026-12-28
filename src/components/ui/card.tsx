import type { ListSearchState } from "#/lib/list-search-state";
import { cn } from "#/utils/class-helper";
import { Link } from "#/components/ui/link";

interface CountryCardProps {
	flag: string;
	name: string;
	code: string;
	population: string;
	region: string;
	capital: string | undefined;
	state: ListSearchState;
}

export function CountryCard({
	flag,
	name,
	code,
	population,
	region,
	capital,
	state,
}: CountryCardProps) {
	return (
		<Link
			variant="country-card"
			to="/detail/$countryCode"
			params={{ countryCode: code }}
			state={state}
			className="origin-bottom shadow-xs shadow-shadow transition-[scale] hover:scale-102">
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
		</Link>
	);
}

interface DetailCountryCardProps {
	className?: string;
	flag: string;
	name: string;
	nativeName: string;
	population: string;
	region: string;
	subRegion: string;
	capital: string | undefined;
	topLevelDomain: string[];
	currencies: string[] | undefined;
	languages: string[];
	borderCountries: {
		code: string;
		name: string;
	}[];
}

export function DetailCountryCard({
	className,
	flag,
	name,
	nativeName,
	population,
	region,
	subRegion,
	capital,
	topLevelDomain,
	currencies,
	languages,
	borderCountries,
}: DetailCountryCardProps) {
	return (
		<div
			className={cn(
				"grid content-center items-center gap-x-32 gap-y-12.75 xl:grid-cols-2",
				className,
			)}>
			<img
				src={flag}
				alt={`${name} flag`}
				className="aspect-512/367 origin-center object-cover shadow-sm shadow-shadow max-inline-140"
			/>

			<div className="grid gap-4.5">
				<h1 className="text-[clamp(1.3125rem,0.9513rem+1.5408vw,1.9375rem)] font-extrabold">
					{name}
				</h1>

				<div className="grid gap-8">
					<div className="grid gap-x-19 gap-y-8 md:grid-cols-2">
						<div className="grid content-start text-[clamp(0.875rem,0.8027rem+0.3081vw,1rem)] *:leading-8">
							<span>
								Native Name:{" "}
								<span className="text-text-muted">{nativeName}</span>
							</span>
							<span>
								Population:{" "}
								<span className="text-text-muted">{population}</span>
							</span>
							<span>
								Region: <span className="text-text-muted">{region}</span>
							</span>
							<span>
								Sub Region: <span className="text-text-muted">{subRegion}</span>
							</span>
							{capital !== undefined && (
								<span>
									Capital: <span className="text-text-muted">{capital}</span>
								</span>
							)}
						</div>

						<div className="grid content-start text-[clamp(0.875rem,0.8027rem+0.3081vw,1rem)] *:leading-8">
							<span>
								Top Level Domain:{" "}
								<span className="text-text-muted">
									{topLevelDomain.join(", ")}
								</span>
							</span>
							{currencies !== undefined && (
								<span>
									Currencies:{" "}
									<span className="text-text-muted">
										{currencies?.join(", ")}
									</span>
								</span>
							)}
							<span>
								Languages:{" "}
								<span className="text-text-muted">{languages.join(", ")}</span>
							</span>
						</div>
					</div>

					{borderCountries.length > 0 && (
						<div className="grid gap-2">
							<span>Border Countries: </span>
							{borderCountries.length > 0 && (
								<div className="flex flex-wrap gap-2 *:shrink-0">
									{borderCountries.map((border) => (
										<Link
											variant="plain"
											key={border.code}
											to="/detail/$countryCode"
											params={{ countryCode: border.code }}
											state={(prev) =>
												prev.listSearch
													? {
															...prev,
															detailDepth: (prev.detailDepth ?? 1) + 1,
														}
													: prev
											}
											className="origin-bottom rounded-sm bg-bg-element px-5 py-1.5 text-xs font-light text-text-muted shadow-sm shadow-shadow squircle hover:scale-105">
											{border.name}
										</Link>
									))}
								</div>
							)}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
