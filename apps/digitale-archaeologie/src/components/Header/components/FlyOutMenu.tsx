import { Link } from "@tanstack/react-router";
import { AnimateText, useLocalization } from "@repo/core";
import { holdWhileTransitioning, useLocalizedPath } from "@provider";
import { getHeaderNavItems } from "../constants/nav";
import { socialLinks } from "../constants/social";
import styles from "../Header.module.scss";
import { HeaderNavLink } from "./HeaderNavLink";

export function FlyOutMenu({
	isOpen,
	onClose
}: {
	isOpen: boolean;
	onClose: () => void;
}) {
	const { language } = useLocalization();
	const localizedPath = useLocalizedPath();

	return (
		<>
			<div
				className={styles.flyout_overlay}
				aria-hidden={!isOpen}
				onClick={onClose}
			/>
			<nav
				id="header-flyout"
				className={
					styles.flyout + (isOpen ? ` ${styles["is-open"]}` : "")
				}
				aria-label="Main"
				aria-hidden={!isOpen}
			>
				<div className={styles.header}>
					<h1>
						<AnimateText trigger={isOpen} delay={0.1}>
							Digitale
						</AnimateText>
						<AnimateText trigger={isOpen} delay={0.2}>
							Archäologie
						</AnimateText>
					</h1>
				</div>
				<ul className={styles.nav_list}>
					{getHeaderNavItems(language).map((item) => (
						<HeaderNavLink
							key={item.path}
							item={item}
							onNavigate={onClose}
						/>
					))}
				</ul>
				<div className={styles.footer}>
					<div className={styles.footer_follow}>
						<div className="label">Follow us</div>
						<div className={styles.icons}>
							{socialLinks.map((link) => (
								<div key={link.href}>
									<a
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={link.label}
										className={styles.icon}
										dangerouslySetInnerHTML={{
											__html: link.icon
										}}
									/>
								</div>
							))}
						</div>
					</div>
					<div className={styles.footer_links}>
						<Link
							className={styles.footer_link}
							to={localizedPath("/impressum")}
							onClick={holdWhileTransitioning}
						>
							Impressum
						</Link>
						<Link
							className={styles.footer_link}
							to={localizedPath("/datenschutz")}
							onClick={holdWhileTransitioning}
						>
							Datenschutz
						</Link>
					</div>
				</div>
			</nav>
		</>
	);
}
