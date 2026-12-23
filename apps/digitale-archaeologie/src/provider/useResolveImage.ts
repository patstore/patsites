import { useCallback } from "react";
import { isDirectMediaSrc } from "@repo/core";
import { useCollection } from "@repo/provider";
import type { ImageClass } from "@data";

type StoredImage = ImageClass & { filePath?: string };

function imageSrc(image: StoredImage | undefined): string | undefined {
	if (!image) {
		return undefined;
	}
	if (image.filePath) {
		const encoded = image.filePath
			.split("/")
			.map(encodeURIComponent)
			.join("/");
		return `/data/files/${encoded}`;
	}
	return image.file?.url;
}

/** Turns a stored `Image` objectId from an `ImageField` into a URL. */
export function useResolveImage() {
	const { find } = useCollection<StoredImage>("Image");

	return useCallback(
		(value: string) =>
			isDirectMediaSrc(value) ? value : imageSrc(find(value)),
		[find]
	);
}
