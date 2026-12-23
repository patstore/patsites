import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useLocalization, useOptionalScroll } from "@repo/core";
import type { ImageRecord } from "@types";
import { mediumSrc } from "../../image-src";
import { useGalleryStore } from "../hooks/useGalleryStore";
import styles from "./GalleryViewer.module.scss";

type GalleryViewerProps = {
	images: ImageRecord[];
	onSelect: (image: ImageRecord | null) => void;
};

function focusableElements(panel: HTMLElement): HTMLElement[] {
	return [
		...panel.querySelectorAll<HTMLElement>(
			'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
		)
	].filter((element) => element.tabIndex >= 0);
}

export function GalleryViewer({ images, onSelect }: GalleryViewerProps) {
	const { language } = useLocalization();
	const scroll = useOptionalScroll();
	const activeImage = useGalleryStore((state) => state.activeImage);
	const titleId = useId();
	const panelRef = useRef<HTMLElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const onSelectRef = useRef(onSelect);
	const [mounted, setMounted] = useState(false);
	const de = language === "de";

	onSelectRef.current = onSelect;

	const index = activeImage
		? images.findIndex((image) => image.objectId === activeImage.objectId)
		: -1;
	const inList = index >= 0;
	const current = inList && activeImage ? images[index] : activeImage;
	const src = mediumSrc(current);
	const position = inList ? index : 0;
	const total = inList ? images.length : current ? 1 : 0;
	const imagesRef = useRef(images);
	const indexRef = useRef(index);
	const inListRef = useRef(inList);
	const open = Boolean(activeImage);

	imagesRef.current = images;
	indexRef.current = index;
	inListRef.current = inList;

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!mounted || !open) {
			return;
		}

		const viewport = scroll?.getViewport() ?? null;
		const previousOverflow = viewport?.style.overflow;
		if (viewport) {
			viewport.style.overflow = "hidden";
		}
		const previouslyFocused = document.activeElement;
		closeRef.current?.focus();

		const showOffset = (offset: number) => {
			if (!inListRef.current) {
				return;
			}
			const next = imagesRef.current[indexRef.current + offset];
			if (next) {
				onSelectRef.current(next);
			}
		};

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				onSelectRef.current(null);
				return;
			}
			if (event.key === "ArrowLeft") {
				event.preventDefault();
				showOffset(-1);
				return;
			}
			if (event.key === "ArrowRight") {
				event.preventDefault();
				showOffset(1);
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
			document.removeEventListener("keydown", onKeyDown);
			if (viewport) {
				viewport.style.overflow = previousOverflow ?? "";
			}
			if (previouslyFocused instanceof HTMLElement) {
				previouslyFocused.focus();
			}
		};
	}, [mounted, open, scroll]);

	if (!mounted || !current) {
		return null;
	}

	const closeLabel = de ? "Schließen" : "Close";
	const previousLabel = de ? "Vorheriges Bild" : "Previous image";
	const nextLabel = de ? "Nächstes Bild" : "Next image";

	return createPortal(
		<section
			ref={panelRef}
			className={styles.viewer}
			role="dialog"
			aria-modal="true"
			aria-labelledby={current.title ? titleId : undefined}
			aria-label={current.title ? undefined : de ? "Galerie" : "Gallery"}
		>
			<div className={styles.toolbar}>
				<button
					ref={closeRef}
					type="button"
					className={styles.icon_button}
					aria-label={closeLabel}
					onClick={() => onSelect(null)}
				>
					<X size={15} />
				</button>
			</div>
			<div className={styles.stage}>
				{src ? (
					<img
						src={src}
						alt={current.title ?? ""}
						draggable={false}
						decoding="async"
					/>
				) : null}
			</div>
			<div className={styles.footer}>
				<button
					type="button"
					className={styles.icon_button}
					aria-label={previousLabel}
					disabled={!inList || index <= 0}
					onClick={() => {
						const previous = images[index - 1];
						if (previous) {
							onSelect(previous);
						}
					}}
				>
					<ArrowLeft size={14} />
				</button>
				<div className={styles.caption}>
					<div className={styles.count}>
						{total > 0 ? `${position + 1} / ${total}` : null}
					</div>
					{current.title ? (
						<p id={titleId} className={styles.title}>
							{current.title}
						</p>
					) : null}
				</div>
				<button
					type="button"
					className={styles.icon_button}
					aria-label={nextLabel}
					disabled={!inList || index >= images.length - 1}
					onClick={() => {
						const next = images[index + 1];
						if (next) {
							onSelect(next);
						}
					}}
				>
					<ArrowRight size={14} />
				</button>
			</div>
		</section>,
		document.body
	);
}
