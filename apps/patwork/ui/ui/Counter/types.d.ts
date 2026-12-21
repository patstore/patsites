export type CounterProps = {
	className?: string;
	/** Spoken name. Defaults to the visible fraction or percentage. */
	label?: string;
	/** Announce updates to assistive technology. */
	live?: boolean;
	/** Hide the value from the accessibility tree when it is repeated nearby. */
	hidden?: boolean;
} & (
	| {
			/** Current and total, rendered as 01/05. */
			value: readonly [number, number];
			progress?: never;
	  }
	| {
			/** Progress from 0 to 100, rendered as 42%. */
			progress: number;
			value?: never;
	  }
);
