import axiosclient from "@/content/Kontakt/axios/axios";
import { env } from "@/env";
import type { ProjectBrief } from "./functions/brief";
import { briefToLines } from "./functions/brief";
import type { ConfiguratorCopy } from "./constants/copy";
import { FUNCTIONS, GOALS, VISITOR_ACTIONS } from "./constants/options";
import {
	MATERIAL_KEYS,
	type ConfiguratorData,
	type ExtractedBusiness
} from "./types";

const FORM_REFERENCE_ID = "GGy692uFMe";

export type SubmitResult =
	{ ok: true } | { ok: false; reason: "unavailable" | "error" };

function joinLabels(map: Record<string, string>, ids: string[]) {
	return ids
		.map((id) => map[id] ?? id)
		.filter(Boolean)
		.join(", ");
}

function formatEmployees(value: string, copy: ConfiguratorCopy) {
	if (!value) return "";
	if (/^\d+$/.test(value)) return `${value} ${copy.info.employees}`;
	return value;
}

function addField(data: Record<string, string>, name: string, value: string) {
	const trimmed = value.trim();
	if (!trimmed) return;
	data[name] = trimmed;
}

function configurationData(
	snapshot: ConfiguratorData,
	extracted: ExtractedBusiness,
	brief: ProjectBrief,
	copy: ConfiguratorCopy
) {
	const data: Record<string, string> = {};

	addField(data, "title", snapshot.title);
	addField(data, "description", snapshot.description);
	addField(data, "businessType", extracted.businessType);
	addField(data, "location", extracted.location);
	addField(data, "employees", formatEmployees(extracted.employees, copy));
	addField(data, "audience", extracted.audience);
	addField(data, "businessModel", extracted.businessModel);
	if (snapshot.projectKind) {
		addField(data, "projectKind", copy.projectKinds[snapshot.projectKind]);
	}
	addField(data, "existingUrl", snapshot.existingUrl);
	addField(
		data,
		"goals",
		joinLabels(
			copy.goals,
			GOALS.filter((goal) => snapshot.goals.includes(goal.id)).map(
				(goal) => goal.id
			)
		)
	);
	addField(data, "mainGoalOther", snapshot.mainGoalOther);
	addField(
		data,
		"visitorActions",
		joinLabels(
			copy.actions,
			VISITOR_ACTIONS.filter((action) =>
				snapshot.visitorActions.includes(action.id)
			).map((action) => action.id)
		)
	);
	addField(data, "visitorActionOther", snapshot.visitorActionOther);
	addField(
		data,
		"features",
		joinLabels(
			copy.features,
			FUNCTIONS.filter((item) => snapshot.features.includes(item.id)).map(
				(item) => item.id
			)
		)
	);
	addField(data, "featureNote", snapshot.featureNote);
	addField(data, "name", snapshot.name);
	addField(data, "email", snapshot.email);
	addField(data, "phone", snapshot.phone);
	for (const key of MATERIAL_KEYS) {
		const status = snapshot.materials[key];
		if (status !== "provided" && status !== "needed") continue;
		addField(data, key, copy.materialStatus[status]);
	}
	addField(data, "materialNote", snapshot.materialNote);
	addField(data, "message", briefToLines(brief, copy).join("\n").slice(0, 8000));

	data.subject = copy.submit.subject;
	data.source = "project-configurator";

	return data;
}

export async function submitConfiguration(input: {
	brief: ProjectBrief;
	copy: ConfiguratorCopy;
	honeypot: string;
	snapshot: ConfiguratorData;
	extracted: ExtractedBusiness;
}): Promise<SubmitResult> {
	if (input.honeypot.trim()) return { ok: true };

	if (!env.patstore.apiUrl || !env.patstore.appId || !env.patstore.restKey) {
		return { ok: false, reason: "unavailable" };
	}

	const data = configurationData(
		input.snapshot,
		input.extracted,
		input.brief,
		input.copy
	);

	try {
		await axiosclient().post("/classes/Item", {
			type: "form",
			reference_id: FORM_REFERENCE_ID,
			data
		});
		return { ok: true };
	} catch {
		return { ok: false, reason: "error" };
	}
}
