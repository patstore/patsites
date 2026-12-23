export const SITE_NAME = "Digitale Archäologie";

export const seoCopy = {
	de: {
		locale: "de_DE",
		description:
			"3D-Rekonstruktion, Stereoskopie, Modellbau und VR Interactive.",
		home: SITE_NAME,
		about: "Über uns",
		projects: "Projekte",
		artikel: "Artikel",
		notFound: "Projekt nicht gefunden"
	},
	en: {
		locale: "en_GB",
		description:
			"3D reconstruction, stereoscopy, model making and interactive VR.",
		home: SITE_NAME,
		about: "About",
		projects: "Projects",
		artikel: "Article",
		notFound: "Project not found"
	}
} as const;

export function seoCopyFor(language: string) {
	return language === "en" ? seoCopy.en : seoCopy.de;
}
