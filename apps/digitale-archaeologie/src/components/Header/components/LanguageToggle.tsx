import { useLocalization } from "@repo/core";
import { toLocalizedHref, useSiteNavigate } from "@provider";
import styles from "../Header.module.scss";

export function LanguageToggle() {
	const navigate = useSiteNavigate();
	const { pathname, language, languages } = useLocalization();

	if (languages.length <= 1) {
		return null;
	}

	return (
		<div
			className={styles.language_toggle}
			role="group"
			aria-label="Language"
		>
			{languages.map((lang) => (
				<button
					key={lang}
					type="button"
					className={
						styles.language_toggle_button +
						(lang === language ? " is-active" : "")
					}
					onClick={(event) => {
						// The toggle sits inside the logo link. Picking the
						// active language follows that link home.
						if (lang === language) {
							return;
						}
						event.preventDefault();
						event.stopPropagation();
						navigate(toLocalizedHref(pathname, lang));
					}}
					aria-pressed={lang === language}
					aria-label={`Switch to ${lang.toUpperCase()}`}
				>
					{lang.toUpperCase()}
				</button>
			))}
		</div>
	);
}
