import { createFileRoute } from "@tanstack/react-router";
import { Layout, SEO, breadcrumbList, pageUrl } from "@/components";
import { Datenschutz } from "@/content";
import { useLocaleStore } from "@/i18n/locale";
import { seoCopy } from "@/i18n/seo";

const canonical = pageUrl("/datenschutz");

export const Route = createFileRoute("/datenschutz")({
	component: DatenschutzComponent
});

function DatenschutzComponent() {
	const locale = useLocaleStore((state) => state.locale);
	const copy = seoCopy[locale];

	return (
		<>
			<SEO
				title={copy.privacyTitle}
				description={copy.privacyDescription}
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
							name: copy.privacyCrumb,
							url: canonical,
							description:
								"Informationen zum Umgang mit personenbezogenen Daten auf patwork.",
							inLanguage: copy.inLanguage
						},
						breadcrumbList([
							{ name: copy.homeCrumb, path: "/" },
							{ name: copy.privacyCrumb, path: "/datenschutz" }
						])
					]
				}}
			/>
			<Layout>
				<Datenschutz />
			</Layout>
		</>
	);
}
