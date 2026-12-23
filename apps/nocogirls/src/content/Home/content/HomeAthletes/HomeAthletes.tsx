import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Field, Section, useLocalization } from "@repo/core";
import { useNavigate } from "@tanstack/react-router";
import { toLocalizedHref } from "@provider";
import { useScrollLanes } from "@ui";
import type { PersonRecord } from "@types";
import { AthleteCard } from "./components/AthleteCard";
import styles from "./HomeAthletes.module.scss";

export type HomeAthletesProps = {
	athletes: PersonRecord[];
};

function sampleSize<T>(items: T[], count: number): T[] {
	const copy = [...items];
	for (let index = copy.length - 1; index > 0; index -= 1) {
		const swap = Math.floor(Math.random() * (index + 1));
		const current = copy[index];
		copy[index] = copy[swap] as T;
		copy[swap] = current as T;
	}
	return copy.slice(0, count);
}

export function HomeAthletes({ athletes }: HomeAthletesProps) {
	const navigate = useNavigate();
	const { language } = useLocalization();
	const athletesPath = toLocalizedHref("/athletes", language);
	const selectionKey = athletes.map((item) => item.objectId).join("|");
	// Server and browser must render the same four. The random pick follows
	// after mount; the section is below the fold.
	const [athleteArray, setAthleteArray] = useState(() =>
		athletes.slice(0, 4)
	);

	useEffect(() => {
		setAthleteArray(sampleSize(athletes, 4));
	}, [selectionKey]);
	const sectionRef = useRef<HTMLElement | null>(null);
	const wrapRef = useRef<HTMLDivElement | null>(null);
	const laneRef = useRef<HTMLDivElement | null>(null);

	useScrollLanes({
		sectionRef,
		wrapRef,
		lanes: [{ ref: laneRef, direction: -1 }],
		itemsKey: athleteArray.map((item) => item.objectId).join("|")
	});

	return (
		<Section id="home-athletes">
			<section ref={sectionRef}>
				<div className={styles.home_athletes}>
					<div className={styles.athletes_title}>
						<div>
							<div className="eyebrow transform">
								<Field id="eyebrow">Unsere</Field>
							</div>
							<h2>
								<span>
									<Field id="title">Athleten</Field>
								</span>
							</h2>
						</div>
						<div className="separator xl" />
						<a
							href={athletesPath}
							className="no_underline"
							onClick={(event) => {
								event.preventDefault();
								void navigate({ href: athletesPath });
							}}
						>
							<button className="button" type="button">
								<Field id="button">Alle Athleten</Field>
								<ArrowRight size={12} />
							</button>
						</a>
					</div>
					<div className={styles.athletes_lane_wrap} ref={wrapRef}>
						<div className={styles.athletes_list} ref={laneRef}>
							{athleteArray.length === 0 ? (
								<p>
									<Field id="no-athletes-found">
										No athletes found
									</Field>
								</p>
							) : (
								athleteArray.map((item) => (
									<AthleteCard
										key={item.objectId}
										athlete={item}
									/>
								))
							)}
						</div>
					</div>
				</div>
			</section>
		</Section>
	);
}
