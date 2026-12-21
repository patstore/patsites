export function copyScrollOffsets(
	source: HTMLElement,
	clone: HTMLElement
): void {
	const sourceNodes = [
		source,
		...Array.from(source.querySelectorAll<HTMLElement>("*"))
	];
	const cloneNodes = [
		clone,
		...Array.from(clone.querySelectorAll<HTMLElement>("*"))
	];
	const offsets: Array<[HTMLElement, number, number]> = [];
	sourceNodes.forEach((node, index) => {
		const target = cloneNodes[index];
		if (!target || (!node.scrollLeft && !node.scrollTop)) return;
		offsets.push([target, node.scrollLeft, node.scrollTop]);
	});
	if (offsets.length === 0) return;

	// A clone has no layout until it is in the document, and the browser
	// clamps scroll offsets written before that. Apply after layout, then
	// once more on the next frame in case the first write was still clamped.
	const apply = () => {
		if (!clone.isConnected) return;
		void clone.offsetHeight;
		for (const [target, left, top] of offsets) {
			if (!target.isConnected) continue;
			if (left) target.scrollLeft = left;
			if (top) target.scrollTop = top;
		}
	};
	apply();
	requestAnimationFrame(apply);
}

export function elementByTransitionId(
	root: ParentNode,
	id: string
): HTMLElement | null {
	const node = root.querySelector(`[data-transition-id="${CSS.escape(id)}"]`);
	return node instanceof HTMLElement ? node : null;
}
