import { create } from "zustand";
import {
	createJSONStorage,
	persist,
	type StateStorage
} from "zustand/middleware";
import {
	normalizeFeatures,
	suggestedFunctions
} from "./constants/options";
import {
	STEPS,
	type ConfiguratorData,
	type MaterialKey,
	type MaterialStatus,
	type ProjectKind,
	type StepIndex
} from "./types";

export const CONFIGURATOR_COOKIE = "patwork-project-configurator";

const COOKIE_LIMIT = 3800;
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

export const initialData: ConfiguratorData = {
	started: false,
	step: 1,
	title: "",
	description: "",
	projectKind: "",
	existingUrl: "",
	mainGoal: "",
	mainGoalOther: "",
	secondaryGoals: [],
	goals: [],
	visitorActions: [],
	visitorActionOther: "",
	contactMethods: [],
	advanced: false,
	features: [],
	doneGroups: [],
	name: "",
	email: "",
	phone: "",
	materials: {
		images: "",
		texts: "",
		logo: "",
		brand: ""
	},
	materialNote: "",
	featureNote: ""
};

type ConfiguratorStore = ConfiguratorData & {
	setStarted: (started: boolean) => void;
	setStep: (step: StepIndex) => void;
	setTitle: (title: string) => void;
	setDescription: (description: string) => void;
	setProjectKind: (projectKind: ProjectKind) => void;
	setExistingUrl: (existingUrl: string) => void;
	setMainGoal: (mainGoal: string) => void;
	setMainGoalOther: (mainGoalOther: string) => void;
	toggleSecondaryGoal: (id: string) => void;
	toggleGoal: (id: string) => void;
	toggleVisitorAction: (id: string) => void;
	setVisitorActionOther: (visitorActionOther: string) => void;
	toggleContactMethod: (id: string) => void;
	setAdvanced: (advanced: boolean) => void;
	toggleFeature: (id: string) => void;
	setName: (name: string) => void;
	setEmail: (email: string) => void;
	setPhone: (phone: string) => void;
	setMaterial: (key: MaterialKey, status: MaterialStatus) => void;
	setMaterialNote: (materialNote: string) => void;
	setFeatureNote: (featureNote: string) => void;
	reset: () => void;
};

function freshData(): ConfiguratorData {
	return {
		...initialData,
		secondaryGoals: [],
		goals: [],
		visitorActions: [],
		contactMethods: [],
		features: [],
		doneGroups: [],
		materials: { ...initialData.materials }
	};
}

function toggle(list: string[], id: string) {
	return list.includes(id)
		? list.filter((item) => item !== id)
		: [...list, id];
}

function asText(value: unknown, max: number) {
	return typeof value === "string" ? value.slice(0, max) : "";
}

function asIds(value: unknown) {
	if (!Array.isArray(value)) return [];
	return value
		.filter((item): item is string => typeof item === "string")
		.slice(0, 40);
}

function asStatus(value: unknown): MaterialStatus {
	return value === "provided" || value === "needed" ? value : "";
}

function clampStep(value: unknown): StepIndex {
	return STEPS.includes(value as StepIndex) ? (value as StepIndex) : 1;
}

function goalSelection(data: Partial<ConfiguratorData>) {
	const selected = asIds(data.goals);
	if (selected.length > 0) return selected;
	const legacy = [
		typeof data.mainGoal === "string" ? data.mainGoal : "",
		...asIds(data.secondaryGoals)
	].filter(Boolean);
	return [...new Set(legacy)];
}

function sanitize(
	input: Partial<ConfiguratorData> | undefined
): ConfiguratorData {
	const data = input ?? {};
	const materials = data.materials ?? initialData.materials;
	return {
		started: Boolean(data.started),
		step: clampStep(data.step),
		title: asText(data.title, 120),
		description: asText(data.description, 1500),
		projectKind:
			data.projectKind === "new" || data.projectKind === "relaunch"
				? data.projectKind
				: "",
		existingUrl: asText(data.existingUrl, 200),
		mainGoal: asText(data.mainGoal, 40),
		mainGoalOther: asText(data.mainGoalOther, 160),
		secondaryGoals: asIds(data.secondaryGoals),
		goals: goalSelection(data),
		visitorActions: asIds(data.visitorActions),
		visitorActionOther: asText(data.visitorActionOther, 160),
		contactMethods: asIds(data.contactMethods),
		advanced: Boolean(data.advanced),
		features: normalizeFeatures(asIds(data.features), {
			goals: goalSelection(data),
			visitorActions: asIds(data.visitorActions),
			advanced: Boolean(data.advanced)
		}),
		doneGroups: asIds(data.doneGroups),
		name: asText(data.name, 120),
		email: asText(data.email, 160),
		phone: asText(data.phone, 40),
		materials: {
			images: asStatus(materials.images),
			texts: asStatus(materials.texts),
			logo: asStatus(materials.logo),
			brand: asStatus(materials.brand)
		},
		materialNote: asText(data.materialNote, 600),
		featureNote: asText(data.featureNote, 600)
	};
}

