import type { ArticleClass } from "@data";
import type { FC } from "react";
import { useLocaleStore } from "@/i18n/locale";
import { projektCopy } from "./copy";
import styles from "./Projekt.module.scss";

function decodeEntities(value: string) {
	return value
		.replace(/&amp;/g, "&")
		.replace(/&nbsp;/g, " ")
		.replace(/&quot;/g, '"')
		.replace(/&#39;|&apos;/g, "'")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">");
}

function serviceLines(html?: string | null) {
	if (!html) return [];
	const text = decodeEntities(
		html
			.replace(/<br\s*\/?>/gi, "\n")
			.replace(/<\/(p|li|div|h[1-6])>/gi, "\n")
			.replace(/<[^>]+>/g, "")
	);
	return text
		.split("\n")
		.map((line) => line.replace(/\s+/g, " ").trim())
		.filter(Boolean);
}

function projectYear(project: ArticleClass) {
	const rawYear = project.data?.Jahr;
	const explicit = typeof rawYear === "string" ? rawYear.trim() : "";
	if (explicit) return explicit;
	const rawDate = project.date;
	if (typeof rawDate === "string") {
		const match = rawDate.match(/^(\d{4})/);
		if (match) return match[1];
	}
	if (rawDate instanceof Date && !Number.isNaN(rawDate.getTime())) {
		return String(rawDate.getFullYear());
	}
	return "";
}

function liveUrl(link?: string | null) {
	const value = link?.trim();
	if (!value || !/^https?:\/\//i.test(value)) return null;
	return value;
}

const ProjektMeta: FC<{ project: ArticleClass }> = ({ project }) => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = projektCopy[locale];
	const services = serviceLines(project.data?.leistungen);
	const year = projectYear(project);
	const url = liveUrl(project.link);
	const title = project.title || "";

	return (
		<header className={styles.meta}>
			<div className={styles.metaBody}>
				<div className={styles.metaIntro}>
					<p className={styles.kicker}>{copy.website}</p>
					<h1 className={styles.title}>{title}</h1>
				</div>
				{url ? (
					<a
						className={styles.seeLive}
						href={url}
						target="_blank"
						rel="noopener noreferrer"
					>
						{copy.seeLive}
					</a>
				) : null}
			</div>
			{services.length > 0 || year ? (
				<div className={styles.metaFoot}>
					{services.length > 0 ? (
						<div className={styles.services}>
							<p className={styles.kicker}>{copy.services}</p>
							<ul className={styles.serviceList}>
								{services.map((line, index) => (
									<li key={`${line}-${index}`}>{line}</li>
								))}
							</ul>
						</div>
					) : null}
					{year ? (
						<div className={styles.year}>
							<p className={styles.kicker}>{copy.year}</p>
							<p className={styles.yearValue}>{year}</p>
						</div>
					) : null}
				</div>
			) : null}
		</header>
	);
};

export default ProjektMeta;
