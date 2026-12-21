import { Link } from "@tanstack/react-router";
import { useFindData, type ArticleClass } from "@data";
import { useLocaleStore } from "@/i18n/locale";
import { getProjectsByDate } from "@/content/Projekt/utils";
import { projectsCopy } from "../../copy";
import ProjectCard from "./components/ProjectCard";
import "./project_grid.scss";

function externalUrl(link?: string | null) {
	const value = link?.trim();
	if (!value || !/^https?:\/\//i.test(value)) return null;
	return value;
}

const ProjectGridEntry = ({
	project,
	index,
	website
}: {
	project: ArticleClass;
	index: number;
	website: string;
}) => {
	const slug = project.slug ?? "";
	const href = externalUrl(project.link);
	const number = String(index + 1).padStart(2, "0");
	const title = project.title ?? "";

	const websiteLabel = title ? `${website}: ${title}` : website;
	const websiteNode = href ? (
		<a
			className="project-grid-website"
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={websiteLabel}
		>
			{website}
		</a>
	) : slug ? (
		<Link
			className="project-grid-website"
			to="/projekte/$slug"
			params={{ slug }}
			aria-label={websiteLabel}
		>
			{website}
		</Link>
	) : (
		<span className="project-grid-website">{website}</span>
	);

	return (
		<article className="project-grid-slide">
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
			<div className="project-grid-info">
				<p className="project-grid-title">{title}</p>
				{/* <p className="project-grid-index">{number}</p> */}
				<p style={{ textTransform: "uppercase" }}>{website}</p>
			</div>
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
			{projects.map((project, index) => (
				<ProjectGridEntry
					key={project.objectId}
					project={project}
					index={index}
					website={copy.website}
				/>
			))}
		</section>
	);
};

export default ProjectGrid;
