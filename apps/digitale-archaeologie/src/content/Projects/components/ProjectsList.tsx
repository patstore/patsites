import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { Image } from "@repo/ui/Image";
import type { Project } from "@provider";
import { ProjectLink, useImageParallax } from "@ui";
import { useProjectFilter } from "../useProjectFilter";
import styles from "../Projects.module.scss";

if (typeof window !== "undefined") {
	gsap.registerPlugin(Flip);
}

function ProjectItem({ project }: { project: Project }) {
	const frameRef = useRef<HTMLDivElement>(null);
	const layerRef = useRef<HTMLDivElement>(null);
	useImageParallax(frameRef, layerRef);

	return (
		<ProjectLink project={project} className={styles.image_container}>
			<p className={styles.header}>
				<b>{project.title}</b>
			</p>
			<div ref={frameRef}>
				<div ref={layerRef}>
					<Image id={project.image} className={styles.image} />
				</div>
			</div>
		</ProjectLink>
	);
}

function matchesFilter(project: Project, activeCategories: string[]) {
	return (
		activeCategories.length === 0 ||
		activeCategories.some((id) => project.categories?.includes(id))
	);
}

export function ProjectsList({ projects }: { projects: Project[] }) {
	const listRef = useRef<HTMLDivElement>(null);
	// First positions for the next filter change. Refreshed only when nothing is tweening,
	// so image load and the enter tween cannot freeze a half-sized layout.
	const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
	const activeCategories = useProjectFilter(
		(state) => state.activeCategories
	);
	const layoutKey = `${activeCategories.join(",")}|${projects
		.map((project) => project.objectId)
		.join(",")}`;

	const listItems = () =>
		Array.from(
			listRef.current?.querySelectorAll<HTMLElement>("[data-flip-id]") ??
				[]
		);

	const recordSettled = () => {
		const items = listItems();
		if (
			items.length === 0 ||
			items.some((item) => Flip.isFlipping(item) || gsap.isTweening(item))
		) {
			return;
		}
		flipStateRef.current = Flip.getState(items);
	};

	useLayoutEffect(() => {
		listRef.current?.removeAttribute("data-entering");
		const items = listItems();
		if (items.length === 0) {
			return;
		}

		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;

		// Drop an in-flight flip so Last is the new flex layout, not mid-tween transforms.
		gsap.killTweensOf(items);
		Flip.killFlipsOf(items, false);
		gsap.set(items, {
			clearProps:
				"transform,opacity,visibility,position,top,left,width,height"
		});

		// First: on-screen positions captured before this render (see recordSettled).
		const previous = flipStateRef.current;

		if (reduceMotion) {
			flipStateRef.current = Flip.getState(items);
			return;
		}

		if (previous) {
			// Last is the layout this render committed. Invert + Play offset each item
			// back to `previous`, then tween that offset to zero.
			Flip.from(previous, {
				targets: items,
				duration: 0.55,
				ease: "power2.inOut",
				absolute: true,
				scale: true,
				stagger: 0.04,
				onEnter: (elements) =>
					gsap.fromTo(
						elements,
						{ autoAlpha: 0, scale: 0.92 },
						{
							autoAlpha: 1,
							scale: 1,
							duration: 0.4,
							ease: "power2.out",
							stagger: 0.04
						}
					),
				onLeave: (elements) =>
					gsap.to(elements, {
						autoAlpha: 0,
						scale: 0.92,
						duration: 0.3,
						ease: "power2.in",
						stagger: 0.02
					}),
				onComplete: recordSettled
			});
			return;
		}

		const entering = items.filter(
			(item) => getComputedStyle(item).display !== "none"
		);
		gsap.from(entering, {
			autoAlpha: 0,
			y: 28,
			duration: 0.55,
			stagger: 0.06,
			ease: "power2.out",
			onComplete: recordSettled
		});
	}, [layoutKey]);

	useEffect(() => {
		const list = listRef.current;
		if (!list) {
			return;
		}

		const observer = new ResizeObserver(() => {
			requestAnimationFrame(recordSettled);
		});
		observer.observe(list);
		for (const item of listItems()) {
			observer.observe(item);
		}

		return () => observer.disconnect();
	}, [layoutKey]);

	useEffect(() => {
		const items = listItems();
		return () => {
			gsap.killTweensOf(items);
			Flip.killFlipsOf(items, false);
		};
	}, []);

	return (
		<div className={styles.projects_list} ref={listRef} data-entering="">
			{projects.length === 0 ? <p>No projects found</p> : null}
			{projects.map((project) => (
				<div
					key={project.objectId}
					className={
						matchesFilter(project, activeCategories)
							? styles.project_item
							: `${styles.project_item} ${styles.project_item_hidden}`
					}
					data-flip-id={project.objectId}
				>
					<ProjectItem project={project} />
				</div>
			))}
		</div>
	);
}
