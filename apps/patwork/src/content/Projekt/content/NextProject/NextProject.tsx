import { Link } from "@tanstack/react-router";
import { useFindData } from "@data";
import { getNextProject, getProjectsByDate } from "../../utils";
import { projektCopy } from "../../copy";
import { useLocaleStore } from "@/i18n/locale";
import type { ImageClass } from "@data";
import type { FC } from "react";
import type { NextProjectProps } from "../../types";
import "./next_project.scss";

type ImageWithPath = ImageClass & { filePath?: string };

const NextProject: FC<NextProjectProps> = ({ project }) => {
	const { findByClassName, findByObjectId } = useFindData();
	const locale = useLocaleStore((state) => state.locale);
	const copy = projektCopy[locale];
	const articles = findByClassName("articles");
	const projects = getProjectsByDate(articles);
	const nextProject = getNextProject(articles, project);

	if (!nextProject?.slug) return null;

	const image = nextProject.image
		? findByObjectId<ImageWithPath>(nextProject.image)
		: null;
	const index = projects.findIndex(
		(item) => item.objectId === nextProject.objectId
	);
	const number = index >= 0 ? String(index + 1).padStart(2, "0") : "";
	const title = nextProject.title || "";

	return (
		<Link
			to="/projekte/$slug"
			params={{ slug: nextProject.slug }}
			className="next-project"
			aria-label={`${copy.nextProject}: ${title}`}
		>
			{number ? <span className="next-project-index">{number}</span> : null}
			<span className="next-project-label">{copy.nextProject}</span>
			{image?.filePath ? (
				<img
					className="next-project-thumb"
					src={`/data/files/${image.filePath}`}
					alt=""
				/>
			) : (
				<span className="next-project-thumb" aria-hidden="true" />
			)}
			<h2 className="next-project-title">{title}</h2>
		</Link>
	);
};

export default NextProject;
