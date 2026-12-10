import settings from "@settings";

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
