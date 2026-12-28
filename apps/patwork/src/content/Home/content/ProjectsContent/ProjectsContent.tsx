import {
	useCallback,
	useEffect,
	useRef,
	useState,
	type CSSProperties,
	type MouseEvent,
	type PointerEvent
} from "react";
import { Link } from "@tanstack/react-router";
import { useCollection } from "@repo/provider";
import { useFindData, type ArticleClass, type ImageClass } from "@data";
import { getProjectsByDate } from "@/content/Projekt/utils";
import "@/provider/collections";
import { useHomeProjectScroll } from "./useHomeProjectScroll";
import styles from "./ProjectsContent.module.scss";
import { Footer } from "@components";
import { useLocaleStore } from "@/i18n/locale";
import { homeCopy } from "../../copy";

type ImageWithPath = ImageClass & { filePath?: string };

const MOBILE_QUERY = "(max-width: 768px)";

function useIsMobile() {
	const [matches, setMatches] = useState(
		() =>
			typeof window !== "undefined" &&
			window.matchMedia(MOBILE_QUERY).matches
	);

	useEffect(() => {
		const media = window.matchMedia(MOBILE_QUERY);
		const update = () => setMatches(media.matches);
		update();
		media.addEventListener("change", update);
		return () => media.removeEventListener("change", update);
	}, []);

	return matches;
}

const ProjectSlide = ({
	project,
	active,
	eager,
	offset
}: {
	project: ArticleClass;
	active: boolean;
	eager: boolean;
	offset: number | null;
}) => {
	const { findByObjectId } = useFindData();
	const image = findByObjectId<ImageWithPath>(project.image || "");
	const slug = project.slug ?? "";
	const imageNode = image?.filePath ? (
		<img
			src={`/data/files/${image.filePath}`}
			alt={active ? (project.title ?? "") : ""}
			draggable={false}
			loading={eager ? "eager" : "lazy"}
		/>
	) : null;

	const isNext = offset === 100 || offset === -100;

	const slideStyle: CSSProperties | undefined =
		offset === null
			? undefined
			: {
					transform: `translate3d(0, ${offset}%, 0)`,
					transitionDuration: isNext ? "1.5s" : "1.2s",
					zIndex: offset === 0 ? 5 : 0
				};

	if (!slug) {
		return (
			<div className={styles.slide} style={slideStyle}>
				{imageNode}
			</div>
		);
	}

	return (
		<Link
			to="/projekte/$slug"
			params={{ slug }}
			className={styles.slide}
			style={slideStyle}
			tabIndex={active ? undefined : -1}
			aria-hidden={active ? undefined : true}
		>
			{imageNode}
		</Link>
	);
};

const ProjectsContent = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = homeCopy[locale];
	const { items } = useCollection<ArticleClass>("Article");
	const projects = getProjectsByDate(items);
	const count = projects.length;
	const isMobile = useIsMobile();
	const [index, setIndex] = useState(0);
	const indexRef = useRef(0);
	const countRef = useRef(count);
	const isMobileRef = useRef(isMobile);
	const viewportRef = useRef<HTMLDivElement>(null);
	const programmatic = useRef(false);
	const drag = useRef({ x: 0, y: 0, moved: false });
	const [userHasScrolled, setUserHasScrolled] = useState(false);

	countRef.current = count;
	isMobileRef.current = isMobile;
	const activeIndex =
		count === 0 ? 0 : Math.min(index, Math.max(count - 1, 0));
	const active = projects[activeIndex];

	const step = useCallback((direction: 1 | -1) => {
		const total = countRef.current;
		if (total === 0) return false;
		const next = indexRef.current + direction;
		if (next < 0 || next >= total) return false;
		indexRef.current = next;
		setIndex(next);
		const node = viewportRef.current;
		if (isMobileRef.current && node) {
			const reduce = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;
			programmatic.current = true;
			node.scrollTo({
				left: next * node.clientWidth,
				behavior: reduce ? "auto" : "smooth"
			});
			window.setTimeout(
				() => {
					programmatic.current = false;
				},
				reduce ? 0 : 700
			);
		}
		return true;
	}, []);

	useHomeProjectScroll(step, setUserHasScrolled);

	useEffect(() => {
		const timeout = setTimeout(() => {
			if (activeIndex < count - 1 && !userHasScrolled) {
				step(+1);
			}
		}, 4000);

		return () => clearTimeout(timeout);
	}, [activeIndex, count, userHasScrolled]);

	useEffect(() => {
		if (count === 0) return;
		if (indexRef.current <= count - 1) return;
		indexRef.current = count - 1;
		setIndex(count - 1);
	}, [count]);

	useEffect(() => {
		if (!isMobile) return;
		const align = () => {
			const node = viewportRef.current;
			if (!node || programmatic.current) return;
			node.scrollLeft = indexRef.current * node.clientWidth;
		};
		align();
		window.addEventListener("resize", align);
		return () => window.removeEventListener("resize", align);
	}, [isMobile]);

	const onScroll = () => {
		if (!isMobileRef.current || programmatic.current) return;
		const node = viewportRef.current;
		if (!node || node.clientWidth === 0 || countRef.current === 0) return;
		const next = Math.round(node.scrollLeft / node.clientWidth);
		const clamped = Math.max(0, Math.min(countRef.current - 1, next));
		if (clamped === indexRef.current) return;
		indexRef.current = clamped;
		setIndex(clamped);
	};

	const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
		programmatic.current = false;
		drag.current = { x: event.clientX, y: event.clientY, moved: false };
	};

	const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
		const distance = Math.hypot(
			event.clientX - drag.current.x,
			event.clientY - drag.current.y
		);
		if (distance > 8) drag.current.moved = true;
	};

	const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
		if (!drag.current.moved) return;
		event.preventDefault();
		event.stopPropagation();
		drag.current.moved = false;
	};

	if (!active) return null;

	const current = activeIndex + 1;
	const total = count;
	const title = active.title ?? "";
	const slug = active.slug ?? "";
	const counterLabel = copy.projectCounter(
		current,
		total,
		title || undefined
	);

	const titleNode = slug ? (
		<Link
			key={active.objectId}
			to="/projekte/$slug"
			params={{ slug }}
			className={styles.title}
		>
			{title}
		</Link>
	) : (
		<p key={active.objectId} className={styles.title}>
			{title}
		</p>
	);

	return (
		<>
			<section
				className={styles.projects}
				aria-label={copy.projectsLabel}
			>
				<div className={styles.meta}>{titleNode}</div>
				<div className={styles.frame}>
					<div className={styles.desktop_counter_container}>
						<p>
							{current} / {total}
						</p>
					</div>
					<div
						ref={viewportRef}
						className={styles.viewport}
						onScroll={onScroll}
						onPointerDown={onPointerDown}
						onPointerMove={onPointerMove}
						onClickCapture={onClickCapture}
					>
						<div className={styles.track}>
							{projects.map((project, slideIndex) => (
								<ProjectSlide
									key={project.objectId}
									project={project}
									offset={
										isMobile
											? null
											: (slideIndex - activeIndex) * 100
									}
									active={slideIndex === activeIndex}
									eager={
										slideIndex === 0 ||
										slideIndex === activeIndex
									}
								/>
							))}
						</div>
					</div>
				</div>
			</section>
			<Footer fixed={[true, true]} />
		</>
	);
};

export default ProjectsContent;
