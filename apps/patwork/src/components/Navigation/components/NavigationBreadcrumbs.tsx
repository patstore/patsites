import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navigationCopy, useLocaleStore } from "@/i18n/locale";
import type { NavigationBreadcrumb } from "../constants/breadcrumbs";

type NavigationBreadcrumbsProps = {
	items: NavigationBreadcrumb[];
	decorative?: boolean;
};

const enter = { opacity: 0, y: 16 };
const settle = { opacity: 1, y: 0 };
const leave = { opacity: 0, y: -16 };
const ease = [0.22, 1, 0.36, 1] as const;

function BreadcrumbLink({
	crumb,
	decorative
}: {
	crumb: NavigationBreadcrumb;
	decorative?: boolean;
}) {
	if (decorative) {
		return (
			<span className="head-navigation-content-patwork-link">
				{crumb.label}
			</span>
		);
	}

	if (crumb.to === "/projekte/$slug") {
		return (
			<Link
				to={crumb.to}
				params={crumb.params}
				className="head-navigation-content-patwork-link"
			>
				{crumb.label}
			</Link>
		);
	}

	return (
		<Link to={crumb.to} className="head-navigation-content-patwork-link">
			{crumb.label}
		</Link>
	);
}

const NavigationBreadcrumbs = ({
	items,
	decorative = false
}: NavigationBreadcrumbsProps) => {
	const reduceMotion = useReducedMotion() === true;
	const locale = useLocaleStore((state) => state.locale);

	return (
		<div
			className="head-navigation-breadcrumbs"
			aria-label={
				items.length > 0
					? navigationCopy[locale].breadcrumbs
					: undefined
			}
		>
			<AnimatePresence initial={false} mode="wait">
				{items.length === 0 ? (
					<motion.span
						key="patwork"
						className="head-navigation-crumb"
						initial={reduceMotion ? false : enter}
						animate={settle}
						exit={reduceMotion ? { opacity: 0 } : leave}
						// transition={{
						// 	duration: 5,
						// 	ease
						// }}
					>
						{decorative ? (
							<span className="head-navigation-content-patwork-link">
								patwork
							</span>
						) : (
							<Link
								to="/"
								className="head-navigation-content-patwork-link"
							/>
						)}
					</motion.span>
				) : (
					items.map((crumb, index) => (
						<motion.span
							key={crumb.id}
							className="head-navigation-crumb"
							initial={reduceMotion ? false : enter}
							animate={settle}
							exit={reduceMotion ? { opacity: 0 } : leave}
							transition={{
								duration: reduceMotion ? 0 : 0.4,
								ease
							}}
						>
							{index > 0 ? (
								<span
									className="head-navigation-crumb-separator"
									aria-hidden="true"
								>
									/
								</span>
							) : null}
							<BreadcrumbLink
								crumb={crumb}
								decorative={decorative}
							/>
						</motion.span>
					))
				)}
			</AnimatePresence>
		</div>
	);
};

export default NavigationBreadcrumbs;
