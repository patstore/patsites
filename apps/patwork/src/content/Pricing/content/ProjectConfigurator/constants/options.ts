import type { ConfiguratorData } from "../types";

export type ScaleId = "S" | "M" | "L" | "XL";

export type Choice = {
	id: string;
	size: number;
	secondarySize?: number;
};

export type FeatureGroup = {
	id: string;
	advanced?: boolean;
	features: Choice[];
};

export const GOALS: Choice[] = [
	{ id: "represent", size: 4, secondarySize: 2 },
	{ id: "inquiries", size: 6, secondarySize: 3 },
	{ id: "sell", size: 10, secondarySize: 5 },
	{ id: "appointments", size: 8, secondarySize: 4 },
	{ id: "portfolio", size: 5, secondarySize: 2 },
	{ id: "resources", size: 5, secondarySize: 2 },
	{ id: "community", size: 8, secondarySize: 4 },
	{ id: "platform", size: 12, secondarySize: 6 },
	{ id: "other", size: 3, secondarySize: 2 }
];

export const VISITOR_ACTIONS: Choice[] = [
	{ id: "contact", size: 3 },
	{ id: "quote", size: 4 },
	{ id: "book", size: 6 },
	{ id: "buy", size: 8 },
	{ id: "register", size: 7 },
	{ id: "download", size: 3 },
	{ id: "references", size: 2 },
	{ id: "newsletter", size: 3 },
	{ id: "articles", size: 2 },
	{ id: "content", size: 3 },
	{ id: "tool", size: 8 },
	{ id: "other", size: 2 }
];

export const CONTACT_METHODS: Choice[] = [
	{ id: "form", size: 3 },
	{ id: "chat", size: 5 },
	{ id: "phone", size: 2 },
	{ id: "email", size: 2 }
];

export const FEATURE_GROUPS: FeatureGroup[] = [
	{
		id: "ecommerce",
		features: [
			{ id: "shop", size: 8 },
			{ id: "product", size: 5 },
			{ id: "payment", size: 6 },
			{ id: "cart", size: 4 },
			{ id: "filters", size: 3 }
		]
	},
	{
		id: "portal",
		features: [
			{ id: "login", size: 6 },
			{ id: "profiles", size: 5 },
			{ id: "dashboard", size: 7 },
			{ id: "roles", size: 6 }
		]
	},
	{
		id: "events",
		features: [
			{ id: "eventList", size: 4 },
			{ id: "eventDetail", size: 3 },
			{ id: "eventSignup", size: 6 },
			{ id: "eventCalendar", size: 5 }
		]
	},
	{
		id: "booking",
		features: [
			{ id: "bookingCalendar", size: 7 },
			{ id: "availability", size: 5 },
			{ id: "confirmation", size: 3 },
			{ id: "resources", size: 5 }
		]
	},
	{
		id: "advanced",
		advanced: true,
		features: [
			{ id: "integrations", size: 8 },
			{ id: "api", size: 8 },
			{ id: "memberships", size: 7 },
			{ id: "search", size: 5 }
		]
	}
];

export const ADVANCED_FEATURE_IDS = new Set(
	FEATURE_GROUPS.find((group) => group.advanced)?.features.map(
		(feature) => feature.id
	) ?? []
);

const VISITOR_GROUPS: Record<string, readonly string[]> = {
	buy: ["ecommerce"],
	quote: ["ecommerce"],
	book: ["booking"],
	register: ["portal"],
	tool: ["portal", "advanced"]
};

export function suggestedGroupIds(
	data: Pick<ConfiguratorData, "visitorActions" | "advanced">
) {
	const ids = new Set<string>();
	for (const action of data.visitorActions) {
		for (const groupId of VISITOR_GROUPS[action] ?? []) ids.add(groupId);
	}
	if (data.advanced) ids.add("advanced");
	return FEATURE_GROUPS.map((group) => group.id).filter((id) => ids.has(id));
}

export function suggestedGroups(
	data: Pick<ConfiguratorData, "visitorActions" | "advanced">
) {
	const ids = new Set(suggestedGroupIds(data));
	return FEATURE_GROUPS.filter((group) => ids.has(group.id));
}

export function scaleFor(size: number): ScaleId | null {
	if (size <= 0) return null;
	if (size <= 16) return "S";
	if (size <= 32) return "M";
	if (size <= 50) return "L";
	return "XL";
}

export function choiceById(choices: readonly Choice[], id: string) {
	return choices.find((choice) => choice.id === id);
}

export function selectedChoices(choices: readonly Choice[], ids: string[]) {
	return choices.filter((choice) => ids.includes(choice.id));
}
