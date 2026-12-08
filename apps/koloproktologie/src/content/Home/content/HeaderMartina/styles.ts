import settings from "@settings";

const headerButton = {
	textTransform: "none" as const,
	letterSpacing: "0.2px",
	fontSize: "14px",
	fontWeight: 600,
	borderRadius: "4px",
	padding: "10px 18px",
	textDecoration: "none"
};

export const headerMartinaContainer = settings.mq({
	width: "100%",
	backgroundColor: settings.colors.white
});

export const headerMartinaIntro = settings.mq({
	position: "relative",
	width: "100%",
	maxWidth: "960px",
	margin: "0 auto",
	display: "flex",
	minHeight: ["80vh"],
	flexDirection: ["column", "column", "row"] as const,
	alignItems: ["flex-start", "flex-start", "center"],
	gap: ["18px", "24px", "36px"],
	padding: [settings.padding.small, settings.padding.small, 0]
});

export const headerMartinaIntroText = settings.mq({
	position: "relative" as const,
	flex: "1 1 auto",
	minWidth: 0,
	width: "100%",
	// leave room so the logo above the text is fully visible (never cropped)
	paddingTop: ["120px"],
	paddingBottom: "60px",
	h1: {
		position: "relative" as const,
		zIndex: 1,
		maxWidth: "none",
		margin: "0 0 28px !important",
		letterSpacing: "0 !important",
		fontFamily: "Montserrat",
		fontWeight: 400,
		fontSize: ["42px !important", "42px !important", "60px !important"],
		lineHeight: ["48px", "48px", "66px"],
		color: settings.colors.primary,
		strong: {
			display: "block",
			fontWeight: 700
		},
		span: {
			display: "block"
		}
	},
	hr: {
		position: "relative" as const,
		zIndex: 1,
		border: 0,
		height: "1px",
		margin: "0 0 28px",
		backgroundColor: settings.colors.primary,
		opacity: 0.8
	},
	h2: {
		position: "relative" as const,
		zIndex: 1,
		maxWidth: "none",
		margin: "0 0 18px !important",
		letterSpacing: "0 !important",
		fontFamily: "Montserrat",
		fontWeight: 400,
		// fontSize: ["16px", "22px", "24px"],
		lineHeight: 1.3,
		color: settings.colors.primary
	},
	p: {
		position: "relative" as const,
		zIndex: 1,
		maxWidth: "none",
		margin: "0 !important",
		letterSpacing: "0 !important",
		fontFamily: "Montserrat",
		fontWeight: 400,
		fontSize: ["18px"],
		lineHeight: 1.4,
		color: settings.colors.darkgrey
	}
});

export const headerMartinaIntroLogo = settings.mq({
	position: "absolute" as const,
	top: 0,
	left: 0,
	width: ["200px", "260px", "340px"],
	height: "auto",
	opacity: 0.12,
	pointerEvents: "none" as const,
	userSelect: "none" as const,
	zIndex: 0,
	transform: "translateX(-20%) translateY(-20%)"
});

export const headerMartinaProgram = settings.mq({
	position: "relative" as const,
	flex: "0 0 auto",
	alignSelf: ["stretch", "stretch", "flex-end"],
	display: "flex",
	paddingBottom: "60px",
	flexDirection: "column" as const,
	alignItems: ["stretch", "stretch", "flex-end"],
	gap: ["16px", "16px", "20px"],
	width: ["auto", "auto", "340px"],
	zIndex: 1
});

export const headerMartinaAnnouncement = settings.mq({
	display: "flex",
	flexDirection: "column" as const,
	alignItems: "flex-start",
	textAlign: "left" as const,
	backgroundColor: settings.colors.light,
	// border: `1px solid ${settings.colors.primary}`,
	borderRadius: "8px",
	// boxShadow: "0 10px 28px rgba(0, 0, 0, 0.14)",
	padding: ["18px 18px 16px", "20px 22px 18px", "20px 22px 18px"],
	width: ["auto", "auto", "300px"],
	// second box sits slightly offset to the right
	// "&:nth-of-type(even)": {
	// 	alignSelf: ["stretch", "stretch", "flex-end"],
	// 	marginLeft: ["0", "0", "36px"]
	// },
	h3: {
		margin: "0 0 8px !important",
		maxWidth: "none",
		letterSpacing: "0 !important",
		fontFamily: "Montserrat",
		fontWeight: 700,
		fontSize: ["16px", "17px", "18px"],
		lineHeight: 1.3,
		color: settings.colors.primary
	},
	p: {
		margin: "0 !important",
		maxWidth: "none",
		letterSpacing: "0 !important",
		fontFamily: "Montserrat",
		fontWeight: 400,
		fontSize: "14px",
		lineHeight: 1.4,
		color: settings.colors.darkgrey
	}
});

export const headerMartinaAnnouncementButton = {
	paddingTop: "14px",
	display: "flex",
	a: {
		textDecoration: "none !important",
		margin: "0 !important"
	},
	button: {
		...headerButton,
		padding: "8px 18px"
	}
};

export const headerMartinaStage = settings.mq({
	position: "relative",
	width: "100%",
	overflow: "hidden",
	display: "flex",
	alignItems: "flex-end",
	minHeight: ["auto"],
	paddingTop: ["28px", "36px", "60px", "120px"],
	paddingBottom: ["28px", "36px", "60px", "120px"],
	paddingLeft: ["16px", "20px", "28px"],
	paddingRight: ["16px", "20px", "28px"]
});

export const headerMartinaStageImage = {
	position: "absolute" as const,
	inset: 0,
	width: "100%",
	height: "100%",
	objectFit: "cover" as const,
	objectPosition: "50% 90%",
	zIndex: 0
};

export const headerMartinaEvents = settings.mq({
	position: "relative",
	zIndex: 1,
	width: "100%",
	maxWidth: "1100px",
	margin: "0 auto",
	display: "flex",
	flexDirection: ["column", "column", "row"] as const,
	alignItems: "stretch",
	gap: ["16px", "16px", "20px"]
});

export const headerMartinaEvent = settings.mq({
	flex: ["1 1 auto", "1 1 auto", "1 1 0"],
	display: "flex",
	flexDirection: "column" as const,
	alignItems: "center",
	textAlign: "center" as const,
	backgroundColor: settings.colors.white,
	boxShadow: "0 14px 32px rgba(0, 0, 0, 0.16)",
	padding: ["28px 20px 24px", "32px 22px 26px", "36px 20px 28px"],
	minHeight: ["auto", "auto", "180px"],
	borderRadius: "12px",
	h2: {
		margin: "0 0 10px !important",
		maxWidth: "none",
		letterSpacing: "0",
		textAlign: "center",
		fontFamily: "Montserrat",
		fontWeight: 700,
		fontSize: ["18px", "18px", "20px"],
		lineHeight: 1.3,
		color: settings.colors.darkgrey
	},
	p: {
		margin: "0 !important",
		marginBlockEnd: "0 !important",
		maxWidth: "none",
		letterSpacing: "0.2px",
		textAlign: "center",
		fontFamily: "Montserrat",
		fontWeight: 400,
		fontSize: ["14px", "14px", "15px"],
		lineHeight: 1.4,
		color: "#8a8a8a"
	}
});

export const headerMartinaEventButton = {
	marginTop: "auto",
	paddingTop: "12px",
	display: "flex",
	justifyContent: "center",
	button: {
		...headerButton,
		padding: "8px 22px",
		fontSize: "14px"
	}
};

export const headerMartinaIntroImage = {
	display: "block",
	width: "100%",
	minWidth: 0,
	flex: "1 1 auto",
	height: "auto"
};
