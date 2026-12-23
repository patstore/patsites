import type { ExtraClassFetch, SupplementalField } from "@repo/server/vite";

const text = (id: string): SupplementalField => ({ id, type: "string" });
const gallery: SupplementalField = { id: "gallery", type: "gallery" };

/**
 * Columns this site reads that are not always declared on the PatStore module.
 * The snapshot generator skips a name the GraphQL type does not have.
 */
export const supplementFields: Record<string, SupplementalField[]> = {
	Article: [
		text("title"),
		text("description"),
		text("image"),
		text("state"),
		text("date"),
		gallery
	],
	Category: [text("title")],
	Image: [text("title"), text("description")],
	Webpage: [text("path"), text("title"), text("description")]
};

export const extraClasses: ExtraClassFetch[] = [];
