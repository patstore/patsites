import type { Locale } from "@/i18n/locale";
import type { MaterialKey, StepIndex } from "../types";
import type { PricingTag } from "./pricing";
import type { ScaleId } from "./options";

export type ConfiguratorCopy = {
	title: string;
	intro: string;
	stepOf: (step: StepIndex) => string;
	back: string;
	next: string;
	close: string;
	detailAction: string;
	infoToggle: string;
	emptyInfo: string;
	sizePending: string;
	sizeCaption: string;
	foundLabel: string;
	foundEmpty: string;
	suggested: (name: string) => string;
	finishGroup: (name: string) => string;
	missingLabel: string;
	optional: string;
	urlHintNew: string;
	urlHintRelaunch: string;
	otherLabel: string;
	advanced: string;
	advancedLead: string;
	done: string;
	groupLead: string;
	missingFeature: string;
	requestNote: string;
	startButton: string;
	restart: string;
	planner: string;
	printPdf: string;
	descriptions: {
		goals: Record<string, string>;
		actions: Record<string, string>;
		contacts: Record<string, string>;
		features: Record<string, string>;
		projectKinds: Record<"new" | "relaunch", string>;
		materials: Record<"provided" | "needed", string>;
	};
	prompts: string[];
	steps: Record<
		StepIndex,
		{
			title: string;
			lead: string;
		}
	>;
	fields: {
		title: string;
		description: string;
		projectKind: string;
		existingUrl: string;
		mainGoal: string;
		secondaryGoals: string;
		visitorActions: string;
		contactMethods: string;
		name: string;
		email: string;
		phone: string;
		materialNote: string;
	};
	projectKinds: Record<"new" | "relaunch", string>;
	goals: Record<string, string>;
	actions: Record<string, string>;
	contacts: Record<string, string>;
	groups: Record<string, string>;
	features: Record<string, string>;
	materials: Record<MaterialKey, string>;
	materialStatus: Record<"provided" | "needed", string>;
	sections: {
		project: string;
		goals: string;
		interaction: string;
		features: string;
		contact: string;
		size: string;
	};
	info: {
		businessType: string;
		location: string;
		employees: string;
		audience: string;
		businessModel: string;
		projectKind: string;
		url: string;
		mainGoal: string;
		secondaryGoals: string;
		actions: string;
		contactMethods: string;
		features: string;
		name: string;
		email: string;
		phone: string;
		materials: string;
		other: string;
		description: string;
	};
	scale: Record<ScaleId, string>;
	pricing: {
		summary: string;
		basePrice: string;
		included: string;
		from: string;
		to: string;
		total: string;
		duration: (units: number, weeks: number) => string;
		pages: (count: number) => string;
		cms: (count: number) => string;
		forms: (count: number) => string;
		custom: string;
		shop: string;
		monthlyFee: string;
		estimateNote: string;
		modules: Record<string, string>;
		tags: Record<PricingTag, string>;
		tagHelp: Record<PricingTag, string>;
	};
	submit: {
		send: string;
		sending: string;
		download: string;
		subject: string;
		success: string;
		error: string;
		unavailable: string;
	};
};

