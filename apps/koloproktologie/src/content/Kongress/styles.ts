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

/* ---------------------------------------------------------------------- */
/* Event information                                                       */
/* ---------------------------------------------------------------------- */

export const headlineContainer = settings.mq({
	paddingTop: ["30px", "30px", "60px", "60px"],
	h1: {
		margin: "0 !important"
	}
});

export const eventInfoGrid = settings.mq({
	display: "flex",
	flexDirection: ["row", "row", "row"],
	flexWrap: "wrap",
	alignItems: "center",
	justifyContent: "flex-start",
	gap: ["12px"],
	width: "100%"
});

export const eventInfoItem = settings.mq({
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	gap: settings.sizes.medium,
	minWidth: 0,
	svg: {
		flexShrink: 0,
		color: settings.colors.primary
	}
});

export const eventInfoButton = settings.mq({
	display: "flex",
	alignItems: "center",
	marginLeft: [0, 0, "auto"]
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
		border: `2px solid ${
			locked ? settings.colors.grey : settings.colors.primary
		}`,
		backgroundColor: selected
			? settings.colors.primary
			: settings.colors.primaryLight,
		color: selected ? settings.colors.white : settings.colors.dark,
		boxShadow: selected
			? "0 6px 18px rgba(1, 102, 170, 0.35)"
			: "0 2px 8px rgba(0, 0, 0, 0.05)",
		opacity: locked ? 0.5 : 1,
		cursor: locked ? "not-allowed" : "pointer",
		transition:
			"background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
		":hover:not(:disabled)": {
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
	overflowX: "visible",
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
/* Archive                                                                 */
/* ---------------------------------------------------------------------- */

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
