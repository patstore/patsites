import {
	createContext,
	useContext,
	useEffect,
	useState,
	type ReactNode
} from "react";

export type Theme = "light" | "dark";

type ThemeContextValue = {
	theme: Theme;
	toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Runs in `<head>` so the stored or system theme applies before the first paint. */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

function readTheme(): Theme {
	const stored = localStorage.getItem("theme");
	if (stored === "light" || stored === "dark") {
		return stored;
	}
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setTheme] = useState<Theme>("light");

	// Also restores the attribute if React had to rebuild `<html>`.
	useEffect(() => {
		const next = readTheme();
		document.documentElement.dataset.theme = next;
		setTheme(next);
	}, []);

	const toggleTheme = () => {
		const next = theme === "light" ? "dark" : "light";
		document.documentElement.dataset.theme = next;
		localStorage.setItem("theme", next);
		setTheme(next);
	};

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme(): ThemeContextValue {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error("useTheme must be used within ThemeProvider");
	}
	return context;
}
