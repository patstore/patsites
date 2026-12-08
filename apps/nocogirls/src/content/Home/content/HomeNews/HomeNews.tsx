import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState
} from "react";
import { Field, Section } from "@repo/core";
import type { EntryRecord } from "@types";
import { NewsDetails } from "./components/NewsDetails";
import { NewsElement } from "./components/NewsElement";
import { NewsButtons } from "./components/NewsButtons";
import styles from "./HomeNews.module.scss";

const STEP = 312;
const DRAG_THRESHOLD = 8;

type DragState = {
	pointerId: number;
	startX: number;
	startY: number;
	startOffset: number;
	offset: number;
	moved: boolean;
};

export function HomeNews({ news }: { news: EntryRecord[] }) {
	const [counter, setCounter] = useState(0);
	const [maxCounterValue, setMaxCounterValue] = useState(0);
	const [selectedNews, setSelectedNews] = useState<EntryRecord | null>(null);
	const [detailsOpen, setDetailsOpen] = useState(false);
	const newsContainerRef = useRef<HTMLDivElement | null>(null);
	const newsElementsTrackRef = useRef<HTMLDivElement | null>(null);
	const maxOffsetRef = useRef(0);
	const counterRef = useRef(counter);
	const suppressClick = useRef(false);
	const dragRef = useRef<DragState | null>(null);
	const closeDetails = useCallback(() => setDetailsOpen(false), []);

	counterRef.current = counter;

	const placeTrack = useCallback((offset: number, animate: boolean) => {
		const track = newsElementsTrackRef.current;
		if (!track) {
			return;
		}
		const next = Math.min(Math.max(0, offset), maxOffsetRef.current);
		if (!animate) {
			track.style.transition = "none";
			track.style.transform = `translateX(-${next}px)`;
			return;
		}
		track.style.transition = "";
		void track.offsetWidth;
		track.style.transform = `translateX(-${next}px)`;
	}, []);

	useEffect(() => {
		const container = newsContainerRef.current;
		const track = newsElementsTrackRef.current;
		if (!container || !track) {
			return;
		}

		const measure = () => {
			const overflow = Math.max(
				0,
				track.scrollWidth - container.clientWidth
			);
			const steps = overflow <= 1 ? 0 : Math.ceil(overflow / STEP);
			maxOffsetRef.current = overflow;
			setMaxCounterValue(steps);
			setCounter((current) => Math.min(current, steps));
		};

		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(container);
		observer.observe(track);
		return () => observer.disconnect();
	}, [news.length]);

	useLayoutEffect(() => {
		if (dragRef.current?.moved) {
			return;
		}
		placeTrack(Math.min(counter * STEP, maxOffsetRef.current), true);
	}, [counter, maxCounterValue, placeTrack]);

	const finishDrag = (container: HTMLDivElement, pointerId: number) => {
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== pointerId) {
			return;
		}
		const moved = drag.moved;
		const offset = drag.offset;
		dragRef.current = null;
		container.classList.remove(styles.is_dragging);
		if (container.hasPointerCapture(pointerId)) {
			container.releasePointerCapture(pointerId);
		}
		if (!moved) {
			return;
		}
		suppressClick.current = true;
		const steps =
			maxOffsetRef.current <= 1
				? 0
				: Math.ceil(maxOffsetRef.current / STEP);
		let snapped = 0;
		let closest = Number.POSITIVE_INFINITY;
		for (let step = 0; step <= steps; step += 1) {
			const position = Math.min(step * STEP, maxOffsetRef.current);
			const distance = Math.abs(position - offset);
			if (distance <= closest) {
				closest = distance;
				snapped = step;
			}
		}
		if (snapped === counterRef.current) {
			placeTrack(Math.min(snapped * STEP, maxOffsetRef.current), true);
			return;
		}
		setCounter(snapped);
	};

	return (
		<Section id="home-news">
			<section className={styles.home_news}>
				<div className="flex row align-end justify-between w-100">
					<div>
						<div className="eyebrow">
							<Field id="eyebrow">Lies hier die aktuelle</Field>
						</div>
						<h2>
							<span>
								<Field id="title">NEWS</Field>
							</span>
						</h2>
					</div>
					<NewsButtons
						counter={counter}
						setCounter={setCounter}
						maxCounterValue={maxCounterValue}
					/>
				</div>
				<div
					ref={newsContainerRef}
					className={
						styles.news_elements_container +
						(maxCounterValue > 0
							? " " + styles.can_drag
							: "")
					}
					onPointerDown={(event) => {
						if (event.button !== 0 || maxOffsetRef.current <= 1) {
							return;
						}
						suppressClick.current = false;
						dragRef.current = {
							pointerId: event.pointerId,
							startX: event.clientX,
							startY: event.clientY,
							startOffset: Math.min(
								counterRef.current * STEP,
								maxOffsetRef.current
							),
							offset: Math.min(
								counterRef.current * STEP,
								maxOffsetRef.current
							),
							moved: false
						};
					}}
					onPointerMove={(event) => {
						const drag = dragRef.current;
						if (!drag || drag.pointerId !== event.pointerId) {
							return;
						}
						const dx = event.clientX - drag.startX;
						const dy = event.clientY - drag.startY;
						if (!drag.moved) {
							if (
								Math.abs(dx) < DRAG_THRESHOLD &&
								Math.abs(dy) < DRAG_THRESHOLD
							) {
								return;
							}
							if (Math.abs(dy) > Math.abs(dx)) {
								dragRef.current = null;
								return;
							}
							drag.moved = true;
							event.currentTarget.setPointerCapture(
								event.pointerId
							);
							event.currentTarget.classList.add(
								styles.is_dragging
							);
						}
						const next = Math.min(
							Math.max(0, drag.startOffset - dx),
							maxOffsetRef.current
						);
						drag.offset = next;
						placeTrack(next, false);
					}}
					onPointerUp={(event) => {
						finishDrag(event.currentTarget, event.pointerId);
					}}
					onPointerCancel={(event) => {
						finishDrag(event.currentTarget, event.pointerId);
					}}
					onClickCapture={(event) => {
						if (!suppressClick.current) {
							return;
						}
						suppressClick.current = false;
						event.preventDefault();
						event.stopPropagation();
					}}
				>
					<div
						ref={newsElementsTrackRef}
						className={styles.news_elements_track}
					>
						{news.length === 0 ? (
							<p>
								<Field id="no-news-found">
									Keine Nachrichten gefunden
								</Field>
							</p>
						) : (
							news.map((newsItem) => (
								<NewsElement
									key={newsItem.objectId}
									news={newsItem}
									open={
										detailsOpen &&
										selectedNews?.objectId ===
											newsItem.objectId
									}
									onOpen={(item) => {
										setSelectedNews(item);
										setDetailsOpen(true);
									}}
								/>
							))
						)}
					</div>
				</div>
			</section>
			{selectedNews ? (
				<NewsDetails
					news={selectedNews}
					open={detailsOpen}
					onClose={closeDetails}
				/>
			) : null}
		</Section>
	);
}
