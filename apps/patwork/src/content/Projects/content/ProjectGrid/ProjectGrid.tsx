import { Link } from "@tanstack/react-router";
import { useFindData, type ArticleClass } from "@data";
import { useLocaleStore } from "@/i18n/locale";
import { getProjectsByDate } from "@/content/Projekt/utils";
import { projectsCopy } from "../../copy";
import ProjectCard from "./components/ProjectCard";
import "./project_grid.scss";
import { useState } from "react";
import { useMediaQuery } from "usehooks-ts";
import { AnimateContent } from "@repo/core";

const ProjectGridEntry = ({
	project,
	website
}: {
	project: ArticleClass;
	website: string;
}) => {
	const [hover, setHover] = useState(false);
	const isMobile = useMediaQuery("(max-width: 840px)");
	const slug = project.slug ?? "";
	const title = project.title ?? "";

	console.log(hover);

	return (
		<article
			className="project-grid-slide"
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
		>
			<div className="project-grid-image">
				{slug ? (
					<Link
						to="/projekte/$slug"
						params={{ slug }}
						className="project-grid-media-link"
						aria-label={title || undefined}
					>
						<ProjectCard project={project} parallax />
					</Link>
				) : (
					<ProjectCard project={project} parallax />
				)}
			</div>
			<AnimateContent
				className="project-grid-info"
				trigger={isMobile ? true : hover}
				threshold={isMobile ? 0.2 : 0}
			>
				{/* <div className="project-grid-info"> */}
				<span className="project-grid-website">{website}</span>
				<h2 className="project-grid-title">{title}</h2>
				{/* </div> */}
			</AnimateContent>
		</article>
	);
};

const ProjectGrid = () => {
	const { findByClassName } = useFindData();
	const locale = useLocaleStore((state) => state.locale);
	const copy = projectsCopy[locale];
	const projects = getProjectsByDate(findByClassName("articles"));

	if (projects.length === 0) return null;

	return (
		<section className="project-grid" aria-label={copy.title}>
			{projects.map((project) => (
				<ProjectGridEntry
					key={project.objectId}
					project={project}
					website={copy.website}
				/>
			))}
		</section>
	);
};

export default ProjectGrid;
