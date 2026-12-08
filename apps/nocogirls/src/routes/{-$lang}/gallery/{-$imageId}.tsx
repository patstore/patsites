import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@components";
import { PageContent } from "@provider";
import { GalleryPage } from "@content/Gallery";

export const Route = createFileRoute("/{-$lang}/gallery/{-$imageId}")({
	head: () => ({ meta: seo({ title: "Gallery" }) }),
	component: GalleryRoute
});

function GalleryRoute() {
	const { imageId } = Route.useParams();
	return (
		<PageContent path="/gallery">
			<GalleryPage imageId={imageId} />
		</PageContent>
	);
}
