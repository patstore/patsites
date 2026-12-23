import { createFileRoute } from "@tanstack/react-router";
import { useLocalization } from "@repo/core";
import { PageSeo, seoCopyFor } from "@components";
import { PageContent } from "@provider";
import { About } from "@content/About/About";

export const Route = createFileRoute("/{-$lang}/about")({
	component: AboutPage
});

function AboutPage() {
	const copy = seoCopyFor(useLocalization().language);

	return (
		<PageContent path="/about">
			<PageSeo path="/about" title={copy.about} />
			<About />
		</PageContent>
	);
}
