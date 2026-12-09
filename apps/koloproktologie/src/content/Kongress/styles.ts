import settings from "@settings";

export const upcomingKongressContainer = settings.mq({
	color: settings.colors.white,
	h2: {
		maxWidth: "100%"
	},
	a: {
		color: `${settings.colors.white} !important`
	}
});

const congressRed = "#e30613";

/* ---------------------------------------------------------------------- */
/* Event information                                                       */
/* ---------------------------------------------------------------------- */

export const eventInfoGrid = settings.mq({
	display: "grid",
	gridTemplateColumns: ["1fr", "1fr 1fr", "1fr 1fr", "repeat(4, 1fr)"],
	gap: ["12px", "12px", "16px"],
	width: "100%",
	alignItems: "stretch"
});

export const eventInfoItem = settings.mq({
	display: "flex",
	flexDirection: "column",
	justifyContent: "center",
	gap: "2px",
	minWidth: 0,
	padding: `${settings.sizes.medium} ${settings.sizes.veryLarge}`,
	backgroundColor: settings.colors.white,
	borderTop: `4px solid ${settings.colors.primary}`,
	boxShadow: "0 4px 14px rgba(0, 0, 0, 0.06)",
	span: {
		fontSize: "12px",
		fontWeight: 600,
		letterSpacing: "1.6px",
		textTransform: "uppercase",
		color: settings.colors.primary
	},
	strong: {
		fontSize: ["18px", "18px", "20px"],
		fontWeight: 600,
		lineHeight: 1.25,
		color: settings.colors.dark
	}
});

export const eventInfoButton = settings.mq({
	display: "flex",
	alignItems: "center",
	justifyContent: ["flex-start", "flex-start", "flex-end"],
	padding: [0, 0, `0 0 0 ${settings.sizes.medium}`]
});

/* ---------------------------------------------------------------------- */
/* Steps                                                                   */
/* ---------------------------------------------------------------------- */

export const stepsList = settings.mq({
	display: "grid",
	gridTemplateColumns: ["1fr 1fr", "1fr 1fr", "repeat(4, 1fr)"],
	gap: ["8px", "12px", "12px"],
	width: "100%",
	margin: 0,
	padding: 0,
	listStyle: "none"
});

export const stepButton = ({
	selected,
	completed,
	locked
}: {
	selected: boolean;
	completed: boolean;
	locked: boolean;
}) =>
	settings.mq({
		position: "relative",
		display: "flex",
		alignItems: "center",
		gap: settings.sizes.medium,
		width: "100%",
		height: "100%",
		minHeight: "64px",
		padding: `${settings.sizes.medium} ${settings.sizes.large}`,
		textAlign: "left",
		fontFamily: "Montserrat",
		borderRadius: settings.sizes.medium,
		border: `1px solid ${
			selected ? settings.colors.primary : "rgba(1, 102, 170, 0.18)"
		}`,
		backgroundColor: selected
			? settings.colors.primary
			: settings.colors.white,
		color: selected ? settings.colors.white : settings.colors.dark,
		boxShadow: selected
			? "0 6px 18px rgba(1, 102, 170, 0.35)"
			: "0 2px 8px rgba(0, 0, 0, 0.05)",
		opacity: locked ? 0.5 : 1,
		cursor: locked ? "not-allowed" : "pointer",
		transition:
			"background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
		":hover:not(:disabled)": {
			transform: "translateY(-2px)",
			boxShadow: "0 6px 18px rgba(1, 102, 170, 0.25)"
		},
		":focus-visible": {
			outline: `3px solid ${settings.colors.secondary}`,
			outlineOffset: "2px"
		},
		".step-index": {
			flexShrink: 0,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			width: "30px",
			height: "30px",
			borderRadius: "50%",
			fontSize: "14px",
			fontWeight: 700,
			backgroundColor: selected
				? settings.colors.white
				: completed
					? settings.colors.secondary
					: settings.colors.primaryLight,
			color: selected
				? settings.colors.primary
				: completed
					? settings.colors.white
					: settings.colors.primary
		},
		".step-label": {
			display: "block",
			fontSize: ["13px", "14px", "14px"],
			fontWeight: 600,
			lineHeight: 1.25
		},
		".step-status": {
			display: "block",
			marginTop: "2px",
			fontSize: "10px",
			fontWeight: 500,
			letterSpacing: "1.2px",
			textTransform: "uppercase",
			opacity: 0.75
		}
	});

