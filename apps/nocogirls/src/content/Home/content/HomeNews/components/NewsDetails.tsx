import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useLocalization } from "@repo/core";
import { useCollection } from "@repo/provider";
import type { EntryRecord, EventRecord } from "@types";
import { useResolveMedium } from "@ui";
import styles from "./NewsDetails.module.scss";

type NewsDetailsProps = {
	news: EntryRecord;
	open: boolean;
	onClose: () => void;
	/** Edge the panel slides in from. */
	side?: "left" | "right";
	/** Show the linked event block below the text. */
	showEvent?: boolean;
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
		hasTime
			? { dateStyle: "long", timeStyle: "short" }
			: { dateStyle: "long" }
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

function focusableElements(panel: HTMLElement): HTMLElement[] {
	return [
		...panel.querySelectorAll<HTMLElement>(
			'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
		)
	].filter((element) => element.tabIndex >= 0);
}

export function NewsDetails({
	news,
	open,
	onClose,
	side = "left",
	showEvent = true
}: NewsDetailsProps) {
	const { language } = useLocalization();
	const resolveImage = useResolveMedium();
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
				className={
					styles.panel + (side === "right" ? " " + styles.right : "")
				}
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
					{formattedDate ? (
						<div className={styles.date}>{formattedDate}</div>
					) : null}
					<h2 id={titleId} className={styles.title}>
						{news.title}
					</h2>
					{src ? (
						<div className={styles.image}>
							<img
								src={src}
								alt={news.title ?? ""}
								loading="lazy"
								decoding="async"
							/>
						</div>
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
					{showEvent && linkedEvent ? (
						<section className={styles.event}>
							<div className={styles.event_label}>
								{language === "de" ? "Wettkampf" : "Event"}
							</div>
							{linkedEvent.title ? (
								<h3 className={styles.event_title}>
									{linkedEvent.title}
								</h3>
							) : null}
						</section>
					) : null}
				</div>
			</aside>
		</>,
		document.body
	);
}
