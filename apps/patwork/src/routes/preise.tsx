import { createFileRoute } from "@tanstack/react-router";
import { Pricing } from "@content";
import { SEO, breadcrumbList, pageUrl } from "@/components";
import pricing_plans from "@/content/Pricing/content/PatworkPricing/constants/pricing_plans";
import { useLocaleStore } from "@/i18n/locale";
import { seoCopy } from "@/i18n/seo";

const canonical = pageUrl("/preise");

export const Route = createFileRoute("/preise")({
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
							url: canonical,
							itemListElement: pricing_plans.map(
								(plan, index) => ({
									"@type": "Offer",
									position: index + 1,
									name: plan.name,
									description: plan.description,
									priceSpecification: {
										"@type": "UnitPriceSpecification",
										price:
											plan.price.match(/\d+/)?.[0] ??
											undefined,
										priceCurrency: "EUR",
										billingDuration: "P1M"
									}
								})
							)
						},
						breadcrumbList([
							{ name: copy.homeCrumb, path: "/" },
							{ name: copy.pricingCrumb, path: "/preise" }
						])
					]
				}}
			/>
			<Pricing />
		</>
	);
}
