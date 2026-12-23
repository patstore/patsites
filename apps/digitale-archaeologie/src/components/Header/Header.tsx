import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { holdWhileTransitioning, useLocalizedPath } from "@provider";
import { FlyOutMenu } from "./components/FlyOutMenu";
import { LanguageToggle } from "./components/LanguageToggle";
import { ThemeToggle } from "./components/ThemeToggle";
import styles from "./Header.module.scss";

export function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const localizedPath = useLocalizedPath();

	return (
		<header className={styles.site_header}>
			<div className={styles.inner}>
				<Link
					className={styles.logo}
					to={localizedPath("/")}
					onClick={holdWhileTransitioning}
				>
					<span>
						<LanguageToggle />
					</span>
				</Link>
				<button
					type="button"
					className={styles.menu}
					onClick={() => setIsMenuOpen((open) => !open)}
					aria-expanded={isMenuOpen}
					aria-controls="header-flyout"
				>
					<span>MENU</span>
				</button>

				<div className={styles.actions}>
					<ThemeToggle />
				</div>
			</div>
			<FlyOutMenu
				isOpen={isMenuOpen}
				onClose={() => setIsMenuOpen(false)}
			/>
		</header>
	);
}
