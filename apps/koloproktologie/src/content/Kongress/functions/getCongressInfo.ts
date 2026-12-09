import { PatstoreEvent } from "@types";
import {
	ABSTRACT_DEADLINE,
	CALL_FOR_ABSTRACTS_START,
	CongressStepId,
	congressFallback
} from "../constants/congress";

export type CongressInfo = {
	title: string;
	date: string;
	time: string;
	location: string;
	link: string;
	start: Date;
	end: Date;
};

type EventDate = {
	start?: string;
	end?: string;
	place?: { type?: string; address?: string } | null;
};

const dateFormat = new Intl.DateTimeFormat("de-DE", {
	day: "numeric",
	month: "long",
	year: "numeric"
});
const dayFormat = new Intl.DateTimeFormat("de-DE", { day: "numeric" });
const monthFormat = new Intl.DateTimeFormat("de-DE", { month: "long" });
const weekdayFormat = new Intl.DateTimeFormat("de-DE", { weekday: "short" });
const timeFormat = new Intl.DateTimeFormat("de-DE", {
	hour: "2-digit",
	minute: "2-digit"
});

const isSameDay = (a: Date, b: Date) =>
	a.getFullYear() === b.getFullYear() &&
	a.getMonth() === b.getMonth() &&
	a.getDate() === b.getDate();

const isSameMonth = (a: Date, b: Date) =>
	a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

const formatDateRange = (start: Date, end: Date) => {
	if (isSameDay(start, end)) {
		return dateFormat.format(start);
	}
	if (isSameMonth(start, end)) {
		return `${dayFormat.format(start)}. – ${dayFormat.format(end)}. ${monthFormat.format(end)} ${end.getFullYear()}`;
	}
	return `${dateFormat.format(start)} – ${dateFormat.format(end)}`;
};

const formatTimeRange = (start: Date, end: Date) => {
	if (isSameDay(start, end)) {
		return `${timeFormat.format(start)} – ${timeFormat.format(end)} Uhr`;
	}
	return `${weekdayFormat.format(start)} ${timeFormat.format(start)} – ${weekdayFormat.format(end)} ${timeFormat.format(end)} Uhr`;
};

/** Builds the display information of the (upcoming) congress from the CMS event. */
export const getCongressInfo = (event?: PatstoreEvent | null): CongressInfo => {
	const dates: EventDate[] = Array.isArray(event?.dates) ? event.dates : [];
	const first = dates[0];
	const last = dates[dates.length - 1];

	const start = new Date(first?.start || congressFallback.start);
	const end = new Date(last?.end || congressFallback.end);
	const city = first?.place?.address || congressFallback.city;

	return {
		title: event?.title || congressFallback.title,
		date: formatDateRange(start, end),
		time: formatTimeRange(start, end),
		location: `${congressFallback.venue}, ${city}`,
		link: event?.link || congressFallback.link,
		start,
		end
	};
};

/** Determines the phase the congress is currently in. */
export const getCongressPhase = (
	congress: Pick<CongressInfo, "end">,
	now: Date = new Date()
): CongressStepId => {
	if (now > congress.end) {
		return 4;
	}
	if (now > new Date(ABSTRACT_DEADLINE)) {
		return 3;
	}
	if (now >= new Date(CALL_FOR_ABSTRACTS_START)) {
		return 2;
	}
	return 1;
};
