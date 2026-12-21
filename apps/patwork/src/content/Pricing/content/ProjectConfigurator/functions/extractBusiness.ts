import { useEffect, useState } from "react";
import { EMPTY_EXTRACTION, type ExtractedBusiness } from "../types";
import { fold, nounElements } from "./splitCompound";

type Nlp = typeof import("compromise").default;
type Doc = ReturnType<Nlp>;

const TAGS = {
	BusinessType: { isA: "Noun" },
	EmployeeWord: { isA: "Noun" },
	Cue: { isA: "Noun" },
	AudienceWord: { isA: "Noun" },
	ModelWord: { isA: "Noun" }
};

const GERMAN_BUSINESS_TYPES = [
	"tischler",
	"tischlerei",
	"schreiner",
	"schreinerei",
	"elektriker",
	"maler",
	"malerbetrieb",
	"klempner",
	"installateur",
	"dachdecker",
	"maurer",
	"zimmermann",
	"schlosser",
	"metallbau",
	"gärtner",
	"gärtnerei",
	"florist",
	"bäcker",
	"bäckerei",
	"konditor",
	"metzger",
	"fleischer",
	"friseur",
	"restaurant",
	"café",
	"cafe",
	"bistro",
	"hotel",
	"pension",
	"museum",
	"galerie",
	"theater",
	"atelier",
	"werkstatt",
	"manufaktur",
	"agentur",
	"studio",
	"praxis",
	"arztpraxis",
	"zahnarzt",
	"physiotherapie",
	"heilpraktiker",
	"apotheke",
	"kanzlei",
	"anwalt",
	"notar",
	"steuerberater",
	"architekt",
	"architekturbüro",
	"ingenieur",
	"beratung",
	"verein",
	"stiftung",
	"schule",
	"kita",
	"kindergarten",
	"bibliothek",
	"verlag",
	"buchhandlung",
	"boutique",
	"startup",
	"handwerker",
	"fotograf",
	"fotografie",
	"designer",
	"künstler",
	"keramik",
	"juwelier",
	"optiker",
	"fahrschule",
	"coach",
	"immobilien",
	"makler",
	"winzer",
	"brauerei",
	"bauernhof"
];

const ENGLISH_BUSINESS_TYPES = [
	"carpenter",
	"electrician",
	"plumber",
	"painter",
	"roofer",
	"mason",
	"locksmith",
	"gardener",
	"florist",
	"baker",
	"bakery",
	"butcher",
	"hairdresser",
	"gallery",
	"workshop",
	"agency",
	"clinic",
	"practice",
	"dentist",
	"pharmacy",
	"lawyer",
	"architect",
	"engineer",
	"consultant",
	"charity",
	"nonprofit",
	"school",
	"library",
	"publisher",
	"bookstore",
	"photographer",
	"artist",
	"pottery",
	"brewery",
	"winery",
	"farm",
	"craftsman"
];

const BUSINESS_TYPES = [...GERMAN_BUSINESS_TYPES, ...ENGLISH_BUSINESS_TYPES];

const EMPLOYEE_WORDS = [
	"mitarbeiter",
	"mitarbeiterin",
	"mitarbeiterinnen",
	"mitarbeitern",
	"mitarbeitende",
	"mitarbeitenden",
	"angestellte",
	"angestellten",
	"beschäftigte",
	"beschäftigten",
	"personen",
	"köpfe",
	"kollegen",
	"kolleginnen",
	"belegschaft",
	"team",
	"employees",
	"employee",
	"staff",
	"workers",
	"colleagues",
	"members"
];

const AUDIENCE_CUES = ["zielgruppe", "audience", "customers", "kundschaft"];
const LOCATION_CUES = ["standort", "location", "sitz", "sitzort"];
const MODEL_CUES = ["geschäftsmodell", "geschaeftsmodell", "businessmodel"];

const AUDIENCE_WORDS = [
	"privatkunden",
	"geschäftskunden",
	"firmenkunden",
	"familien",
	"patienten",
	"studenten",
	"touristen",
	"architekten",
	"bauherren",
	"mieter",
	"eltern",
	"senioren",
	"homeowners",
	"families",
	"patients",
	"students",
	"tourists",
	"architects",
	"businesses",
	"consumers",
	"clients"
];

