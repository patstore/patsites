import type { ConfiguratorCopy } from "../constants/copy";
import type { StepIndex } from "../types";
import styles from "../ProjectConfigurator.module.scss";

const Pagination = ({
	steps,
	currentStep,
	setStep,
	copy,
	isComplete
}: {
	steps: StepIndex[];
	currentStep: number;
	setStep: (step: number) => void;
	copy: ConfiguratorCopy;
	isComplete: (step: StepIndex) => boolean;
}) => {
	return (
		<nav className={styles.progress} aria-label={copy.title}>
			{steps.map((step, index) => {
				const item = copy.steps[step];
				let previousComplete = true;

				for (let i = 1; i < step; i++) {
					if (!isComplete(i as StepIndex)) {
						previousComplete = false;
						break;
					}
				}
				const clickable = step === 1 || previousComplete;
				const className = [
					styles.step,
					clickable ? styles.complete : styles.incomplete,
					step === currentStep ? styles.current : ""
				]
					.filter(Boolean)
					.join(" ");
				return (
					<button
						key={step}
						type="button"
						className={className}
						disabled={!clickable}
						aria-current={step === currentStep ? "step" : undefined}
						aria-label={item.title}
						onClick={() => {
							if (!clickable) return;
							setStep(step);
						}}
					>
						<span className={styles.marker}>
							<span className={styles.progress_number}>
								{step}
							</span>
							{index < steps.length - 1 ? (
								<span
									className={styles.connector}
									aria-hidden="true"
								/>
							) : null}
						</span>
						<span className={styles.stepCopy}>
							<span className={styles.stepTitle}>
								{item.title}
							</span>
							<span className={styles.stepLead}>{item.lead}</span>
						</span>
					</button>
				);
			})}
		</nav>
	);
};

export default Pagination;
