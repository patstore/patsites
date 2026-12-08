import type { CategoryRecord, EventRecord, ImageRecord } from "@types";

const SAISON_TITLE = "saison";

function titleOf(category: CategoryRecord): string {
	return category.title?.trim().toLowerCase() ?? "";
}

function isSeasonTitle(title: string): boolean {
	return (
		title.startsWith(`${SAISON_TITLE} `) ||
		title.startsWith(`${SAISON_TITLE}/`)
	);
}

function byTitleDesc(a: CategoryRecord, b: CategoryRecord): number {
	return (b.title ?? "").localeCompare(a.title ?? "", undefined, {
		numeric: true
	});
}

function byTitleAsc(
	a: { title?: string | null },
	b: { title?: string | null }
): number {
	return (a.title ?? "").localeCompare(b.title ?? "", undefined, {
		numeric: true
	});
}

/** Seasons are the children of the "Saison" category, or categories titled "Saison …". */
export function seasonOptions(categories: CategoryRecord[]): CategoryRecord[] {
	const root = categories.find(
		(category) => titleOf(category) === SAISON_TITLE
	);
	const nested = root
		? categories.filter(
				(category) =>
					category.objectId !== root.objectId &&
					Boolean(category.categories?.includes(root.objectId))
			)
		: [];
	const seasons =
		nested.length > 0
			? nested
			: categories.filter((category) => {
					if (root && category.objectId === root.objectId) {
						return false;
					}
					return isSeasonTitle(titleOf(category));
				});

	return [...seasons].sort(byTitleDesc);
}

export function eventsForSeason(
	events: EventRecord[],
	seasonId: string
): EventRecord[] {
	return events
		.filter((event) => event.categories?.includes(seasonId))
		.sort(byTitleAsc);
}

export function filterGalleryImages(
	images: ImageRecord[],
	seasonId: string,
	eventId: string
): ImageRecord[] {
	if (eventId) {
		return images.filter((image) => image.categories?.includes(eventId));
	}
	if (seasonId) {
		return images.filter((image) => image.categories?.includes(seasonId));
	}
	return images;
}
