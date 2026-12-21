import { useLocaleStore } from "@/i18n/locale";
import { studioCopy } from "../../copy";
import styles from "../../Studio.module.scss";

const AboutContent = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = studioCopy[locale];

	return (
		<section
			id="about"
			className={styles.chapter}
			aria-labelledby="about-heading"
		>
			<h2 id="about-heading" className={styles.chapterTitle}>
				{copy.about}
			</h2>
			<p className="large bold">{copy.aboutLead}</p>
			<p className="large">{copy.aboutBody1}</p>
			<p>{copy.aboutBody2}</p>
		</section>
	);
};

export default AboutContent;
