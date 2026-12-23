import { useLocalization } from "@repo/core";
import { useCollection } from "@repo/provider";
import type { CategoryClass } from "@data";
import { useProjects } from "@provider";
import { ScrollWrapper } from "@ui";
import { ProjectsList } from "./components/ProjectsList";
import { ProjectsTitle } from "./components/ProjectsTitle";
import styles from "./Projects.module.scss";

export function Projects() {
	const { language } = useLocalization();
	const projects = useProjects();
	const { items: categories } = useCollection<CategoryClass>("Category");

	const countedCategories = categories.map((category) => ({
		...category,
		number: projects.filter((project) =>
			project.categories?.includes(category.objectId)
		).length
	}));

	return (
		<section className={`${styles.projects} page`}>
			<ScrollWrapper>
				<ProjectsTitle
					categories={countedCategories}
					allProjects={projects.length}
					allLabel={language === "en" ? "All" : "Alle"}
				/>
				<ProjectsList projects={projects} />
			</ScrollWrapper>
		</section>
	);
}
