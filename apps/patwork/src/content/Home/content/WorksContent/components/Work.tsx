import { useFindData } from "@data";
import { Link } from "@tanstack/react-router";
import type { ArticleClass, ImageClass } from "@data";
import type { WorkProps } from "../types";
import type { FC } from "react";

function plainText(value?: string | null): string {
	if (!value) return "";
	return value
		.replace(/<[^>]*>/g, " ")
		.replace(/&amp;/g, "&")
		.replace(/&nbsp;/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function projectYear(work: ArticleClass): string {
	const fromData = plainText(work.data?.Jahr);
	if (fromData) return fromData;
	if (!work.date) return "";
	const year = new Date(work.date).getFullYear();
	return Number.isNaN(year) ? "" : String(year);
}

function projectType(work: ArticleClass): string {
	const value = plainText(work.data?.kategorie);
	if (!value || /^(website|webseite|weseite)$/i.test(value)) return "Website";
	return value;
}

const Work: FC<WorkProps> = ({ work, duplicate = false, number }) => {
	const { findByObjectId } = useFindData();
	const image = findByObjectId<ImageClass & { filePath?: string }>(
		work.image || ""
	);

	return (
		<article
			className="work-card-container"
			aria-hidden={duplicate ? true : undefined}
		>
			{/* <div className="work-card-header">
				<p className="work-card-title">{work.title}</p>
				<p>{number}</p>
			</div> */}
			<Link
				to="/projekte/$slug"
				params={{ slug: work.slug as string }}
				className="work-card-image"
				tabIndex={duplicate ? -1 : undefined}
			>
				<img
					src={`/data/files/${image?.filePath}`}
					alt={duplicate ? "" : (work.title as string)}
					draggable={false}
				/>
			</Link>
			{/* <div className="work-card-footer">
				<button>Mehr erfahren</button>
			</div> */}
		</article>
	);
};

export default Work;
