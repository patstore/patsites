import path from "node:path";
import { defineConfig, loadEnv, mergeConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { monorepoCompiler } from "../../vite.config.ts";
import { serverDataPlugin } from "@repo/server/vite";
import { contentPlugin } from "@repo/core/vite";
import {
	extraClasses,
	supplementFields
} from "./src/server/snapshot-fields.ts";

const root = import.meta.dirname;

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), "");
	for (const [key, value] of Object.entries(env)) {
		if (process.env[key] === undefined) {
			process.env[key] = value;
		}
	}

	return mergeConfig(monorepoCompiler, {
		cacheDir: path.resolve(root, ".cache/vite"),
		publicDir: "static",
		server: {
			port: 4007,
			fs: {
				allow: [path.resolve(root, "../..")]
			}
		},
		resolve: {
			alias: {
				"@cms-content": path.resolve(
					root,
					"./data/cms-content-data.ts"
				),
				"@components": path.resolve(root, "./src/components/index.ts"),
				"@content": path.resolve(root, "./src/content"),
				"@context": path.resolve(root, "./src/context/index.ts"),
				"@data": path.resolve(root, "./data/index.ts"),
				"@provider": path.resolve(root, "./src/provider/index.ts"),
				"@ui": path.resolve(root, "./src/ui/index.ts")
			}
		},
		ssr: {
			noExternal: [
				"@repo/core",
				"@repo/provider",
				"@repo/server",
				"@repo/ui",
				"@tanstack/react-router",
				"gsap"
			]
		},
		optimizeDeps: {
			exclude: ["@repo/server"],
			holdUntilCrawlEnd: true,
			include: ["@tanstack/react-router"]
		},
		plugins: [
			serverDataPlugin({
				env,
				outputDir: "data",
				filesDir: "data/files",
				states: null,
				supplementFields,
				extraClasses
			}),
			contentPlugin({
				routesDir: "src/routes",
				outputDir: "data",
				env
			}),
			tsconfigPaths(),
			tanstackStart(),
			nitro(process.env.VERCEL ? { preset: "vercel" } : {}),
			viteReact()
		]
	});
});
