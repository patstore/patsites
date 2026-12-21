import type { ConfiguratorCopy } from "../constants/copy";
import {
	CONTACT_METHODS,
	GOALS,
	VISITOR_ACTIONS,
	scaleFor,
	selectedChoices,
	suggestedGroups,
	type ScaleId
} from "../constants/options";
import type { ConfiguratorData, ExtractedBusiness } from "../types";
import { isWebAddress } from "./validate";

export type BriefRow = {
	label: string;
	value: string;
	size?: number;
};

export type BriefSection = {
	id: string;
	title: string;
	note?: string;
	paragraphs: string[];
	rows: BriefRow[];
	groups?: { title: string; rows: BriefRow[] }[];
};

export type BriefBullet = {
	id: string;
	text: string;
};

export type ProjectBrief = {
	bullets: BriefBullet[];
	sections: BriefSection[];
	totalSize: number;
	scale: ScaleId | null;
	scaleLabel: string;
};

function labelOf(map: Record<string, string>, id: string) {
	return map[id] ?? id;
}

function joinLabels(map: Record<string, string>, ids: string[]) {
	return ids.map((id) => labelOf(map, id)).join(", ");
}

function pushRow(
	rows: BriefRow[],
	label: string,
	value: string,
	size?: number
) {
	const trimmed = value.trim();
	if (!trimmed) return;
	rows.push({ label, value: trimmed, size });
}

function pushBullet(bullets: BriefBullet[], id: string, text: string) {
	const trimmed = text.trim();
	if (!trimmed) return;
	bullets.push({ id, text: trimmed });
}

function displayUrl(value: string) {
	const trimmed = value.trim();
	if (!trimmed || !isWebAddress(trimmed)) return trimmed;
	try {
		const withProtocol = /^https?:\/\//i.test(trimmed)
			? trimmed
			: `https://${trimmed}`;
		return new URL(withProtocol).hostname.replace(/^www\./, "");
	} catch {
		return trimmed;
	}
}

function formatEmployees(value: string, copy: ConfiguratorCopy) {
	if (!value) return "";
	if (/^\d+$/.test(value)) return `${value} ${copy.info.employees}`;
	return value;
}

