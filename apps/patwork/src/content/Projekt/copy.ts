import type { Locale } from "@/i18n/locale";

export const projektCopy = {
	de: {
		website: "Webseite",
		seeLive: "Live ansehen",
		services: "Leistungen",
		year: "Jahr",
		nextProject: "Nächstes Projekt",
		scrollProgress: "Scrollfortschritt"
	},
	en: {
		website: "Website",
		seeLive: "See live",
		services: "Services",
		year: "Year",
		nextProject: "Next project",
		scrollProgress: "Scroll progress"
	}
} as const satisfies Record<
	Locale,
	{
		website: string;
		seeLive: string;
		services: string;
		year: string;
		nextProject: string;
		scrollProgress: string;
	}
>;
