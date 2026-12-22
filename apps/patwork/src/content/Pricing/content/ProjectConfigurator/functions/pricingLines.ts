import type { Locale } from "@/i18n/locale";
import type { ConfiguratorCopy } from "../constants/copy";
import type { ConfiguratorData } from "../types";
import { calculatePricing, type PriceRange } from "./pricing";

function formatEuro(value: number, locale: Locale) {
	return new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-GB", {
		style: "currency",
		currency: "EUR",
		maximumFractionDigits: 0
	}).format(Math.round(value));
}

function formatRange(
	range: PriceRange,
	locale: Locale,
	copy: ConfiguratorCopy
) {
	if (range.min === 0 && range.max === 0) return copy.pricing.included;
	if (Math.round(range.min) === Math.round(range.max)) {
		return formatEuro(range.min, locale);
	}
	return `${copy.pricing.from} ${formatEuro(range.min, locale)} ${copy.pricing.to} ${formatEuro(range.max, locale)}`;
}

function formatDiscount(website: number, configuration: number) {
	if (website <= 0 && configuration <= 0) return null;
	if (website === configuration) return `-${website}%`;
	const parts = [];
	if (website > 0) parts.push(`-${website}%`);
	if (configuration > 0) parts.push(`-${configuration}%`);
	return parts.join(" / ");
}

function tableLine(name: string, tags: string, price: string) {
	return tags ? `${name} | ${tags} | ${price}` : `${name} | ${price}`;
}

export function pricingToLines(
	data: ConfiguratorData,
	copy: ConfiguratorCopy,
	locale: Locale
) {
	const pricing = calculatePricing(data);
	const discount = formatDiscount(
		pricing.website.discountPercent,
		pricing.configuration.discountPercent
	);
	const total = formatRange(pricing.total, locale, copy);
	const lines = [
		copy.pricing.summary,
		discount ? `${total} (${discount})` : total,
		"",
		tableLine(
			copy.pricing.basePrice,
			"",
			formatEuro(pricing.startPrice, locale)
		)
	];

	for (const module of pricing.modules) {
		const tags = module.tags
			.map((tag) => copy.pricing.tags[tag])
			.join(", ");
		lines.push(
			tableLine(
				copy.pricing.modules[module.id] ?? module.id,
				tags,
				formatRange(module.combined, locale, copy)
			)
		);
	}

	lines.push(tableLine(copy.pricing.total, "", total), "");
	lines.push(
		copy.pricing.duration(
			Math.round(pricing.durationUnits),
			pricing.weeks
		)
	);
	lines.push(copy.pricing.pages(pricing.pages));
	lines.push(copy.pricing.cms(pricing.cmsEntries));
	lines.push(copy.pricing.forms(pricing.forms));
	if (pricing.customItems.length > 0) {
		lines.push(
			`${copy.pricing.custom}: ${pricing.customItems
				.map((id) => copy.pricing.modules[id] ?? id)
				.join(", ")}`
		);
	}
	if (pricing.hasShop) lines.push(copy.pricing.shop);
	return lines;
}
