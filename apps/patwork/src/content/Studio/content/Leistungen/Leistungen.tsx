import { useLocaleStore } from "@/i18n/locale";
import { studioCopy } from "../../copy";
import styles from "./Leistungen.module.scss";

const Leistungen = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = studioCopy[locale];

	return (
		<section
			id="services"
			className={styles.chapter}
			aria-labelledby="services-heading"
		>
			<h2 id="services-heading">{copy.services}</h2>
			<ul className={styles.serviceList}>
				{copy.serviceItems.map((service) => (
					<li key={service}>{service}</li>
				))}
			</ul>
			<div className={styles.lead_container}>
				<p className={styles.lead}>{copy.servicesLead}</p>
				<div className={styles.lead_background} />
			</div>
			<dl className={"details"}>
				{copy.approachCards.map((card) => (
					<div key={card.title} className="detail">
						<dt>{card.title}</dt>
						<dd>{card.text}</dd>
					</div>
				))}
			</dl>
		</section>
	);
};

export default Leistungen;
