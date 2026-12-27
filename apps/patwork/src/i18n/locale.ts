import { create } from "zustand";

export const LOCALES = ["de", "en"] as const;

export type Locale = (typeof LOCALES)[number];

const STORAGE_KEY = "patwork-locale";

export const navigationCopy = {
	de: {
		routes: {
			studio: "Studio",
			projekte: "Projekte",
			konfigurator: "Konfigurator",
			kontakt: "Kontakt",
			schritte: "Schritte",
			impressum: "Impressum",
			datenschutz: "Datenschutz"
		},
		start: "Start",
		menuOpen: "Menü öffnen",
		menuClose: "Menü schließen",
		breadcrumbs: "Brotkrumen",
		language: "Sprache"
	},
	en: {
		routes: {
			studio: "Studio",
			projekte: "Projects",
			konfigurator: "Configurator",
			kontakt: "Contact",
			schritte: "Steps",
			impressum: "Imprint",
			datenschutz: "Privacy"
		},
		start: "Home",
		menuOpen: "Open menu",
		menuClose: "Close menu",
		breadcrumbs: "Breadcrumbs",
		language: "Language"
	}
} as const;

export type NavigationCopy = (typeof navigationCopy)[Locale];

function readLocale(): Locale {
	if (typeof window === "undefined") return "de";
	const stored = window.localStorage.getItem(STORAGE_KEY);
	return stored === "en" ? "en" : "de";
}

function applyLocale(locale: Locale) {
	if (typeof document === "undefined") return;
	document.documentElement.lang = locale;
	window.localStorage.setItem(STORAGE_KEY, locale);
}

type LocaleStore = {
	locale: Locale;
	setLocale: (locale: Locale) => void;
};

export const useLocaleStore = create<LocaleStore>((set) => ({
	locale: readLocale(),
	setLocale: (locale) =>
		set(() => {
			applyLocale(locale);
			return { locale };
		})
}));

applyLocale(useLocaleStore.getState().locale);
