import { createFileRoute } from "@tanstack/react-router";
import { useLocalization } from "@repo/core";
import { PageSeo, seoCopyFor } from "@components";
import { PageContent } from "@provider";
import { Projects } from "@content/Projects/Projects";

export const Route = createFileRoute("/{-$lang}/projects")({
	component: ProjectsPage
});

function ProjectsPage() {
	const copy = seoCopyFor(useLocalization().language);

	return (
		<PageContent path="/projects">
			<PageSeo path="/projects" title={copy.projects} />
			<Projects />
		</PageContent>
	);
}
