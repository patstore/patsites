import type { ConfiguratorData } from "../types";

export type ScaleId = "S" | "M" | "L" | "XL";

export type Choice = {
	id: string;
	size?: number;
};

export type FunctionTrigger = {
	goals?: readonly string[];
	actions?: readonly string[];
};

export type SiteFunction = {
	id: string;
	triggers: FunctionTrigger;
};

export const GOALS: Choice[] = [
	{ id: "represent" },
	{ id: "inquiries" },
	{ id: "sell" },
	{ id: "events" },
	{ id: "portfolio" },
	{ id: "resources" },
	{ id: "platform" },
	{ id: "multilingual" },
	{ id: "other" }
];

export const VISITOR_ACTIONS: Choice[] = [
	{ id: "contact" },
	{ id: "quote" },
	{ id: "book" },
	{ id: "buy" },
	{ id: "register" },
	{ id: "download" },
	{ id: "references" },
	{ id: "newsletter" },
	{ id: "articles" },
	{ id: "content" },
	{ id: "tool" },
	{ id: "other" }
];

export const FUNCTIONS: SiteFunction[] = [
	{ id: "eventPage", triggers: { goals: ["events"], actions: ["book"] } },
	{
		id: "portal",
		triggers: { goals: ["platform"], actions: ["register"] }
	},
	{ id: "booking", triggers: { goals: ["events"], actions: ["book"] } },
	{ id: "ecommerce", triggers: { goals: ["sell"], actions: ["buy"] } },
	{
		id: "blog",
		triggers: {
			goals: ["portfolio", "resources", "inquiries"],
			actions: ["references", "articles", "content"]
		}
	},
	{
		id: "projects",
		triggers: {
			goals: ["portfolio", "inquiries"],
			actions: ["references", "content"]
		}
	},
	{
		id: "newsletter",
		triggers: {
			goals: ["sell", "events", "resources", "platform"],
			actions: ["buy", "register", "newsletter"]
		}
	},
	{ id: "search", triggers: { actions: ["content"] } },
	{
		id: "calendar",
		triggers: { goals: ["resources"], actions: ["content"] }
	},
	{
		id: "groups",
		triggers: { goals: ["portfolio"], actions: ["content"] }
	},
	{ id: "integrations", triggers: { actions: ["other"] } },
	{ id: "multilingual", triggers: { goals: ["multilingual"] } }
];

export function isFunctionSuggested(
	siteFunction: SiteFunction,
	data: Pick<ConfiguratorData, "goals" | "visitorActions">
) {
	const goalHit = siteFunction.triggers.goals?.some((id) =>
		data.goals.includes(id)
	);
	const actionHit = siteFunction.triggers.actions?.some((id) =>
		data.visitorActions.includes(id)
	);
	return Boolean(goalHit || actionHit);
}

export function suggestedFunctions(
	data: Pick<ConfiguratorData, "goals" | "visitorActions">
) {
	return FUNCTIONS.filter((siteFunction) =>
		isFunctionSuggested(siteFunction, data)
	);
}

export function unusedFunctions(
	data: Pick<ConfiguratorData, "goals" | "visitorActions">
) {
	return FUNCTIONS.filter(
		(siteFunction) => !isFunctionSuggested(siteFunction, data)
	);
}

export function offeredFunctionIds(
	data: Pick<ConfiguratorData, "goals" | "visitorActions" | "advanced">
) {
	const suggested = suggestedFunctions(data).map((item) => item.id);
	if (!data.advanced) return suggested;
	return FUNCTIONS.map((item) => item.id);
}

export function normalizeFeatures(
	ids: string[],
	data: Pick<ConfiguratorData, "goals" | "visitorActions" | "advanced">
) {
	const offered = new Set(offeredFunctionIds(data));
	const known = new Set(FUNCTIONS.map((item) => item.id));
	return ids.filter((id) => known.has(id) && offered.has(id));
}

export function selectedChoices(choices: readonly Choice[], ids: string[]) {
	return choices.filter((choice) => ids.includes(choice.id));
}

export function scaleFor(size: number): ScaleId | null {
	if (size <= 0) return null;
	if (size <= 16) return "S";
	if (size <= 32) return "M";
	if (size <= 50) return "L";
	return "XL";
}
