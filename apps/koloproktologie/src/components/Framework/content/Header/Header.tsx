import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import settings from "@settings";
import { AppImage } from "@ui";
import logo from "./images/logo.webp";
import "./header.scss";
import MenuSection from "./components/MenuSection";
import {
	headerPreviewVariants,
	headerVariants,
	previewBadgeVariants,
	previewLogoVariants,
	PREVIEW_BADGE_SIZE,
	PREVIEW_HEADER_SITE_HEIGHT,
	PREVIEW_LOGO_HEIGHT,
	PREVIEW_SHADOW
} from "./animations";
import { FlexBox } from "@ui";
import { headerContainer, logoContainer, menuContainer } from "./styles";
import main_menu from "./constants/main_menu";
import { useOptionalScroll } from "@repo/core";
import { useSiteContext } from "@provider";

const Header: React.FC = () => {
	const { user } = useSiteContext();

	const mainMenu = main_menu({ user });

	const [headerAnimate, setHeaderAnimate] = useState("start");
	const scrollApi = useOptionalScroll();

	useEffect(() => {
		const applyScroll = (scrollY: number) => {
			setHeaderAnimate(scrollY > 200 ? "site" : "start");
			document.documentElement.style.setProperty(
				"--scroll-y",
				`${scrollY}px`
			);
		};

		if (!scrollApi) {
			const handleWindowScroll = () => applyScroll(window.scrollY);
			handleWindowScroll();
			window.addEventListener("scroll", handleWindowScroll, {
				passive: true
			});
			return () =>
				window.removeEventListener("scroll", handleWindowScroll);
		}

		const handleLenisScroll = () =>
			applyScroll(scrollApi.getSnapshot().scroll);
		handleLenisScroll();
		return scrollApi.subscribe(handleLenisScroll);
	}, [scrollApi]);

	const colorScheme = React.useMemo(() => {
		let background = "transparent";
		let color = settings.colors.dark;

		if (headerAnimate === "start") {
			background = "transparent";
			color = settings.colors.white;
		} else if (headerAnimate === "site") {
			background = settings.colors.white;
		}
		return {
			background,
			color
		};
	}, [headerAnimate]);

	const isPreview = import.meta.env.VITE_PREVIEW_MODE === "true";

	console.log(isPreview);

	return (
		<>
			<motion.header
				variants={isPreview ? headerPreviewVariants : headerVariants}
				initial="start"
				animate={headerAnimate}
				css={[
					headerContainer,
					{
						color: colorScheme.color,
						backgroundColor: colorScheme.background || "transparent"
					}
				]}
			>
				<FlexBox
					direction="row"
					align="center"
					justify="space-between"
					styles={{
						width: "100%",
						margin: "0 auto",
						maxWidth: "960px",
						justifyContent: "space-between",
						height: "100%"
					}}
				>
					<motion.div
						css={{
							width: "auto",
							height: isPreview ? "100%" : "100px",
							display: "flex",
							flexDirection: "row",
							alignItems: isPreview ? "flex-start" : "center",
							position: "relative",
							transformOrigin: "left"
						}}
						initial="start"
						variants={
							isPreview
								? previewLogoVariants
								: {
										start: { scale: 1, transition: { duration: 0.4 } },
										site: { scale: 1, transition: { duration: 0.4 } }
									}
						}
						key="main-logo"
					>
						{isPreview && (
							// Circular badge behind the logo. It is explicitly animated with
							// headerAnimate, because this wrapper's `initial` stops the header's
							// variant labels from being inherited by its children.
							<motion.div
								initial="start"
								animate={headerAnimate}
								variants={previewBadgeVariants}
								css={{
									position: "absolute",
									top: 0,
									left: `calc(50% - ${PREVIEW_BADGE_SIZE / 2}px)`,
									width: PREVIEW_BADGE_SIZE,
									height: PREVIEW_BADGE_SIZE,
									borderRadius: "50%",
									backgroundColor: settings.colors.white,
									boxShadow: PREVIEW_SHADOW,
									// Only show the part below the header bar (and its shadow), so
									// the badge's shadow continues the bar's shadow.
									clipPath: `inset(${PREVIEW_HEADER_SITE_HEIGHT}px -10px -10px -10px)`,
									pointerEvents: "none"
								}}
							/>
						)}
						<Link
							to="/"
							css={{
								margin: "0 !important",
								position: "relative",
								display: isPreview ? "block" : undefined
							}}
						>
							<AnimatePresence mode="wait">
								<motion.div
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 1 }}
								>
									<AppImage
										src={logo}
										alt="Deutsche Gesellschaft für Koloproktologie"
										objectFit="cover"
										height={PREVIEW_LOGO_HEIGHT}
									/>
								</motion.div>
							</AnimatePresence>
						</Link>
					</motion.div>

					<ul css={menuContainer}>
						{mainMenu.map((entry) => [
							<MenuSection
								dropdownItem={{
									name: entry.name,
									key: entry.key,
									link: entry.link,
									color: settings.colors.dark
								}}
								menuItems={entry.menuItems}
								key={entry.key}
							/>
						])}
					</ul>
				</FlexBox>
			</motion.header>
		</>
	);
};

export default Header;
