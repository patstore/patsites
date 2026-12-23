import { SEO, resolveSeo, useLocalization } from "@repo/core";
import { useCollection } from "@repo/provider";
import type { WebpageClass } from "@data";
import { useLocalizedPath } from "@provider";
import { SITE_NAME, seoCopyFor } from "./copy";

type PageSeoProps = {
	/** Canonical path, without a language prefix. */
	path: string;
	title: string;
	description?: string | null;
	image?: string;
	type?: "website" | "article";
};

/**
 * Document metadata for one page. A `Webpage` record with the same `path`
 * overrides the values passed in.
 */
export function PageSeo({
	path,
	title,
	description,
	image,
	type = "website"
}: PageSeoProps) {
	const { language } = useLocalization();
	const localizedPath = useLocalizedPath();
	const { items } = useCollection<WebpageClass>("Webpage");
	const record = items.find((page) => page.path === path);
	const copy = seoCopyFor(language);
	const origin = (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "");
	const url = origin ? `${origin}${localizedPath(path)}` : undefined;

	return (
		<SEO
			{...resolveSeo(record, {
				title: title === SITE_NAME ? title : `${title} | ${SITE_NAME}`,
				description: description || copy.description,
				image: image?.startsWith("/") ? `${origin}${image}` : image,
				type,
				url,
				canonicalUrl: url,
				siteName: SITE_NAME,
				locale: copy.locale
			})}
		/>
	);
}
