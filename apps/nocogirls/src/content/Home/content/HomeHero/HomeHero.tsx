import { useLocalization } from "@repo/core";
import styles from "./HomeHero.module.scss";

export function HomeHero() {
	const { language } = useLocalization();
	const words =
		language === "de"
			? ["Nordische", "Kombination", "der Frauen"]
			: ["Womens", "Nordic", "Combined"];

	return (
		<section className={`${styles.home_hero} header-section`}>
			<h1>
				{words.map((word) => (
					<span key={word}>{word}</span>
				))}
			</h1>
		</section>
	);
}
