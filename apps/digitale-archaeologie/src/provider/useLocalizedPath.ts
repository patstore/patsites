import { useCallback } from "react";
import { localizePath, useLocalization } from "@repo/core";

/** `path` in the active language: `/about` becomes `/en/about` on English pages. */
export function useLocalizedPath() {
	const { language, languages, defaultLanguage } = useLocalization();

	return useCallback(
		(path: string) =>
			localizePath(path, language, { languages, defaultLanguage }),
		[language, languages, defaultLanguage]
	);
}