/* ---------------------------------------------------------------------- */
/* Slider                                                                  */
/* ---------------------------------------------------------------------- */

export const sliderViewport = settings.mq({
	position: "relative",
	width: "100%",
	marginTop: settings.sizes.extraLarge,
	// clip only horizontally, so shadows and the check badge stay visible
	overflowX: "clip",
	overflowY: "visible"
});

export const sliderSlide = settings.mq({
	width: "100%",
	paddingTop: "14px",
	paddingBottom: "24px"
});

/* ---------------------------------------------------------------------- */
/* Step boxes                                                              */
/* ---------------------------------------------------------------------- */

export const congressBox = settings.mq({
	position: "relative",
	display: "flex",
	flexDirection: "column",
	gap: "36px",
	width: "100%",
	backgroundColor: settings.colors.white,
	borderRadius: settings.sizes.medium,
	padding: [
		settings.sizes.large,
		settings.sizes.veryLarge,
		settings.sizes.extraLarge
	],
	boxShadow: "0 6px 24px rgba(0, 0, 0, 0.08)",
	h3: {
		marginTop: 0,
		marginBottom: settings.sizes.medium
	}
});

export const completedBadge = settings.mq({
	position: "absolute",
	top: "-14px",
	right: "20px",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	width: "32px",
	height: "32px",
	borderRadius: "50%",
	backgroundColor: settings.colors.secondary,
	color: settings.colors.white,
	border: `3px solid ${settings.colors.white}`,
	boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
	zIndex: 2
});

/* ---------------------------------------------------------------------- */
/* Step 1: announcement                                                    */
/* ---------------------------------------------------------------------- */

export const announcementBox = settings.mq({
	position: "relative",
	display: "grid",
	gridTemplateColumns: ["1fr", "1fr", "1.4fr 1fr"],
	gap: ["24px", "24px", "36px"],
	alignItems: "center",
	background: `linear-gradient(135deg, ${settings.colors.white} 0%, #e8f0f9 100%)`
});

export const announcementWatermark = settings.mq({
	position: "absolute",
	right: "16px",
	bottom: "16px",
	width: ["220px", "280px", "340px"],
	opacity: 0.06,
	pointerEvents: "none"
});

export const announcementText = settings.mq({
	position: "relative",
	display: "flex",
	flexDirection: "column",
	gap: settings.sizes.medium,
	".announcement-kicker": {
		margin: 0,
		fontSize: ["22px", "26px", "30px"],
		fontWeight: 700,
		lineHeight: 1.1,
		color: settings.colors.primary
	},
	".announcement-banner": {
		margin: 0,
		maxWidth: "none",
		letterSpacing: "1px",
		padding: `${settings.sizes.medium} ${settings.sizes.large}`,
		backgroundColor: settings.colors.primary,
		color: settings.colors.white,
		fontSize: ["22px", "26px", "32px"],
		fontWeight: 700,
		lineHeight: 1.15,
		display: "flex",
		flexDirection: "column"
	},
	".announcement-city": {
		color: congressRed,
		WebkitTextStroke: `1px ${settings.colors.white}`,
		textShadow: "0 0 1px #fff"
	},
	".announcement-date": {
		margin: 0,
		fontSize: ["20px", "22px", "24px"],
		fontWeight: 700,
		color: settings.colors.primary
	},
	".announcement-venue": {
		margin: 0,
		fontSize: ["15px", "16px", "18px"],
		fontWeight: 700,
		letterSpacing: "0.5px",
		textTransform: "uppercase",
		color: settings.colors.primary
	},
	".announcement-save": {
		margin: `${settings.sizes.medium} 0 0 0`,
		fontSize: ["24px", "28px", "32px"],
		fontWeight: 700,
		letterSpacing: "1px",
		textTransform: "uppercase",
		color: congressRed
	}
});