const MODEL_WORDS = [
	"b2b",
	"b2c",
	"einzelhandel",
	"großhandel",
	"handwerk",
	"dienstleistung",
	"auftragsfertigung",
	"abonnement",
	"mitgliedschaft",
	"subscription",
	"saas",
	"retail",
	"wholesale",
	"nonprofit",
	"e-commerce",
	"ecommerce"
];

const NUMBER_WORDS: Record<string, number> = {
	zwei: 2,
	two: 2,
	drei: 3,
	three: 3,
	vier: 4,
	four: 4,
	funf: 5,
	five: 5,
	sechs: 6,
	six: 6,
	sieben: 7,
	seven: 7,
	acht: 8,
	eight: 8,
	neun: 9,
	nine: 9,
	zehn: 10,
	ten: 10,
	elf: 11,
	eleven: 11,
	zwolf: 12,
	twelve: 12,
	zwanzig: 20,
	twenty: 20,
	dreissig: 30,
	thirty: 30,
	vierzig: 40,
	forty: 40,
	funfzig: 50,
	fifty: 50,
	hundert: 100,
	hundred: 100
};

const PHRASES: { pattern: string; kind: CueKind }[] = [
	{ pattern: "business model", kind: "model" },
	{ pattern: "target group", kind: "audience" },
	{ pattern: "based in", kind: "location" },
	{ pattern: "located in", kind: "location" },
	{ pattern: "ansässig in", kind: "location" }
];

type CueKind = "audience" | "location" | "model";

type NumberJson = {
	text?: string;
	number?: { num?: number | null };
};

let nlpPromise: Promise<Nlp> | null = null;

function clean(value: string) {
	return value
		.replace(/\s+/g, " ")
		.replace(/^[\s:.;,–—-]+|[\s:.;,–—-]+$/g, "")
		.trim();
}

function addWords(
	lexicon: Record<string, string>,
	words: string[],
	tag: string
) {
	for (const word of words) {
		lexicon[word] = tag;
		lexicon[fold(word)] = tag;
	}
}

function buildLexicon() {
	const lexicon: Record<string, string> = {};
	addWords(lexicon, BUSINESS_TYPES, "BusinessType");
	addWords(lexicon, EMPLOYEE_WORDS, "EmployeeWord");
	addWords(lexicon, AUDIENCE_CUES, "Cue");
	addWords(lexicon, LOCATION_CUES, "Cue");
	addWords(lexicon, MODEL_CUES, "Cue");
	addWords(lexicon, AUDIENCE_WORDS, "AudienceWord");
	addWords(lexicon, MODEL_WORDS, "ModelWord");
	addWords(lexicon, Object.keys(NUMBER_WORDS), "Value");
	return lexicon;
}

const CUE_KIND: Record<string, CueKind> = {};
for (const word of AUDIENCE_CUES) CUE_KIND[fold(word)] = "audience";
for (const word of LOCATION_CUES) CUE_KIND[fold(word)] = "location";
for (const word of MODEL_CUES) CUE_KIND[fold(word)] = "model";

function loadNlp() {
	nlpPromise ??= import("compromise").then((mod) => {
		const nlp = mod.default;
		nlp.extend({
			tags: TAGS,
			words: buildLexicon()
		});
		return nlp;
	});
	return nlpPromise;
}

function asDoc(view: object) {
	return view as Doc;
}

function readNumber(view: Doc) {
	const json = view.numbers().json() as NumberJson[];
	const item = json[0];
	if (!item) return "";
	if (
		typeof item.number?.num === "number" &&
		Number.isFinite(item.number.num)
	) {
		return String(item.number.num);
	}
	const mapped = NUMBER_WORDS[fold(item.text ?? "")];
	return mapped ? String(mapped) : "";
}

function employeeCount(doc: Doc) {
	const patterns = [
		"#Value #EmployeeWord",
		"#EmployeeWord #Value",
		"#EmployeeWord . #Value"
	];
	for (const pattern of patterns) {
		const match = doc.match(pattern);
		if (!match.found) continue;
		const count = readNumber(asDoc(match));
		if (count) return count;
	}
	return "";
}

