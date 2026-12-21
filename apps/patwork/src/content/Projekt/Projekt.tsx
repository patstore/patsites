import { useSyncExternalStore } from "react";
import { useOptionalScroll } from "@repo/core";
import { useFindData } from "@data";
import { Footer, Layout, SEO, breadcrumbList, pageUrl } from "@components";
import { useLocaleStore } from "@/i18n/locale";
import { NextProject, ProjektContent } from "./content";
import ProjektMeta from "./ProjektMeta";
import { projektCopy } from "./copy";
import { getProjektSeoFields } from "./utils";
import type { ImageClass } from "@data";
import type { FC } from "react";
import type { ProjektProps } from "./types";
import styles from "./Projekt.module.scss";

const emptySubscribe = () => () => {};

function useVerticalScrollPercent() {
	const scroll = useOptionalScroll();

	return useSyncExternalStore(
		scroll?.subscribe ?? emptySubscribe,
		() => {
			if (!scroll || scroll.orientation !== "vertical") return null;
			const progress = scroll.getSnapshot().progress;
			if (!Number.isFinite(progress)) return 0;
			return Math.round(Math.min(1, Math.max(0, progress)) * 100);
		},
		() => null
	);
}

const Projekt: FC<ProjektProps> = ({ project }) => {
	const { findByObjectId } = useFindData();
	const locale = useLocaleStore((state) => state.locale);
	const copy = projektCopy[locale];
	const percent = useVerticalScrollPercent();
	const seo = getProjektSeoFields(project);
	const canonical = pageUrl(seo.path);
	const image = project.image
		? findByObjectId<ImageClass & { filePath?: string }>(project.image)
		: null;
	const ogImage = image?.filePath
		? `/data/files/${image.filePath}`
		: undefined;

	return (
		<>
			<SEO
				title={seo.seoTitle}
				description={seo.description}
				keywords={seo.keywords}
				url={canonical}
				canonicalUrl={canonical}
				image={ogImage}
				type="article"
				structuredData={{
					"@context": "https://schema.org",
					"@graph": [
						{
							"@type": "CreativeWork",
							"@id": `${canonical}#webpage`,
							name: seo.title,
							headline: seo.title,
							url: canonical,
							description: seo.description,
							image: ogImage ? pageUrl(ogImage) : undefined,
							isPartOf: {
								"@type": "WebSite",
								name: "patwork",
								url: pageUrl("/")
							},
							inLanguage: "de-DE"
						},
						breadcrumbList([
							{ name: "Startseite", path: "/" },
							{ name: "Projekte", path: "/projekte" },
							{ name: seo.title, path: seo.path }
						])
					]
				}}
			/>
			<Layout>
				<article className={styles.projekt}>
					<div className={styles.stage}>
						<div className={styles.media}>
							<ProjektContent
								project={project}
								showImageHeadline
							/>
						</div>
						<ProjektMeta project={project} />
					</div>
					<NextProject project={project} />
					<div className={styles.projektFooter}>
						<Footer
							fixed={[false, false]}
							progress={percent ?? undefined}
							counterLabel={
								percent == null
									? undefined
									: copy.scrollProgress
							}
						/>
					</div>
				</article>
			</Layout>
		</>
	);
};

export default Projekt;
