export type HeaderNavItem = {
	/** Language-agnostic route path, e.g. `/`, `/about`. */
	path: string;
	label: string;
};

const NAV_DE: HeaderNavItem[] = [
	{ path: "/", label: "Start" },
	{ path: "/projects", label: "Projekte" },
	{ path: "/about", label: "Über uns" }
];

const NAV_BY_LANGUAGE: Record<string, HeaderNavItem[]> = {
	de: NAV_DE,
	en: [
		{ path: "/", label: "Home" },
		{ path: "/projects", label: "Projects" },
		{ path: "/about", label: "About" }
	]
};

export function getHeaderNavItems(language: string): HeaderNavItem[] {
	return NAV_BY_LANGUAGE[language] ?? NAV_DE;
}
