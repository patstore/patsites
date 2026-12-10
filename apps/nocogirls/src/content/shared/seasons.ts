import type { EventDate, EventRecord } from "@types";

/**
 * Seasons are not stored anywhere: they are derived from the `dates` of the
 * events. A season runs from 1 August to 31 July of the next year.
 */

/** First month of a season (August). */
const SEASON_START_MONTH = 8;

const DATE_PATTERN =
	/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/;

export type EventSeason = {
	/** Calendar year in which the season starts. */
	startYear: number;
	id: string;
	/** Events whose first date is in the season, ordered by that date. */
	events: EventRecord[];
};

export type EventSpan = { start: Date; end: Date | null };

function readString(value: unknown): string | null {
	return typeof value === "string" && value.trim() ? value.trim() : null;
}

/** Parses `YYYY-MM-DD[THH:mm]` as local time so the calendar day never shifts. */
export function parseCalendarDate(
	value: unknown
): { date: Date; hasTime: boolean } | null {
	const text = readString(value);
	if (!text) {
		return null;
	}
	const match = DATE_PATTERN.exec(text);
	if (!match) {
		const fallback = new Date(text);
		return Number.isNaN(fallback.getTime())
			? null
			: { date: fallback, hasTime: false };
	}
	const [, year, month, day, hour, minute] = match;
	const date = new Date(
		Number(year),
		Number(month) - 1,
		Number(day),
		Number(hour ?? 0),
		Number(minute ?? 0)
	);
	if (Number.isNaN(date.getTime())) {
		return null;
	}
	const hasTime = hour !== undefined && !(hour === "00" && minute === "00");
	return { date, hasTime };
}

/** Start year of the season a day falls into (1 Aug 2023 → 2023, 31 Jul 2024 → 2023). */
export function seasonStartYear(date: Date): number {
	const year = date.getFullYear();
	return date.getMonth() + 1 >= SEASON_START_MONTH ? year : year - 1;
}

export function seasonLabel(startYear: number, language: string): string {
	const range = `${startYear} / ${startYear + 1}`;
	return language === "de" ? `Saison ${range}` : `Season ${range}`;
}

/** Valid dates of an event, earliest first. */
export function eventSpans(event: EventRecord): EventSpan[] {
	const spans: EventSpan[] = [];
	for (const raw of event.dates ?? []) {
		if (!raw || typeof raw !== "object") {
			continue;
		}
		const date = raw as EventDate;
		const start = parseCalendarDate(date.start);
		if (!start) {
			continue;
		}
		const end = parseCalendarDate(date.end);
		spans.push({
			start: start.date,
			end:
				end && end.date.getTime() > start.date.getTime()
					? end.date
					: null
		});
	}
	return spans.sort((a, b) => a.start.getTime() - b.start.getTime());
}

/**
 * Builds the seasons (newest first) from the first date of each event.
 * Every event belongs to exactly one season, even if later dates fall into
 * the next one. Events without a valid date are skipped.
 */
export function buildEventSeasons(events: EventRecord[]): EventSeason[] {
	const seasons = new Map<number, { event: EventRecord; start: number }[]>();
	for (const event of events) {
		const first = eventSpans(event)[0];
		if (!first) {
			continue;
		}
		const year = seasonStartYear(first.start);
		const list = seasons.get(year) ?? [];
		list.push({ event, start: first.start.getTime() });
		seasons.set(year, list);
	}

	return [...seasons.entries()]
		.map(([startYear, list]) => ({
			startYear,
			id: String(startYear),
			events: list
				.sort((a, b) => a.start - b.start)
				.map((item) => item.event)
		}))
		.sort((a, b) => b.startYear - a.startYear);
}

/** Season of today if it exists, otherwise the newest one. */
export function defaultSeasonId(
	seasons: { startYear: number; id: string }[],
	today: Date = new Date()
): string {
	const current = seasons.find(
		(season) => season.startYear === seasonStartYear(today)
	);
	return (current ?? seasons[0])?.id ?? "";
}

/** Id of the season an event belongs to, or an empty string. */
export function seasonIdForEvent(
	seasons: EventSeason[],
	eventId: string
): string {
	return (
		seasons.find((season) =>
			season.events.some((event) => event.objectId === eventId)
		)?.id ?? ""
	);
}
