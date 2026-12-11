import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@components";
import { Impressum } from "@content/Impressum";

export const Route = createFileRoute("/{-$lang}/impressum")({
	head: ({ params }) => ({
		meta: seo({
			title: params.lang === "en" ? "Legal notice" : "Impressum"
		})
	}),
	component: Impressum
});
