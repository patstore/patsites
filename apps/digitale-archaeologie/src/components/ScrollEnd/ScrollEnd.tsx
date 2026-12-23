import type { ReactNode } from "react";
import { useLocalizedPath, useSiteNavigate } from "@provider";
import styles from "./ScrollEnd.module.scss";

/** Closing panel of a horizontal page. */
export function ScrollEnd({ children }: { children: ReactNode }) {
	return (
		<section>
			<div className={styles.home_end}>{children}</div>
		</section>
	);
}

export function AllProjectsButton({ children }: { children: ReactNode }) {
	const navigate = useSiteNavigate();
	const localizedPath = useLocalizedPath();

	return (
		<button
			type="button"
			className="underline"
			onClick={() => navigate(localizedPath("/projects"))}
		>
			{children}
		</button>
	);
}
