import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { TextFlip, canonicalPagePath, useLocalization } from "@repo/core";
import {
	isPageTransitioning,
	siteLocalization,
	useLocalizedPath
} from "@provider";
import type { HeaderNavItem } from "../constants/nav";
import styles from "../Header.module.scss";

export function HeaderNavLink({
	item,
	onNavigate
}: {
	item: HeaderNavItem;
	onNavigate: () => void;
}) {
	const { pathname } = useLocalization();
	const localizedPath = useLocalizedPath();
	const [showText, setShowText] = useState(false);
	const isActive =
		canonicalPagePath(pathname, siteLocalization) === item.path;

	return (
		<li>
			<Link
				className={
					styles.nav_link +
					(isActive ? ` ${styles["is-active"] ?? ""}` : "")
				}
				to={localizedPath(item.path)}
				activeOptions={{ exact: true }}
				onClick={(event) => {
					if (isPageTransitioning()) {
						event.preventDefault();
						return;
					}
					onNavigate();
				}}
				onMouseEnter={() => setShowText(true)}
				onMouseLeave={() => setShowText(false)}
			>
				<TextFlip
					showText={showText}
					direction="up"
					text={item.label}
					nextText={item.label}
					duration={0.6}
				/>
			</Link>
		</li>
	);
}
