import { createFileRoute } from "@tanstack/react-router";
import { Project } from "@content/Project/Project";

export const Route = createFileRoute("/{-$lang}/projekte/$slug")({
	component: ProjectPage
});

function ProjectPage() {
	const { slug } = Route.useParams();
	return <Project key={slug} slug={slug} />;
}
