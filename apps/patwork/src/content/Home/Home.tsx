import { useLayoutEffect } from "react";
import { Layout } from "@components";
import { HeadContent, ProjectsContent } from "./content";
import "./home.scss";
import { AnimateContent } from "@/animations";

const Home = () => {
	useLayoutEffect(() => {
		const viewports = [
			...document.querySelectorAll<HTMLElement>(
				"[data-scroll-orientation]"
			)
		];
		const release = viewports.map((viewport) => {
			viewport.setAttribute("data-scroll-locked", "true");
			return () => {
				viewport.removeAttribute("data-scroll-locked");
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
				<div className="page-content right align-end">
					<ProjectsContent />
				</div>
			</div>
		</Layout>
	);
};

export default Home;
