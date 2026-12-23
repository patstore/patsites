import type { ReactNode } from "react";
import { ContentProvider } from "@repo/core";
import { pageEntries } from "@cms-content";
import { useResolveImage } from "./useResolveImage";

/** CMS values for one page. `Field` components below fall back to their JSX text. */
export function PageContent({
	path,
	children
}: {
	path: string;
	children: ReactNode;
}) {
	const resolveImage = useResolveImage();
	// An emptied CMS field shows the default again instead of blank text.
	const pageData = pageEntries(path).filter((entry) => entry.value !== "");

	return (
		<ContentProvider pageData={pageData} resolveImage={resolveImage}>
			{children}
		</ContentProvider>
	);
}
