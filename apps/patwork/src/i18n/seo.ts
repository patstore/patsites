import type { Locale } from "./locale";

export const seoCopy = {
	de: {
		homeTitle: "Ausdrucksstarke Webseiten & Weblösungen | patwork",
		homeDescription:
			"patwork ist ein Design- und Entwicklungsstudio für individuelle Webseiten und Weblösungen. Verwandle deine Ideen in digitale Erfolge – Webdesign, CMS und SEO.",
		homeKeywords:
			"Webdesign, Webentwicklung, Weblösungen, CMS, Content Management, SEO, Freiburg, patwork",
		studioTitle: "Studio – Design und Entwicklung | patwork",
		studioDescription:
			"patwork ist ein Design- und Entwicklungsstudio für moderne Webseiten. Von Idee und Design über Entwicklung bis CMS und SEO – in langfristiger Kooperation.",
		studioKeywords:
			"Studio, Designstudio, Webentwicklung, UI UX, Content Management, SEO, patwork",
		projectsTitle: "Projekte – Webdesign & Webentwicklung | patwork",
		projectsDescription:
			"Ausgewählte Referenzen von patwork: individuelle Webseiten mit Webdesign, Webentwicklung und Content-Management für Unternehmen, Vereine und Organisationen.",
		projectsKeywords:
			"Projekte, Referenzen, Webdesign, Webentwicklung, Content-Management, patwork",
		pricingTitle: "Preise – patstore CMS & Webseiten | patwork",
		pricingDescription:
			"Transparenter Projektkonfigurator für Webseiten und patstore CMS. Kalkuliere Umfang, Funktionen und den nächsten Schritt für dein Projekt.",
		pricingKeywords:
			"Preise, patstore, CMS, Content Management, Webseite Kosten, patwork",
		contactTitle: "Kontakt – Projekt anfragen | patwork",
		contactDescription:
			"Schreibe deine Fragen, Ideen oder Vorstellungen. Erreiche patwork per Kontaktformular, unter info@patwork.net oder telefonisch unter 0151 64716453.",
		contactKeywords:
			"Kontakt, Anfrage, Webdesign, Webentwicklung, Freiburg, patwork",
		imprintTitle: "Impressum | patwork",
		imprintDescription:
			"Impressum von patwork gemäß § 5 TMG: Angaben zu Patrick Hanke in Freiburg, Kontaktdaten, USt-IdNr. und rechtliche Hinweise.",
		privacyTitle: "Datenschutzerklärung | patwork",
		privacyDescription:
			"Datenschutzerklärung von patwork: Hinweise zur Verarbeitung personenbezogener Daten, Hosting, Kontaktformular und Ihre Rechte nach der DSGVO.",
		homeCrumb: "Startseite",
		studioCrumb: "Studio",
		projectsCrumb: "Projekte",
		pricingCrumb: "Preise",
		contactCrumb: "Kontakt",
		imprintCrumb: "Impressum",
		privacyCrumb: "Datenschutz",
		inLanguage: "de-DE"
	},
	en: {
		homeTitle: "Expressive websites & web solutions | patwork",
		homeDescription:
			"patwork is a design and development studio for custom websites and web solutions. Turn your ideas into digital results with web design, CMS, and SEO.",
		homeKeywords:
			"web design, web development, web solutions, CMS, content management, SEO, Freiburg, patwork",
		studioTitle: "Studio – Design and development | patwork",
		studioDescription:
			"patwork is a design and development studio for modern websites, from idea and design through development, CMS, and SEO.",
		studioKeywords:
			"Studio, design studio, web development, UI UX, content management, SEO, patwork",
		projectsTitle: "Projects – Web design & web development | patwork",
		projectsDescription:
			"Selected patwork references: custom websites with web design, web development, and content management for companies, clubs, and organisations.",
		projectsKeywords:
			"Projects, references, web design, web development, content management, patwork",
		pricingTitle: "Pricing – patstore CMS & websites | patwork",
		pricingDescription:
			"Transparent project configurator for websites and patstore CMS. Estimate scope, features, and the next step for your project.",
		pricingKeywords:
			"Pricing, patstore, CMS, content management, website cost, patwork",
		contactTitle: "Contact – Start a project | patwork",
		contactDescription:
			"Write your questions, ideas, or plans. Reach patwork via the contact form, at info@patwork.net, or by phone on 0151 64716453.",
		contactKeywords:
			"Contact, enquiry, web design, web development, Freiburg, patwork",
		imprintTitle: "Imprint | patwork",
		imprintDescription:
			"Imprint of patwork according to § 5 TMG: details for Patrick Hanke in Freiburg, contact data, VAT ID, and legal notes.",
		privacyTitle: "Privacy policy | patwork",
		privacyDescription:
			"Privacy policy of patwork: notes on the processing of personal data, hosting, the contact form, and your rights under the GDPR.",
		homeCrumb: "Home",
		studioCrumb: "Studio",
		projectsCrumb: "Projects",
		pricingCrumb: "Pricing",
		contactCrumb: "Contact",
		imprintCrumb: "Imprint",
		privacyCrumb: "Privacy",
		inLanguage: "en-GB"
	}
} as const satisfies Record<Locale, Record<string, string>>;
