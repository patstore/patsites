import { useCallback, useState } from "react";
import { Section, useLocalization } from "@repo/core";
import { useCollection } from "@repo/provider";
import { Footer } from "@components";
import type { EntryRecord, EventRecord, LocationRecord } from "@types";
import { NewsDetails } from "../Home/content/HomeNews/components/NewsDetails";
import { defaultSeasonId, seasonLabel } from "../shared/seasons";
import { EventCard } from "./components/EventCard";
import { buildSeasons } from "./seasons";
import styles from "./Calendar.module.scss";

export function Calendar() {
	const { language } = useLocalization();
	const { items: events } = useCollection<EventRecord>("Event");
	const { items: entries } = useCollection<EntryRecord>("Entry");
	const { find: findLocation } = useCollection<LocationRecord>("Location", {
		// Locations are only looked up by the dates of published events.
		states: null
	});
	const [requestedSeasonId, setRequestedSeasonId] = useState<string | null>(
		null
	);
	const [selectedNews, setSelectedNews] = useState<EntryRecord | null>(null);
	const [newsOpen, setNewsOpen] = useState(false);
	const de = language === "de";

	const seasons = buildSeasons({
		events,
		entries,
		findLocation
	});
	const activeSeason =
		seasons.find((season) => season.id === requestedSeasonId) ??
		seasons.find((season) => season.id === defaultSeasonId(seasons));

	const openNews = useCallback((news: EntryRecord) => {
		setSelectedNews(news);
		setNewsOpen(true);
	}, []);
	const closeNews = useCallback(() => setNewsOpen(false), []);

	return (
		<>
			<Section id="Calendar">
				<section className={styles.page}>
					<div className={styles.header}>
						<div className="eyebrow">
							{de ? "Alle Termine der" : "All dates of the"}
						</div>
						<h1>{de ? "Wettkämpfe" : "Competitions"}</h1>
					</div>

					{seasons.length > 0 ? (
						<>
							<div
								className="filters"
								role="group"
								aria-label={
									de ? "Saison wählen" : "Select season"
								}
							>
								{seasons.map((season) => (
									<button
										key={season.id}
										type="button"
										className={
											"button" +
											(season.id === activeSeason?.id
												? " active"
												: "")
										}
										aria-pressed={
											season.id === activeSeason?.id
										}
										onClick={() =>
											setRequestedSeasonId(season.id)
										}
									>
										{seasonLabel(
											season.startYear,
											language
										)}
									</button>
								))}
							</div>

							{activeSeason ? (
								<div
									className={styles.events}
									aria-live="polite"
									aria-label={seasonLabel(
										activeSeason.startYear,
										language
									)}
								>
									{activeSeason.events.map((item, index) => (
										<EventCard
											key={`${activeSeason.id}-${item.event.objectId}`}
											item={item}
											index={index}
											total={activeSeason.events.length}
											openNewsId={
												newsOpen
													? (selectedNews?.objectId ??
														null)
													: null
											}
											onOpenNews={openNews}
										/>
									))}
								</div>
							) : null}
						</>
					) : (
						<p>
							{de
								? "Es wurden keine Wettkämpfe gefunden."
								: "No competitions found."}
						</p>
					)}
				</section>
				{selectedNews ? (
					<NewsDetails
						news={selectedNews}
						open={newsOpen}
						onClose={closeNews}
						side="right"
						showEvent={false}
					/>
				) : null}
			</Section>
			<Footer />
		</>
	);
}
