import { useSyncExternalStore } from "react";
import { Link } from "@tanstack/react-router";
import { useOptionalScroll } from "@repo/core";
import { Footer, Layout } from "@components";
import { useLocaleStore } from "@/i18n/locale";
import { ProjectGrid } from "./content";
import { projectsCopy } from "./copy";
import "./projects.scss";

const emptySubscribe = () => () => {};

function useHorizontalScrollPercent() {
	const scroll = useOptionalScroll();

	return useSyncExternalStore(
		scroll?.subscribe ?? emptySubscribe,
		() => {
			if (!scroll || scroll.orientation !== "horizontal") return null;
			const progress = scroll.getSnapshot().progress;
			if (!Number.isFinite(progress)) return 0;
			return Math.round(Math.min(1, Math.max(0, progress)) * 100);
		},
		() => null
	);
}

const ProjectsFooter = () => {
	const locale = useLocaleStore((state) => state.locale);
	const percent = useHorizontalScrollPercent();

	return (
		<Footer
			fixed={[true, true]}
			progress={percent ?? undefined}
			counterLabel={
				percent == null
					? undefined
					: projectsCopy[locale].scrollProgress
			}
		/>
	);
};

const Projects = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = projectsCopy[locale];

	return (
		<Layout>
			<div className="projects-page">
				<h1 className="projects-title">{copy.title}</h1>
				<div className="projects-intro">
					<p className="projects-intro-copy">
						{copy.question}
						<br />
						<Link to="/kontakt">{copy.contact}</Link>
						{copy.bridge}
						<br />
						<Link to="/preise">{copy.configurator}</Link>
					</p>
					{/* <p className="projects-intro-scroll">
						{copy.scrollFurther}
					</p> */}
				</div>
				<ProjectGrid />
			</div>
			<ProjectsFooter />
		</Layout>
	);
};

export default Projects;
