export type CompoundSplit = {
	word: string;
	parts: string[];
};

const MIN_WORD = 8;
const MIN_STEM = 5;
const MIN_EDGE = 4;
const MIN_PIECE = 3;
const LINKERS = ["ens", "es", "en", "er", "ns", "e", "n", "s"];
const UNKNOWN_LINKERS = ["s", "n"];
const INFLECTIONS = ["innen", "ern", "es", "en", "er", "in", "e", "n", "s"];
const REJECTED_TAILS = new Set([
	"isch",
	"ische",
	"ischen",
	"lich",
	"liche",
	"lichen",
	"heit",
	"keit",
	"chen",
	"lein",
	"ing",
	"ung",
	"ier",
	"eien"
]);

type Compiled = {
	ordered: string[];
	known: Set<string>;
};

type Range = {
	from: number;
	to: number;
};

let cachedStems: readonly string[] | null = null;
let cachedCompiled: Compiled | null = null;

export function fold(value: string) {
	return value
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.replaceAll("ß", "ss");
}

function compile(stems: readonly string[]): Compiled {
	const known = new Set<string>();
	for (const stem of stems) {
		const folded = fold(stem);
		if (folded.length >= MIN_EDGE) known.add(folded);
	}
	const ordered = [...known].sort(
		(a, b) => b.length - a.length || a.localeCompare(b)
	);
	return { ordered, known };
}

function compiledFrom(stems: readonly string[]) {
	if (cachedStems === stems && cachedCompiled) return cachedCompiled;
	cachedStems = stems;
	cachedCompiled = compile(stems);
	return cachedCompiled;
}

function foldSpans(value: string) {
	let folded = "";
	const origin: number[] = [];
	let unit = 0;
	for (const char of value) {
		const piece = fold(char);
		for (let index = 0; index < piece.length; index++) origin.push(unit);
		folded += piece;
		unit += char.length;
	}
	origin.push(unit);
	return { folded, origin };
}

function onBoundary(origin: number[], index: number) {
	if (index <= 0 || index >= origin.length - 1) return true;
	return origin[index] !== origin[index - 1];
}

function startsAt(word: string, index: number, stem: string, origin: number[]) {
	return (
		word.startsWith(stem, index) &&
		onBoundary(origin, index) &&
		onBoundary(origin, index + stem.length)
	);
}

function stemAllowed(word: string, index: number, stem: string) {
	if (stem.length >= MIN_STEM) return true;
	return index > 0 && index + stem.length === word.length;
}

function stemAt(
	word: string,
	index: number,
	compiled: Compiled,
	origin: number[]
) {
	for (const stem of compiled.ordered) {
		if (!startsAt(word, index, stem, origin)) continue;
		if (!stemAllowed(word, index, stem)) continue;
		return stem;
	}
	return "";
}

function linkerAt(
	word: string,
	index: number,
	compiled: Compiled,
	origin: number[],
	linkers: string[]
) {
	for (const linker of linkers) {
		const next = index + linker.length;
		if (!word.startsWith(linker, index) || !onBoundary(origin, next)) {
			continue;
		}
		if (stemAt(word, next, compiled, origin)) return linker.length;
	}
	return 0;
}

function isInflection(value: string) {
	return INFLECTIONS.includes(value);
}

function takeStem(
	word: string,
	index: number,
	compiled: Compiled,
	origin: number[],
	hasLeft: boolean
) {
	for (const stem of compiled.ordered) {
		if (!startsAt(word, index, stem, origin)) continue;
		if (!stemAllowed(word, index, stem)) continue;
		const next = index + stem.length;
		if (next === word.length) {
			if (hasLeft) return stem;
			continue;
		}
		if (isInflection(word.slice(next))) {
			return hasLeft ? stem : "";
		}
		if (linkerAt(word, next, compiled, origin, LINKERS)) return stem;
		if (stemAt(word, next, compiled, origin)) return stem;
		const tail = word.slice(next);
		if (tail.length >= MIN_PIECE && !REJECTED_TAILS.has(tail)) {
			return stem;
		}
	}
	return "";
}

