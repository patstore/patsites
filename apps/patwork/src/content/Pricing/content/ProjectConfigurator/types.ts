export const STEPS = [1, 2, 3, 4, 5, 6] as const;

export type StepIndex = (typeof STEPS)[number];

export const MATERIAL_KEYS = ["images", "texts", "logo", "brand"] as const;

export type MaterialKey = (typeof MATERIAL_KEYS)[number];

export type MaterialStatus = "" | "provided" | "needed";

export type ProjectKind = "" | "new" | "relaunch";

export type ConfiguratorData = {
	started: boolean;
	step: StepIndex;
	title: string;
	description: string;
	projectKind: ProjectKind;
	existingUrl: string;
	mainGoal: string;
	mainGoalOther: string;
	secondaryGoals: string[];
	goals: string[];
	visitorActions: string[];
	visitorActionOther: string;
	contactMethods: string[];
	advanced: boolean;
	features: string[];
	doneGroups: string[];
	name: string;
	email: string;
	phone: string;
	materials: Record<MaterialKey, MaterialStatus>;
	materialNote: string;
	featureNote: string;
};

export type ExtractedBusiness = {
	businessType: string;
	location: string;
	employees: string;
	audience: string;
	businessModel: string;
};

export const EMPTY_EXTRACTION: ExtractedBusiness = {
	businessType: "",
	location: "",
	employees: "",
	audience: "",
	businessModel: ""
};
