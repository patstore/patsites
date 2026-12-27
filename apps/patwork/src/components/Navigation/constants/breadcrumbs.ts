import type { ArticleClass } from "@data";
import { findProjectBySlug } from "@/content/Projekt/utils";
import { navigationCopy, type Locale } from "@/i18n/locale";

export const BREADCRUMBS = {
	studio: { to: "/studio" },
	projekte: { to: "/projekte" },
	konfigurator: { to: "/konfigurator" },
	kontakt: { to: "/kontakt" },
	schritte: { to: "/schritte" },
	impressum: { to: "/impressum" },
	datenschutz: { to: "/datenschutz" }
} as const;

export type BreadcrumbSegment = keyof typeof BREADCRUMBS;

type StaticTo = (typeof BREADCRUMBS)[BreadcrumbSegment]["to"];

export type NavigationBreadcrumb =
	| {
			id: string;
			label: string;
			to: StaticTo;
	  }
	| {
			id: string;
			label: string;
			to: "/projekte/$slug";
			params: { slug: string };
	  };

function isBreadcrumbSegment(segment: string): segment is BreadcrumbSegment {
	return Object.prototype.hasOwnProperty.call(BREADCRUMBS, segment);
}

export function buildNavigationBreadcrumbs(
	pathname: string,
	articles: ArticleClass[],
	locale: Locale
): NavigationBreadcrumb[] {
	const segments = pathname.split("/").filter(Boolean);
	const crumbs: NavigationBreadcrumb[] = [];
	const labels = navigationCopy[locale].routes;

	segments.forEach((segment, index) => {
		if (index === 0 && isBreadcrumbSegment(segment)) {
			const route = BREADCRUMBS[segment];
			crumbs.push({
				id: route.to,
				label: labels[segment],
				to: route.to
			});
			return;
		}

		if (segments[0] === "projekte" && index === 1) {
			const project = findProjectBySlug(articles, segment);
			crumbs.push({
				id: `/projekte/${segment}`,
				label: project?.title?.trim() || segment,
				to: "/projekte/$slug",
				params: { slug: segment }
			});
		}
	});

	return crumbs;
}
