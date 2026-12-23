import {
	canonicalPagePath,
	localizePath,
	type LocalizationConfig
} from "@repo/core";

export const siteLocalization: LocalizationConfig = {
	languages: ["de", "en"],
	defaultLanguage: "de"
};

function isKnownPage(canonicalPath: string): boolean {
	return (
		canonicalPath === "/" ||
		canonicalPath === "/about" ||
		canonicalPath === "/projects" ||
		canonicalPath === "/artikel" ||
		canonicalPath.startsWith("/projekte/")
	);
}

/** Localized URL for a known page. Unknown paths fall back to the localized home page. */
export function toLocalizedHref(pathname: string, language: string): string {
	const canonical = canonicalPagePath(pathname, siteLocalization);
	return localizePath(
		isKnownPage(canonical) ? canonical : "/",
		language,
		siteLocalization
	);
}
