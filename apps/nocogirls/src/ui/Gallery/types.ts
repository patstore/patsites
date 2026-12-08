import type { ImageRecord } from "@types";

export type GalleryProps = {
	images: Array<ImageRecord | null | undefined>;
	type: "horizontal" | "vertical" | "grid";
	defaultImage?: ImageRecord | null;
	onActiveImageChange?: (image: ImageRecord | null) => void;
};