function findStem(
	word: string,
	from: number,
	compiled: Compiled,
	origin: number[]
) {
	for (let index = from; index < word.length; index++) {
		const stem = takeStem(word, index, compiled, origin, true);
		if (stem) return { index, stem };
	}
	return null;
}

function segment(word: string, origin: number[], compiled: Compiled) {
	if (word.length < MIN_WORD || compiled.known.has(word)) return null;

	const parts: Range[] = [];
	let index = 0;

	while (index < word.length) {
		const stem = takeStem(word, index, compiled, origin, parts.length > 0);
		if (stem) {
			const from = index;
			index += stem.length;
			parts.push({ from, to: index });
			if (isInflection(word.slice(index))) break;
			index += linkerAt(word, index, compiled, origin, LINKERS);
			continue;
		}

		const found = findStem(word, index + 1, compiled, origin);
		if (!found) {
			const tail = word.slice(index);
			if (
				parts.length === 0 ||
				tail.length < MIN_PIECE ||
				REJECTED_TAILS.has(tail)
			) {
				return null;
			}
			parts.push({ from: index, to: word.length });
			break;
		}

		let gapEnd = found.index;
		for (const linker of UNKNOWN_LINKERS) {
			if (gapEnd - index <= linker.length) continue;
			if (!word.endsWith(linker, gapEnd)) continue;
			if (!onBoundary(origin, gapEnd - linker.length)) continue;
			gapEnd -= linker.length;
			break;
		}
		if (gapEnd - index < MIN_PIECE) return null;
		parts.push({ from: index, to: gapEnd });
		index = found.index;
	}

	const knownPart = parts.some((part) =>
		compiled.known.has(word.slice(part.from, part.to))
	);
	if (parts.length < 2 || !knownPart) return null;
	const last = parts[parts.length - 1];
	const lastText = word.slice(last.from, last.to);
	if (!compiled.known.has(lastText) && REJECTED_TAILS.has(lastText)) {
		return null;
	}
	return parts;
}

function startsAsNoun(word: string) {
	const first = word.charAt(0);
	return first !== first.toLocaleLowerCase("de-DE");
}

function surface(
	word: string,
	origin: number[],
	from: number,
	to: number,
	nounCase: boolean
) {
	const slice = word.slice(origin[from] ?? 0, origin[to] ?? word.length);
	if (!nounCase || !slice) return slice;
	const first = slice.charAt(0);
	const upper = first.toLocaleUpperCase("de-DE");
	if (first === upper) return slice;
	return upper + slice.slice(1);
}

function rangesToParts(
	word: string,
	origin: number[],
	ranges: Range[],
	nounCase: boolean
) {
	return ranges.map((range) =>
		surface(word, origin, range.from, range.to, nounCase)
	);
}

export function splitCompound(word: string, stems: readonly string[]) {
	const compiled = compiledFrom(stems);
	const { folded, origin } = foldSpans(word);
	const ranges = segment(folded, origin, compiled);
	if (!ranges) return [];
	return rangesToParts(word, origin, ranges, startsAsNoun(word));
}

function inflectedStem(word: string, origin: number[], compiled: Compiled) {
	for (const stem of compiled.ordered) {
		if (!startsAt(word, 0, stem, origin)) continue;
		const rest = word.slice(stem.length);
		if (!isInflection(rest) || !onBoundary(origin, stem.length)) continue;
		return stem.length;
	}
	return 0;
}

export function nounElements(word: string, stems: readonly string[]) {
	const parts = splitCompound(word, stems);
	if (parts.length > 0) return parts;
	const compiled = compiledFrom(stems);
	const { folded, origin } = foldSpans(word);
	const stemLength = inflectedStem(folded, origin, compiled);
	if (!stemLength) return [];
	return [surface(word, origin, 0, stemLength, startsAsNoun(word))];
}

export function splitCompounds(text: string, stems: readonly string[]) {
	const seen = new Set<string>();
	const splits: CompoundSplit[] = [];
	for (const word of text.match(/\p{L}{8,}/gu) ?? []) {
		const key = fold(word);
		if (seen.has(key)) continue;
		const parts = splitCompound(word, stems);
		if (parts.length < 2) continue;
		seen.add(key);
		splits.push({ word, parts });
	}
	return splits;
}
