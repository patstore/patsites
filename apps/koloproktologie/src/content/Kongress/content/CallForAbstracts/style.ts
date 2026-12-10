import settings from "@settings";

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
