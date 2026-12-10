import type {
	EntryRecord,
	EventDate,
	EventRecord,
	LocationRecord
} from "@types";
import { buildEventSeasons, parseCalendarDate } from "../shared/seasons";

export type CalendarDate = {
	key: string;
	label: string | null;
	start: Date;
	end: Date | null;
	/** `start` carries a time of day that should be shown. */
	hasStartTime: boolean;
	hasEndTime: boolean;
	locationName: string | null;
};

export type CalendarEvent = {
	event: EventRecord;
	dates: CalendarDate[];
	news: EntryRecord[];
};

export type Season = {
	/** Calendar year in which the season starts. */
	startYear: number;
	id: string;
	events: CalendarEvent[];
};

type FindLocation = (
	id: string | null | undefined
) => LocationRecord | undefined;

function readString(value: unknown): string | null {
	return typeof value === "string" && value.trim() ? value.trim() : null;
}

function locationName(
	place: EventDate["place"],
	fallbackLocationId: string | null | undefined,
	findLocation: FindLocation
): string | null {
	const location =
		findLocation(place?.location) ?? findLocation(fallbackLocationId);
	const record = location as Record<string, unknown> | undefined;
	const fromLocation = record
		? (readString(record.title) ??
			readString(record.name) ??
			readString(record.address))
		: null;
	if (fromLocation) {
		return fromLocation;
	}
	return (
		readString(place?.map?.name) ??
		readString(place?.map?.formatted_address) ??
		readString(place?.address)
	);
}

function toCalendarDates(
	event: EventRecord,
	findLocation: FindLocation
): CalendarDate[] {
	const result: CalendarDate[] = [];
	(event.dates ?? []).forEach((raw, index) => {
		if (!raw || typeof raw !== "object") {
			return;
		}
		const date = raw as EventDate;
		const start = parseCalendarDate(date.start);
		if (!start) {
			return;
		}
		const end = parseCalendarDate(date.end);
		const hasEnd =
			end !== null && end.date.getTime() > start.date.getTime();
		const fullDay = date.full_day === true;
		result.push({
			key: readString(date.id) ?? `${event.objectId}-${index}`,
			label: readString(date.label),
			start: start.date,
			end: hasEnd ? end.date : null,
			hasStartTime: !fullDay && start.hasTime,
			hasEndTime: !fullDay && hasEnd && end.hasTime,
			locationName: locationName(date.place, event.location, findLocation)
		});
	});
	return result.sort((a, b) => a.start.getTime() - b.start.getTime());
}

function newsEventIds(news: EntryRecord): string[] {
	const ids = [...(news.categories ?? [])];
	const direct = news.event;
	if (typeof direct === "string" && direct) {
		ids.push(direct);
	} else if (direct && typeof direct === "object" && direct.objectId) {
		ids.push(direct.objectId);
	}
	return ids;
}

function byNewestNews(a: EntryRecord, b: EntryRecord): number {
	return (
		(parseCalendarDate(b.date)?.date.getTime() ?? 0) -
		(parseCalendarDate(a.date)?.date.getTime() ?? 0)
	);
}

/** Seasons (newest first) derived from the event dates, with dates, location names and news. */
export function buildSeasons({
	events,
	entries,
	findLocation
}: {
	events: EventRecord[];
	entries: EntryRecord[];
	findLocation: FindLocation;
}): Season[] {
	const newsByEvent = new Map<string, EntryRecord[]>();
	for (const entry of [...entries].sort(byNewestNews)) {
		for (const eventId of new Set(newsEventIds(entry))) {
			const list = newsByEvent.get(eventId) ?? [];
			list.push(entry);
			newsByEvent.set(eventId, list);
		}
	}

	return buildEventSeasons(events).map((season) => ({
		startYear: season.startYear,
		id: season.id,
		events: season.events.map((event) => ({
			event,
			dates: toCalendarDates(event, findLocation),
			news: newsByEvent.get(event.objectId) ?? []
		}))
	}));
}
