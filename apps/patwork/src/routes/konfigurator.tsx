import { createFileRoute } from "@tanstack/react-router";
import { Pricing } from "@content";
import { SEO, breadcrumbList, pageUrl } from "@/components";
import { useLocaleStore } from "@/i18n/locale";
import { seoCopy } from "@/i18n/seo";

const canonical = pageUrl("/konfigurator");

export const Route = createFileRoute("/konfigurator")({
	component: PreiseComponent
});

function PreiseComponent() {
	const locale = useLocaleStore((state) => state.locale);
	const copy = seoCopy[locale];

	return (
		<>
			<SEO
				title={copy.pricingTitle}
				description={copy.pricingDescription}
				keywords={copy.pricingKeywords}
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
							name: copy.pricingCrumb,
							url: canonical,
							description:
								"Preisübersicht für patstore CMS und individuelle Weblösungen.",
							isPartOf: {
								"@type": "WebSite",
								name: "patwork",
								url: pageUrl("/")
							},
							inLanguage: copy.inLanguage
						},
						{
							"@type": "OfferCatalog",
							"@id": `${canonical}#patstore`,
							name: "patstore Preise",
							description:
								"Monatliche Pakete für das patstore Content Management System – transparent und flexibel erweiterbar.",
							url: canonical
						},
						breadcrumbList([
							{ name: copy.homeCrumb, path: "/" },
							{ name: copy.pricingCrumb, path: "/konfigurator" }
						])
					]
				}}
			/>
			<Pricing />
		</>
	);
}
