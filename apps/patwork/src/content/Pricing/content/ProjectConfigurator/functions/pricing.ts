import type { ConfiguratorData } from "../types";
import {
	BASIC_DURATION,
	BASIC_DURATION_NO_DESIGN,
	DISCOUNT_PERCENT,
	HOURLY_RATE,
	PRICING_MODULES,
	START_PRICE,
	START_PRICE_NO_DESIGN,
	WEEKLY_CAPACITY,
	type PricingModule,
	type PricingTag
} from "../constants/pricing";

export type PriceRange = {
	min: number;
	max: number;
};

export type PricedModule = {
	id: string;
	tags: PricingTag[];
	websiteHours: number;
	configurationHours: number;
	variability: number;
	website: PriceRange;
	configuration: PriceRange;
	combined: PriceRange;
	custom: boolean;
	shop: boolean;
};

export type CategoryPrice = {
	hours: number;
	discountPercent: number;
	undiscounted: PriceRange;
	total: PriceRange;
};

export type PricingResult = {
	hasExistingWebsite: boolean;
	startPrice: number;
	modules: PricedModule[];
	website: CategoryPrice;
	configuration: CategoryPrice;
	total: PriceRange;
	durationUnits: number;
	weeks: number;
	pages: number;
	cmsEntries: number;
	forms: number;
	customItems: string[];
	hasShop: boolean;
	monthlyFee: {
		amount: number;
		plus: boolean;
	};
};

/** Monthly hosting fee from the configuration hours. */
export function monthlyFeeFor(configurationHours: number) {
	if (configurationHours <= 3) return { amount: 6, plus: false };
	if (configurationHours <= 6) return { amount: 12, plus: false };
	if (configurationHours <= 12) return { amount: 18, plus: false };
	return { amount: 24, plus: true };
}

function hoursOf(value: PricingModule["website"]) {
	return value === "included" ? 0 : value;
}

function rangeFor(hours: number, variability: number): PriceRange {
	return {
		min: hours * HOURLY_RATE,
		max: hours * HOURLY_RATE * variability
	};
}

function addRange(left: PriceRange, right: PriceRange): PriceRange {
	return {
		min: left.min + right.min,
		max: left.max + right.max
	};
}

function discountFor(hours: number) {
	return Math.floor(hours / 10) * DISCOUNT_PERCENT;
}

function applyDiscount(range: PriceRange, discountPercent: number): PriceRange {
	const factor = 1 - discountPercent / 100;
	return {
		min: range.min * factor,
		max: range.max * factor
	};
}

function moduleActive(
	module: PricingModule,
	data: ConfiguratorData,
	activeIds: Set<string>
) {
	if (module.disabled) return false;
	if (module.always) return true;
	if (module.countFrom) {
		return module.countFrom.some((id) => activeIds.has(id));
	}
	if (module.functions?.some((id) => data.features.includes(id))) return true;
	if (module.goals?.some((id) => data.goals.includes(id))) return true;
	if (module.actions?.some((id) => data.visitorActions.includes(id))) {
		return true;
	}
	return false;
}

export function hasExistingWebsite(data: ConfiguratorData) {
	return data.projectKind === "relaunch";
}

export function calculatePricing(data: ConfiguratorData): PricingResult {
	const existingWebsite = hasExistingWebsite(data);
	const startPrice = existingWebsite ? START_PRICE_NO_DESIGN : START_PRICE;
	const activeIds = new Set<string>();
	const modules: PricedModule[] = [];

	for (const module of PRICING_MODULES) {
		if (module.countFrom) continue;
		if (!moduleActive(module, data, activeIds)) continue;
		activeIds.add(module.id);
		const websiteHours = hoursOf(module.website);
		const configurationHours = hoursOf(module.configuration);
		modules.push({
			id: module.id,
			tags: module.tags,
			websiteHours,
			configurationHours,
			variability: module.variability,
			website: rangeFor(websiteHours, module.variability),
			configuration: rangeFor(configurationHours, module.variability),
			combined: addRange(
				rangeFor(websiteHours, module.variability),
				rangeFor(configurationHours, module.variability)
			),
			custom: module.tags.includes("custom"),
			shop: module.tags.includes("shop")
		});
	}

	const categories = PRICING_MODULES.find(
		(module) => module.id === "categories"
	);
	if (categories && moduleActive(categories, data, activeIds)) {
		const selected =
			categories.countFrom?.filter((id) => activeIds.has(id)).length ?? 0;
		const configurationHours = selected * hoursOf(categories.configuration);
		modules.push({
			id: categories.id,
			tags: categories.tags,
			websiteHours: 0,
			configurationHours,
			variability: categories.variability,
			website: rangeFor(0, categories.variability),
			configuration: rangeFor(configurationHours, categories.variability),
			combined: rangeFor(configurationHours, categories.variability),
			custom: false,
			shop: false
		});
	}

	const websiteHours = modules.reduce(
		(sum, module) => sum + module.websiteHours,
		0
	);
	const configurationHours = modules.reduce(
		(sum, module) => sum + module.configurationHours,
		0
	);

	const websiteUndiscounted = modules.reduce(
		(sum, module) => addRange(sum, module.website),
		{ min: startPrice, max: startPrice }
	);
	const configurationUndiscounted = modules.reduce(
		(sum, module) => addRange(sum, module.configuration),
		{ min: 0, max: 0 }
	);
	const websiteDiscount = discountFor(websiteHours);
	const configurationDiscount = discountFor(configurationHours);
	const website = {
		hours: websiteHours,
		discountPercent: websiteDiscount,
		undiscounted: websiteUndiscounted,
		total: applyDiscount(websiteUndiscounted, websiteDiscount)
	};
	const configuration = {
		hours: configurationHours,
		discountPercent: configurationDiscount,
		undiscounted: configurationUndiscounted,
		total: applyDiscount(configurationUndiscounted, configurationDiscount)
	};
	const durationUnits =
		(existingWebsite ? BASIC_DURATION_NO_DESIGN : BASIC_DURATION) +
		websiteHours +
		configurationHours;

	return {
		hasExistingWebsite: existingWebsite,
		startPrice,
		modules,
		website,
		configuration,
		total: addRange(website.total, configuration.total),
		durationUnits,
		weeks: Math.max(1, Math.ceil(durationUnits / WEEKLY_CAPACITY)),
		pages: modules.filter((module) => module.tags.includes("page")).length,
		cmsEntries: modules.filter((module) => module.tags.includes("cms"))
			.length,
		forms: modules.filter((module) => module.tags.includes("form")).length,
		customItems: modules
			.filter((module) => module.custom)
			.map((module) => module.id),
		hasShop: modules.some((module) => module.shop),
		monthlyFee: monthlyFeeFor(configurationHours)
	};
}
