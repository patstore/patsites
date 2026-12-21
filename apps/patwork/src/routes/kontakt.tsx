import { Kontakt } from "@content";
import { createFileRoute } from "@tanstack/react-router";
import { SEO, breadcrumbList, pageUrl } from "@/components";
import { useLocaleStore } from "@/i18n/locale";
import { seoCopy } from "@/i18n/seo";

const canonical = pageUrl("/kontakt");

export const Route = createFileRoute("/kontakt")({
	component: RouteComponent
});

function RouteComponent() {
	const locale = useLocaleStore((state) => state.locale);
	const copy = seoCopy[locale];

	return (
		<>
			<SEO
				title={copy.contactTitle}
				description={copy.contactDescription}
                keywords={copy.contactKeywords}
                locale={locale === "en" ? "en_GB" : "de_DE"}
                url={canonical}
				canonicalUrl={canonical}
				type="website"
				structuredData={{
					"@context": "https://schema.org",
					"@graph": [
						{
							"@type": "ContactPage",
							"@id": `${canonical}#webpage`,
							name: copy.contactCrumb,
							url: canonical,
							description: copy.contactDescription,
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
							email: "info@patwork.net",
							telephone: "+49-151-64716453",
							address: {
								"@type": "PostalAddress",
								streetAddress: "Bergmannsweg 5",
								addressLocality: "Freiburg",
								postalCode: "79111",
								addressCountry: "DE"
							},
							contactPoint: {
								"@type": "ContactPoint",
								contactType: "customer support",
								email: "info@patwork.net",
								telephone: "+49-151-64716453",
								availableLanguage: ["de", "en"]
							}
						},
						breadcrumbList([
							{ name: copy.homeCrumb, path: "/" },
							{ name: copy.contactCrumb, path: "/kontakt" }
						])
					]
				}}
			/>
			<Kontakt />
		</>
	);
}
