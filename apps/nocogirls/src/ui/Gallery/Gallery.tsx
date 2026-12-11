import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocalization } from "@repo/core";
import styles from "./Gallery.module.scss";
import { GalleryImage } from "./components/GalleryImage";
import { GalleryViewer } from "./components/GalleryViewer";
import { useFadeOnChange } from "./hooks/useFadeOnChange";
import { useGalleryStore } from "./hooks/useGalleryStore";
import { useHorizontalLane } from "./useHorizontalLane";
import type { GalleryProps } from "./types";
import type { ImageRecord } from "@types";

const PAGE_SIZE = 12;

export function Gallery(props: GalleryProps) {
	const { language } = useLocalization();
	const galleryRef = useRef<HTMLDivElement>(null);
	const fadeRef = useRef<HTMLDivElement>(null);
	const viewportRef = useRef<HTMLDivElement>(null);
	const laneRef = useRef<HTMLDivElement>(null);
	const trackRef = useRef<HTMLDivElement>(null);
	const thumbRef = useRef<HTMLDivElement>(null);
	const leftHintRef = useRef<HTMLSpanElement>(null);
	const rightHintRef = useRef<HTMLSpanElement>(null);
	const incomingImages = props.images.filter((image): image is ImageRecord =>
		Boolean(image?.objectId)
	);
	const imagesKey = incomingImages.map((image) => image.objectId).join("|");
	const isGrid = props.type === "grid";
	const images = useFadeOnChange(
		incomingImages,
		imagesKey,
		isGrid ? fadeRef : galleryRef
	);
	const setActiveImage = useGalleryStore((state) => state.setActiveImage);
	const activeImageId = useGalleryStore(
		(state) => state.activeImage?.objectId ?? null
	);
	const [page, setPage] = useState(0);
	const [pageForKey, setPageForKey] = useState(imagesKey);
	const imageCacheRef = useRef<{ key: string; ids: Set<string> }>({
		key: "",
		ids: new Set()
	});
	const gridImages = isGrid ? incomingImages : images;

	const pageCount = Math.max(1, Math.ceil(gridImages.length / PAGE_SIZE));
	if (pageForKey !== imagesKey) {
		setPageForKey(imagesKey);
		setPage(0);
	} else if (page > pageCount - 1) {
		setPage(Math.max(0, pageCount - 1));
	}

	const activeIndex =
		isGrid && activeImageId
			? gridImages.findIndex((image) => image.objectId === activeImageId)
			: -1;

	useEffect(() => {
		if (!isGrid || activeIndex < 0) {
			return;
		}
		setPage(Math.floor(activeIndex / PAGE_SIZE));
	}, [activeIndex, isGrid]);

	useHorizontalLane({
		enabled: props.type === "horizontal",
		imageCount: images.length,
		galleryRef,
		viewportRef,
		laneRef,
		trackRef,
		thumbRef,
		leftHintRef,
		rightHintRef
	});

	const choose = (image: ImageRecord | null) => {
		if (props.onActiveImageChange) {
			props.onActiveImageChange(image);
			return;
		}
		setActiveImage(image);
	};

	if (props.type === "horizontal") {
		return (
			<div className={styles.gallery} ref={galleryRef}>
				<div className={styles.viewport} ref={viewportRef}>
					<div className={styles.lane} ref={laneRef}>
						{images.map((image) => (
							<GalleryImage key={image.objectId} image={image} />
						))}
					</div>
					<span
						className={`${styles.scroll_hint} ${styles.scroll_hint_left}`}
						ref={leftHintRef}
						aria-hidden="true"
						hidden
					>
						<ArrowLeft size={12} />
					</span>
					<span
						className={`${styles.scroll_hint} ${styles.scroll_hint_right}`}
						ref={rightHintRef}
						aria-hidden="true"
						hidden
					>
						<ArrowRight size={12} />
					</span>
				</div>
				<div
					className={styles.scrollbar}
					ref={trackRef}
					role="scrollbar"
					aria-orientation="horizontal"
					aria-valuemin={0}
					aria-valuemax={100}
					aria-valuenow={0}
					aria-label="Gallery scroll"
				>
					<div className={styles.scrollbar_thumb} ref={thumbRef} />
				</div>
			</div>
		);
	}

	if (isGrid) {
		const safePage = Math.min(page, pageCount - 1);
		const pageStart = safePage * PAGE_SIZE;
		const pageEnd = pageStart + PAGE_SIZE;
		if (imageCacheRef.current.key !== imagesKey) {
			imageCacheRef.current = { key: imagesKey, ids: new Set() };
		}
		const preloadEnd = Math.min(gridImages.length, pageEnd + PAGE_SIZE);
		for (let index = pageStart; index < preloadEnd; index++) {
			const id = gridImages[index]?.objectId;
			if (id) {
				imageCacheRef.current.ids.add(id);
			}
		}
		const pageImages = gridImages.slice(pageStart, pageEnd);
		const de = language === "de";

		return (
			<div className={`${styles.gallery} ${styles.gallery_grid}`}>
				{pageImages.length === 0 ? (
					<p className={styles.empty}>
						{de ? "Keine Bilder" : "No images"}
					</p>
				) : (
					<div
						className={styles.grid}
						aria-label={de ? "Bilder" : "Images"}
					>
						{gridImages.map((image, index) =>
							imageCacheRef.current.ids.has(image.objectId) ? (
								<GalleryImage
									key={image.objectId}
									image={image}
									hidden={
										index < pageStart || index >= pageEnd
									}
									onSelect={choose}
								/>
							) : null
						)}
					</div>
				)}
				<GalleryPagination
					page={safePage}
					pageCount={gridImages.length === 0 ? 0 : pageCount}
					onPage={setPage}
				/>
				<GalleryViewer images={gridImages} onSelect={choose} />
			</div>
		);
	}

	return (
		<div className={styles.gallery} ref={galleryRef}>
			<div className={styles.vertical}>
				{images.map((image) => (
					<GalleryImage key={image.objectId} image={image} />
				))}
			</div>
		</div>
	);
}

function GalleryPagination({
	page,
	pageCount,
	onPage
}: {
	page: number;
	pageCount: number;
	onPage: (page: number) => void;
}) {
	const { language } = useLocalization();
	if (pageCount <= 1) {
		return null;
	}
	const de = language === "de";

	return (
		<div className={styles.pagination}>
			<button
				type="button"
				className="round_button"
				aria-label={de ? "Vorherige Seite" : "Previous page"}
				disabled={page <= 0}
				onClick={() => onPage(page - 1)}
			>
				<ArrowLeft size={12} />
			</button>
			<span className={styles.page_label}>
				{page + 1} / {pageCount}
			</span>
			<button
				type="button"
				className="round_button"
				aria-label={de ? "Nächste Seite" : "Next page"}
				disabled={page >= pageCount - 1}
				onClick={() => onPage(page + 1)}
			>
				<ArrowRight size={12} />
			</button>
		</div>
	);
}
