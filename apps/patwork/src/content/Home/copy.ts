import type { Locale } from "@/i18n/locale";

export const homeCopy = {
	de: {
		titleLine1: "Patwork",
		titleLine2: "Studio",
		intro: "Patwork ist ein Design- und Entwicklungsstudio mit Fokus auf eine kreative, moderne und kundenindividuelle Gestaltung von Webseiten und Webanwendungen.",
		allWorks: "Alle Arbeiten sehen",
		configurator: "Projekt Konfigurator",
		projectCounter: (current: number, total: number, title?: string) =>
			title
				? `Projekt ${current} von ${total}: ${title}`
				: `Projekt ${current} von ${total}`,
		projectsLabel: "Projekte"
	},
	en: {
		titleLine1: "Patwork",
		titleLine2: "Studio",
		intro: "Patwork is a design and development studio focused on creative, modern, and client-specific websites and web applications.",
		allWorks: "See all work",
		configurator: "Project Configurator",
		projectCounter: (current: number, total: number, title?: string) =>
			title
				? `Project ${current} of ${total}: ${title}`
				: `Project ${current} of ${total}`,
		projectsLabel: "Projects"
	}
} as const satisfies Record<
	Locale,
	{
		titleLine1: string;
		titleLine2: string;
		intro: string;
		allWorks: string;
		configurator: string;
		projectCounter: (
			current: number,
			total: number,
			title?: string
		) => string;
		projectsLabel: string;
	}
>;
