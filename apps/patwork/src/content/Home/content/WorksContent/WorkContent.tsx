import { useState } from "react";
import { Track } from "@repo/ui/Track";
import { useCollection } from "@repo/provider";
import type { ArticleClass } from "@data";
import "@/provider/collections";
import { getProjectArticles } from "@/content/Projekt/utils";
import Work from "./components/Work";
import "./works_content.scss";
import { useMediaQuery } from "usehooks-ts";
import { Link } from "@tanstack/react-router";

const WorkContent = () => {
	const [activeIndex, setActiveIndex] = useState(0);
	const { items } = useCollection<ArticleClass>("Article");
	const projects = getProjectArticles(items);
	const isMobile = useMediaQuery("(max-width: 1024px)");

	if (projects.length === 0) return null;

	const length = projects.length.toString().padStart(2, "0");
	const current = (activeIndex + 1).toString().padStart(2, "0");
	const activeTitle = projects[activeIndex]?.title ?? "";

	console.log(activeTitle);

	return (
		<div className={"works_content_container"}>
			<div
				className="works-counter"
				aria-live="polite"
				aria-atomic="true"
				aria-label={`Projekt ${current} von ${length}`}
			>
				<p>
					{current}/{length}
				</p>

				<Link to="/projekte/$slug" params={{ slug: activeTitle }}>
					{activeTitle}
				</Link>
			</div>
			<Track
				id="work"
				direction={isMobile ? "horizontal" : "vertical"}
				width={isMobile ? "100%" : "420px"}
				height={isMobile ? "30vh" : "100%"}
				top="0"
				left="auto"
				bottom="0"
				right={isMobile ? "auto" : "calc( 50% - 240px )"}
				gap={isMobile ? "30px" : "120px"}
				label="Projekte"
				inertia
				animateIn
				onIndexChange={setActiveIndex}
			>
				<>
					{projects.map((project, index) => (
						<Work
							key={project.objectId}
							work={project}
							index={index}
							number={(index + 1).toString().padStart(2, "0")}
							length={length}
						/>
					))}
				</>
			</Track>
		</div>
	);
};

export default WorkContent;
