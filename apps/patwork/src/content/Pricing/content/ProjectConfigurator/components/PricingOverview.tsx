import { Info } from "lucide-react";
import type { Locale } from "@/i18n/locale";
import type { ConfiguratorCopy } from "../constants/copy";
import type { PricingTag } from "../constants/pricing";
import type { SlideInKey } from "../content";
import { calculatePricing, type PriceRange } from "../functions/pricing";
import type { ConfiguratorData } from "../types";
import styles from "../ProjectConfigurator.module.scss";

type PricingOverviewProps = {
	copy: ConfiguratorCopy;
	data: ConfiguratorData;
	locale: Locale;
	onExplainTag: (key: SlideInKey) => void;
};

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
	if (website === configuration) return `−${website}%`;
	const parts = [];
	if (website > 0) parts.push(`−${website}%`);
	if (configuration > 0) parts.push(`−${configuration}%`);
	return parts.join(" / ");
}

function TagList({
	tags,
	copy,
	onExplainTag
}: {
	tags: PricingTag[];
	copy: ConfiguratorCopy;
	onExplainTag: (tag: PricingTag) => void;
}) {
	if (tags.length === 0) return null;
	return (
		<ul className={styles.pricingTags}>
			{tags.map((tag) => (
				<li key={tag}>
					<button
						type="button"
						className={styles.tagButton}
						onClick={() => onExplainTag(tag)}
					>
						<span>{copy.pricing.tags[tag]}</span>
						<span className={styles.tagHelp} aria-hidden="true">
							?
						</span>
					</button>
				</li>
			))}
		</ul>
	);
}

const PricingOverview = ({
	copy,
	data,
	locale,
	onExplainTag
}: PricingOverviewProps) => {
	const pricing = calculatePricing(data);
	const discount = formatDiscount(
		pricing.website.discountPercent,
		pricing.configuration.discountPercent
	);
	const monthlyFee = `${formatEuro(pricing.monthlyFee.amount, locale)}${
		pricing.monthlyFee.plus ? "+" : ""
	}`;

	return (
		<div className={styles.pricingOverview}>
			<section className={styles.pricingCategory}>
				<header className={styles.pricingHead}>
					<h4>{copy.pricing.summary}</h4> <br />
					<p className={styles.pricingHeadPrice}>
						{discount ? (
							<span className={styles.pricingDiscount}>
								{discount}
							</span>
						) : null}
						<span>{formatRange(pricing.total, locale, copy)}</span>
					</p>
				</header>
				<div className={styles.pricingTableWrap}>
					<table className={styles.pricingTable}>
						<thead>
							<tr>
								<th>{copy.pricing.basePrice}</th>
								<th className={styles.pricingTagsCell} />
								<th>{copy.pricing.total}</th>
							</tr>
						</thead>
						<tbody>
							{pricing.modules.map((module) => (
								<tr key={module.id}>
									<td scope="row">
										<span>
											{copy.pricing.modules[module.id] ??
												module.id}
										</span>
										<div
											className={styles.pricingTagsMobile}
										>
											<TagList
												tags={module.tags}
												copy={copy}
												onExplainTag={onExplainTag}
											/>
										</div>
									</td>
									<td className={styles.pricingTagsCell}>
										<TagList
											tags={module.tags}
											copy={copy}
											onExplainTag={onExplainTag}
										/>
									</td>
									<td>
										{formatRange(
											module.combined,
											locale,
											copy
										)}
									</td>
								</tr>
							))}
						</tbody>
						<tfoot>
							<tr>
								<td>
									<span>{copy.pricing.total}</span>
								</td>
								<td className={styles.pricingTagsCell} />
								<td>
									{formatRange(pricing.total, locale, copy)}
								</td>
							</tr>
						</tfoot>
					</table>
				</div>
			</section>
			<section className={styles.pricingSummary}>
				<p className={styles.pricingTotal}>
					<strong>{formatRange(pricing.total, locale, copy)}</strong>
				</p>
				<p>
					{copy.pricing.duration(
						Math.round(pricing.durationUnits),
						pricing.weeks
					)}
				</p>
				<p>{copy.pricing.pages(pricing.pages)}</p>
				<p>{copy.pricing.cms(pricing.cmsEntries)}</p>
				<p>{copy.pricing.forms(pricing.forms)}</p>
				{pricing.customItems.length > 0 ? (
					<p>
						{copy.pricing.custom}:{" "}
						{pricing.customItems
							.map((id) => copy.pricing.modules[id] ?? id)
							.join(", ")}
					</p>
				) : null}
				{pricing.hasShop ? <p>{copy.pricing.shop}</p> : null}
				<div className={styles.monthlyFee}>
					<p>
						{copy.pricing.monthlyFee}
						<button
							type="button"
							className={styles.monthlyFeeInfo}
							aria-label={copy.pricing.monthlyFee}
							onClick={() => onExplainTag("monthlyFee")}
						>
							<Info size={14} aria-hidden="true" />
						</button>
					</p>
					<p>{monthlyFee}</p>
				</div>
			</section>
			<p className={styles.pricingEstimateNote}>
				{copy.pricing.estimateNote}
			</p>
		</div>
	);
};

export default PricingOverview;
