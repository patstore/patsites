import type { ImageRecord } from "@types";
import styles from "../Gallery.module.scss";
import { useGalleryStore } from "../hooks/useGalleryStore";
import { cardImage } from "../../image-src";

export function GalleryImage({
	image,
	onSelect,
	hidden = false
}: {
	image: ImageRecord;
	onSelect?: (image: ImageRecord) => void;
	hidden?: boolean;
}) {
	const setActiveImage = useGalleryStore((state) => state.setActiveImage);
	const activeImage = useGalleryStore((state) => state.activeImage);
	const { src, srcSet } = cardImage(image);

	return (
		<button
			type="button"
			className={styles.image_container}
			hidden={hidden}
			inert={hidden}
			onClick={() => {
				if (hidden) {
					return;
				}
				if (onSelect) {
					onSelect(image);
					return;
				}
				setActiveImage(image);
			}}
			aria-label={image.title ?? "Gallery image"}
			data-active={activeImage?.objectId === image.objectId}
		>
			{src ? (
				<img
					sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
					srcSet={srcSet}
					src={src}
					alt={image.title ?? ""}
					draggable={false}
					loading="lazy"
					decoding="async"
				/>
			) : null}
		</button>
	);
}
