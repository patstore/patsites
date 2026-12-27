import { ScrollWrapper } from "@ui";
import { HomeEnd } from "./content/HomeEnd/HomeEnd";
import { HomeProject } from "./content/HomeProject/HomeProject";
import { HomeStart } from "./content/HomeStart/HomeStart";
import styles from "./Home.module.scss";
import { useMediaQuery } from "usehooks-ts";

export function Home() {
	const isMobile = useMediaQuery("(max-width: 768px)");

	return (
		<section className="page">
			<ScrollWrapper orientation={isMobile ? "vertical" : "horizontal"}>
				<HomeStart />
				<div className={styles.home_projects}>
					<HomeProject />
				</div>
				<HomeEnd />
			</ScrollWrapper>
		</section>
	);
}
