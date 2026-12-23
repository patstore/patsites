import { useMemo, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Field, Section, useLocalization } from "@repo/core";
import { useNavigate } from "@tanstack/react-router";
import { toLocalizedHref } from "@provider";
import type { ImageRecord } from "@types";
import { cardImage, useScrollLanes } from "@ui";
import styles from "./HomeGallery.module.scss";

export type HomeGalleryProps = {
	gallery: ImageRecord[];
};

type LaneSource = {
	id: string;
	src: string;
	srcSet?: string;
	alt: string;
};

type LaneItem = LaneSource & {
	key: string;
};

const LANE_COPIES = 4;
function toSources(images: ImageRecord[]): LaneSource[] {
	return images.flatMap((image) => {
		const { src, srcSet } = cardImage(image);
		if (!src) {
			return [];
		}
		return [{ id: image.objectId, src, srcSet, alt: image.title ?? "" }];
	});
}

function repeatItems(
	sources: LaneSource[],
	copies: number,
	prefix: string
): LaneItem[] {
	const items: LaneItem[] = [];
	for (let copy = 0; copy < copies; copy++) {
		for (let index = 0; index < sources.length; index++) {
			const source = sources[index];
			if (!source) {
				continue;
			}
			items.push({
				key: `${prefix}-${copy}-${index}-${source.id}`,
				id: source.id,
				src: source.src,
				srcSet: source.srcSet,
				alt: source.alt
			});
		}
	}
	return items;
}

function splitLanes(gallery: ImageRecord[]): {
	lane1: LaneItem[];
	lane2: LaneItem[];
} {
	const sources = toSources(gallery);
	let top = sources.filter((_, index) => index % 2 === 0);
	let bottom = sources.filter((_, index) => index % 2 === 1);
	if (top.length === 0) {
		top = sources;
	}
	if (bottom.length === 0) {
		bottom = [...sources].reverse();
	}

	return {
		lane1: repeatItems(top, LANE_COPIES, "a"),
		lane2: repeatItems(bottom, LANE_COPIES, "b")
	};
}

export function HomeGallery({ gallery }: HomeGalleryProps) {
	const navigate = useNavigate();
	const { language } = useLocalization();
	const galleryHref = toLocalizedHref("/gallery", language);
	const openImage = (id: string) => {
		void navigate({
			href: toLocalizedHref(`/gallery/${id}`, language)
		});
	};
	const galleryArray = useMemo(
		() => gallery.filter((image) => image.active),
		[gallery]
	);
	const { lane1, lane2 } = useMemo(
		() => splitLanes(galleryArray),
		[galleryArray]
	);
	const sectionRef = useRef<HTMLElement | null>(null);
	const lane1Ref = useRef<HTMLDivElement | null>(null);
	const lane2Ref = useRef<HTMLDivElement | null>(null);

	useScrollLanes({
		sectionRef,
		lanes: [
			{ ref: lane1Ref, direction: 1 },
			{ ref: lane2Ref, direction: -1 }
		],
		itemsKey: galleryArray.map((image) => image.objectId).join("|")
	});

	return (
		<Section id="home-gallery">
			<section className={styles.home_gallery} ref={sectionRef}>
				<div className="flex row align-end justify-between w-100">
					<div>
						<div className="eyebrow transform">
							<Field id="eyebrow">Besuche unsere</Field>
						</div>
						<h2>
							<span>
								<Field id="title">Galerie</Field>
							</span>
						</h2>
					</div>
					<button
						className="button"
						type="button"
						onClick={() => void navigate({ href: galleryHref })}
					>
						<Field id="button">Zur Galerie</Field>
						<ArrowRight size={12} />
					</button>
				</div>
				<div className={styles.lanes}>
					<div className={styles.lane} ref={lane1Ref}>
						{lane1.map((item) => (
							<button
								key={item.key}
								type="button"
								className={styles.lane_button}
								onClick={() => openImage(item.id)}
							>
								<img
									className={styles.lane_image}
									sizes="400px"
									srcSet={item.srcSet}
									src={item.src}
									alt={item.alt}
									draggable={false}
									loading="lazy"
									decoding="async"
								/>
							</button>
						))}
					</div>
					<div className={styles.lane} ref={lane2Ref}>
						{lane2.map((item) => (
							<button
								key={item.key}
								type="button"
								className={styles.lane_button}
								onClick={() => openImage(item.id)}
							>
								<img
									className={styles.lane_image}
									sizes="400px"
									srcSet={item.srcSet}
									src={item.src}
									alt={item.alt}
									draggable={false}
									loading="lazy"
									decoding="async"
								/>
							</button>
						))}
					</div>
				</div>
			</section>
		</Section>
	);
}
