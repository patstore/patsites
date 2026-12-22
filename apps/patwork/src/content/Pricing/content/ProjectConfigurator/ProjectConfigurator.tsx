import { useEffect, useId, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useLocaleStore } from "@/i18n/locale";
import { buildBrief } from "./functions/brief";
import ConfiguratorForm from "./components/ConfiguratorForm";
import { configuratorCopy } from "./constants/copy";
import { ProjectConfiguratorSlideIn, type SlideInKey } from "./content";
import { useExtractedBusiness } from "./functions/extractBusiness";
import { pdfFilename } from "./functions/pdf";
import {
	configuratorData,
	hasConfiguratorData,
	useConfiguratorStore
} from "./store";
import { submitConfiguration } from "./submitConfiguration";
import type { StepIndex } from "./types";
import { isStepComplete, missingFields } from "./functions/validate";
import styles from "./ProjectConfigurator.module.scss";
import Pagination from "./components/Pagination";
import { X } from "lucide-react";

const PRIOR_STEPS = [1, 2, 3, 4, 5] as const;

const ProjectConfigurator = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = configuratorCopy[locale];
	const data = useConfiguratorStore();
	const extracted = useExtractedBusiness(data.description);
	const formId = useId();
	const [mounted, setMounted] = useState(false);
	const [slideOpen, setSlideOpen] = useState(false);
	const [slideKey, setSlideKey] = useState<SlideInKey | null>(null);
	const [showIntro, setShowIntro] = useState(true);
	const [attempted, setAttempted] = useState(false);
	const [_hintToken, setHintToken] = useState(0);
	const [honeypot, setHoneypot] = useState("");
	const [sending, setSending] = useState(false);
	const [notice, setNotice] = useState<
		"success" | "error" | "unavailable" | null
	>(null);

	const snapshot = configuratorData(data);
	const brief = buildBrief(snapshot, extracted, copy);
	const missing = missingFields(snapshot, snapshot.step, copy);
	const complete = PRIOR_STEPS.every((step) =>
		isStepComplete(snapshot, step, copy)
	);
	const canStart =
		snapshot.title.trim().length > 0 &&
		snapshot.description.trim().length > 0;
	const plannerTitle = snapshot.title.trim()
		? `${copy.planner} - ${snapshot.title.trim()}`
		: copy.planner;
	const found = [
		extracted.businessType,
		extracted.location,
		extracted.employees
			? /^\d+$/.test(extracted.employees)
				? `${extracted.employees} ${copy.info.employees}`
				: extracted.employees
			: "",
		extracted.audience,
		extracted.businessModel
	].filter(Boolean);

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		setAttempted(false);
		setHintToken((token) => token + 1);
	}, [snapshot.step]);

	useEffect(() => {
		if (showIntro) return;
		const html = document.documentElement;
		const previous = html.style.overflow;
		html.style.overflow = "hidden";

		function onKey(event: KeyboardEvent) {
			if (event.key === "Escape" && !slideOpen) {
				setSlideOpen(false);
				setNotice(null);
				setShowIntro(true);
			}
		}

		window.addEventListener("keydown", onKey);
		return () => {
			html.style.overflow = previous;
			window.removeEventListener("keydown", onKey);
		};
	}, [showIntro, slideOpen]);

	function openStep(step: StepIndex) {
		data.setStarted(true);
		data.setStep(step);
		setShowIntro(false);
	}

	function openSlide(key: SlideInKey) {
		setSlideKey(key);
		setSlideOpen(true);
	}

	function closeModal() {
		setSlideOpen(false);
		setNotice(null);
		setShowIntro(true);
	}

	function restart() {
		data.reset();
		setSlideOpen(false);
		setSlideKey(null);
		setNotice(null);
		setAttempted(false);
		setHoneypot("");
		setShowIntro(true);
	}

	function showHint() {
		setAttempted(true);
		setHintToken((token) => token + 1);
	}

	function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (missing.length > 0) {
			showHint();
			return;
		}
		if (snapshot.step < 6) {
			data.setStep((snapshot.step + 1) as StepIndex);
		}
	}

	async function sendInquiry() {
		if (!complete) {
			showHint();
			return;
		}
		setSending(true);
		setNotice(null);
		const result = await submitConfiguration({
			brief,
			copy,
			honeypot,
			name: snapshot.name,
			email: snapshot.email,
			phone: snapshot.phone
		});
		setSending(false);
		if (result.ok) {
			setNotice("success");
			return;
		}
		setNotice(result.reason);
	}

	function download() {
		if (!complete) {
			showHint();
			return;
		}
		setSlideOpen(false);
		const previousTitle = document.title;
		document.title = pdfFilename(snapshot.title).replace(/\.pdf$/, "");
		const restoreTitle = () => {
			document.title = previousTitle;
			window.removeEventListener("afterprint", restoreTitle);
		};
		window.addEventListener("afterprint", restoreTitle);
		window.print();
	}

	const modal =
		mounted && !showIntro
			? createPortal(
					<div
						className={`${styles.modalOverlay} configuratorPrintRoot`}
						data-lenis-prevent=""
					>
						<div
							className={styles.modal}
							role="dialog"
							aria-modal="true"
							aria-labelledby="project-planner-title"
						>
							<header className={styles.modalHeader}>
								<h2 id="project-planner-title">
									{plannerTitle}
								</h2>
								<div className={styles.modalTools}>
									<button
										type="button"
										className={styles.modalInfo}
										onClick={() => openSlide("info")}
									>
										{copy.infoToggle}
									</button>
									<button
										type="button"
										className={styles.modalClose}
										aria-label={copy.close}
										onClick={closeModal}
									>
										<X size={18} />
									</button>
								</div>
							</header>
							<div className={styles.workspace}>
								<aside className={styles.rail}>
									<Pagination
										steps={[1, 2, 3, 4, 5, 6]}
										currentStep={snapshot.step}
										setStep={(step) =>
											openStep(step as StepIndex)
										}
										copy={copy}
										isComplete={(step) =>
											step === 6
												? PRIOR_STEPS.every((item) =>
														isStepComplete(
															snapshot,
															item,
															copy
														)
													)
												: isStepComplete(
														snapshot,
														step,
														copy
													)
										}
									/>
								</aside>
								<div className={styles.main}>
									<div
										className={styles.scroll}
										data-lenis-prevent=""
									>
										<ConfiguratorForm
											formId={formId}
											brief={brief}
											onSubmit={onSubmit}
											onExplainTag={openSlide}
										/>
									</div>
								</div>
							</div>
							<div className={styles.modalBar}>
								<div className={styles.modalActions}>
									<button
										type="button"
										className={styles.back}
										onClick={() => {
											if (snapshot.step > 1) {
												data.setStep(
													(snapshot.step -
														1) as StepIndex
												);
											}
										}}
										disabled={snapshot.step === 1}
									>
										{copy.back}
									</button>
								</div>

								<div className={styles.modalMessages}>
									{attempted && missing.length > 0 ? (
										<p
											className={styles.modalError}
											role="alert"
										>
											{copy.missingLabel}:{" "}
											{missing.join(" · ")}
										</p>
									) : null}
									{notice ? (
										<p
											className={styles.modalNotice}
											role="status"
										>
											{notice === "success"
												? copy.submit.success
												: notice === "unavailable"
													? copy.submit.unavailable
													: copy.submit.error}
										</p>
									) : null}
								</div>
								<div className={styles.modalActions}>
									{snapshot.step < 6 ? (
										<button
											type="submit"
											form={formId}
											className={
												missing.length > 0
													? `${styles.next} ${styles.blocked}`
													: styles.next
											}
											aria-disabled={missing.length > 0}
										>
											{copy.next}
										</button>
									) : (
										<div className={styles.modalActions}>
											<button
												type="button"
												onClick={download}
												disabled={!complete}
											>
												{copy.printPdf}
											</button>
											<button
												type="button"
												className={styles.next}
												onClick={() =>
													void sendInquiry()
												}
												disabled={!complete || sending}
											>
												{sending
													? copy.submit.sending
													: copy.submit.send}
											</button>
										</div>
									)}
								</div>
								<div
									className={styles.honeypot}
									aria-hidden="true"
								>
									<label htmlFor={`${formId}-website`}>
										Website
									</label>
									<input
										id={`${formId}-website`}
										tabIndex={-1}
										autoComplete="off"
										value={honeypot}
										onChange={(event) =>
											setHoneypot(event.target.value)
										}
									/>
								</div>
							</div>
							<ProjectConfiguratorSlideIn
								isOpen={slideOpen}
								setIsOpen={setSlideOpen}
								contentKey={slideKey}
								brief={brief}
							/>
						</div>
					</div>,
					document.body
				)
			: null;

	return (
		<section id="projekt-konfigurator" className={styles.root}>
			<div
				className={styles.start}
				inert={!showIntro}
				aria-hidden={!showIntro}
			>
				<div className={styles.startFields}>
					<div className={styles.field}>
						<label
							className={styles.label}
							htmlFor="configurator-title"
						>
							{copy.fields.title}
						</label>
						<input
							id="configurator-title"
							className="contact-form-input"
							value={snapshot.title}
							maxLength={120}
							autoComplete="organization"
							onChange={(event) =>
								data.setTitle(event.target.value)
							}
						/>
					</div>
					<div className={styles.field}>
						<label
							className={styles.label}
							htmlFor="configurator-description"
						>
							{copy.fields.description}
						</label>
						<ul className={styles.prompts}>
							{copy.prompts.map((prompt) => (
								<li key={prompt}>{prompt}</li>
							))}
						</ul>
						<textarea
							id="configurator-description"
							className="contact-form-textarea"
							value={snapshot.description}
							maxLength={1500}
							rows={8}
							onChange={(event) =>
								data.setDescription(event.target.value)
							}
						/>
						{snapshot.description.trim().length > 0 ? (
							<div className={styles.found}>
								<p className={styles.label}>
									{copy.foundLabel}
								</p>
								{found.length > 0 ? (
									<ul>
										{found.map((item) => (
											<li key={item}>{item}</li>
										))}
									</ul>
								) : (
									<p className={styles.hint}>
										{copy.foundEmpty}
									</p>
								)}
							</div>
						) : null}
					</div>
					<div className={styles.startActions}>
						<button
							type="button"
							className={styles.startButton}
							onClick={() => openStep(snapshot.step)}
							disabled={!canStart}
						>
							{copy.startButton}
						</button>
						<button
							type="button"
							className={styles.restartButton}
							disabled={!hasConfiguratorData(snapshot)}
							onClick={restart}
						>
							{copy.restart}
						</button>
					</div>
				</div>
			</div>
			{modal}
		</section>
	);
};

export default ProjectConfigurator;
