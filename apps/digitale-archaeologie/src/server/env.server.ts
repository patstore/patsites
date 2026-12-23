import "@tanstack/react-start/server-only";
import { z } from "zod";

const envSchema = z.object({
	graphqlUrl: z.url(),
	apiUrl: z.url(),
	projectId: z.string().min(1),
	appId: z.string().min(1),
	restKey: z.string().min(1)
});

export type ServerEnv = z.infer<typeof envSchema>;

const read = (name: string) =>
	process.env[name] || process.env[`VITE_${name}`] || undefined;

let cachedEnv: ServerEnv | null | undefined;

export function readOptionalServerEnv(): ServerEnv | null {
	if (cachedEnv !== undefined) {
		return cachedEnv;
	}

	const result = envSchema.safeParse({
		graphqlUrl: read("PATSTORE_GRAPHQL_API_URL"),
		apiUrl: read("PATSTORE_API_URL"),
		projectId: read("PATSTORE_PROJECT_ID"),
		appId: read("PATSTORE_APP_ID"),
		restKey: read("PATSTORE_REST_KEY")
	});

	cachedEnv = result.success ? result.data : null;
	return cachedEnv;
}