export const announcementSide = settings.mq({
	position: "relative",
	display: "flex",
	flexDirection: "column",
	alignItems: "center",
	gap: settings.sizes.extraLarge
});

export const announcementYear = settings.mq({
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	width: ["120px", "140px", "160px"],
	height: ["120px", "140px", "160px"],
	borderRadius: "50%",
	backgroundColor: settings.colors.primary,
	color: settings.colors.white,
	border: `5px solid ${settings.colors.white}`,
	boxShadow: `0 0 0 3px ${settings.colors.primary}, 0 6px 18px rgba(1, 102, 170, 0.35)`,
	fontSize: ["28px", "32px", "36px"],
	fontWeight: 700
});

export const announcementSociety = settings.mq({
	display: "flex",
	alignItems: "center",
	gap: settings.sizes.large,
	img: {
		width: "64px",
		height: "64px",
		flexShrink: 0
	},
	p: {
		margin: 0,
		fontSize: "15px",
		lineHeight: 1.3,
		color: settings.colors.primary
	}
});

/* ---------------------------------------------------------------------- */
/* Step 2: call for abstracts                                              */
/* ---------------------------------------------------------------------- */

export const abstractLead = settings.mq({
	display: "grid",
	gridTemplateColumns: ["1fr", "1fr", "1fr 1fr"],
	gap: ["12px", "18px", "30px"],
	strong: {
		color: settings.colors.primary,
		fontWeight: 700
	}
});

export const abstractDeadline = settings.mq({
	display: "inline-block",
	width: "fit-content",
	marginTop: settings.sizes.medium,
	padding: "4px 10px",
	borderRadius: "3px",
	backgroundColor: settings.colors.primary,
	color: settings.colors.white,
	fontSize: "12px",
	fontWeight: 600,
	letterSpacing: "1.4px",
	textTransform: "uppercase"
});

export const abstractTopics = settings.mq({
	display: "grid",
	gridTemplateColumns: ["1fr", "1fr", "repeat(3, 1fr)"],
	gap: settings.sizes.large,
	counterReset: "abstract-topic"
});

export const abstractTopic = settings.mq({
	position: "relative",
	counterIncrement: "abstract-topic",
	padding: `${settings.sizes.veryLarge} ${settings.sizes.large} ${settings.sizes.large}`,
	backgroundColor: settings.colors.lightgrey,
	borderTop: `4px solid ${settings.colors.primary}`,
	"&::before": {
		content: "counter(abstract-topic, decimal-leading-zero)",
		display: "block",
		fontSize: "36px",
		fontWeight: 700,
		lineHeight: 1,
		marginBottom: settings.sizes.medium,
		color: settings.colors.primaryLight
	},
	h4: {
		marginTop: 0,
		marginBottom: settings.sizes.small,
		color: settings.colors.primary
	},
	p: {
		margin: 0,
		fontSize: "15px",
		lineHeight: 1.5
	}
});

export const abstractActions = settings.mq({
	display: "flex",
	flexDirection: ["column", "row", "row"],
	alignItems: ["flex-start", "center", "center"],
	gap: settings.sizes.extraLarge
});

/* ---------------------------------------------------------------------- */
/* Step 4: review                                                          */
/* ---------------------------------------------------------------------- */

export const reviewSwitch = settings.mq({
	display: "flex",
	flexWrap: "wrap",
	gap: settings.sizes.small,
	width: "fit-content",
	padding: "4px",
	borderRadius: "22px",
	backgroundColor: settings.colors.lightgrey
});

export const reviewPanel = settings.mq({
	minHeight: "240px"
});

export const summaryStyle = settings.mq({
	width: "fit-content",
	color: settings.colors.white,
	fontSize: settings.fontSize.small,
	cursor: "pointer",
	backgroundColor: settings.colors.primary,
	listStyle: "none",
	padding: settings.padding.small,
	borderRadius: settings.sizes.medium
});
