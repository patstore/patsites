import type { CounterProps } from "./types";
import "./counter.scss";

function pad(value: number) {
	const safe = Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : 0;
	return String(safe).padStart(2, "0");
}

function percentOf(value: number) {
	if (!Number.isFinite(value)) return 0;
	return Math.min(100, Math.max(0, Math.round(value)));
}

function isProgress(
	props: CounterProps
): props is Extract<CounterProps, { progress: number }> {
	return typeof props.progress === "number";
}

const Counter = (props: CounterProps) => {
	const { className, label, live = false, hidden = false } = props;
	const announce = live && !hidden;
	const shared = {
		className: ["ui-counter", className].filter(Boolean).join(" "),
		"aria-hidden": hidden || undefined,
		"aria-live": announce ? ("polite" as const) : undefined,
		"aria-atomic": announce ? (true as const) : undefined
	};

	if (isProgress(props)) {
		const percent = percentOf(props.progress);
		return (
			<p
				{...shared}
				role="progressbar"
				aria-valuenow={percent}
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuetext={`${percent}%`}
				aria-label={hidden ? undefined : (label ?? `${percent} Prozent`)}
			>
				<span className="ui-counter-value">{percent}%</span>
				<span className="ui-counter-track" aria-hidden="true">
					<span
						className="ui-counter-fill"
						style={{ width: `${percent}%` }}
					/>
				</span>
			</p>
		);
	}

	const current = pad(props.value[0]);
	const total = pad(props.value[1]);
	return (
		<p
			{...shared}
			aria-label={hidden ? undefined : (label ?? `${current} von ${total}`)}
		>
			<span className="ui-counter-value">
				{current}/{total}
			</span>
		</p>
	);
};

export default Counter;
