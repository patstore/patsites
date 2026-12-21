import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useLocaleStore } from "@/i18n/locale";
import { studioCopy } from "../../copy";
import styles from "../../Studio.module.scss";

const faqIds = [
	"kosten",
	"funktionen",
	"inhalte",
	"hosting",
	"app",
	"seo"
] as const;

type FaqItemId = (typeof faqIds)[number];

const Faq = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = studioCopy[locale];
	const [openIds, setOpenIds] = useState<Set<FaqItemId>>(new Set());

	const questions: Record<FaqItemId, string> = {
		kosten: copy.faqKosten,
		funktionen: copy.faqFunktionen,
		inhalte: copy.faqInhalte,
		hosting: copy.faqHosting,
		app: copy.faqApp,
		seo: copy.faqSeo
	};

	const toggle = (id: FaqItemId) => {
		setOpenIds((current) => {
			const next = new Set(current);
			if (next.has(id)) {
				next.delete(id);
			} else {
				next.add(id);
			}
			return next;
		});
	};

	return (
		<section
			id="faq"
			className={styles.chapter}
			aria-labelledby="faq-heading"
		>
			<h2 id="faq-heading" className={styles.chapterTitle}>
				{copy.faq}
			</h2>
			<div className={styles.faqList}>
				{faqIds.map((id) => {
					const isOpen = openIds.has(id);
					const panelId = `faq-panel-${id}`;
					const buttonId = `faq-button-${id}`;

					return (
						<div
							key={id}
							className={`${styles.faqItem}${isOpen ? ` ${styles.faqItemOpen}` : ""}`}
						>
							<h3>
								<button
									id={buttonId}
									type="button"
									className={styles.faqButton}
									aria-expanded={isOpen}
									aria-controls={panelId}
									onClick={() => toggle(id)}
								>
									<span>{questions[id]}</span>
									<span
										className={styles.faqIcon}
										aria-hidden="true"
									>
										{isOpen ? "−" : "+"}
									</span>
								</button>
							</h3>
							<div
								id={panelId}
								role="region"
								aria-labelledby={buttonId}
								hidden={!isOpen}
								className={styles.faqPanel}
							>
								{id === "kosten" ? (
									<p>
										{copy.faqKostenAnswer}{" "}
										<Link to="/preise">
											{copy.faqKostenLink}
										</Link>
										.
									</p>
								) : null}
								{id === "funktionen" ? (
									<>
										<p>{copy.faqFunktionenLead}</p>
										<ul className={styles.moduleList}>
											{copy.modules.map((module) => (
												<li key={module.name}>
													<strong>
														{module.name}
													</strong>
													<span>
														{module.description}
													</span>
												</li>
											))}
										</ul>
									</>
								) : null}
								{id === "inhalte" ? (
									<p>{copy.faqInhalteAnswer}</p>
								) : null}
								{id === "hosting" ? (
									<p>
										{copy.faqHostingBefore}{" "}
										<a
											href="https://www.netcup.com/de"
											target="_blank"
											rel="noopener noreferrer"
										>
											https://www.netcup.com/de
										</a>
										. {copy.faqHostingAfter}{" "}
										<a
											href="https://www.netcup.com/de/kontakt/datenschutzerklaerung"
											target="_blank"
											rel="noopener noreferrer"
										>
											{copy.faqHostingPrivacy}
										</a>
										.
									</p>
								) : null}
								{id === "app" ? (
									<p>{copy.faqAppAnswer}</p>
								) : null}
								{id === "seo" ? (
									<p>{copy.faqSeoAnswer}</p>
								) : null}
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
};

export default Faq;
