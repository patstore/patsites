import { useId, useState } from "react";
import { ArrowRight, MapPin, Plus } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useLocalization } from "@repo/core";
import { toLocalizedHref } from "@provider";
import type { EntryRecord } from "@types";
import { useResolveThumbnail } from "@ui";
import { formatDateRange, formatEventSpan } from "../format";
import type { CalendarEvent } from "../seasons";
import styles from "./EventCard.module.scss";

type EventCardProps = {
	item: CalendarEvent;
	index: number;
	total: number;
	openNewsId: string | null;
	onOpenNews: (news: EntryRecord) => void;
};

function NewsRow({
	news,
	open,
	onOpen
}: {
	news: EntryRecord;
	open: boolean;
	onOpen: (news: EntryRecord) => void;
}) {
	const resolveImage = useResolveThumbnail();
	const src = news.image ? resolveImage(news.image) : undefined;

	return (
		<li>
			<button
				type="button"
				className={styles.news_row}
				aria-haspopup="dialog"
				aria-expanded={open}
				onClick={() => onOpen(news)}
			>
				<span className={styles.news_image}>
					{src ? (
						<img src={src} alt="" loading="lazy" decoding="async" />
					) : null}
				</span>
				<span className={styles.news_title}>{news.title}</span>
			</button>
		</li>
	);
}

export function EventCard({
	item,
	index,
	total,
	openNewsId,
	onOpenNews
}: EventCardProps) {
	const navigate = useNavigate();
	const { language } = useLocalization();
	const panelId = useId();
	const [expanded, setExpanded] = useState(false);
	const { event, dates, news } = item;
	const de = language === "de";
	const span = formatEventSpan(dates, language);
	const galleryHref = `${toLocalizedHref("/gallery", language)}?event=${encodeURIComponent(event.objectId)}`;

	return (
		<article
			className={styles.card + (expanded ? " " + styles.is_open : "")}
		>
			<h3 className={styles.heading}>
				<button
					type="button"
					className={styles.toggle}
					aria-expanded={expanded}
					aria-controls={panelId}
					onClick={() => setExpanded((value) => !value)}
				>
					{/* <span className={styles.number} aria-hidden>
						{String(index + 1).padStart(2, "0")}/{" "}
						{String(total).padStart(2, "0")}
					</span> */}
					<span className={styles.heading_text}>
						{span ? (
							<span className={styles.span}>{span}</span>
						) : null}
						<span className={styles.title}>{event.title}</span>
					</span>
					<span className={styles.plus} aria-hidden>
						<Plus size={20} />
					</span>
				</button>
			</h3>

			<div
				id={panelId}
				className={styles.panel}
				role="region"
				aria-label={event.title ?? undefined}
				aria-hidden={expanded ? undefined : true}
				inert={expanded ? undefined : true}
			>
				<div className={styles.panel_inner}>
					<div className={styles.boxes}>
						<section className={styles.box}>
							<div className={styles.section_label}>News</div>
							{news.length > 0 ? (
								<ul className={styles.news_list}>
									{news.map((entry) => (
										<NewsRow
											key={entry.objectId}
											news={entry}
											open={openNewsId === entry.objectId}
											onOpen={onOpenNews}
										/>
									))}
								</ul>
							) : (
								<p className={styles.empty}>
									{de
										? "Keine News zu diesem Wettkampf."
										: "No news for this competition."}
								</p>
							)}
						</section>

						<section className={styles.box}>
							<div className={styles.section_label}>
								{de ? "Termine" : "Dates"}
							</div>
							<ul className={styles.dates}>
								{dates.map((date) => (
									<li key={date.key} className={styles.date}>
										<div className={styles.date_when}>
											{date.label ? (
												<span
													className={
														styles.date_label
													}
												>
													{date.label}
												</span>
											) : null}
											<span>
												{formatDateRange(
													date,
													language
												)}
											</span>
										</div>
										{date.locationName ? (
											<div className={styles.date_where}>
												<MapPin size={12} aria-hidden />
												<span>{date.locationName}</span>
											</div>
										) : null}
									</li>
								))}
							</ul>
						</section>
					</div>

					<div className={styles.actions}>
						<a
							className="button"
							href={galleryHref}
							onClick={(clickEvent) => {
								if (
									clickEvent.metaKey ||
									clickEvent.ctrlKey ||
									clickEvent.shiftKey ||
									clickEvent.button !== 0
								) {
									return;
								}
								clickEvent.preventDefault();
								void navigate({ href: galleryHref });
							}}
						>
							<span>
								{de ? "Bilder ansehen" : "View pictures"}
							</span>
							<ArrowRight size={12} aria-hidden />
						</a>
					</div>
				</div>
			</div>
		</article>
	);
}
