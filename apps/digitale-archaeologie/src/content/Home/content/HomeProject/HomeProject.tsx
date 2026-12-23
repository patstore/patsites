import { useRef } from "react";
import { Image } from "@repo/ui/Image";
import { useProjects, type Project } from "@provider";
import { ProjectLink, useImageParallax } from "@ui";
import styles from "./HomeProject.module.scss";

function ProjectMedia({ project }: { project: Project }) {
	const frameRef = useRef<HTMLDivElement>(null);
	const layerRef = useRef<HTMLDivElement>(null);
	useImageParallax(frameRef, layerRef);

	return (
		<ProjectLink project={project} className={styles.image_container}>
			<div className={styles.header}>{project.title}</div>
			<div className={styles.image_clip} ref={frameRef}>
				<div className={styles.image_parallax} ref={layerRef}>
					<Image id={project.image} className={styles.image} />
				</div>
			</div>
		</ProjectLink>
	);
}

export function HomeProject() {
	const projects = useProjects()
		.slice(0, 6)
		.filter((project) => project.image);

	if (projects.length === 0) {
		return <p>No projects found</p>;
	}

	return projects.map((project) => (
		<div key={project.objectId} className={styles.home_project}>
			<ProjectMedia project={project} />
		</div>
	));
}
