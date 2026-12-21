const EVENT = "patwork-home-project-step";

export function requestProjectStep(direction: 1 | -1) {
	if (typeof window === "undefined") return;
	window.dispatchEvent(new CustomEvent(EVENT, { detail: direction }));
}

export function subscribeProjectStep(handler: (direction: 1 | -1) => void) {
	if (typeof window === "undefined") return () => {};
	const listener = (event: Event) => {
		const direction = (event as CustomEvent<1 | -1>).detail;
		if (direction === 1 || direction === -1) handler(direction);
	};
	window.addEventListener(EVENT, listener);
	return () => window.removeEventListener(EVENT, listener);
}
