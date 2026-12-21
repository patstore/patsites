import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { ConfiguratorCopy } from "../constants/copy";
import { suggestedGroups } from "../constants/options";
import { useConfiguratorStore } from "../store";
import styles from "../ProjectConfigurator.module.scss";

function firstUndoneGroup(groups: { id: string }[], doneGroups: string[]) {
	return groups.find((group) => !doneGroups.includes(group.id))?.id ?? null;
}

type FeatureGroupsProps = {
	copy: ConfiguratorCopy;
};

const FeatureGroups = ({ copy }: FeatureGroupsProps) => {
	const step = useConfiguratorStore((state) => state.step);
	const visitorActions = useConfiguratorStore(
		(state) => state.visitorActions
	);
	const advanced = useConfiguratorStore((state) => state.advanced);
	const features = useConfiguratorStore((state) => state.features);
	const doneGroups = useConfiguratorStore((state) => state.doneGroups);
	const featureNote = useConfiguratorStore((state) => state.featureNote);
	const toggleFeature = useConfiguratorStore((state) => state.toggleFeature);
	const markGroupDone = useConfiguratorStore((state) => state.markGroupDone);
	const setFeatureNote = useConfiguratorStore(
		(state) => state.setFeatureNote
	);
	const noteId = useId();
	const groups = suggestedGroups({ visitorActions, advanced });
	const suggestedKey = groups.map((group) => group.id).join("|");
	const [openId, setOpenId] = useState<string | null>(() => {
		const state = useConfiguratorStore.getState();
		if (state.step !== 4) return null;
		return firstUndoneGroup(suggestedGroups(state), state.doneGroups);
	});
	const wasOnFunctions = useRef(false);

	useEffect(() => {
		const onFunctions = step === 4;
		const entered = onFunctions && !wasOnFunctions.current;
		wasOnFunctions.current = onFunctions;
		if (!onFunctions) return;

		const state = useConfiguratorStore.getState();
		const currentGroups = suggestedGroups(state);
		if (entered) {
			setOpenId(firstUndoneGroup(currentGroups, state.doneGroups));
			return;
		}
		setOpenId((current) =>
			current && currentGroups.some((group) => group.id === current)
				? current
				: null
		);
	}, [step, suggestedKey]);

	return (
		<div className={styles.groups}>
			{groups.map((group) => {
				const open = openId === group.id;
				const done = doneGroups.includes(group.id);
				const panelId = `configurator-group-${group.id}`;
				const selectedSize = group.features
					.filter((feature) => features.includes(feature.id))
					.reduce((sum, feature) => sum + feature.size, 0);
				const groupLabel = copy.groups[group.id] ?? group.id;

				return (
					<div key={group.id} className={styles.group}>
						<button
							type="button"
							className={styles.groupToggle}
							aria-expanded={open}
							aria-controls={panelId}
							onClick={() =>
								setOpenId((current) =>
									current === group.id ? null : group.id
								)
							}
						>
							<span className={styles.groupTitle}>
								<Check
									size={14}
									aria-hidden="true"
									className={
										done
											? `${styles.check} ${styles.on}`
											: styles.check
									}
								/>
								{groupLabel}
								{done ? (
									<span className={styles.sr}>
										{copy.done}
									</span>
								) : null}
							</span>
							<span className={styles.groupMeta}>
								{selectedSize > 0 ? (
									<span className={styles.size}>
										+{selectedSize}
									</span>
								) : null}
								<ChevronDown
									size={14}
									aria-hidden="true"
									className={
										open
											? `${styles.chevron} ${styles.open}`
											: styles.chevron
									}
								/>
							</span>
						</button>
						{open ? (
							<div id={panelId} className={styles.groupPanel}>
								{group.features.map((feature) => {
									const selected = features.includes(
										feature.id
									);
									const featureLabel =
										copy.features[feature.id] ?? feature.id;
									return (
										<label
											key={feature.id}
											className={
												selected
													? `${styles.choice} ${styles.selected}`
													: styles.choice
											}
										>
											<input
												type="checkbox"
												checked={selected}
												onChange={() =>
													toggleFeature(feature.id)
												}
											/>
											<span className={styles.choiceCopy}>
												<span
													className={
														styles.choiceTitle
													}
												>
													{featureLabel}
												</span>
												<span
													className={
														styles.choiceLead
													}
												>
													{
														copy.descriptions
															.features[
															feature.id
														]
													}
												</span>
											</span>
											<span className={styles.size}>
												+{feature.size}
											</span>
										</label>
									);
								})}
								<button
									type="button"
									className={styles.done}
									onClick={() => {
										markGroupDone(group.id);
										setOpenId(null);
									}}
								>
									<Check size={14} aria-hidden="true" />
									{copy.done}
								</button>
							</div>
						) : null}
					</div>
				);
			})}
			<div className={styles.field}>
				<label className={styles.hint} htmlFor={noteId}>
					{copy.missingFeature}
				</label>
				<textarea
					id={noteId}
					className="contact-form-textarea"
					value={featureNote}
					maxLength={600}
					rows={4}
					onChange={(event) => setFeatureNote(event.target.value)}
				/>
			</div>
		</div>
	);
};

export default FeatureGroups;
