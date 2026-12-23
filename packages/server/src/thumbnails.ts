/**
 * Resized WebP copies of downloaded images, stored next to the originals:
 * 480px thumbnails in `thumbnails/`, and optionally 1280px copies in `medium/`.
 * The filename keeps the original stem and adds the srcset width descriptor,
 * for example `thumbnails/photo-480w.webp`.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import sharp from "sharp";
import {
	MEDIUM_WIDTH,
	THUMBNAIL_WIDTH,
	mediumRelativePath,
	thumbnailRelativePath
} from "./files.ts";

async function writeVariant(
	filesDir: string,
	filename: string,
	relative: string | null,
	width: number,
	quality: number
): Promise<string | null> {
	if (!relative) {
		return null;
	}

	const source = path.join(filesDir, filename);
	if (!fs.existsSync(source) || !fs.statSync(source).isFile()) {
		return null;
	}

	const target = path.join(filesDir, ...relative.split("/"));
	const sourceTime = fs.statSync(source).mtimeMs;
	if (fs.existsSync(target) && fs.statSync(target).mtimeMs >= sourceTime) {
		return relative;
	}

	fs.mkdirSync(path.dirname(target), { recursive: true });
	try {
		await sharp(source)
			.rotate()
			.resize({ width, withoutEnlargement: true })
			.webp({ quality })
			.toFile(target);
	} catch (error) {
		console.warn(
			`Skipped ${width}px copy of ${filename}: ${error instanceof Error ? error.message : error}`
		);
		return null;
	}

	return relative;
}

export function writeImageThumbnail(
	filesDir: string,
	filename: string
): Promise<string | null> {
	return writeVariant(
		filesDir,
		filename,
		thumbnailRelativePath(filename),
		THUMBNAIL_WIDTH,
		60
	);
}

export function writeImageMedium(
	filesDir: string,
	filename: string
): Promise<string | null> {
	return writeVariant(
		filesDir,
		filename,
		mediumRelativePath(filename),
		MEDIUM_WIDTH,
		75
	);
}
