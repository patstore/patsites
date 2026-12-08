export type HeaderMartinaAnnouncementContent = {
	title: string;
	text: string;
	buttonText: string;
	internalLink?: string;
	externalLink?: string;
};

export const headerMartinaAnnouncements: HeaderMartinaAnnouncementContent[] = [
	{
		title: "Vorschau Koloproktologen Kongress 2027",
		text: "Erfahren Sie mehr über die Themenschwerpunkte.",
		buttonText: "zur Programmvorschau",
		internalLink: "/aktivitaeten/kongress#preview"
	},
	{
		title: "Next Generation",
		text: "Die Nachwuchsinitiative der DGK und des BCD",
		buttonText: "Flyer herunterladen",
		externalLink: "/Flyer_Next_Generation_DGK2027.pdf"
	}
];
