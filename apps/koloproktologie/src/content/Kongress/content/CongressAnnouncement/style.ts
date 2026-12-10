import settings from "@settings";

const congressRed = "#e30613";

export const announcementBox = settings.mq({
	position: "relative",
	display: "grid",
	gridTemplateColumns: ["1fr", "1fr", "1.4fr 1fr"],
	gap: ["24px", "24px", "36px"],
	alignItems: "center"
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
