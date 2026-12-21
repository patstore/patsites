import { createFileRoute } from "@tanstack/react-router";
import { Studio } from "@/content";
import { SEO, breadcrumbList, pageUrl } from "@/components";
import { useLocaleStore } from "@/i18n/locale";
import { seoCopy } from "@/i18n/seo";

const canonical = pageUrl("/studio");

export const Route = createFileRoute("/studio")({
	component: RouteComponent
});

function RouteComponent() {
	const locale = useLocaleStore((state) => state.locale);
	const copy = seoCopy[locale];

	return (
		<>
			<SEO
				title={copy.studioTitle}
				description={copy.studioDescription}
                keywords={copy.studioKeywords}
                locale={locale === "en" ? "en_GB" : "de_DE"}
                url={canonical}
				canonicalUrl={canonical}
				type="website"
				structuredData={{
					"@context": "https://schema.org",
					"@graph": [
						{
							"@type": "AboutPage",
							"@id": `${canonical}#webpage`,
							name: "Studio",
							url: canonical,
							description:
								"Design- und Entwicklungsstudio patwork – Prozess, Skills und langfristige Kooperation.",
							isPartOf: {
								"@type": "WebSite",
								name: "patwork",
								url: pageUrl("/")
							},
							inLanguage: copy.inLanguage
						},
						{
							"@type": "ProfessionalService",
							"@id": `${pageUrl("/")}#business`,
							name: "patwork",
							url: pageUrl("/"),
							description:
								"Design- und Entwicklungsstudio mit Fokus auf kreative, moderne und kundenindividuelle Webseiten und Webanwendungen.",
							knowsAbout: [
								"Frontend Development",
								"Backend Development",
								"Webdesign",
								"Content Management",
								"SEO Optimization",
								"UI / UX Design"
							]
						},
						breadcrumbList([
							{ name: copy.homeCrumb, path: "/" },
							{ name: copy.studioCrumb, path: "/studio" }
						])
					]
				}}
			/>
			<Studio />
		</>
	);
}