function readCookie(name: string) {
	if (typeof document === "undefined") return null;
	const prefix = `${name}=`;
	const row = document.cookie
		.split("; ")
		.find((part) => part.startsWith(prefix));
	if (!row) return null;
	try {
		return decodeURIComponent(row.slice(prefix.length));
	} catch {
		return null;
	}
}

function fitCookieValue(value: string) {
	let payload = value;
	for (let attempt = 0; attempt < 6; attempt += 1) {
		if (encodeURIComponent(payload).length <= COOKIE_LIMIT) return payload;
		try {
			const parsed = JSON.parse(payload) as {
				state?: { description?: string };
			};
			const description = parsed.state?.description;
			if (!description) break;
			parsed.state = {
				...parsed.state,
				description: description.slice(
					0,
					Math.floor(description.length * 0.7)
				)
			};
			payload = JSON.stringify(parsed);
		} catch {
			break;
		}
	}
	return payload;
}

const cookieStorage: StateStorage = {
	getItem: (name) => readCookie(name),
	setItem: (name, value) => {
		if (typeof document === "undefined") return;
		const payload = fitCookieValue(value);
		document.cookie = `${name}=${encodeURIComponent(payload)}; Path=/; Max-Age=${MAX_AGE_SECONDS}; SameSite=Lax`;
	},
	removeItem: (name) => {
		if (typeof document === "undefined") return;
		document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
	}
};

function dataFromState(state: ConfiguratorStore): ConfiguratorData {
	return {
		started: state.started,
		step: state.step,
		title: state.title,
		description: state.description,
		projectKind: state.projectKind,
		existingUrl: state.existingUrl,
		mainGoal: state.mainGoal,
		mainGoalOther: state.mainGoalOther,
		secondaryGoals: state.secondaryGoals,
		goals: state.goals,
		visitorActions: state.visitorActions,
		visitorActionOther: state.visitorActionOther,
		contactMethods: state.contactMethods,
		advanced: state.advanced,
		features: state.features,
		doneGroups: state.doneGroups,
		name: state.name,
		email: state.email,
		phone: state.phone,
		materials: state.materials,
		materialNote: state.materialNote,
		featureNote: state.featureNote
	};
}

export const useConfiguratorStore = create<ConfiguratorStore>()(
	persist(
		(set) => ({
			...initialData,
			setStarted: (started) => set({ started }),
			setStep: (step) => set({ step }),
			setTitle: (title) => set({ title }),
			setDescription: (description) => set({ description }),
			setProjectKind: (projectKind) => set({ projectKind }),
			setExistingUrl: (existingUrl) => set({ existingUrl }),
			setMainGoal: (mainGoal) =>
				set((state) => ({
					mainGoal,
					secondaryGoals: state.secondaryGoals.filter(
						(id) => id !== mainGoal
					)
				})),
			setMainGoalOther: (mainGoalOther) => set({ mainGoalOther }),
			toggleSecondaryGoal: (id) =>
				set((state) => ({
					secondaryGoals:
						id === state.mainGoal
							? state.secondaryGoals
							: toggle(state.secondaryGoals, id)
				})),
			toggleGoal: (id) =>
				set((state) => {
					const goals = toggle(state.goals, id);
					return {
						goals,
						features: normalizeFeatures(state.features, {
							goals,
							visitorActions: state.visitorActions,
							advanced: state.advanced
						})
					};
				}),
			toggleVisitorAction: (id) =>
				set((state) => {
					const visitorActions = toggle(state.visitorActions, id);
					return {
						visitorActions,
						features: normalizeFeatures(state.features, {
							goals: state.goals,
							visitorActions,
							advanced: state.advanced
						})
					};
				}),
			setVisitorActionOther: (visitorActionOther) =>
				set({ visitorActionOther }),
			toggleContactMethod: (id) =>
				set((state) => ({
					contactMethods: toggle(state.contactMethods, id)
				})),
			setAdvanced: (advanced) =>
				set((state) => {
					if (advanced) return { advanced: true };
					const offeredIds = new Set(
						suggestedFunctions(state).map((item) => item.id)
					);
					return {
						advanced: false,
						features: state.features.filter((id) =>
							offeredIds.has(id)
						)
					};
				}),
			toggleFeature: (id) =>
				set((state) => ({
					features: toggle(state.features, id)
				})),
			setName: (name) => set({ name }),
			setEmail: (email) => set({ email }),
			setPhone: (phone) => set({ phone }),
			setMaterial: (key, status) =>
				set((state) => ({
					materials: { ...state.materials, [key]: status }
				})),
			setMaterialNote: (materialNote) => set({ materialNote }),
			setFeatureNote: (featureNote) => set({ featureNote }),
			reset: () => set(freshData())
		}),
		{
			name: CONFIGURATOR_COOKIE,
			storage: createJSONStorage(() => cookieStorage),
			partialize: (state) => dataFromState(state),
			merge: (persisted, current) => ({
				...current,
				...sanitize(persisted as Partial<ConfiguratorData> | undefined)
			})
		}
	)
);

export function configuratorData(state: ConfiguratorStore): ConfiguratorData {
	return dataFromState(state);
}

export function hasConfiguratorData(data: ConfiguratorData) {
	return JSON.stringify(data) !== JSON.stringify(initialData);
}
