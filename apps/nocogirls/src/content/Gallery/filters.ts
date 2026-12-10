import type { EventRecord, ImageRecord } from "@types";
import { seasonIdForEvent, type EventSeason } from "../shared/seasons";

/** Events of a season, ordered by their date in that season. */
export function eventsForSeason(
	seasons: EventSeason[],
	seasonId: string
): EventRecord[] {
	return seasons.find((season) => season.id === seasonId)?.events ?? [];
}

/** Season + event filter values that show the images of one event. */
export function filtersForEvent(
	seasons: EventSeason[],
	eventId: string | undefined
): { seasonId: string; eventId: string } {
	if (!eventId) {
		return { seasonId: "", eventId: "" };
	}
	const seasonId = seasonIdForEvent(seasons, eventId);
	return seasonId ? { seasonId, eventId } : { seasonId: "", eventId: "" };
}

/**
 * Images are tagged with events. A season shows the images of all its events.
 */
export function filterGalleryImages(
	images: ImageRecord[],
	seasons: EventSeason[],
	seasonId: string,
	eventId: string
): ImageRecord[] {
	if (eventId) {
		return images.filter((image) => image.categories?.includes(eventId));
	}
	if (seasonId) {
		const eventIds = new Set(
			eventsForSeason(seasons, seasonId).map((event) => event.objectId)
		);
		return images.filter((image) =>
			image.categories?.some((id) => eventIds.has(id))
		);
	}
	return images;
}
