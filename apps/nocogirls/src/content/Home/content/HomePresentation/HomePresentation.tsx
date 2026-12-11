import { useLocalization } from "@repo/core";
import styles from "./HomePresentation.module.scss";

export function HomePresentation() {
	const { language } = useLocalization();

	return (
		<section className={styles.home_presentation}>
			{language === "de" ? (
				<p>
					Wir sind Flawia und Theresa, zwei Fotografinnen, die seit
					vielen Jahren bei Wettkämpfen der Nordischen Kombination
					arbeiten. Unser Ziel ist es, den Athletinnen eine Bühne zu
					geben und sie mit einem professionellen Online-Auftritt zu
					fördern, damit sie Sponsoren gewinnen und ihre Möglichkeiten
					erweitern können.
				</p>
			) : (
				<p>
					We are Flawia and Theresa, two female photographers who have
					been working at Nordic Combined competitions for many years.
					Our goal is to give them a platform and to promote them with
					a professional online presence to attract sponsors and
					broaden their opportunities.
				</p>
			)}
		</section>
	);
}
