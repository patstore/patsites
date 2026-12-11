import { Moon, Sun } from "lucide-react";
import { useLocalization } from "@repo/core";
import { useTheme } from "@context";
import styles from "../Header.module.scss";

/** One button showing the active mode (sun = light, moon = dark). */
export function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();
	const { language } = useLocalization();
	const dark = theme === "dark";
	const de = language === "de";
	const label = dark
		? de
			? "Zum hellen Modus wechseln"
			: "Switch to light mode"
		: de
			? "Zum dunklen Modus wechseln"
			: "Switch to dark mode";

	return (
		<div className={styles.theme_toggle}>
			<button
				className={styles.theme_toggle_button}
				type="button"
				onClick={toggleTheme}
				aria-label={label}
				title={label}
			>
				{dark ? (
					<Moon size={18} strokeWidth={2.25} aria-hidden />
				) : (
					<Sun size={18} strokeWidth={2.25} aria-hidden />
				)}
			</button>
		</div>
	);
}
