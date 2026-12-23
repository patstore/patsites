import { createFileRoute } from "@tanstack/react-router";
import { useLocalization } from "@repo/core";
import { PageSeo, seoCopyFor } from "@components";
import { PageContent } from "@provider";
import { Home } from "@content/Home/Home";

export const Route = createFileRoute("/{-$lang}/")({
	component: HomePage
});

function HomePage() {
	const copy = seoCopyFor(useLocalization().language);

	return (
		<PageContent path="/">
			<PageSeo path="/" title={copy.home} />
			<Home />
		</PageContent>
	);
}
