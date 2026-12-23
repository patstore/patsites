import { localizeRecord, useLocalization } from "@repo/core";
import { useCollection } from "@repo/provider";
import type { ArticleClass } from "@data";

export type Project = ArticleClass & { slug: string };

const UMLAUTS: Record<string, string> = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss"
};

/**
 * `Article` records have no slug field, so the URL segment comes from the title.
 * Falls back to `objectId` when the title yields nothing usable.
 */
function projectSlug(article: ArticleClass): string {
	const slug = (article.title ?? "")
		.toLowerCase()
		.replace(/[äöüß]/g, (char) => UMLAUTS[char] ?? char)
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");

	return slug || article.objectId.toLowerCase();
}

/**
 * Published articles in the active language. The slug is built from the
 * untranslated title, so a project keeps one URL across languages.
 */
export function useProjects(): Project[] {
	const { language } = useLocalization();
	const { items } = useCollection<ArticleClass>("Article", {
		localize: false
	});

	return items.map((item) => ({
		...(localizeRecord(
			item as ArticleClass & Record<string, unknown>,
			language
		) as ArticleClass),
		slug: projectSlug(item)
	}));
}
