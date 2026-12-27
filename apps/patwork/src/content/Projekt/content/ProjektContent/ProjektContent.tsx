import { useFindData } from "@data";
import type { ArticleClass, ImageClass } from "@data";
import type { FC } from "react";
import type { ProjektContentProps } from "../../types";
import "./projekt_content.scss";
import { AnimateContent } from "@repo/core";

type ImageWithPath = ImageClass & { filePath?: string };

function decodeEntities(value: string) {
	return value
		.replace(/&amp;/g, "&")
		.replace(/&nbsp;/g, " ")
		.replace(/&quot;/g, '"')
		.replace(/&#39;|&apos;/g, "'")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">");
}

function visibleText(value: string) {
	return decodeEntities(value.replace(/<[^>]+>/g, ""))
		.replace(/\s+/g, " ")
		.trim();
}

function projectBody(project: ArticleClass) {
	const raw = project.text?.trim() || project.description?.trim() || "";
	const cleaned = raw
		.replace(/<a\b[^>]*>\s*(?:<br\s*\/?>\s*)*<\/a>/gi, "")
		.replace(/<p>\s*<\/p>/gi, "")
		.trim();
	if (!visibleText(cleaned)) return "";
	return cleaned;
}

function isHtml(value: string) {
	return /<\/?[a-z][\s\S]*>/i.test(value);
}

const ProjektFigure: FC<{
	headImage?: boolean;
	image: ImageWithPath;
	alt: string;
	showImageHeadline: boolean;
	eager?: boolean;
	className?: string;
}> = ({
	headImage = false,
	image,
	alt,
	showImageHeadline,
	eager = false,
	className
}) => {
	const title = image.title?.trim() ?? "";
	const description = image.description?.trim() ?? "";
	// const showCaption = showImageHeadline && Boolean(title || description);
	const showCaption = false;

	return (
		<figure
			className={[
				"projekt-figure",
				headImage ? "projekt-figure--full-width" : "",
				className
			]
				.filter(Boolean)
				.join(" ")}
		>
			{showCaption ? (
				<AnimateContent threshold={0.3} ease="power1.out" delay={0.6}>
					<figcaption className="projekt-image-headline">
						{title ? <p>{title}</p> : null}
						{description ? <p>{description}</p> : null}
					</figcaption>
				</AnimateContent>
			) : null}
			<AnimateContent
				threshold={0.1}
				moveIn={{ x: 0, y: headImage ? 0 : 100 }}
				ease="power1.out"
				initial={headImage}
			>
				<img
					src={`/data/files/${image.filePath}`}
					alt={showCaption ? "" : alt}
					loading={eager ? "eager" : "lazy"}
					decoding="async"
				/>
			</AnimateContent>
		</figure>
	);
};

const ProjektContent: FC<ProjektContentProps> = ({
	project,
	showImageHeadline = false
}) => {
	const { findByObjectId } = useFindData();
	const mainImage = project.image
		? findByObjectId<ImageWithPath>(project.image)
		: null;
	const galleryImages = (project.gallery ?? [])
		.map((id) => findByObjectId<ImageWithPath>(id))
		.filter((image): image is ImageWithPath => Boolean(image?.filePath));
	const body = projectBody(project);
	const hero =
		mainImage?.filePath != null && mainImage.filePath !== ""
			? mainImage
			: null;

	return (
		<div className="projekt-content">
			{hero ? (
				<ProjektFigure
					className="projekt-hero"
					image={hero}
					alt={project.title || ""}
					showImageHeadline={false}
					eager
					headImage={true}
				/>
			) : null}
			{body ? (
				<div className="projekt-description">
					{isHtml(body) ? (
						<div dangerouslySetInnerHTML={{ __html: body }} />
					) : (
						<p>{body}</p>
					)}
				</div>
			) : null}
			{galleryImages.length > 0 ? (
				<div className="projekt-gallery">
					{galleryImages.map((image, index) => (
						<ProjektFigure
							key={image.objectId}
							image={image}
							alt={project.title || ""}
							showImageHeadline={
								showImageHeadline && (hero ? true : index > 0)
							}
						/>
					))}
				</div>
			) : null}
		</div>
	);
};

export default ProjektContent;
