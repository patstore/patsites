import { useLocalization } from "@repo/core";
import type { EntryRecord } from "@types";
import { useResolveCardImage } from "@ui";
import styles from "./NewsElement.module.scss";

function formatNewsDate(value: string | null | undefined, language: string) {
	if (!value) {
		return null;
	}
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return null;
	}
	return new Intl.DateTimeFormat(language, { dateStyle: "long" }).format(
		date
	);
}

export function NewsElement({
	news,
	open,
	onOpen
}: {
	news: EntryRecord;
	open: boolean;
	onOpen: (news: EntryRecord) => void;
}) {
	const resolveImage = useResolveCardImage();
	const { language } = useLocalization();
	const photo = news.image ? resolveImage(news.image) : undefined;
	const formattedDate = formatNewsDate(news.date, language);

	return (
		<div
			className={styles.news_element}
			role="button"
			tabIndex={0}
			aria-haspopup="dialog"
			aria-expanded={open}
			onClick={() => onOpen(news)}
			onKeyDown={(event) => {
				if (event.key === "Enter" || event.key === " ") {
					event.preventDefault();
					onOpen(news);
				}
			}}
		>
			{photo?.src ? (
				<div className={styles.news_element_image}>
					<img
						sizes="400px"
						{...photo}
						alt={news.title ?? ""}
						loading="lazy"
						decoding="async"
					/>
				</div>
			) : null}
			<div className={styles.news_element_content}>
				{formattedDate ? (
					<div className={styles.news_element_date}>
						{formattedDate}
					</div>
				) : null}
				<h3>{news.title}</h3>
			</div>
		</div>
	);
}