const de: ConfiguratorCopy = {
	title: "Konfigurator",
	intro: "Trage rechts Daten über dein Projekt ein und starte den Konfigurator. Wähle die Punkte aus, die zu deiner Webseite oder deinem Projekt passen. Am Ende erhälst du eine Einschätzung für den Umfang und die Kosten.",
	stepOf: (step) => `Schritt ${String(step).padStart(2, "0")} / 06`,
	back: "Zurück",
	next: "Weiter",
	close: "Schließen",
	detailAction: "Vollständige Angaben",
	infoToggle: "Angaben",
	emptyInfo: "Stichpunkte erscheinen, sobald Angaben vorliegen.",
	sizePending: "Der Umfang entsteht aus den nächsten Auswahlen.",
	sizeCaption: "Umfang",
	foundLabel: "Aus dem Text gelesen",
	foundEmpty: "Im Text ist noch keine Struktur erkennbar.",
	suggested: (name) => `Aus den bisherigen Angaben liegt ${name} nahe.`,
	finishGroup: (name) => `${name} mit Fertig abschließen`,
	missingLabel: "Noch ausfüllen",
	optional: "Optional",
	urlHintNew: "Optional, falls schon eine Adresse existiert.",
	urlHintRelaunch: "Für einen Relaunch brauchen wir die bestehende Adresse.",
	otherLabel: "Kurz beschreiben",
	advanced: "Zusätzliche Funktionen",
	advancedLead: "Damit erscheinen die übrigen Funktionen zur Auswahl.",
	done: "Fertig",
	groupLead: "Aktiviere die Bausteine und schließe den Bereich mit Fertig.",
	missingFeature: "Fehlt eine Funktion? Beschreibe hier, was du brauchst:",
	requestNote: "Diese Angaben dienen der Anfrage.",
	startButton: "Konfigurator starten",
	restart: "Neu starten",
	planner: "Projektplaner",
	printPdf: "Drucken",
	descriptions: {
		goals: {
			represent: "Ein klarer Auftritt für das Unternehmen.",
			inquiries: "Besucher können eine Anfrage stellen.",
			sell: "Produkte oder Leistungen direkt anbieten.",
			events: "Termine, Kurse oder Workshops anbieten.",
			portfolio: "Arbeiten, Produkte oder Gruppen zeigen.",
			resources: "Wissen und Unterlagen bereitstellen.",
			platform: "Ein eigener Dienst im Browser.",
			multilingual: "Die Seite erscheint in mehr als einer Sprache.",
			other: "Ein Ziel, das noch nicht in der Liste steht."
		},
		actions: {
			contact: "Eine Nachricht an das Unternehmen.",
			quote: "Einen Preis oder ein Angebot erfragen.",
			book: "Direkt einen Termin festlegen.",
			buy: "Etwas in den Warenkorb legen.",
			register: "Ein Konto anlegen.",
			download: "Dateien von der Seite holen.",
			references: "Arbeiten und Beispiele ansehen.",
			newsletter: "Neuigkeiten per E-Mail erhalten.",
			articles: "Texte und Beiträge lesen.",
			content: "Einen bestimmten Bereich öffnen.",
			tool: "Etwas direkt auf der Seite benutzen.",
			other: "Eine weitere Handlung."
		},
		contacts: {
			form: "Nachricht über ein Formular.",
			chat: "Direkt im Gespräch.",
			phone: "Anruf von der Seite aus.",
			email: "E-Mail-Adresse anzeigen."
		},
		features: {
			eventPage: "Eine Seite je Veranstaltung oder Workshop.",
			portal: "Zugang und eigene Bereiche für Nutzer.",
			booking: "Termine online festlegen.",
			ecommerce: "Produkte oder Leistungen verkaufen.",
			blog: "Beiträge und Neuigkeiten veröffentlichen.",
			projects: "Projekte und Arbeiten vorstellen.",
			newsletter: "Neuigkeiten per E-Mail versenden.",
			search: "Inhalte auf der Website finden.",
			calendar: "Termine in einem Kalender zeigen.",
			groups: "Gruppen und zugehörige Inhalte führen.",
			integrations: "Andere Dienste an die Website anbinden.",
			multilingual: "Inhalte in mehreren Sprachen pflegen."
		},
		projectKinds: {
			new: "Eine Website von Grund auf.",
			relaunch: "Eine bestehende Website neu aufsetzen."
		},
		materials: {
			provided: "Liegt bereits vor.",
			needed: "Muss noch erstellt werden."
		}
	},
	prompts: [],
	steps: {
		1: {
			title: "Projekt",
			lead: "Neuerstellung oder Relaunch, und die Adresse, falls schon eine Website besteht."
		},
		2: {
			title: "Ziele",
			lead: "Wähle ein Hauptziel und danach weitere Ziele, die die Seite ebenfalls erfüllen soll."
		},
		3: {
			title: "Besucher",
			lead: "Leg fest, was Besucher tun sollen und wie sie Kontakt aufnehmen."
		},
		4: {
			title: "Funktionen",
			lead: "Wähle die Funktionen, die zum Projekt gehören."
		},
		5: {
			title: "Kontakt",
			lead: "Wie erreichen wir dich, und welches Material für die Website liegt schon vor?"
		},
		6: {
			title: "Überblick",
			lead: "Die Preisübersicht und alle gesammelten Angaben. Von hier aus kannst du die Konfiguration senden oder als PDF sichern."
		}
	},
	fields: {
		title: "Titel",
		description: "Projektbeschreibung",
		projectKind: "Neuerstellung oder Relaunch",
		existingUrl: "URL der bestehenden Website",
		mainGoal: "Ziele der Website",
		secondaryGoals: "Weitere Ziele",
		visitorActions: "Was Besucher tun sollen",
		contactMethods: "Wie Besucher Kontakt aufnehmen",
		name: "Name",
		email: "E-Mail",
		phone: "Telefon",
		materialNote: "Anmerkung zum Material"
	},
	projectKinds: {
		new: "Neuerstellung",
		relaunch: "Relaunch"
	},
	goals: {
		represent: "Professionelle Repräsentation",
		inquiries: "Anfragen erzeugen",
		sell: "Produkte oder Dienstleistungen verkaufen",
		events: "Veranstaltungen oder Workshops anbieten",
		portfolio: "Projekte, Produkte, Arbeiten oder Gruppen präsentieren",
		resources: "Informationen und Ressourcen bereitstellen",
		platform: "Eine Online-Plattform oder einen Service bereitstellen",
		multilingual: "Die Seite soll mehrsprachig sein",
		other: "Etwas anderes / noch unklar"
	},
	actions: {
		contact: "Kontakt aufnehmen",
		quote: "Einen Preis anfragen",
		book: "Einen Termin buchen",
		buy: "Produkte kaufen",
		register: "Sich registrieren",
		download: "Dokumente herunterladen",
		references: "Projekte und Referenzen ansehen",
		newsletter: "Einen Newsletter abonnieren",
		articles: "Artikel lesen",
		content: "Bestimmte Inhalte ansehen",
		tool: "Ein Werkzeug verwenden",
		other: "Etwas anderes"
	},
	contacts: {
		form: "Formular",
		chat: "Chat",
		phone: "Telefon",
		email: "E-Mail"
	},
	groups: {
		ecommerce: "E-Commerce",
		portal: "Nutzerportal",
		events: "Veranstaltungen",
		booking: "Buchungsportal",
		advanced: "Erweiterte Funktionen"
	},
	features: {
		eventPage: "Veranstaltungsseite",
		portal: "Nutzerportal",
		booking: "Buchungsportal",
		ecommerce: "E-Commerce",
		blog: "Blog / News",
		projects: "Projekte",
		newsletter: "E-Mail Newsletter",
		search: "Webseiten Suche",
		calendar: "Kalender",
		groups: "Gruppen",
		integrations: "Externe Anbindungen",
		multilingual: "Mehrsprachig"
	},
	materials: {
		images: "Bilder",
		texts: "Texte",
		logo: "Logo",
		brand: "Farben und Schriften"
	},
	materialStatus: {
		provided: "Vorhanden",
		needed: "Bitte erstellen"
	},
	sections: {
		project: "Projekt",
		goals: "Ziele",
		interaction: "Besucher",
		features: "Funktionen",
		contact: "Kontakt",
		size: "Umfang"
	},
	info: {
		businessType: "Art",
		location: "Standort",
		employees: "Mitarbeitende",
		audience: "Zielgruppe",
		businessModel: "Geschäftsmodell",
		projectKind: "Projektart",
		url: "Bestehende Website",
		mainGoal: "Hauptziel",
		secondaryGoals: "Weitere Ziele",
		actions: "Besucheraktionen",
		contactMethods: "Kontaktwege",
		features: "Funktionen",
		name: "Name",
		email: "E-Mail",
		phone: "Telefon",
		materials: "Material",
		other: "Ergänzung",
		description: "Beschreibung"
	},
	scale: {
		S: "Kleine Präsenz",
		M: "Erweiterte Website",
		L: "Umfangreiche Website",
		XL: "Plattform"
	},
	pricing: {
		summary: "Zusammenfassung",
		basePrice: "Element",
		included: "inklusive",
		from: "von",
		to: "bis",
		total: "Summe",
		duration: (units, weeks) =>
			`Geschätzte Dauer: ${units} Einheiten, etwa ${weeks} ${weeks === 1 ? "Woche" : "Wochen"}.`,
		pages: (count) => `Mindestens ${count} Seiten.`,
		cms: (count) => `${count} CMS-Bereiche.`,
		forms: (count) => `${count} Formulare.`,
		custom: "Individuelle Bausteine",
		shop: "Ein Webshop ist ausgewählt.",
		monthlyFee: `Monatliche Gebühr:`,
		estimateNote:
			"Die angezeigten Preise sind unverbindliche Richtwerte und dienen ausschließlich der ersten Orientierung. Sie stellen kein verbindliches Angebot dar. Der tatsächliche Endpreis kann je nach individuellen Gegebenheiten abweichen und wird nach genauerer Betrachtung der Anforderungen festgelegt.",
		modules: {
			home: "Home",
			imprint: "Impressum",
			privacy: "Datenschutz",
			news: "News",
			contactForm: "Kontaktformular",
			basicSeo: "Basic SEO",
			articles: "Articles",
			projects: "Projekte",
			downloads: "Downloads",
			calendar: "Kalender",
			groups: "Gruppen",
			categories: "Kategorien",
			events: "Veranstaltungen",
			email: "E-Mail",
			multilingual: "Mehrsprachig",
			search: "Suche",
			portal: "Nutzerportal",
			booking: "Buchungsportal",
			integrations: "Externe Anbindungen",
			shop: "Webshop"
		},
		tags: {
			page: "1 Seite",
			subpages: "Unterseiten",
			cms: "CMS",
			form: "Formular",
			custom: "Custom",
			shop: "E-Shop"
		},
		tagHelp: {
			page: "Dieser Baustein bringt mindestens eine eigene Seite mit.",
			subpages: "Zu diesem Baustein gehören weitere Unterseiten.",
			cms: "Inhalte dieses Bausteins lassen sich im CMS pflegen.",
			form: "Dieser Baustein enthält ein Formular.",
			custom: "Dieser Baustein wird individuell umgesetzt.",
			shop: "Dieser Baustein ist ein Webshop."
		}
	},
	submit: {
		send: "Anfrage senden",
		sending: "Sendet",
		download: "PDF herunterladen",
		subject: "Projektkonfiguration",
		success: "Die Konfiguration ist angekommen.",
		error: "Das Senden hat nicht geklappt. Die Angaben bleiben gespeichert.",
		unavailable:
			"Das Senden ist gerade nicht eingerichtet. Die PDF bleibt verfügbar."
	}
};

