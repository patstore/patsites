import type { LocalizationConfig } from "@repo/core";
import { canonicalPagePath, localizePath } from "@repo/core";

export const siteLocalization: LocalizationConfig = {
	languages: ["de", "en"],
	defaultLanguage: "en"
};

function isKnownPage(canonicalPath: string): boolean {
	return (
		canonicalPath === "/" ||
		canonicalPath === "/about" ||
		canonicalPath === "/datenschutz" ||
		canonicalPath === "/impressum" ||
		canonicalPath === "/athletes" ||
		canonicalPath.startsWith("/athletes/") ||
		canonicalPath === "/calendar" ||
		canonicalPath === "/gallery" ||
		canonicalPath.startsWith("/gallery/")
	);
}

/** Localized URL for a known page. Unknown paths fall back to the localized home page. */
export function toLocalizedHref(pathname: string, language: string): string {
	const canonical = canonicalPagePath(pathname, siteLocalization);
	if (!isKnownPage(canonical)) {
		return localizePath("/", language, siteLocalization);
	}
	return localizePath(canonical, language, siteLocalization);
}
