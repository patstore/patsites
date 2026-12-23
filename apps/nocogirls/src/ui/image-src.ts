import { useCallback } from "react";
import { useFindData } from "@data";
import type { ImageRecord } from "@types";

export function staticFileUrl(filePath: string): string {
	const encoded = filePath
		.split("/")
		.filter(Boolean)
		.map((part) => encodeURIComponent(part))
		.join("/");
	return `/data/files/${encoded}`;
}

export function imageSrc(
	image?: Partial<ImageRecord> | null
): string | undefined {
	if (!image) {
		return undefined;
	}
	if (image.url) {
		return image.url;
	}
	if (typeof image.file_local === "string" && image.file_local) {
		return image.file_local;
	}
	if (Array.isArray(image.file_local) && image.file_local[0]) {
		return image.file_local[0];
	}
	if (image.filePath) {
		return staticFileUrl(image.filePath);
	}
	return image.file?.url;
}

/**
 * The 480px copy the build writes next to each download. Use it wherever an
 * image is shown small; originals are several megabytes. Records without one,
 * such as live draft rows, keep the original.
 */
export function thumbnailSrc(
	image?: Partial<ImageRecord> | null
): string | undefined {
	return image?.thumbnailPath
		? staticFileUrl(image.thumbnailPath)
		: imageSrc(image);
}

/** The 1280px copy, for large views. Falls back to the original. */
export function mediumSrc(
	image?: Partial<ImageRecord> | null
): string | undefined {
	return image?.mediumPath
		? staticFileUrl(image.mediumPath)
		: imageSrc(image);
}

/**
 * Thumbnail, plus the 1280px copy for screens that need more pixels. Give the
 * `<img>` a `sizes` that states how wide the photo is drawn.
 */
export function cardImage(image?: Partial<ImageRecord> | null): {
	src: string | undefined;
	srcSet?: string;
} {
	return {
		src: thumbnailSrc(image),
		srcSet:
			image?.thumbnailPath && image.mediumPath
				? `${staticFileUrl(image.thumbnailPath)} 480w, ${staticFileUrl(image.mediumPath)} 1280w`
				: undefined
	};
}

export function isDirectMediaSrc(value: string): boolean {
	return (
		value.startsWith("/") ||
		value.startsWith("http://") ||
		value.startsWith("https://") ||
		value.startsWith("data:")
	);
}

function useImageResolver(toSrc: typeof imageSrc) {
	const { findByObjectId } = useFindData();

	return useCallback(
		(value: string) => {
			if (!value) {
				return undefined;
			}
			if (isDirectMediaSrc(value)) {
				return value;
			}
			return toSrc(findByObjectId<ImageRecord>(value)) ?? value;
		},
		[findByObjectId, toSrc]
	);
}

/** Full-size file of a stored `Image` objectId. */
export function useResolveImage() {
	return useImageResolver(imageSrc);
}

/** Thumbnail of a stored `Image` objectId, for small previews. */
export function useResolveThumbnail() {
	return useImageResolver(thumbnailSrc);
}

/** Mid-size copy of a stored `Image` objectId, for large views. */
export function useResolveMedium() {
	return useImageResolver(mediumSrc);
}

/** `src` and `srcSet` of a stored `Image` objectId, for cards. */
export function useResolveCardImage() {
	const { findByObjectId } = useFindData();

	return useCallback(
		(value: string): ReturnType<typeof cardImage> => {
			const image = isDirectMediaSrc(value)
				? null
				: findByObjectId<ImageRecord>(value);
			return image ? cardImage(image) : { src: value };
		},
		[findByObjectId]
	);
}
