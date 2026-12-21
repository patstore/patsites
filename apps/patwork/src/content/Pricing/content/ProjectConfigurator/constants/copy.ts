import type { Locale } from "@/i18n/locale";
import type { MaterialKey, StepIndex } from "../types";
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
	title: "Projektkonfigurator",
	intro: "Trage rechts Daten über dein Projekt ein und starte den Konfigurator.",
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
	advanced: "Ich brauche erweiterte Funktionen",
	advancedLead: "Damit kommt eine weitere Auswahl dazu.",
	done: "Fertig",
	groupLead: "Aktiviere die Bausteine und schließe den Bereich mit Fertig.",
	missingFeature: "Fehlt eine Funktion? Beschreibe hier, was du brauchst:",
	requestNote: "Diese Angaben dienen der Anfrage.",
	startButton: "Konfigurator starten",
	restart: "Neu starten",
	planner: "Projektplaner",
	printPdf: "Print PDF",
	descriptions: {
		goals: {
			represent: "Ein klarer Auftritt für das Unternehmen.",
			inquiries: "Besucher können eine Anfrage stellen.",
			sell: "Produkte oder Leistungen direkt anbieten.",
			appointments: "Termine online vereinbaren.",
			portfolio: "Arbeiten und Referenzen zeigen.",
			resources: "Wissen und Unterlagen bereitstellen.",
			community: "Menschen verbinden und austauschen.",
			platform: "Ein eigener Dienst im Browser.",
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
			shop: "Der Einstieg in den Verkauf.",
			product: "Eine Seite je Produkt.",
			payment: "Bezahlen direkt auf der Website.",
			cart: "Produkte vor dem Kauf sammeln.",
			filters: "Angebote nach Eigenschaften finden.",
			login: "Zugang mit einem Konto.",
			profiles: "Eigene Angaben der Nutzer.",
			dashboard: "Eine Übersicht nach dem Login.",
			roles: "Unterschiedliche Rechte.",
			eventList: "Alle Termine auf einen Blick.",
			eventDetail: "Eine Seite je Veranstaltung.",
			eventSignup: "Anmeldung zu einem Termin.",
			eventCalendar: "Termine im Kalender.",
			bookingCalendar: "Freie Zeiten zum Buchen.",
			availability: "Zeigen, was noch frei ist.",
			confirmation: "Eine Buchung bestätigen.",
			resources: "Raum, Person oder Gerät wählen.",
			integrations: "Anbindung an andere Dienste.",
			api: "Daten mit anderen Systemen tauschen.",
			memberships: "Zugang über eine Mitgliedschaft.",
			search: "Inhalte gezielt finden."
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
			lead: "Öffne die passenden Bereiche, wähle die Bausteine und bestätige jeden Bereich mit Fertig."
		},
		5: {
			title: "Kontakt",
			lead: "Wie erreichen wir dich, und welches Material für die Website liegt schon vor?"
		},
		6: {
			title: "Überblick",
			lead: "Alle gesammelten Angaben. Von hier aus kannst du die Konfiguration senden oder als PDF sichern."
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
		represent: "Das Geschäft professionell repräsentieren",
		inquiries: "Anfragen erzeugen",
		sell: "Produkte oder Dienstleistungen verkaufen",
		appointments: "Termine buchen",
		portfolio: "Projekte oder Arbeiten präsentieren",
		resources: "Informationen und Ressourcen bereitstellen",
		community: "Eine Gemeinschaft aufbauen",
		platform: "Eine Online-Plattform oder einen Service bereitstellen",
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
		shop: "Shop",
		product: "Produktseiten",
		payment: "Online-Zahlung",
		cart: "Warenkorb",
		filters: "Produktfilter",
		login: "Anmeldung",
		profiles: "Profile",
		dashboard: "Übersicht",
		roles: "Rollen und Rechte",
		eventList: "Veranstaltungsliste",
		eventDetail: "Veranstaltungsseite",
		eventSignup: "Anmeldung zu Veranstaltungen",
		eventCalendar: "Kalender",
		bookingCalendar: "Buchungskalender",
		availability: "Verfügbarkeit",
		confirmation: "Bestätigung",
		resources: "Auswahl von Ressourcen",
		integrations: "Externe Anbindungen",
		api: "Schnittstelle",
		memberships: "Mitgliedschaften",
		search: "Suche"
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
	submit: {
		send: "Anfrage senden",
		sending: "Sendet",
		download: "PDF herunterladen",
		subject: "Projektkonfiguration",
		success: "Die Konfiguration ist angekommen. Wir melden uns.",
		error: "Das Senden hat nicht geklappt. Die Angaben bleiben gespeichert.",
		unavailable:
			"Das Senden ist gerade nicht eingerichtet. Die PDF bleibt verfügbar."
	}
};

const en: ConfiguratorCopy = {
	title: "Project configurator",
	intro: "The configurator records what the website needs to carry. Goals, interactions, and features add up to a size, the basis for the next conversation.",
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
	advanced: "I need advanced functionality",
	advancedLead: "This adds another set of choices.",
	done: "Done",
	groupLead: "Turn the parts on, then press Done for that group.",
	missingFeature: "Missing a feature? Describe what you need here:",
	requestNote: "These details are for the inquiry.",
	startButton: "Start configurator",
	restart: "Restart",
	planner: "Project Planner",
	printPdf: "Print PDF",
	descriptions: {
		goals: {
			represent: "A clear presence for the business.",
			inquiries: "Visitors can send a request.",
			sell: "Offer products or services directly.",
			appointments: "Arrange a time online.",
			portfolio: "Show work and references.",
			resources: "Publish knowledge and documents.",
			community: "Bring people together.",
			platform: "A service that runs in the browser.",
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
			shop: "The entrance to selling.",
			product: "A page for each product.",
			payment: "Pay on the website.",
			cart: "Collect products before buying.",
			filters: "Find offers by their traits.",
			login: "Access with an account.",
			profiles: "Details kept by each user.",
			dashboard: "An overview after login.",
			roles: "Different permissions.",
			eventList: "All dates in one place.",
			eventDetail: "A page for each event.",
			eventSignup: "Register for a date.",
			eventCalendar: "Dates in a calendar.",
			bookingCalendar: "Open times to book.",
			availability: "Show what is still free.",
			confirmation: "Confirm a booking.",
			resources: "Choose a room, person, or tool.",
			integrations: "Connect other services.",
			api: "Exchange data with other systems.",
			memberships: "Access through a membership.",
			search: "Find content on purpose."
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
			lead: "Open the groups that apply, select the parts, and confirm each group with Done."
		},
		5: {
			title: "Contact",
			lead: "How can we reach you, and which material for the website already exists?"
		},
		6: {
			title: "Overview",
			lead: "Everything collected. From here you can send the configuration or save it as a PDF."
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
		represent: "Represent the business professionally",
		inquiries: "Generate inquiries",
		sell: "Sell products or services",
		appointments: "Book appointments",
		portfolio: "Present projects or work",
		resources: "Provide information and resources",
		community: "Build a community",
		platform: "Provide an online platform or service",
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
		shop: "Shop",
		product: "Product pages",
		payment: "Online payment",
		cart: "Cart",
		filters: "Product filters",
		login: "Login",
		profiles: "Profiles",
		dashboard: "Dashboard",
		roles: "Roles and permissions",
		eventList: "Event list",
		eventDetail: "Event page",
		eventSignup: "Event registration",
		eventCalendar: "Calendar",
		bookingCalendar: "Booking calendar",
		availability: "Availability",
		confirmation: "Confirmation",
		resources: "Choice of resources",
		integrations: "External integrations",
		api: "API",
		memberships: "Memberships",
		search: "Search"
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
