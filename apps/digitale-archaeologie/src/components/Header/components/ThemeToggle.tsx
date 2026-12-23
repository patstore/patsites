import { Moon, Sun } from "lucide-react";
import { useTheme } from "@context";

export function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();
	const dark = theme === "dark";

	return (
		<button
			type="button"
			className="theme-toggle"
			onClick={toggleTheme}
			aria-pressed={dark}
			aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
		>
			{dark ? (
				<Sun size={18} strokeWidth={2.25} aria-hidden />
			) : (
				<Moon size={18} strokeWidth={2.25} aria-hidden />
			)}
		</button>
	);
}
