export const HOURLY_RATE = 70;
export const START_PRICE = 1850;
export const START_PRICE_NO_DESIGN = 1250;
export const DISCOUNT_PERCENT = 5;
export const BASIC_DURATION = 24;
export const BASIC_DURATION_NO_DESIGN = 16;
export const WEEKLY_CAPACITY = 12;

export type PricingTag =
	| "page"
	| "subpages"
	| "cms"
	| "form"
	| "custom"
	| "shop";

export type ModuleHours = number | "included";

export type PricingModule = {
	id: string;
	website: ModuleHours;
	configuration: ModuleHours;
	variability: number;
	tags: PricingTag[];
	always?: boolean;
	disabled?: boolean;
	functions?: readonly string[];
	goals?: readonly string[];
	actions?: readonly string[];
	countFrom?: readonly string[];
};

export const PRICING_MODULES: PricingModule[] = [
	{
		id: "home",
		always: true,
		website: "included",
		configuration: "included",
		variability: 1,
		tags: ["page"]
	},
	{
		id: "imprint",
		always: true,
		website: "included",
		configuration: "included",
		variability: 1,
		tags: ["page"]
	},
	{
		id: "privacy",
		always: true,
		website: "included",
		configuration: "included",
		variability: 1,
		tags: ["page"]
	},
	{
		id: "news",
		always: true,
		website: "included",
		configuration: "included",
		variability: 1,
		tags: ["cms"]
	},
	{
		id: "contactForm",
		always: true,
		website: "included",
		configuration: "included",
		variability: 1,
		tags: ["form", "cms"]
	},
	{
		id: "basicSeo",
		always: true,
		website: "included",
		configuration: "included",
		variability: 1,
		tags: []
	},
	{
		id: "articles",
		functions: ["blog"],
		website: 4,
		configuration: 1,
		variability: 1.4,
		tags: ["page", "subpages", "cms"]
	},
	{
		id: "projects",
		functions: ["projects"],
		website: 4,
		configuration: 1,
		variability: 1.4,
		tags: ["page", "subpages", "cms"]
	},
	{
		id: "downloads",
		actions: ["download"],
		website: 2,
		configuration: 1,
		variability: 1.2,
		tags: ["page", "cms"]
	},
	{
		id: "calendar",
		functions: ["calendar"],
		website: 3,
		configuration: 1,
		variability: 1.4,
		tags: ["page", "cms"]
	},
	{
		id: "groups",
		functions: ["groups"],
		website: 4,
		configuration: 1,
		variability: 1.5,
		tags: ["page", "subpages", "cms"]
	},
	{
		id: "categories",
		countFrom: ["calendar", "groups", "downloads", "articles", "events"],
		website: 0,
		configuration: 0.5,
		variability: 1,
		tags: ["cms"]
	},
	{
		id: "events",
		functions: ["eventPage"],
		website: 8,
		configuration: 4,
		variability: 1.5,
		tags: ["cms", "page", "subpages", "form"]
	},
	{
		id: "email",
		functions: ["newsletter"],
		website: 0,
		configuration: 8,
		variability: 1.2,
		tags: ["cms", "form"]
	},
	{
		id: "businessSeo",
		disabled: true,
		website: 0,
		configuration: 8,
		variability: 1.2,
		tags: ["cms"]
	},
	{
		id: "multilingual",
		goals: ["multilingual"],
		functions: ["multilingual"],
		website: 1,
		configuration: 4,
		variability: 2,
		tags: ["cms"]
	},
	{
		id: "search",
		functions: ["search"],
		website: 8,
		configuration: 2,
		variability: 1.5,
		tags: ["page"]
	},
	{
		id: "portal",
		functions: ["portal"],
		website: 12,
		configuration: 4,
		variability: 2,
		tags: ["cms", "subpages"]
	},
	{
		id: "booking",
		functions: ["booking"],
		website: 8,
		configuration: 6,
		variability: 1.6,
		tags: ["page", "subpages", "cms", "form"]
	},
	{
		id: "integrations",
		functions: ["integrations"],
		website: 4,
		configuration: 1,
		variability: 4,
		tags: ["custom"]
	},
	{
		id: "shop",
		functions: ["ecommerce"],
		website: 28,
		configuration: 28,
		variability: 1.6,
		tags: ["custom", "shop", "cms", "form"]
	}
];
