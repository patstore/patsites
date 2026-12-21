import { Link } from "@tanstack/react-router";
import { useMediaQuery } from "usehooks-ts";
import styles from "../Layout.module.scss";
import { Counter } from "@/ui";
import { mediaScreenQuery } from "@/media";
import { navigationCopy, useLocaleStore } from "@/i18n/locale";

/** `[mobile, desktop]` — whether the footer is pinned on each screen size. */
export type FooterFixed = [boolean, boolean];

type FooterProps = {
	current?: number;
	total?: number;
	/** Scroll distance from 0 to 100. Shown instead of the fraction. */
	progress?: number;
	counterLabel?: string;
	/**
	 * Pins the footer to the viewport.
	 * The first value is mobile, the second is desktop.
	 */
	fixed?: FooterFixed;
};

const Footer = ({
	current,
	total,
	progress,
	counterLabel,
	fixed = [true, true]
}: FooterProps) => {
	const isMobile = useMediaQuery(mediaScreenQuery());
	const locale = useLocaleStore((state) => state.locale);
	const copy = navigationCopy[locale];
	const pinned = fixed[isMobile ? 0 : 1];
	const showProgress = typeof progress === "number";
	const showFraction =
		!showProgress &&
		typeof current === "number" &&
		typeof total === "number";
	const className = [
		styles.footer,
		showProgress ? styles.footerProgress : "",
		pinned ? "" : styles.footerFlow
	]
		.filter(Boolean)
		.join(" ");

	return (
		<footer className={className}>
			<div className={styles.footerContent}>
				<p>@ {new Date().getFullYear()}</p>
				<Link to="/impressum">{copy.routes.impressum}</Link>
				<Link to="/datenschutz">{copy.routes.datenschutz}</Link>
			</div>
			{showProgress ? (
				<Counter progress={progress} label={counterLabel} />
			) : showFraction ? (
				<Counter value={[current, total]} live label={counterLabel} />
			) : null}
		</footer>
	);
};

export default Footer;
