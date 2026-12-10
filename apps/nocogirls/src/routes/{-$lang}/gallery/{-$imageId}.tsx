import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@components";
import { PageContent } from "@provider";
import { GalleryPage } from "@content/Gallery";

export const Route = createFileRoute("/{-$lang}/gallery/{-$imageId}")({
	validateSearch: (search: Record<string, unknown>) => ({
		event: typeof search.event === "string" ? search.event : undefined
	}),
	head: () => ({ meta: seo({ title: "Gallery" }) }),
	component: GalleryRoute
});

function GalleryRoute() {
	const { imageId } = Route.useParams();
	const { event } = Route.useSearch();
	return (
		<PageContent path="/gallery">
			<GalleryPage imageId={imageId} eventId={event} />
		</PageContent>
	);
}
