import { useLayoutEffect } from "react";
import { Layout } from "@components";
import { HeadContent, ProjectsContent } from "./content";
import "./home.scss";

const Home = () => {
	useLayoutEffect(() => {
		const viewports = [
			...document.querySelectorAll<HTMLElement>(
				"[data-scroll-orientation]"
			)
		];
		const release = viewports.map((viewport) => {
			const lock = () => {
				if (
					viewport.style.getPropertyPriority("overflow") ===
					"important"
				) {
					return;
				}
				viewport.style.setProperty("overflow", "hidden", "important");
			};
			lock();
			const observer = new MutationObserver(lock);
			observer.observe(viewport, {
				attributes: true,
				attributeFilter: ["style"]
			});
			return () => {
				observer.disconnect();
				viewport.style.removeProperty("overflow");
			};
		});
		return () => {
			release.forEach((cleanup) => cleanup());
		};
	}, []);

	return (
		<Layout>
			<div className="page">
				<HeadContent />
				<div className="page-content right">
					<ProjectsContent />
				</div>
			</div>
		</Layout>
	);
};

export default Home;
