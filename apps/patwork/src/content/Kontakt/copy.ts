import type { Locale } from "@/i18n/locale";

export const kontaktCopy = {
	de: {
		title: "Kontakt",
		intro: "Schreibe deine Fragen, Ideen oder Vorstellungen.",
		addressLabel: "Adresse",
		emailLabel: "E-Mail",
		phoneLabel: "Telefon",
		address: ["Bergmannsweg 5", "79111 Freiburg", "Deutschland"],
		email: "info@patwork.net",
		phone: "+49 151 64716453",
		phoneHref: "tel:+4915164716453",
		formIntroText:
			"Schreibe uns eine Nachricht mit Namen, Email und dem Vorhaben. Wir freuen uns so schnell wie möglich zu antworten.",
		text: "Text",
		textPlaceholder: "Deine Nachricht ...",
		emailPlaceholder: "name@email.de",
		phonePlaceholder: "+49 151 …",
		optional: "optional",
		privacyLead: "Ich habe die ",
		privacyLink: "Datenschutzerklärung",
		privacyTail: " gelesen und bin einverstanden.",
		submit: "Senden",
		sending: "Sendet…",
		sent: "Nachricht gesendet.",
		errorText: "Bitte schreibe eine Nachricht.",
		errorEmail: "Bitte gib eine gültige E-Mail-Adresse an.",
		errorPrivacy: "Bitte bestätige die Datenschutzerklärung.",
		errorSend: "Die Nachricht konnte nicht gesendet werden.",
		subject: "Kontakt"
	},
	en: {
		title: "Contact",
		intro: "Write your questions, ideas, or plans.",
		addressLabel: "Address",
		emailLabel: "E-Mail",
		phoneLabel: "Phone",
		address: ["Bergmannsweg 5", "79111 Freiburg", "Germany"],
		email: "info@patwork.net",
		phone: "+49 151 64716453",
		phoneHref: "tel:+4915164716453",
		formIntroText:
			"Write us a message with your name, email, and what you have in mind. We look forward to replying as soon as we can.",
		text: "Text",
		textPlaceholder: "Your message ...",
		emailPlaceholder: "name@email.com",
		phonePlaceholder: "+49 151 …",
		optional: "optional",
		privacyLead: "I have read and accept the ",
		privacyLink: "privacy policy",
		privacyTail: ".",
		submit: "Send",
		sending: "Sending…",
		sent: "Message sent.",
		errorText: "Please write a message.",
		errorEmail: "Please enter a valid email address.",
		errorPrivacy: "Please accept the privacy policy.",
		errorSend: "The message could not be sent.",
		subject: "Contact"
	}
} as const satisfies Record<
	Locale,
	{
		title: string;
		intro: string;
		addressLabel: string;
		emailLabel: string;
		phoneLabel: string;
		address: readonly string[];
		email: string;
		phone: string;
		phoneHref: string;
		formIntroText: string;
		text: string;
		textPlaceholder: string;
		emailPlaceholder: string;
		phonePlaceholder: string;
		optional: string;
		privacyLead: string;
		privacyLink: string;
		privacyTail: string;
		submit: string;
		sending: string;
		sent: string;
		errorText: string;
		errorEmail: string;
		errorPrivacy: string;
		errorSend: string;
		subject: string;
	}
>;
