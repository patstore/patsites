import type { Locale } from "@/i18n/locale";
import type { PricingTag } from "../../../constants/pricing";

export type SlideInKey = "info" | "monthlyFee" | PricingTag;

export type SlideInCopy = {
	infoTitle: string;
	monthlyFee: {
		title: string;
		explanation: string;
	};
	tags: Record<
		PricingTag,
		{
			title: string;
			explanation: string;
		}
	>;
};

const de: SlideInCopy = {
	infoTitle: "Projektkonfigurator",
	monthlyFee: {
		title: "Monatliche Gebühr",
		explanation:
			"Die monatlichen Gebühren ergeben sich aus den erwartet Inhaltselementen des Content Management Systems, deren Pflegeaufwand variieren kann. Ein weiterer Faktor ist die Anzahl der aktiven passive Nutzer des Systems, beispielsweise durch einen E-Mail Newsletter oder einen Nutzerbereich."
	},
	tags: {
		page: {
			title: "1 Seite",
			explanation:
				"Dieser Baustein bringt mindestens eine eigene Seite mit. Die Zahl der Seiten in der Übersicht ist die Mindestzahl solcher Seiten."
		},
		subpages: {
			title: "Unterseiten",
			explanation:
				"Zu diesem Baustein gehören weitere Unterseiten, zum Beispiel Detailseiten zu einem Eintrag."
		},
		cms: {
			title: "CMS",
			explanation:
				"Inhalte dieses Bausteins lassen sich im CMS pflegen, ohne die Seite neu zu bauen."
		},
		form: {
			title: "Formular",
			explanation:
				"Dieser Baustein enthält ein Formular, über das Besucher Angaben senden können."
		},
		custom: {
			title: "Custom",
			explanation:
				"Dieser Baustein wird individuell umgesetzt und ist kein fertiger Standardbaustein."
		},
		shop: {
			title: "E-Shop",
			explanation:
				"Dieser Baustein ist ein Webshop mit Verkauf, Warenkorb und Bestellung."
		}
	}
};

const en: SlideInCopy = {
	infoTitle: "Project configurator",
	monthlyFee: {
		title: "Monthly fee",
		explanation:
			"The monthly fees come from the expected content elements of the content management system, whose maintenance effort can vary. Another factor is the number of active and passive users of the system, for example through an email newsletter or a user area."
	},
	tags: {
		page: {
			title: "1 page",
			explanation:
				"This element adds at least one page of its own. The page count in the overview is the minimum number of such pages."
		},
		subpages: {
			title: "Subpages",
			explanation:
				"This element includes further subpages, for example a detail page for one entry."
		},
		cms: {
			title: "CMS",
			explanation:
				"Content for this element can be maintained in the CMS without rebuilding the site."
		},
		form: {
			title: "Form",
			explanation:
				"This element includes a form that visitors can use to send details."
		},
		custom: {
			title: "Custom",
			explanation:
				"This element is built individually and is not a ready-made standard part."
		},
		shop: {
			title: "E-Shop",
			explanation:
				"This element is a webshop with selling, a cart, and checkout."
		}
	}
};

export const slideInCopy: Record<Locale, SlideInCopy> = { de, en };

export function isPricingTag(key: SlideInKey): key is PricingTag {
	return key !== "info" && key !== "monthlyFee";
}
