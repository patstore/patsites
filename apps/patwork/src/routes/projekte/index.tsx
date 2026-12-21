import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@content";
import { SEO, breadcrumbList, pageUrl } from "@/components";
import { useLocaleStore } from "@/i18n/locale";
import { seoCopy } from "@/i18n/seo";

const canonical = pageUrl("/projekte");

export const Route = createFileRoute("/projekte/")({
	component: ProjekteComponent
});

function ProjekteComponent() {
	const locale = useLocaleStore((state) => state.locale);
	const copy = seoCopy[locale];

	return (
		<>
			<SEO
				title={copy.projectsTitle}
				description={copy.projectsDescription}
                keywords={copy.projectsKeywords}
                locale={locale === "en" ? "en_GB" : "de_DE"}
                url={canonical}
				canonicalUrl={canonical}
				type="website"
				structuredData={{
					"@context": "https://schema.org",
					"@graph": [
						{
							"@type": "CollectionPage",
							"@id": `${canonical}#webpage`,
							name: copy.projectsCrumb,
							url: canonical,
							description:
								"Ausgewählte Webprojekte von patwork – Webdesign, Webentwicklung und Content-Management.",
							isPartOf: {
								"@type": "WebSite",
								name: "patwork",
								url: pageUrl("/")
							},
							inLanguage: copy.inLanguage
						},
						breadcrumbList([
							{ name: copy.homeCrumb, path: "/" },
							{ name: copy.projectsCrumb, path: "/projekte" }
						])
					]
				}}
			/>
			<Projects />
		</>
	);
}