function cueValue(cue: Doc) {
	let ahead = cue.lookAhead(".+");
	if (!ahead.found) return "";
	if (ahead.has("#Cue")) ahead = ahead.before("#Cue");
	return clean(ahead.text());
}

function readCues(doc: Doc) {
	const found: Record<CueKind, string> = {
		audience: "",
		location: "",
		model: ""
	};

	doc.sentences().forEach((sentence) => {
		for (const phrase of PHRASES) {
			if (found[phrase.kind] || !sentence.has(phrase.pattern)) continue;
			const value = clean(
				sentence.match(phrase.pattern).lookAhead(".+").text()
			);
			if (value) found[phrase.kind] = value;
		}

		if (!sentence.has("#Cue")) return;
		sentence.match("#Cue").forEach((cue) => {
			const kind = CUE_KIND[fold(cue.text("normal"))];
			if (!kind || found[kind]) return;
			const value = cueValue(asDoc(cue));
			if (value) found[kind] = value;
		});
	});

	return found;
}

function joinedTerms(doc: Doc, selector: string) {
	const terms = (doc.match(selector).out("array") as string[])
		.map(clean)
		.filter(Boolean);
	return [...new Set(terms)].join(", ");
}

function locationFromPlaces(doc: Doc, source: string) {
	const places = (doc.places().out("array") as string[])
		.map(clean)
		.filter(Boolean);
	const place = places[0];
	if (!place) return "";
	const hyphen = source.match(
		new RegExp(
			`(?:^|[^\\p{L}])(${escapeRegExp(place)}(?:-[\\p{L}\\p{N}]+)+)`,
			"iu"
		)
	);
	return hyphen?.[1] ?? place;
}

function escapeRegExp(value: string) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function businessTypesIn(text: string, doc: Doc) {
	const exact = new Set(BUSINESS_TYPES.map((word) => fold(word)));
	const found: string[] = [];
	const seen = new Set<string>();
	const add = (word: string) => {
		const cleaned = clean(word);
		const key = fold(cleaned);
		if (!key || seen.has(key) || !exact.has(key)) return;
		seen.add(key);
		found.push(cleaned);
	};

	for (const token of text.match(/\p{L}+/gu) ?? []) {
		if (exact.has(fold(token))) {
			add(token);
			continue;
		}
		for (const part of nounElements(token, GERMAN_BUSINESS_TYPES)) {
			add(part);
		}
	}

	for (const word of doc.match("#BusinessType").out("array") as string[]) {
		add(word);
	}
	return found;
}

function readBusiness(nlp: Nlp, text: string): ExtractedBusiness {
	const prepared = text.replace(/[:：]/g, " ");
	const doc = nlp(prepared);
	const cues = readCues(doc);
	const businessTypes = businessTypesIn(text, doc);

	return {
		businessType: businessTypes[0] ?? "",
		location: cues.location || locationFromPlaces(doc, text),
		employees: employeeCount(doc),
		audience: cues.audience || joinedTerms(doc, "#AudienceWord"),
		businessModel: cues.model || joinedTerms(doc, "#ModelWord")
	};
}

export async function extractBusiness(
	text: string
): Promise<ExtractedBusiness> {
	if (!text.trim()) return EMPTY_EXTRACTION;
	const nlp = await loadNlp();
	return readBusiness(nlp, text);
}

export function useExtractedBusiness(description: string) {
	const [extracted, setExtracted] =
		useState<ExtractedBusiness>(EMPTY_EXTRACTION);

	useEffect(() => {
		if (!description.trim()) {
			setExtracted(EMPTY_EXTRACTION);
			return;
		}

		let cancelled = false;
		const timeout = window.setTimeout(() => {
			void extractBusiness(description).then((result) => {
				if (!cancelled) setExtracted(result);
			});
		}, 180);

		return () => {
			cancelled = true;
			window.clearTimeout(timeout);
		};
	}, [description]);

	return extracted;
}
