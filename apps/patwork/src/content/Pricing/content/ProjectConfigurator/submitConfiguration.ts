import axiosclient from "@/content/Kontakt/axios/axios";
import { env } from "@/env";
import type { ProjectBrief } from "./functions/brief";
import { briefToLines } from "./functions/brief";
import type { ConfiguratorCopy } from "./constants/copy";

const FORM_REFERENCE_ID = "xAwg6JBYUb";

export type SubmitResult =
	{ ok: true } | { ok: false; reason: "unavailable" | "error" };

export async function submitConfiguration(input: {
	brief: ProjectBrief;
	copy: ConfiguratorCopy;
	honeypot: string;
	name: string;
	email: string;
	phone: string;
}): Promise<SubmitResult> {
	if (input.honeypot.trim()) return { ok: true };

	if (!env.patstore.apiUrl || !env.patstore.appId || !env.patstore.restKey) {
		return { ok: false, reason: "unavailable" };
	}

	const message = briefToLines(input.brief, input.copy)
		.join("\n")
		.slice(0, 8000);
	const rows = Object.fromEntries(
		input.brief.sections.flatMap((section) =>
			section.rows.map((row, index) => [
				`${section.id}-${index + 1}`,
				`${row.label}: ${row.size ? `${row.value} (+${row.size})` : row.value}`
			])
		)
	);

	try {
		await axiosclient().post("/classes/Item", {
			type: "form",
			reference_id: FORM_REFERENCE_ID,
			data: {
				name: input.name.trim(),
				email: input.email.trim(),
				phone: input.phone.trim(),
				subject: input.copy.submit.subject,
				message,
				source: "project-configurator",
				size: String(input.brief.totalSize),
				scale: input.brief.scale ?? "",
				...rows
			}
		});
		return { ok: true };
	} catch {
		return { ok: false, reason: "error" };
	}
}