const en: ConfiguratorCopy = {
	title: "Configurator",
	intro: "Enter the data about your project on the right and start the configurator. Select the points that fit your website or project. At the end you will receive an estimate for the scope and costs.",
	stepOf: (step) => `Step ${String(step).padStart(2, "0")} / 06`,
	back: "Back",
	next: "Next",
	close: "Close",
	detailAction: "Full details",
	infoToggle: "Details",
	emptyInfo: "Bullet points appear as you add information.",
	sizePending: "The size follows from the next selections.",
	sizeCaption: "Size",
	foundLabel: "Read from the text",
	foundEmpty: "No structure is visible in the text yet.",
	suggested: (name) =>
		`From your answers so far, ${name} is the closest fit.`,
	finishGroup: (name) => `Finish ${name} with Done`,
	missingLabel: "Still needed",
	optional: "Optional",
	urlHintNew: "Optional if a site already exists.",
	urlHintRelaunch: "A relaunch needs the address of the current site.",
	otherLabel: "Describe it briefly",
	advanced: "Additional functions",
	advancedLead: "This lists the remaining functions you can add.",
	done: "Done",
	groupLead: "Turn the parts on, then press Done for that group.",
	missingFeature: "Missing a feature? Describe what you need here:",
	requestNote: "These details are for the inquiry.",
	startButton: "Start configurator",
	restart: "Restart",
	planner: "Project Planner",
	printPdf: "Print",
	descriptions: {
		goals: {
			represent: "A clear presence for the business.",
			inquiries: "Visitors can send a request.",
			sell: "Offer products or services directly.",
			events: "Offer dates, courses, or workshops.",
			portfolio: "Show work, products, or groups.",
			resources: "Publish knowledge and documents.",
			platform: "A service that runs in the browser.",
			multilingual: "The site appears in more than one language.",
			other: "A goal that is not in the list yet."
		},
		actions: {
			contact: "Send a message to the business.",
			quote: "Ask for a price or an offer.",
			book: "Set an appointment directly.",
			buy: "Add something to a cart.",
			register: "Create an account.",
			download: "Take files from the site.",
			references: "Look at work and examples.",
			newsletter: "Receive news by email.",
			articles: "Read texts and posts.",
			content: "Open a specific area.",
			tool: "Use something on the site itself.",
			other: "Another action."
		},
		contacts: {
			form: "A message through a form.",
			chat: "A conversation on the page.",
			phone: "A call from the site.",
			email: "Show an email address."
		},
		features: {
			eventPage: "A page for each event or workshop.",
			portal: "Access and private areas for users.",
			booking: "Set appointments online.",
			ecommerce: "Sell products or services.",
			blog: "Publish posts and news.",
			projects: "Present projects and work.",
			newsletter: "Send news by email.",
			search: "Find content on the website.",
			calendar: "Show dates in a calendar.",
			groups: "Keep groups and related content.",
			integrations: "Connect other services to the site.",
			multilingual: "Maintain content in more than one language."
		},
		projectKinds: {
			new: "A website built from the start.",
			relaunch: "Rebuild a website that already exists."
		},
		materials: {
			provided: "Already available.",
			needed: "Still needs to be made."
		}
	},
	prompts: [],
	steps: {
		1: {
			title: "Project",
			lead: "A new website or a relaunch, and the address if a site already exists."
		},
		2: {
			title: "Goals",
			lead: "Choose one main goal, then the other goals the site should also serve."
		},
		3: {
			title: "Visitors",
			lead: "Choose what visitors should do, and how they get in touch."
		},
		4: {
			title: "Features",
			lead: "Select the features that belong in the project."
		},
		5: {
			title: "Contact",
			lead: "How can we reach you, and which material for the website already exists?"
		},
		6: {
			title: "Overview",
			lead: "The price overview and everything collected. From here you can send the configuration or save it as a PDF."
		}
	},
	fields: {
		title: "Title",
		description: "Project description",
		projectKind: "New build or relaunch",
		existingUrl: "URL of the existing website",
		mainGoal: "Website goals",
		secondaryGoals: "Further goals",
		visitorActions: "What visitors should do",
		contactMethods: "How visitors get in touch",
		name: "Name",
		email: "Email",
		phone: "Phone",
		materialNote: "Note about the material"
	},
	projectKinds: {
		new: "New website",
		relaunch: "Relaunch"
	},
	goals: {
		represent: "Professional representation",
		inquiries: "Generate inquiries",
		sell: "Sell products or services",
		events: "Offer events or workshops",
		portfolio: "Present projects, products, work, or groups",
		resources: "Provide information and resources",
		platform: "Provide an online platform or service",
		multilingual: "The site should be multilingual",
		other: "Something else / not sure yet"
	},
	actions: {
		contact: "Get in touch",
		quote: "Request a price",
		book: "Book an appointment",
		buy: "Buy products",
		register: "Register",
		download: "Download documents",
		references: "View projects and references",
		newsletter: "Subscribe to a newsletter",
		articles: "Read articles",
		content: "View specific content",
		tool: "Use a tool",
		other: "Something else"
	},
	contacts: {
		form: "Form",
		chat: "Chat",
		phone: "Phone",
		email: "Email"
	},
	groups: {
		ecommerce: "E-commerce",
		portal: "User portal",
		events: "Events",
		booking: "Booking portal",
		advanced: "Advanced functionality"
	},
	features: {
		eventPage: "Event page",
		portal: "User portal",
		booking: "Booking portal",
		ecommerce: "E-commerce",
		blog: "Blog / News",
		projects: "Projects",
		newsletter: "Email newsletter",
		search: "Website search",
		calendar: "Calendar",
		groups: "Groups",
		integrations: "External integrations",
		multilingual: "Multilingual"
	},
	materials: {
		images: "Images",
		texts: "Text",
		logo: "Logo",
		brand: "Colors and type"
	},
	materialStatus: {
		provided: "Available",
		needed: "Needs to be created"
	},
	sections: {
		project: "Project",
		goals: "Goals",
		interaction: "Visitors",
		features: "Features",
		contact: "Contact",
		size: "Size"
	},
	info: {
		businessType: "Type",
		location: "Location",
		employees: "employees",
		audience: "Audience",
		businessModel: "Business model",
		projectKind: "Project type",
		url: "Existing website",
		mainGoal: "Main goal",
		secondaryGoals: "Further goals",
		actions: "Visitor actions",
		contactMethods: "Contact channels",
		features: "Features",
		name: "Name",
		email: "Email",
		phone: "Phone",
		materials: "Material",
		other: "Note",
		description: "Description"
	},
	scale: {
		S: "Small presence",
		M: "Expanded website",
		L: "Large website",
		XL: "Platform"
	},
	pricing: {
		summary: "Summary",
		basePrice: "Element",
		included: "included",
		from: "from",
		to: "to",
		total: "Total",
		duration: (units, weeks) =>
			`Estimated duration: ${units} units, about ${weeks} ${weeks === 1 ? "week" : "weeks"}.`,
		pages: (count) => `At least ${count} pages.`,
		cms: (count) => `${count} CMS areas.`,
		forms: (count) => `${count} forms.`,
		custom: "Custom elements",
		shop: "A webshop is selected.",
		monthlyFee: `Monthly fee:`,
		estimateNote:
			"The prices shown are non-binding guide values and are intended solely for initial orientation. They do not constitute a binding offer. The actual final price may differ depending on the individual circumstances and will be set after a closer review of the requirements.",
		modules: {
			home: "Home",
			imprint: "Imprint",
			privacy: "Privacy",
			news: "News",
			contactForm: "Contact form",
			basicSeo: "Basic SEO",
			articles: "Articles",
			projects: "Projects",
			downloads: "Downloads",
			calendar: "Calendar",
			groups: "Groups",
			categories: "Categories",
			events: "Events",
			email: "Email",
			multilingual: "Multilingual",
			search: "Search",
			portal: "User portal",
			booking: "Booking portal",
			integrations: "External integrations",
			shop: "Webshop"
		},
		tags: {
			page: "1 page",
			subpages: "Subpages",
			cms: "CMS",
			form: "Form",
			custom: "Custom",
			shop: "E-Shop"
		},
		tagHelp: {
			page: "This element adds at least one page of its own.",
			subpages: "This element includes further subpages.",
			cms: "Content for this element can be maintained in the CMS.",
			form: "This element includes a form.",
			custom: "This element is built individually.",
			shop: "This element is a webshop."
		}
	},
	submit: {
		send: "Send as inquiry",
		sending: "Sending",
		download: "Download PDF",
		subject: "Project configuration",
		success: "The configuration has arrived. We'll be in touch.",
		error: "Sending did not work. Your answers stay saved.",
		unavailable:
			"Sending is not set up right now. The PDF is still available."
	}
};

export const configuratorCopy: Record<Locale, ConfiguratorCopy> = { de, en };
