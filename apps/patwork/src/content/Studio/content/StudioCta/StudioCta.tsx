import { Link } from "@tanstack/react-router";
import { useLocaleStore } from "@/i18n/locale";
import { studioCopy } from "../../copy";
import styles from "../../Studio.module.scss";

const StudioCta = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = studioCopy[locale];

	return (
		<section className={styles.cta} aria-labelledby="studio-cta-heading">
			<h2 id="studio-cta-heading" className={styles.ctaTitle}>
				{copy.ctaTitle}
			</h2>
			<p className="large">
				{copy.ctaBefore} <Link to="/kontakt">{copy.ctaContact}</Link>{" "}
				{copy.ctaMiddle}{" "}
				<Link to="/preise">{copy.ctaConfigurator}</Link>
				{copy.ctaAfter}
			</p>
		</section>
	);
};

export default StudioCta;
