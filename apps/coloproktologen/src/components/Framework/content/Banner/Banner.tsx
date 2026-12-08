import React, { useState, useEffect } from "react";
// import { Image } from '@components/Image'
import { motion, Variants } from "motion/react";
import { useMediaQuery } from "usehooks-ts";
import settings from "@settings";
import { topline } from "@styles";
import { Button, FlexBox } from "@ui";

export const mediBannerContainer = (isFixed: boolean) =>
	settings.mq({
		position: isFixed ? "fixed" : "relative",
		overflow: "hidden",
		width: "100%",
		backgroundColor: settings.colors.primary,
		bottom: 0,
		zIndex: 10,
		padding: "12px",
		display: "flex",
		justifyContent: "space-evenly",
		alignItems: "center",
		boxShadow: isFixed ? "0 2px 5px rgba(0,0,0,.4)" : "none",
		gap: "12px"
	});

const bannerVariants = {
	visible: {
		opacity: 1,
		y: 0,
		x: "-50%",
		transition: { duration: 0.5, ease: "easeInOut" }
	},
	hidden: {
		opacity: 1,
		y: 300,
		x: "-50%",
		transition: { duration: 0.5, ease: "easeInOut" }
	}
};

const Banner: React.FC<{ isFixed: boolean }> = ({ isFixed }) => {
	const [isVisible, setIsVisible] = useState(true);
	const [formerScrollY, setFormerScrollY] = useState(0);
	const matches = useMediaQuery("(min-width: 768px)", {
		initializeWithValue: false,
		defaultValue: true
	});

	useEffect(() => {
		const handleScroll = () => {
			const newVisible = window.scrollY < formerScrollY;
			if (newVisible !== isVisible) {
				setIsVisible(newVisible);
			}
			if (Math.abs(window.scrollY - formerScrollY) > 100) {
				setFormerScrollY(window.scrollY);
			}
		};

		window.addEventListener("scroll", handleScroll, false);
		return () => window.removeEventListener("scroll", handleScroll, false);
	}, [isVisible, formerScrollY]);

	if (new Date() > new Date("2027-03-18")) {
		return null;
	}

	if (!isFixed) {
		return (
			<div
				css={[
					mediBannerContainer(isFixed),
					{ flexDirection: matches ? "row" : "column", zIndex: 1 }
				]}
			>
				<FlexBox
					direction="row"
					align="end"
					justify="space-between"
					hasFullWidth
					styles={{
						maxWidth: "1080px",
						margin: "0 auto"
					}}
					changeToColumn
				>
					<FlexBox
						direction="column"
						align="start"
						justify="start"
						gap="12px"
					>
						<div
							css={{
								fontWeight: "bold",
								fontSize: "24px",
								color: settings.colors.tertiary
							}}
						>
							Koloproktologie
						</div>
						<div
							css={{
								fontWeight: "bold",
								fontSize: "48px",
								color: "white",
								lineHeight: "1"
							}}
						>
							Next Generation
						</div>
					</FlexBox>
					<div>
						<p css={{ color: settings.colors.white }}>
							Nachwuchsinitiative von DGK und BCD
						</p>
						<Button
							size="large"
							text="Mehr Informationen über die Initiative"
							background={settings.colors.white}
							color={settings.colors.primary}
							externalLink="https://www.coloproktologen.de/Flyer_Next_Generation_DGK2027.pdf"
						/>
					</div>
				</FlexBox>
			</div>
		);
	}

	return (
		<motion.div
			css={[
				mediBannerContainer(isFixed),
				{ left: "50%", flexDirection: matches ? "row" : "column" },
				// Not shown on mobile: there the banner lives in the mobile menu
				settings.mq({
					display: ["none", "none", "none", "flex", "flex"]
				})
			]}
			initial="visible"
			variants={bannerVariants as Variants}
			animate={isVisible ? "visible" : "hidden"}
		>
			<FlexBox
				direction="row"
				align="end"
				justify="space-between"
				hasFullWidth
				styles={{
					maxWidth: "1080px",
					margin: "0 auto"
				}}
				changeToColumn
			>
				<FlexBox direction="column" align="start" justify="start">
					<div
						css={{
							fontWeight: "bold",
							fontSize: "24px",
							color: settings.colors.tertiary
						}}
					>
						Koloproktologie
					</div>
					<div
						css={{
							fontWeight: "bold",
							fontSize: "48px",
							color: "white",
							lineHeight: "1"
						}}
					>
						Next Generation
					</div>
				</FlexBox>
				<div>
					<p css={{ color: settings.colors.white }}>
						Nachwuchsinitiative von DGK und BCD
					</p>
					<Button
						size="large"
						text="Mehr Informationen über die Initiative"
						background={settings.colors.white}
						color={settings.colors.primary}
						externalLink="https://www.coloproktologen.de/Flyer_Next_Generation_DGK2027.pdf"
					/>
				</div>
			</FlexBox>
		</motion.div>
	);
};

export default Banner;
