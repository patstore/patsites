import { createFileRoute } from "@tanstack/react-router";
import { useLocalization } from "@repo/core";
import { PageSeo, seoCopyFor } from "@components";
import { PageContent } from "@provider";
import { Artikel } from "@content/Artikel/Artikel";

export const Route = createFileRoute("/{-$lang}/artikel")({
	component: ArtikelPage
});

function ArtikelPage() {
	const copy = seoCopyFor(useLocalization().language);

	return (
		<PageContent path="/artikel">
			<PageSeo path="/artikel" title={copy.artikel} />
			<Artikel />
		</PageContent>
	);
}
