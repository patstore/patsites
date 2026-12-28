import { useState } from "react";
import { Link } from "@tanstack/react-router";
import type { Dispatch, SetStateAction } from "react";
import { navigationCopy, useLocaleStore } from "@/i18n/locale";
import type { NavigationBreadcrumb } from "../constants/breadcrumbs";
import NavigationBreadcrumbs from "./NavigationBreadcrumbs";
import LanguageSwitch from "./LanguageSwitch";
import "../navigation.scss";

type NavigationContentProps = {
	inline?: boolean;
	mobileOpen?: boolean;
	setMobileOpen?: Dispatch<SetStateAction<boolean>>;
	breadcrumbs?: NavigationBreadcrumb[];
};

const NavigationContent = ({
	inline = false,
	mobileOpen: mobileOpenProp,
	setMobileOpen: setMobileOpenProp,
	breadcrumbs = []
}: NavigationContentProps) => {
	const [mobileOpenInternal, setMobileOpenInternal] = useState(false);
	const mobileOpen = mobileOpenProp ?? mobileOpenInternal;
	const setMobileOpen = setMobileOpenProp ?? setMobileOpenInternal;

	const closeMobile = () => setMobileOpen(false);
	const locale = useLocaleStore((state) => state.locale);
	const copy = navigationCopy[locale];

	return (
		<>
			<div className={"head-navigation-content"}>
				<div className="head-navigation-content-patwork">
					<Link
						to="/"
						className="head-navigation-logo"
						aria-label="patwork"
					>
						<img
							src="/images/logo_patwork.webp"
							alt=""
							width={24}
							height={24}
						/>
					</Link>
					<NavigationBreadcrumbs items={breadcrumbs ?? []} />
				</div>

				<div className="head-navigation-content-links">
					<Link className="head-navigation-link" to="/studio">
						{copy.routes.studio}
					</Link>
					<Link className="head-navigation-link" to="/projekte">
						{copy.routes.projekte}
					</Link>
					<div
						className="head-navigation-content-separator"
						data-inline={inline}
					></div>
					<div
						className="head-navigation-content-separator"
						data-inline={inline}
					></div>
					<Link className="head-navigation-link" to="/preise">
						{copy.routes.konfigurator}
					</Link>
					<div
						className="head-navigation-content-separator"
						data-inline={inline}
					></div>
					<Link className="head-navigation-link" to="/kontakt">
						{copy.routes.kontakt}
					</Link>
					<div
						className="head-navigation-content-separator"
						data-inline={inline}
					></div>
				</div>

				<div className="head-navigation-content-right">
					<LanguageSwitch />
					<button
						className={`head-navigation-burger${mobileOpen ? " head-navigation-burger--open" : ""}`}
						aria-label={mobileOpen ? copy.menuClose : copy.menuOpen}
						aria-expanded={mobileOpen}
						onClick={() => setMobileOpen((prev) => !prev)}
					>
						<span />
						<span />
						<span />
					</button>
				</div>
			</div>

			{/* Mobile menu overlay */}
			<div
				className={`head-navigation-mobile${mobileOpen ? " head-navigation-mobile--open" : ""}`}
				aria-hidden={!mobileOpen}
			>
				<nav className="head-navigation-mobile-links">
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
						to="/preise"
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
				</nav>
			</div>
		</>
	);
};

export default NavigationContent;
