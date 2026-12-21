import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@content";
import { SEO, breadcrumbList, pageUrl } from "@/components";
import { useLocaleStore } from "@/i18n/locale";
import { seoCopy } from "@/i18n/seo";

const canonical = pageUrl("/");

export const Route = createFileRoute("/")({
	component: IndexComponent
});

function IndexComponent() {
	const locale = useLocaleStore((state) => state.locale);
	const copy = seoCopy[locale];

	return (
		<>
			<SEO
				title={copy.homeTitle}
				description={copy.homeDescription}
                keywords={copy.homeKeywords}
                locale={locale === "en" ? "en_GB" : "de_DE"}
                url={canonical}
				canonicalUrl={canonical}
				type="website"
				structuredData={{
					"@context": "https://schema.org",
					"@graph": [
						{
							"@type": "ProfessionalService",
							"@id": `${canonical}#business`,
							name: "patwork",
							url: canonical,
							logo: pageUrl("/images/logo_patwork.webp"),
							image: pageUrl("/images/logo_patwork.webp"),
							description:
								"Design- und Entwicklungsstudio für individuelle Webseiten und Weblösungen.",
							founder: {
								"@type": "Person",
								name: "Patrick Hanke"
							},
							address: {
								"@type": "PostalAddress",
								streetAddress: "Bergmannsweg 5",
								addressLocality: "Freiburg",
								postalCode: "79111",
								addressCountry: "DE"
							},
							email: "info@patwork.net",
							telephone: "+49-151-64716453",
							areaServed: {
								"@type": "Country",
								name: "Germany"
							},
							knowsAbout: [
								"Frontend Development",
								"Backend Development",
								"Webdesign",
								"Content Management",
								"SEO Optimization",
								"UI / UX Design"
							]
						},
						{
							"@type": "WebSite",
							"@id": `${canonical}#website`,
							name: "patwork",
							url: canonical,
							inLanguage: copy.inLanguage,
							publisher: {
								"@id": `${canonical}#business`
							}
						},
						breadcrumbList([{ name: copy.homeCrumb, path: "/" }])
					]
				}}
			/>
			<Home />
		</>
	);
}
