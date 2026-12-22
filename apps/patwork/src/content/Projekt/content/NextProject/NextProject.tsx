import { Link } from "@tanstack/react-router";
import { useFindData } from "@data";
import { getNextProject, getProjectsByDate } from "../../utils";
import { projektCopy } from "../../copy";
import { useLocaleStore } from "@/i18n/locale";
import type { ImageClass } from "@data";
import type { FC } from "react";
import type { NextProjectProps } from "../../types";
import styles from "./NextProject.module.scss";
import arrow from "./images/image.png";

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
			className={styles.next_project}
			aria-label={`${copy.nextProject}: ${title}`}
		>
			<div className={styles.next_project_content}>
				{image?.filePath ? (
					<img
						className={styles.next_project_thumb}
						src={`/data/files/${image.filePath}`}
						alt=""
					/>
				) : (
					<span
						className={styles.next_project_thumb}
						aria-hidden="true"
					/>
				)}
			</div>
			<div className={styles.next_project_header}>
				<span className={styles.next_project_label}>
					{copy.nextProject}
				</span>
				<h2>{title}</h2>
			</div>
			<img src={arrow} alt="" className={styles.next_project_arrow} />
		</Link>
	);
};

export default NextProject;
