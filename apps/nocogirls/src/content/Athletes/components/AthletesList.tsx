import { useLocalization } from "@repo/core";
import { useNavigate } from "@tanstack/react-router";
import { toLocalizedHref } from "@provider";
import { useResolveCardImage, useResolveThumbnail } from "@ui";
import type { CategoryRecord, PersonRecord } from "@types";
import styles from "../Athletes.module.scss";

export type AthleteStatus = "all" | "active" | "inactive";

function Flag({ imageId, title }: { imageId: string; title: string }) {
	const resolveImage = useResolveThumbnail();
	const src = resolveImage(imageId);
	if (!src) {
		return null;
	}
	return (
		<img
			src={src}
			alt={title}
			height={18}
			loading="lazy"
			decoding="async"
		/>
	);
}

function matchesStatus(athlete: PersonRecord, status: AthleteStatus) {
	if (status === "all") {
		return true;
	}
	return status === "active"
		? athlete.active === true
		: athlete.active !== true;
}

export function AthletesList({
	athletes,
	categories,
	search,
	status,
	nationId
}: {
	athletes: PersonRecord[];
	categories: CategoryRecord[];
	search: string;
	status: AthleteStatus;
	/** Category id of the selected nation; empty shows every nation. */
	nationId: string;
}) {
	const navigate = useNavigate();
	const { language } = useLocalization();
	const resolveImage = useResolveCardImage();
	const sorted = [...athletes].sort((a, b) =>
		(a.title ?? "").localeCompare(b.title ?? "")
	);
	const filtered = sorted.filter(
		(athlete) =>
			matchesStatus(athlete, status) &&
			(!nationId || Boolean(athlete.categories?.includes(nationId))) &&
			(athlete.title ?? "").toLowerCase().includes(search.toLowerCase())
	);

	const categoryFor = (ids: string[] | null | undefined) =>
		categories.find((category) => ids?.includes(category.objectId));

	if (filtered.length === 0) {
		return (
			<p className={styles.empty}>
				{language === "de"
					? "Keine Athletinnen gefunden"
					: "No athletes found"}
			</p>
		);
	}

	return (
		<ul className={styles.athletes_list}>
			{filtered.map((athlete) => {
				const category = categoryFor(athlete.categories);
				const photo = athlete.image
					? resolveImage(athlete.image)
					: undefined;
				const name = (athlete.title ?? "").trim();
				const href = toLocalizedHref(
					`/athletes/${athlete.slug ?? athlete.objectId}`,
					language
				);
				return (
					<li key={athlete.objectId} className={styles.athlete_card}>
						<a
							className={styles.athlete_card_link}
							href={href}
							onClick={(event) => {
								if (
									event.metaKey ||
									event.ctrlKey ||
									event.shiftKey ||
									event.button !== 0
								) {
									return;
								}
								event.preventDefault();
								void navigate({ href });
							}}
						>
							<div className={styles.athlete_card_image}>
								{photo?.src ? (
									// The 3:4 card crops a 3:2 photo, drawn about twice as wide
									// as the card. Understated so 1x screens keep the thumbnail.
									<img
										sizes="(min-width: 1100px) 32vw, (min-width: 769px) 48vw, 80vw"
										{...photo}
										alt=""
										loading="lazy"
										decoding="async"
									/>
								) : null}
								{athlete.active !== true ? (
									<span className={styles.tag}>
										{language === "de"
											? "inaktiv"
											: "inactive"}
									</span>
								) : null}
							</div>
							<div className={styles.athlete_card_content}>
								<h3>{name}</h3>
								{category ? (
									<div
										className={styles.athlete_card_country}
									>
										{category.image ? (
											<Flag
												imageId={category.image}
												title=""
											/>
										) : null}
										{category.title ? (
											<span>{category.title}</span>
										) : null}
									</div>
								) : null}
							</div>
						</a>
					</li>
				);
			})}
		</ul>
	);
}
