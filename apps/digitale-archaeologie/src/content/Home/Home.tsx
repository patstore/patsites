import { ScrollWrapper } from "@ui";
import { HomeEnd } from "./content/HomeEnd/HomeEnd";
import { HomeProject } from "./content/HomeProject/HomeProject";
import { HomeStart } from "./content/HomeStart/HomeStart";
import styles from "./Home.module.scss";

export function Home() {
	return (
		<section className="page">
			<ScrollWrapper>
				<HomeStart />
				<div className={styles.home_projects}>
					<HomeProject />
				</div>
				<HomeEnd />
			</ScrollWrapper>
		</section>
	);
}
