import type { CalendarDate } from "./seasons";

function locale(language: string): string {
	return language === "de" ? "de-DE" : "en-GB";
}

function sameDay(a: Date, b: Date): boolean {
	return (
		a.getFullYear() === b.getFullYear() &&
		a.getMonth() === b.getMonth() &&
		a.getDate() === b.getDate()
	);
}

function formatTime(date: Date, language: string): string {
	return new Intl.DateTimeFormat(locale(language), {
		hour: "2-digit",
		minute: "2-digit"
	}).format(date);
}

/** "Tue, 26 Aug 2025 · 12:00 – 15:00" or "26 – 28 Aug 2025". */
export function formatDateRange(date: CalendarDate, language: string): string {
	const dayFormat = new Intl.DateTimeFormat(locale(language), {
		weekday: "short",
		day: "numeric",
		month: "short",
		year: "numeric"
	});

	if (date.end && !sameDay(date.start, date.end)) {
		const rangeFormat = new Intl.DateTimeFormat(locale(language), {
			day: "numeric",
			month: "short",
			year: "numeric"
		});
		return rangeFormat.formatRange(date.start, date.end);
	}

	const day = dayFormat.format(date.start);
	if (!date.hasStartTime) {
		return day;
	}
	const start = formatTime(date.start, language);
	const end =
		date.end && date.hasEndTime ? formatTime(date.end, language) : null;
	return `${day} · ${end ? `${start} – ${end}` : start}`;
}

export function formatMonth(date: Date, language: string): string {
	return new Intl.DateTimeFormat(locale(language), { month: "short" }).format(
		date
	);
}

/** Compact span for the card header, e.g. "26 Aug – 28 Aug 2025". */
export function formatEventSpan(
	dates: CalendarDate[],
	language: string
): string | null {
	const first = dates[0];
	if (!first) {
		return null;
	}
	const last = dates.reduce<Date>((latest, date) => {
		const end = date.end ?? date.start;
		return end.getTime() > latest.getTime() ? end : latest;
	}, first.end ?? first.start);
	const format = new Intl.DateTimeFormat(locale(language), {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
	return sameDay(first.start, last)
		? format.format(first.start)
		: format.formatRange(first.start, last);
}