export function buildBrief(
	data: ConfiguratorData,
	extracted: ExtractedBusiness,
	copy: ConfiguratorCopy
): ProjectBrief {
	const bullets: BriefBullet[] = [];
	const sections: BriefSection[] = [];
	const breakdown: BriefRow[] = [];

	const projectRows: BriefRow[] = [];
	pushRow(projectRows, copy.fields.title, data.title);
	pushRow(projectRows, copy.info.businessType, extracted.businessType);
	pushRow(projectRows, copy.info.location, extracted.location);
	pushRow(
		projectRows,
		copy.info.employees,
		formatEmployees(extracted.employees, copy)
	);
	pushRow(projectRows, copy.info.audience, extracted.audience);
	pushRow(projectRows, copy.info.businessModel, extracted.businessModel);
	if (data.projectKind) {
		pushRow(
			projectRows,
			copy.info.projectKind,
			copy.projectKinds[data.projectKind]
		);
	}
	pushRow(projectRows, copy.info.url, data.existingUrl.trim());

	sections.push({
		id: "project",
		title: copy.sections.project,
		paragraphs: data.description.trim() ? [data.description.trim()] : [],
		rows: projectRows
	});

	pushBullet(bullets, "title", data.title);
	pushBullet(bullets, "businessType", extracted.businessType);
	pushBullet(bullets, "location", extracted.location);
	pushBullet(
		bullets,
		"employees",
		formatEmployees(extracted.employees, copy)
	);
	pushBullet(bullets, "audience", extracted.audience);
	pushBullet(bullets, "businessModel", extracted.businessModel);
	if (data.projectKind) {
		pushBullet(bullets, "projectKind", copy.projectKinds[data.projectKind]);
	}
	pushBullet(bullets, "url", displayUrl(data.existingUrl));

	const goalRows: BriefRow[] = [];
	const selectedGoals = selectedChoices(GOALS, data.goals);
	for (const goal of selectedGoals) {
		const goalLabel = labelOf(copy.goals, goal.id);
		pushRow(goalRows, copy.sections.goals, goalLabel, goal.size);
		breakdown.push({
			label: goalLabel,
			value: goalLabel,
			size: goal.size
		});
	}
	if (data.goals.includes("other")) {
		pushRow(goalRows, copy.info.other, data.mainGoalOther);
	}
	if (selectedGoals.length > 0) {
		pushBullet(
			bullets,
			"goals",
			joinLabels(
				copy.goals,
				selectedGoals.map((goal) => goal.id)
			)
		);
	}
	if (goalRows.length > 0) {
		sections.push({
			id: "goals",
			title: copy.sections.goals,
			paragraphs: [],
			rows: goalRows
		});
	}

	const interactionRows: BriefRow[] = [];
	const actions = selectedChoices(VISITOR_ACTIONS, data.visitorActions);
	for (const action of actions) {
		const actionLabel = labelOf(copy.actions, action.id);
		pushRow(interactionRows, copy.info.actions, actionLabel, action.size);
		breakdown.push({
			label: actionLabel,
			value: actionLabel,
			size: action.size
		});
	}
	if (data.visitorActions.includes("other")) {
		pushRow(interactionRows, copy.info.other, data.visitorActionOther);
	}
	const methods = selectedChoices(CONTACT_METHODS, data.contactMethods);
	for (const method of methods) {
		const methodLabel = labelOf(copy.contacts, method.id);
		pushRow(
			interactionRows,
			copy.info.contactMethods,
			methodLabel,
			method.size
		);
		breakdown.push({
			label: methodLabel,
			value: methodLabel,
			size: method.size
		});
	}
	if (actions.length > 0) {
		pushBullet(
			bullets,
			"actions",
			joinLabels(
				copy.actions,
				actions.map((action) => action.id)
			)
		);
	}
	if (methods.length > 0) {
		pushBullet(
			bullets,
			"contacts",
			joinLabels(
				copy.contacts,
				methods.map((method) => method.id)
			)
		);
	}
	if (interactionRows.length > 0) {
		sections.push({
			id: "interaction",
			title: copy.sections.interaction,
			paragraphs: [],
			rows: interactionRows
		});
	}

	const featureRows: BriefRow[] = [];
	const featureLabels: string[] = [];
	const featureGroups: { title: string; rows: BriefRow[] }[] = [];
	for (const group of suggestedGroups(data)) {
		const groupLabel = labelOf(copy.groups, group.id);
		const rows: BriefRow[] = [];
		for (const feature of selectedChoices(group.features, data.features)) {
			const featureLabel = labelOf(copy.features, feature.id);
			const row = {
				label: groupLabel,
				value: featureLabel,
				size: feature.size
			};
			rows.push(row);
			featureRows.push(row);
			breakdown.push(row);
			featureLabels.push(featureLabel);
		}
		if (rows.length > 0) {
			featureGroups.push({ title: groupLabel, rows });
		}
	}
	pushRow(featureRows, copy.missingFeature, data.featureNote);
	if (featureRows.length > 0) {
		sections.push({
			id: "features",
			title: copy.sections.features,
			paragraphs: [],
			rows: featureRows
		});
		pushBullet(bullets, "features", featureLabels.join(", "));
	}

	const contactRows: BriefRow[] = [];
	pushRow(contactRows, copy.info.name, data.name);
	pushRow(contactRows, copy.info.email, data.email);
	pushRow(contactRows, copy.info.phone, data.phone);
	const materialBits: string[] = [];
	for (const [key, status] of Object.entries(data.materials)) {
		if (status !== "provided" && status !== "needed") continue;
		const materialLabel =
			copy.materials[key as keyof typeof copy.materials];
		const statusLabel = copy.materialStatus[status];
		pushRow(contactRows, materialLabel, statusLabel);
		materialBits.push(`${materialLabel}: ${statusLabel}`);
	}
	pushRow(contactRows, copy.fields.materialNote, data.materialNote);
	if (contactRows.length > 0) {
		sections.push({
			id: "contact",
			title: copy.sections.contact,
			note: copy.requestNote,
			paragraphs: [],
			rows: contactRows
		});
	}
	pushBullet(bullets, "name", data.name);
	pushBullet(bullets, "email", data.email);
	pushBullet(bullets, "materials", materialBits.join(" · "));

	const totalSize = breakdown.reduce((sum, row) => sum + (row.size ?? 0), 0);
	const scale = scaleFor(totalSize);
	const sizeGroups = [
		{
			title: copy.sections.goals,
			rows: goalRows.filter((row) => row.size)
		},
		{
			title: copy.info.actions,
			rows: interactionRows.filter(
				(row) => row.label === copy.info.actions && row.size
			)
		},
		{
			title: copy.info.contactMethods,
			rows: interactionRows.filter(
				(row) => row.label === copy.info.contactMethods && row.size
			)
		},
		...featureGroups
	].filter((group) => group.rows.length > 0);
	if (sizeGroups.length > 0) {
		sections.push({
			id: "size",
			title: copy.sections.size,
			paragraphs: scale ? [`${scale} · ${copy.scale[scale]}`] : [],
			rows: breakdown,
			groups: sizeGroups
		});
	}

	return {
		bullets,
		sections,
		totalSize,
		scale,
		scaleLabel: scale ? copy.scale[scale] : ""
	};
}

export function briefToLines(brief: ProjectBrief, copy: ConfiguratorCopy) {
	const lines = [copy.title, ""];
	for (const section of brief.sections) {
		lines.push(section.title);
		if (section.note) lines.push(section.note);
		for (const paragraph of section.paragraphs) lines.push(paragraph);
		if (section.groups) {
			for (const group of section.groups) {
				lines.push(group.title);
				for (const row of group.rows) {
					const size = row.size ? ` (+${row.size})` : "";
					lines.push(`${row.value}${size}`);
				}
			}
		} else {
			for (const row of section.rows) {
				const size = row.size ? ` (+${row.size})` : "";
				lines.push(`${row.label}: ${row.value}${size}`);
			}
		}
		lines.push("");
	}
	if (brief.scale) {
		lines.push(
			`${copy.sizeCaption}: ${brief.scale} · ${brief.totalSize} · ${brief.scaleLabel}`
		);
	}
	return lines;
}
