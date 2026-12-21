import { createFileRoute } from "@tanstack/react-router";
import { Layout, SEO, breadcrumbList, pageUrl } from "@/components";
import { Impressum } from "@/content";
import { useLocaleStore } from "@/i18n/locale";
import { seoCopy } from "@/i18n/seo";

const canonical = pageUrl("/impressum");

export const Route = createFileRoute("/impressum")({
	component: ImpressumComponent
});

function ImpressumComponent() {
	const locale = useLocaleStore((state) => state.locale);
	const copy = seoCopy[locale];

	return (
		<>
			<SEO
				title={copy.imprintTitle}
				description={copy.imprintDescription}
				locale={locale === "en" ? "en_GB" : "de_DE"}
				url={canonical}
				canonicalUrl={canonical}
				noindex={true}
				type="website"
				structuredData={{
					"@context": "https://schema.org",
					"@graph": [
						{
							"@type": "WebPage",
							"@id": `${canonical}#webpage`,
							name: copy.imprintCrumb,
							url: canonical,
							description:
								"Rechtliche Informationen und Kontaktdaten von patwork.",
							inLanguage: copy.inLanguage
						},
						breadcrumbList([
							{ name: copy.homeCrumb, path: "/" },
							{ name: copy.imprintCrumb, path: "/impressum" }
						])
					]
				}}
			/>
			<Layout>
				<Impressum />
			</Layout>
		</>
	);
}
