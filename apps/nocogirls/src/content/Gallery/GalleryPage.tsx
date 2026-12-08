import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Field, Section, useLocalization } from "@repo/core";
import { useNavigate } from "@tanstack/react-router";
import { useCollection } from "@repo/provider";
import { Footer } from "@components";
import { toLocalizedHref } from "@provider";
import type { CategoryRecord, EventRecord, ImageRecord } from "@types";
import { Gallery, imageSrc, useGalleryStore } from "@ui";
import { eventsForSeason, filterGalleryImages, seasonOptions } from "./filters";
import styles from "./GalleryPage.module.scss";

export function GalleryPage({ imageId }: { imageId?: string }) {
	const navigate = useNavigate();
	const { language } = useLocalization();
	const setActiveImage = useGalleryStore((state) => state.setActiveImage);
	const { items: images } = useCollection<ImageRecord>("Image");
	const { items: categories } = useCollection<CategoryRecord>("Category");
	const { items: events } = useCollection<EventRecord>("Event");
	const [seasonId, setSeasonId] = useState("");
	const [eventId, setEventId] = useState("");
	const de = language === "de";

	const sourced = images.filter(
		(image) => image.active === true && Boolean(imageSrc(image))
	);
	const seasons = seasonOptions(categories);
	const seasonEvents = seasonId ? eventsForSeason(events, seasonId) : [];
	const visible = filterGalleryImages(sourced, seasonId, eventId);
	const filtersActive = Boolean(seasonId || eventId);
	const imageKey = sourced.map((image) => image.objectId).join("|");
	const sourcedRef = useRef(sourced);
	sourcedRef.current = sourced;

	const hrefFor = useCallback(
		(id?: string) =>
			toLocalizedHref(id ? `/gallery/${id}` : "/gallery", language),
		[language]
	);

	useEffect(() => {
		if (!imageId) {
			if (useGalleryStore.getState().activeImage) {
				setActiveImage(null);
			}
			return;
		}
		const available = sourcedRef.current;
		const image =
			available.find((item) => item.objectId === imageId) ?? null;
		if (!image) {
			if (available.length > 0) {
				setActiveImage(null);
			}
			return;
		}
		if (
			useGalleryStore.getState().activeImage?.objectId !== image.objectId
		) {
			setActiveImage(image);
		}
	}, [imageId, imageKey, setActiveImage]);

	useEffect(() => {
		return () => setActiveImage(null);
	}, [setActiveImage]);

	const selectImage = useCallback(
		(image: ImageRecord | null) => {
			setActiveImage(image);
			const nextId = image?.objectId;
			if ((nextId || undefined) === (imageId || undefined)) {
				return;
			}
			void navigate({
				href: hrefFor(nextId),
				replace: Boolean(imageId)
			});
		},
		[hrefFor, imageId, navigate, setActiveImage]
	);

	const hideActiveIfNeeded = (nextSeason: string, nextEvent: string) => {
		const active = useGalleryStore.getState().activeImage;
		if (!active) {
			return;
		}
		const nextVisible = filterGalleryImages(sourced, nextSeason, nextEvent);
		if (nextVisible.some((image) => image.objectId === active.objectId)) {
			return;
		}
		selectImage(null);
	};

	return (
		<>
			<Section id="Gallery">
				<section className={styles.page}>
					<div className={styles.header}>
						<div className="eyebrow">
							<Field id="eyebrow">
								{de ? "Alle Bilder" : "All pictures"}
							</Field>
						</div>
						<h1 className="border">
							<Field id="title">
								{de ? "Galerie" : "Gallery"}
							</Field>
						</h1>
					</div>
					<div className={styles.filters}>
						<label className={styles.field}>
							<span>{de ? "Saison" : "Season"}</span>
							<span className={styles.select_wrap}>
								<select
									className={styles.select}
									value={seasonId}
									onChange={(event) => {
										const nextSeason = event.target.value;
										setSeasonId(nextSeason);
										setEventId("");
										hideActiveIfNeeded(nextSeason, "");
									}}
								>
									<option value="">
										{de ? "Alle Saisons" : "All seasons"}
									</option>
									{seasons.map((season) => (
										<option
											key={season.objectId}
											value={season.objectId}
										>
											{season.title}
										</option>
									))}
								</select>
								<ChevronDown size={14} aria-hidden />
							</span>
						</label>
						<label className={styles.field}>
							<span>Event</span>
							<span className={styles.select_wrap}>
								<select
									className={styles.select}
									value={eventId}
									disabled={!seasonId}
									onChange={(event) => {
										const nextEvent = event.target.value;
										setEventId(nextEvent);
										hideActiveIfNeeded(seasonId, nextEvent);
									}}
								>
									<option value="">
										{de ? "Alle Events" : "All events"}
									</option>
									{seasonEvents.map((event) => (
										<option
											key={event.objectId}
											value={event.objectId}
										>
											{event.title}
										</option>
									))}
								</select>
								<ChevronDown size={14} aria-hidden />
							</span>
						</label>
						<button
							type="button"
							className={`button ${styles.clear}`}
							disabled={!filtersActive}
							onClick={() => {
								setSeasonId("");
								setEventId("");
							}}
						>
							{de ? "Filter entfernen" : "Clear filters"}
						</button>
					</div>
					<Gallery
						images={visible}
						type="grid"
						onActiveImageChange={selectImage}
					/>
				</section>
			</Section>
			<Footer />
		</>
	);
}
