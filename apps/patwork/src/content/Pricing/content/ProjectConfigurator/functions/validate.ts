import type { ConfiguratorCopy } from "../constants/copy";
import { suggestedGroups } from "../constants/options";
import { MATERIAL_KEYS, type ConfiguratorData, type StepIndex } from "../types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isWebAddress(value: string) {
	const trimmed = value.trim();
	if (!trimmed) return false;
	try {
		const withProtocol = /^https?:\/\//i.test(trimmed)
			? trimmed
			: `https://${trimmed}`;
		const url = new URL(withProtocol);
		return url.hostname.includes(".");
	} catch {
		return false;
	}
}

export function isEmail(value: string) {
	return EMAIL_PATTERN.test(value.trim());
}

export function missingFields(
	data: ConfiguratorData,
	step: StepIndex,
	copy: ConfiguratorCopy
) {
	const missing: string[] = [];

	if (step === 1) {
		if (!data.projectKind) missing.push(copy.fields.projectKind);
		if (
			data.projectKind === "relaunch" &&
			!isWebAddress(data.existingUrl)
		) {
			missing.push(copy.fields.existingUrl);
		}
	}

	if (step === 2) {
		if (data.goals.length === 0) missing.push(copy.fields.mainGoal);
		if (
			data.goals.includes("other") &&
			data.mainGoalOther.trim().length < 2
		) {
			missing.push(copy.otherLabel);
		}
	}

	if (step === 3) {
		if (data.visitorActions.length === 0)
			missing.push(copy.fields.visitorActions);
		if (
			data.visitorActions.includes("other") &&
			data.visitorActionOther.trim().length < 2
		) {
			missing.push(copy.otherLabel);
		}
		if (data.contactMethods.length === 0)
			missing.push(copy.fields.contactMethods);
	}

	if (step === 4) {
		for (const group of suggestedGroups(data)) {
			if (!data.doneGroups.includes(group.id)) {
				missing.push(
					copy.finishGroup(copy.groups[group.id] ?? group.id)
				);
			}
		}
	}

	if (step === 5) {
		if (data.name.trim().length < 2) missing.push(copy.fields.name);
		if (!isEmail(data.email)) missing.push(copy.fields.email);
		for (const key of MATERIAL_KEYS) {
			if (!data.materials[key]) missing.push(copy.materials[key]);
		}
	}

	return missing;
}

export function isStepComplete(
	data: ConfiguratorData,
	step: StepIndex,
	copy: ConfiguratorCopy
) {
	return missingFields(data, step, copy).length === 0;
}
