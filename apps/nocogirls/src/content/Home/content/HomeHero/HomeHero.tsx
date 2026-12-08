import styles from "./HomeHero.module.scss";

export function HomeHero() {
	return (
		<section className={`${styles.home_hero} header-section`}>
			<h1>
				<span>Womens</span>
				<span>Nordic</span>
				<span>Combined</span>
			</h1>
		</section>
	);
}
