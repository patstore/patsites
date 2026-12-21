import type { Locale } from "@/i18n/locale";

export const projectsCopy = {
	de: {
		title: "Projekte",
		question: "Hast du ein eigenes Projekt im Sinn?",
		contact: "Kontaktiere uns",
		bridge: " oder starte mit dem ",
		configurator: "Projekt-Konfigurator",
		scrollFurther: "Weiter scrollen",
		website: "Webseite",
		scrollProgress: "Scrollfortschritt"
	},
	en: {
		title: "Projects",
		question: "Have your own project in mind?",
		contact: "Contact us",
		bridge: " or start with the ",
		configurator: "Project Configurator",
		scrollFurther: "Scroll further",
		website: "Website",
		scrollProgress: "Scroll progress"
	}
} as const satisfies Record<
	Locale,
	{
		title: string;
		question: string;
		contact: string;
		bridge: string;
		configurator: string;
		scrollFurther: string;
		website: string;
		scrollProgress: string;
	}
>;
