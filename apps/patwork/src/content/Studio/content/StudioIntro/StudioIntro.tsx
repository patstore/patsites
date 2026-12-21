import portraitUrl from "./images/patrick_hanke.jpg";
import { useLocaleStore } from "@/i18n/locale";
import { studioCopy } from "../../copy";
import styles from "../../Studio.module.scss";

const StudioIntro = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = studioCopy[locale];

	return (
		<section className={styles.intro} aria-label={copy.title}>
			<figure className={styles.portrait}>
				<figcaption>Patrick Hanke</figcaption>
				<img
					src={portraitUrl}
					alt="Patrick Hanke"
					width={220}
					height={260}
				/>
			</figure>
			{/* <div className={styles.approach}>
				<p className={styles.kicker}>{copy.approachKicker}</p>
				<p className={styles.approachText}>{copy.approach}</p>
			</div> */}
		</section>
	);
};

export default StudioIntro;
