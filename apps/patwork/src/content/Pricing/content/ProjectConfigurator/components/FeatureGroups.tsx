import { useId } from "react";
import type { ConfiguratorCopy } from "../constants/copy";
import {
	suggestedFunctions,
	unusedFunctions,
	type SiteFunction
} from "../constants/options";
import { useConfiguratorStore } from "../store";
import styles from "../ProjectConfigurator.module.scss";

type FeatureGroupsProps = {
	copy: ConfiguratorCopy;
};

function FunctionChoice({
	copy,
	siteFunction,
	selected,
	onToggle
}: {
	copy: ConfiguratorCopy;
	siteFunction: SiteFunction;
	selected: boolean;
	onToggle: () => void;
}) {
	const label = copy.features[siteFunction.id] ?? siteFunction.id;
	return (
		<label
			className={
				selected ? `${styles.choice} ${styles.selected}` : styles.choice
			}
		>
			<input type="checkbox" checked={selected} onChange={onToggle} />
			<span className={styles.choiceCopy}>
				<span className={styles.choiceTitle}>{label}</span>
				<span className={styles.choiceLead}>
					{copy.descriptions.features[siteFunction.id]}
				</span>
			</span>
		</label>
	);
}

const FeatureGroups = ({ copy }: FeatureGroupsProps) => {
	const goals = useConfiguratorStore((state) => state.goals);
	const visitorActions = useConfiguratorStore(
		(state) => state.visitorActions
	);
	const advanced = useConfiguratorStore((state) => state.advanced);
	const features = useConfiguratorStore((state) => state.features);
	const featureNote = useConfiguratorStore((state) => state.featureNote);
	const toggleFeature = useConfiguratorStore((state) => state.toggleFeature);
	const setFeatureNote = useConfiguratorStore(
		(state) => state.setFeatureNote
	);
	const noteId = useId();
	const suggested = suggestedFunctions({ goals, visitorActions });
	const extra = unusedFunctions({ goals, visitorActions });

	return (
		<div className={styles.groups}>
			{suggested.map((siteFunction) => (
				<FunctionChoice
					key={siteFunction.id}
					copy={copy}
					siteFunction={siteFunction}
					selected={features.includes(siteFunction.id)}
					onToggle={() => toggleFeature(siteFunction.id)}
				/>
			))}
			{advanced && extra.length > 0 ? (
				<div className={styles.additional}>
					<h4 className={styles.additionalHeader}>{copy.advanced}</h4>
					{extra.map((siteFunction) => (
						<FunctionChoice
							key={siteFunction.id}
							copy={copy}
							siteFunction={siteFunction}
							selected={features.includes(siteFunction.id)}
							onToggle={() => toggleFeature(siteFunction.id)}
						/>
					))}
				</div>
			) : null}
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
