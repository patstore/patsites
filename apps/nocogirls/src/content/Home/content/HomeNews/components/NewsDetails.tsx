import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useLocalization } from "@repo/core";
import { useCollection } from "@repo/provider";
import type { EntryRecord, EventRecord } from "@types";
import { useResolveImage } from "@ui";
import styles from "./NewsDetails.module.scss";

type NewsDetailsProps = {
	news: EntryRecord;
	open: boolean;
	onClose: () => void;
};

function formatNewsDate(value: string | null | undefined, language: string) {
	if (!value) {
		return null;
	}
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return null;
	}
	const hasTime = /T\d{2}:\d{2}/.test(value) && !/T00:00/.test(value);
	return new Intl.DateTimeFormat(
		language,
		hasTime ? { dateStyle: "long", timeStyle: "short" } : { dateStyle: "long" }
	).format(date);
}

function readString(value: unknown): string | null {
	return typeof value === "string" && value.trim() ? value.trim() : null;
}

function linkedEventId(news: EntryRecord): string | null {
	const event = news.event;
	if (typeof event === "string") {
		return event || null;
	}
	if (event && typeof event === "object") {
		return readString(event.objectId);
	}
	return null;
}

function eventPlace(place: unknown): string | null {
	if (!place || typeof place !== "object") {
		return null;
	}
	const record = place as Record<string, unknown>;
	const map = record.map;
	if (map && typeof map === "object") {
		const mapRecord = map as Record<string, unknown>;
		return readString(mapRecord.name) ?? readString(mapRecord.formatted_address);
	}
	return readString(record.address);
}

function eventDateLine(date: unknown, language: string): string | null {
	if (!date || typeof date !== "object") {
		return null;
	}
	const record = date as Record<string, unknown>;
	const parts = [
		readString(record.label),
		formatNewsDate(readString(record.start), language),
		eventPlace(record.place)
	].filter((part): part is string => Boolean(part));
	return parts.length > 0 ? parts.join(" · ") : null;
}

function focusableElements(panel: HTMLElement): HTMLElement[] {
	return [
		...panel.querySelectorAll<HTMLElement>(
			'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
		)
	].filter((element) => element.tabIndex >= 0);
}

export function NewsDetails({ news, open, onClose }: NewsDetailsProps) {
	const { language } = useLocalization();
	const resolveImage = useResolveImage();
	const { find: findEvent } = useCollection<EventRecord>("Event");
	const titleId = useId();
	const closeRef = useRef<HTMLButtonElement>(null);
	const panelRef = useRef<HTMLElement>(null);
	const onCloseRef = useRef(onClose);
	const [mounted, setMounted] = useState(false);
	const [shown, setShown] = useState(false);

	onCloseRef.current = onClose;

	const directEventId = linkedEventId(news);
	const linkedEvent =
		(directEventId ? findEvent(directEventId) : undefined) ??
		news.categories
			?.map((categoryId) => findEvent(categoryId))
			.find((event) => event !== undefined);
	const src = news.image ? resolveImage(news.image) : undefined;
	const formattedDate = formatNewsDate(news.date, language);
	const eventSrc =
		linkedEvent?.image && linkedEvent.image !== news.image
			? resolveImage(linkedEvent.image)
			: undefined;
	const eventDates = (linkedEvent?.dates ?? []).flatMap((date) => {
		const line = eventDateLine(date, language);
		return line ? [line] : [];
	});
	const closeLabel = language === "de" ? "Schließen" : "Close";

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!mounted || !open) {
			return;
		}
		const mobile = window.matchMedia(
			"(hover: none) and (pointer: coarse)"
		).matches;
		if (!mobile) {
			return;
		}

		const historyKey = "nocogirlsNews";
		let closedByBack = false;
		window.history.pushState(
			{ ...(window.history.state ?? {}), [historyKey]: true },
			""
		);
		const onPopState = (event: PopStateEvent) => {
			event.stopImmediatePropagation();
			closedByBack = true;
			onCloseRef.current();
		};
		window.addEventListener("popstate", onPopState, true);
		return () => {
			window.removeEventListener("popstate", onPopState, true);
			if (!closedByBack && window.history.state?.[historyKey]) {
				const swallow = (event: PopStateEvent) => {
					event.stopImmediatePropagation();
					window.removeEventListener("popstate", swallow, true);
				};
				window.addEventListener("popstate", swallow, true);
				window.history.back();
			}
		};
	}, [mounted, open]);

	useEffect(() => {
		if (!mounted || !open) {
			if (mounted) {
				setShown(false);
			}
			return;
		}

		const previouslyFocused = document.activeElement;
		const frame = requestAnimationFrame(() => setShown(true));
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				onCloseRef.current();
				return;
			}
			if (event.key !== "Tab" || !panelRef.current) {
				return;
			}
			const items = focusableElements(panelRef.current);
			const first = items[0];
			const last = items[items.length - 1];
			if (!first || !last) {
				return;
			}
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener("keydown", onKeyDown);
		return () => {
			cancelAnimationFrame(frame);
			document.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = previousOverflow;
			if (previouslyFocused instanceof HTMLElement) {
				previouslyFocused.focus();
			}
		};
	}, [mounted, open]);

	useEffect(() => {
		if (shown) {
			closeRef.current?.focus();
		}
	}, [shown]);

	if (!mounted) {
		return null;
	}

	return createPortal(
		<>
			<div
				className={styles.backdrop}
				aria-hidden={shown ? undefined : true}
				onClick={onClose}
			/>
			<aside
				ref={panelRef}
				className={styles.panel}
				role="dialog"
				aria-modal={shown || undefined}
				aria-hidden={shown ? undefined : true}
				aria-labelledby={news.title ? titleId : undefined}
				aria-label={news.title ? undefined : "News"}
				inert={shown ? undefined : true}
			>
				<div className={styles.toolbar}>
					<button
						ref={closeRef}
						type="button"
						className="round_button"
						aria-label={closeLabel}
						onClick={onClose}
					>
						<X size={15} />
					</button>
				</div>
				<div className={styles.body}>
					<h2 id={titleId} className={styles.title}>
						{news.title}
					</h2>
					{src ? (
						<div className={styles.image}>
							<img src={src} alt={news.title ?? ""} />
						</div>
					) : null}
					{formattedDate ? (
						<div className={styles.date}>{formattedDate}</div>
					) : null}
					{news.text ? (
						news.text.includes("<") ? (
							<div
								className={styles.text}
								dangerouslySetInnerHTML={{ __html: news.text }}
							/>
						) : (
							<p className={styles.text}>{news.text}</p>
						)
					) : null}
					{linkedEvent ? (
						<section className={styles.event}>
							<div className={styles.event_label}>Event</div>
							{eventSrc ? (
								<div className={styles.image}>
									<img
										src={eventSrc}
										alt={linkedEvent.title ?? ""}
									/>
								</div>
							) : null}
							{linkedEvent.title ? (
								<h3 className={styles.event_title}>
									{linkedEvent.title}
								</h3>
							) : null}
							{eventDates.length > 0 ? (
								<ul className={styles.event_dates}>
									{eventDates.map((line, index) => (
										<li key={`${line}-${index}`}>{line}</li>
									))}
								</ul>
							) : null}
						</section>
					) : null}
				</div>
			</aside>
		</>,
		document.body
	);
}
