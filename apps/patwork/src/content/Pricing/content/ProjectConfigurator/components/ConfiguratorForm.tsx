import { useEffect, useId, useRef, type FormEvent } from "react";
import type { ProjectBrief } from "../functions/brief";
import { configuratorCopy } from "../constants/copy";
import FeatureGroups from "./FeatureGroups";
import InfoPanel from "./InfoPanel";
import { useLocaleStore } from "@/i18n/locale";
import { CONTACT_METHODS, GOALS, VISITOR_ACTIONS } from "../constants/options";
import { useConfiguratorStore } from "../store";
import { MATERIAL_KEYS, type ProjectKind } from "../types";
import styles from "../ProjectConfigurator.module.scss";

type ConfiguratorFormProps = {
	formId: string;
	brief: ProjectBrief;
	onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

type ChoiceOption = {
	id: string;
	label: string;
	description?: string;
	size?: number;
};

function Choices({
	type,
	name,
	legend,
	options,
	isSelected,
	onSelect
}: {
	type: "radio" | "checkbox";
	name: string;
	legend: string;
	options: ChoiceOption[];
	isSelected: (id: string) => boolean;
	onSelect: (id: string) => void;
}) {
	return (
		<fieldset>
			<legend className={styles.label}>{legend}</legend>
			<div className={styles.choices}>
				{options.map((option) => {
					const selected = isSelected(option.id);
					return (
						<label
							key={option.id}
							className={
								selected
									? `${styles.choice} ${styles.selected}`
									: styles.choice
							}
						>
							<input
								type={type}
								name={name}
								value={option.id}
								checked={selected}
								onChange={() => onSelect(option.id)}
							/>
							<span className={styles.choiceCopy}>
								<span className={styles.choiceTitle}>
									{option.label}
								</span>
								{option.description ? (
									<span className={styles.choiceLead}>
										{option.description}
									</span>
								) : null}
							</span>
							{typeof option.size === "number" ? (
								<span className={styles.size}>
									+{option.size}
								</span>
							) : null}
						</label>
					);
				})}
			</div>
		</fieldset>
	);
}

const ConfiguratorForm = ({
	formId,
	brief,
	onSubmit
}: ConfiguratorFormProps) => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = configuratorCopy[locale];
	const data = useConfiguratorStore();
	const headingRef = useRef<HTMLHeadingElement>(null);
	const skipFocus = useRef(true);
	const baseId = useId();

	useEffect(() => {
		if (skipFocus.current) {
			skipFocus.current = false;
			return;
		}
		headingRef.current?.focus();
	}, [data.step]);

	const stepCopy = copy.steps[data.step];

	return (
		<form
			id={formId}
			className={styles.form}
			onSubmit={onSubmit}
			noValidate
		>
			<h3 id={`${baseId}-title`} ref={headingRef} tabIndex={-1}>
				{stepCopy.title}
			</h3>
			<p>{stepCopy.lead}</p>

			{data.step === 1 ? (
				<div className={styles.fields}>
					<Choices
						type="radio"
						name={`${baseId}-kind`}
						legend={copy.fields.projectKind}
						options={[
							{
								id: "new",
								label: copy.projectKinds.new,
								description: copy.descriptions.projectKinds.new
							},
							{
								id: "relaunch",
								label: copy.projectKinds.relaunch,
								description:
									copy.descriptions.projectKinds.relaunch
							}
						]}
						isSelected={(id) => data.projectKind === id}
						onSelect={(id) =>
							data.setProjectKind(id as ProjectKind)
						}
					/>
					<div className={styles.field}>
						<label
							className={styles.label}
							htmlFor={`${baseId}-url`}
						>
							{copy.fields.existingUrl}
						</label>
						<p className={styles.hint}>
							{data.projectKind === "relaunch"
								? copy.urlHintRelaunch
								: copy.urlHintNew}
						</p>
						<input
							id={`${baseId}-url`}
							className="contact-form-input"
							value={data.existingUrl}
							maxLength={200}
							inputMode="url"
							autoComplete="url"
							placeholder="https://"
							onChange={(event) =>
								data.setExistingUrl(event.target.value)
							}
						/>
					</div>
				</div>
			) : null}

			{data.step === 2 ? (
				<div className={styles.fields}>
					<Choices
						type="checkbox"
						name={`${baseId}-goals`}
						legend={copy.fields.mainGoal}
						options={GOALS.map((goal) => ({
							id: goal.id,
							label: copy.goals[goal.id] ?? goal.id,
							description: copy.descriptions.goals[goal.id],
							size: goal.size
						}))}
						isSelected={(id) => data.goals.includes(id)}
						onSelect={data.toggleGoal}
					/>
					{data.goals.includes("other") ? (
						<div className={styles.field}>
							<label
								className={styles.label}
								htmlFor={`${baseId}-goal-other`}
							>
								{copy.otherLabel}
							</label>
							<input
								id={`${baseId}-goal-other`}
								className="contact-form-input"
								value={data.mainGoalOther}
								maxLength={160}
								onChange={(event) =>
									data.setMainGoalOther(event.target.value)
								}
							/>
						</div>
					) : null}
				</div>
			) : null}

			{data.step === 3 ? (
				<div className={styles.fields}>
					<Choices
						type="checkbox"
						name={`${baseId}-actions`}
						legend={copy.fields.visitorActions}
						options={VISITOR_ACTIONS.map((action) => ({
							id: action.id,
							label: copy.actions[action.id] ?? action.id,
							description: copy.descriptions.actions[action.id],
							size: action.size
						}))}
						isSelected={(id) => data.visitorActions.includes(id)}
						onSelect={data.toggleVisitorAction}
					/>
					{data.visitorActions.includes("other") ? (
						<div className={styles.field}>
							<label
								className={styles.label}
								htmlFor={`${baseId}-action-other`}
							>
								{copy.otherLabel}
							</label>
							<input
								id={`${baseId}-action-other`}
								className="contact-form-input"
								value={data.visitorActionOther}
								maxLength={160}
								onChange={(event) =>
									data.setVisitorActionOther(
										event.target.value
									)
								}
							/>
						</div>
					) : null}
					<Choices
						type="checkbox"
						name={`${baseId}-contact`}
						legend={copy.fields.contactMethods}
						options={CONTACT_METHODS.map((method) => ({
							id: method.id,
							label: copy.contacts[method.id] ?? method.id,
							description: copy.descriptions.contacts[method.id],
							size: method.size
						}))}
						isSelected={(id) => data.contactMethods.includes(id)}
						onSelect={data.toggleContactMethod}
					/>
				</div>
			) : null}

			{data.step === 4 ? (
				<div className={styles.fields}>
					<label className={`${styles.advanced} ${styles.span}`}>
						<input
							type="checkbox"
							checked={data.advanced}
							onChange={(event) =>
								data.setAdvanced(event.target.checked)
							}
						/>
						<span>
							{copy.advanced}
							<small>{copy.advancedLead}</small>
						</span>
					</label>
					<div className={styles.span}>
						<FeatureGroups copy={copy} />
					</div>
				</div>
			) : null}

			{data.step === 5 ? (
				<div className={styles.fields}>
					<div className={styles.field}>
						<label
							className={styles.label}
							htmlFor={`${baseId}-name`}
						>
							{copy.fields.name}
						</label>
						<input
							id={`${baseId}-name`}
							className="contact-form-input"
							value={data.name}
							maxLength={120}
							autoComplete="name"
							onChange={(event) =>
								data.setName(event.target.value)
							}
						/>
					</div>
					<div className={styles.field}>
						<label
							className={styles.label}
							htmlFor={`${baseId}-email`}
						>
							{copy.fields.email}
						</label>
						<input
							id={`${baseId}-email`}
							className="contact-form-input"
							type="email"
							value={data.email}
							maxLength={160}
							autoComplete="email"
							onChange={(event) =>
								data.setEmail(event.target.value)
							}
						/>
					</div>
					<div className={styles.field}>
						<label
							className={styles.label}
							htmlFor={`${baseId}-phone`}
						>
							{copy.fields.phone}
							<span className={styles.optional}>
								{" "}
								{copy.optional}
							</span>
						</label>
						<input
							id={`${baseId}-phone`}
							className="contact-form-input"
							type="tel"
							value={data.phone}
							maxLength={40}
							autoComplete="tel"
							onChange={(event) =>
								data.setPhone(event.target.value)
							}
						/>
					</div>
					{MATERIAL_KEYS.map((key) => (
						<fieldset key={key}>
							<legend className={styles.label}>
								{copy.materials[key]}
							</legend>
							<div
								className={`${styles.choices} ${styles.choicesInline}`}
							>
								{(["provided", "needed"] as const).map(
									(status) => (
										<label
											key={status}
											className={
												data.materials[key] === status
													? `${styles.choice} ${styles.selected}`
													: styles.choice
											}
										>
											<input
												type="radio"
												name={`${baseId}-material-${key}`}
												value={status}
												checked={
													data.materials[key] ===
													status
												}
												onChange={() =>
													data.setMaterial(
														key,
														status
													)
												}
											/>
											<span className={styles.choiceCopy}>
												<span
													className={
														styles.choiceTitle
													}
												>
													{
														copy.materialStatus[
															status
														]
													}
												</span>
												<span
													className={
														styles.choiceLead
													}
												>
													{
														copy.descriptions
															.materials[status]
													}
												</span>
											</span>
										</label>
									)
								)}
							</div>
						</fieldset>
					))}
					<div className={styles.field}>
						<label
							className={styles.label}
							htmlFor={`${baseId}-note`}
						>
							{copy.fields.materialNote}
							<span className={styles.optional}>
								{" "}
								{copy.optional}
							</span>
						</label>
						<textarea
							id={`${baseId}-note`}
							className="contact-form-textarea"
							value={data.materialNote}
							maxLength={600}
							rows={4}
							// placeholder={data}
							onChange={(event) =>
								data.setMaterialNote(event.target.value)
							}
						/>
					</div>
				</div>
			) : null}

			{data.step === 6 ? (
				<div className={styles.fields}>
					<div className={styles.span}>
						<InfoPanel copy={copy} brief={brief} />
					</div>
				</div>
			) : null}
		</form>
	);
};

export default ConfiguratorForm;
