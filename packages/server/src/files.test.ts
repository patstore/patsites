import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import sharp from "sharp";
import {
	FileDownloader,
	mediumRelativePath,
	resolveServedFile,
	thumbnailRelativePath
} from "./files.ts";
import { writeImageThumbnail } from "./thumbnails.ts";

test("mid-size copies are written only for photos, and only when enabled", async () => {
	assert.equal(mediumRelativePath("a.jpg"), "medium/a-1280w.webp");
	assert.equal(mediumRelativePath("a.gif"), null);
	assert.equal(mediumRelativePath("a.svg"), null);

	const root = fs.mkdtempSync(path.join(os.tmpdir(), "patstore-medium-"));
	// The downloader names files `<objectId>-<title>.<ext>` and reuses one
	// that is already there, so no request is made.
	await sharp({
		create: {
			width: 3000,
			height: 2000,
			channels: 3,
			background: { r: 20, g: 80, b: 160 }
		}
	})
		.jpeg()
		.toFile(path.join(root, "abc-photo.jpg"));
	const row = () => ({
		objectId: "abc",
		title: "photo",
		file: { url: "https://files.invalid/x.jpg" }
	});

	const plain: Record<string, unknown> = row();
	await new FileDownloader(root).attachFiles(plain, ["file"]);
	assert.equal(plain.mediumPath, undefined);
	assert.equal(fs.existsSync(path.join(root, "medium")), false);

	const sized: Record<string, unknown> = row();
	await new FileDownloader(root, { mediumImages: true }).attachFiles(sized, [
		"file"
	]);
	assert.equal(sized.mediumPath, "medium/abc-photo-1280w.webp");
	const metadata = await sharp(
		path.join(root, "medium", "abc-photo-1280w.webp")
	).metadata();
	assert.equal(metadata.width, 1280);
});

test("thumbnail paths sit beside the original and use a width descriptor", () => {
	assert.equal(
		thumbnailRelativePath("Qe8CmMzThP-Kongress am Park bei Dämmerung.jpg"),
		"thumbnails/Qe8CmMzThP-Kongress am Park bei Dämmerung-480w.webp"
	);
	assert.equal(thumbnailRelativePath("notes.pdf"), null);
});

test("served files allow originals and the thumbnails directory only", () => {
	const root = path.join(os.tmpdir(), "patstore-serve");
	assert.equal(
		resolveServedFile(root, "poster.png"),
		path.resolve(root, "poster.png")
	);
	assert.equal(
		resolveServedFile(root, "thumbnails/poster-480w.webp"),
		path.resolve(root, "thumbnails", "poster-480w.webp")
	);
	assert.equal(
		resolveServedFile(root, "medium/poster-1280w.webp"),
		path.resolve(root, "medium", "poster-1280w.webp")
	);
	assert.equal(resolveServedFile(root, "medium/../secret.png"), null);
	assert.equal(resolveServedFile(root, "../secret.png"), null);
	assert.equal(resolveServedFile(root, "thumbnails/../secret.png"), null);
	assert.equal(
		resolveServedFile(root, "thumbnails/nested/poster.webp"),
		null
	);
});

test("image thumbnails are written as 480-wide webp files", async () => {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), "patstore-thumb-"));
	const filename = "photo.jpg";
	await sharp({
		create: {
			width: 1200,
			height: 800,
			channels: 3,
			background: { r: 20, g: 80, b: 160 }
		}
	})
		.jpeg()
		.toFile(path.join(root, filename));

	const relative = await writeImageThumbnail(root, filename);
	assert.equal(relative, "thumbnails/photo-480w.webp");
	const metadata = await sharp(
		path.join(root, "thumbnails", "photo-480w.webp")
	).metadata();
	assert.equal(metadata.width, 480);
	assert.equal(metadata.format, "webp");
});
