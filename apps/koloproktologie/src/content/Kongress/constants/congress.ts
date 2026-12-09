export type CongressStepId = 1 | 2 | 3 | 4;

export type CongressStep = {
	id: CongressStepId;
	label: string;
};

export const congressSteps: CongressStep[] = [
	{ id: 1, label: "Kongressankündigung" },
	{ id: 2, label: "Call for Abstracts" },
	{ id: 3, label: "Programmvorschau" },
	{ id: 4, label: "Kongressrückblick / Videos" }
];

/** Static fallbacks, used when the CMS event is missing or incomplete. */
export const congressFallback = {
	title: "53. Deutscher Koloproktologen-Kongress 2027",
	start: "2027-03-11T09:00",
	end: "2027-03-13T16:00",
	venue: "Kongress am Park",
	city: "Augsburg",
	link: "https://www.koloproktologen-kongress.de"
};

/**
 * Phase boundaries. The first phase (announcement) lasts until the call for
 * abstracts opens, the last phase starts once the congress is over.
 */
export const CALL_FOR_ABSTRACTS_START = "2026-04-01T00:00:00";
export const ABSTRACT_DEADLINE = "2026-10-25T23:59:59";
export const ABSTRACT_DEADLINE_LABEL = "25.10.2026";
export const ABSTRACT_SUBMISSION_URL =
	"https://www.koloproktologen-kongress.de/abstracteinreichung.php?fksart=0";
export const CONGRESS_PROGRAM_URL =
	"https://www.koloproktologen-kongress.de/content.php?flDay=false";
