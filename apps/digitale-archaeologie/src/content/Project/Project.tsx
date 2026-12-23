import { useLocalization } from "@repo/core";
import { Image } from "@repo/ui/Image";
import { PageSeo, seoCopyFor } from "@components";
import { useProjects } from "@provider";
import { ScrollWrapper } from "@ui";
import styles from "./Project.module.scss";

function formatDate(date: unknown, language: string): string {
	if (typeof date !== "string" || !date) {
		return "";
	}
	const parsed = new Date(date);
	// A fixed zone keeps the server and browser on the same calendar day.
	return Number.isNaN(parsed.getTime())
		? ""
		: parsed.toLocaleDateString(language, { timeZone: "UTC" });
}

export function Project({ slug }: { slug: string }) {
	const { language } = useLocalization();
	const project = useProjects().find((item) => item.slug === slug);
	const copy = seoCopyFor(language);
	const path = `/projekte/${slug}`;

	if (!project) {
		return (
			<section className="page">
				<PageSeo path={path} title={copy.notFound} />
				<header className="page-header">
					<h1 className="page-title">{copy.notFound}</h1>
				</header>
			</section>
		);
	}

	const date = formatDate(project.date, language);

	return (
		<section className="page">
			<PageSeo
				path={path}
				title={project.title ?? copy.projects}
				description={project.description}
				type="article"
			/>
			<ScrollWrapper>
				<div className={styles.project_panel}>
					<div className={styles.project_intro}>
						<div>
							<h1>{project.title}</h1>
							{date ? (
								<div className="flex row justify-between">
									<p className="uppercase">
										{language === "en" ? "Date" : "Datum"}
									</p>
									<p className="uppercase">{date}</p>
								</div>
							) : null}
						</div>
						<div>
							<p className={styles.project_description}>
								{project.description}
							</p>
						</div>
					</div>

					{project.image ? (
						<div className={styles.project_image}>
							<Image
								id={project.image}
								alt={project.title ?? ""}
							/>
						</div>
					) : null}
				</div>
			</ScrollWrapper>
		</section>
	);
}
