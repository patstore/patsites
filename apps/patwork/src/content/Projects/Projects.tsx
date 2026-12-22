import { useSyncExternalStore } from "react";
import { Link } from "@tanstack/react-router";
import { useOptionalScroll } from "@repo/core";
import { Footer, Layout } from "@components";
import { useLocaleStore } from "@/i18n/locale";
import { ProjectGrid } from "./content";
import { projectsCopy } from "./copy";
import "./projects.scss";
import { Counter } from "@/ui";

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

const ProjectsCounter = () => {
	const percent = useHorizontalScrollPercent();
	const lang = useLocaleStore((state) => state.locale);
	return (
		<Counter
			progress={percent ?? 0}
			label={projectsCopy[lang].scrollFurther}
		/>
	);
};

const Projects = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = projectsCopy[locale];

	return (
		<Layout>
			<div className="projects-page">
				<div className="projects-intro">
					<h1>{copy.title}</h1>
					<p className="projects-intro-copy">
						<span className="bold">{copy.question}</span>
						<br />
						<Link to="/kontakt">{copy.contact}</Link>
						{copy.bridge}
						<br />
						<Link to="/preise">{copy.configurator}</Link>
					</p>
					<div className="projects-intro-scroll">
						<ProjectsCounter />
					</div>
				</div>
				<ProjectGrid />
				<div className="projects-intro-mobile">
					<p>
						<span className="bold">{copy.question}</span>
						<br />
						<Link to="/kontakt">{copy.contact}</Link>
						{copy.bridge}
						<br />
						<Link to="/preise">{copy.configurator}</Link>
					</p>
				</div>
			</div>
			<Footer fixed={[false, true]} />
		</Layout>
	);
};

export default Projects;
