import { useMemo, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { useFindData } from "@data";
import { navigationCopy, useLocaleStore } from "@/i18n/locale";
import NavigationBreadcrumbs from "./components/NavigationBreadcrumbs";
import LanguageSwitch from "./components/LanguageSwitch";
import { buildNavigationBreadcrumbs } from "./constants/breadcrumbs";
import "./navigation.scss";

const Navigation = () => {
	const [mobileOpen, setMobileOpen] = useState(false);
	const { pathname } = useLocation();
	const { findByClassName } = useFindData();
	const locale = useLocaleStore((state) => state.locale);
	const copy = navigationCopy[locale];

	const closeMobile = () => setMobileOpen(false);

	const breadcrumbs = useMemo(
		() =>
			buildNavigationBreadcrumbs(
				pathname,
				findByClassName("articles"),
				locale
			),
		[findByClassName, locale, pathname]
	);

	return (
		<nav className="navigation">
			<div className="head-navigation-content">
				<div className="head-navigation-content-patwork">
					<Link
						to="/"
						className="head-navigation-logo"
						aria-label="patwork"
					>
						<img
							src="/logo_patwork.webp"
							alt=""
							width={24}
							height={24}
						/>
					</Link>
					<NavigationBreadcrumbs items={breadcrumbs} />
				</div>
				<div className="head-navigation-content-links">
					<div className="head-navigation-content-link-list">
						<Link className="head-navigation-link" to="/studio">
							{copy.routes.studio}
						</Link>
						<Link className="head-navigation-link" to="/projekte">
							{copy.routes.projekte}
						</Link>
						<Link
							className="head-navigation-link"
							to="/konfigurator"
						>
							{copy.routes.konfigurator}
						</Link>
						<Link className="head-navigation-link" to="/kontakt">
							{copy.routes.kontakt}
						</Link>
					</div>
					<LanguageSwitch />
					<button
						type="button"
						className={`head-navigation-burger${mobileOpen ? " head-navigation-burger--open" : ""}`}
						aria-label={mobileOpen ? copy.menuClose : copy.menuOpen}
						aria-expanded={mobileOpen}
						onClick={() => setMobileOpen((open) => !open)}
					>
						<span />
						<span />
						<span />
					</button>
				</div>
			</div>
			<div
				className={`head-navigation-mobile${mobileOpen ? " head-navigation-mobile--open" : ""}`}
				aria-hidden={!mobileOpen}
				inert={!mobileOpen}
			>
				<div className="head-navigation-mobile-links">
					<Link
						className="head-navigation-link-mobile"
						to="/"
						activeProps={{
							className: "head-navigation-link-mobile--active"
						}}
						onClick={closeMobile}
					>
						{copy.start}
					</Link>
					<Link
						className="head-navigation-link-mobile"
						to="/studio"
						activeProps={{
							className: "head-navigation-link-mobile--active"
						}}
						onClick={closeMobile}
					>
						{copy.routes.studio}
					</Link>
					<Link
						className="head-navigation-link-mobile"
						to="/projekte"
						activeProps={{
							className: "head-navigation-link-mobile--active"
						}}
						onClick={closeMobile}
					>
						{copy.routes.projekte}
					</Link>
					<Link
						className="head-navigation-link-mobile"
						to="/konfigurator"
						activeProps={{
							className: "head-navigation-link-mobile--active"
						}}
						onClick={closeMobile}
					>
						{copy.routes.konfigurator}
					</Link>
					<Link
						className="head-navigation-link-mobile"
						to="/kontakt"
						activeProps={{
							className: "head-navigation-link-mobile--active"
						}}
						onClick={closeMobile}
					>
						{copy.routes.kontakt}
					</Link>
					<div className="head-navigation-mobile-links-bottom">
						<a href="/impressum" onClick={closeMobile}>
							{copy.routes.impressum}
						</a>
						<a href="/datenschutz" onClick={closeMobile}>
							{copy.routes.datenschutz}
						</a>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navigation;
