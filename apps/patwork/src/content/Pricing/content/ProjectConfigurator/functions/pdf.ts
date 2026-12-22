const WIN_ANSI: Record<string, number> = {
	"€": 0x80,
	"‚": 0x82,
	"„": 0x84,
	"…": 0x85,
	"†": 0x86,
	"‡": 0x87,
	"‰": 0x89,
	Š: 0x8a,
	"‹": 0x8b,
	Œ: 0x8c,
	Ž: 0x8e,
	"‘": 0x91,
	"’": 0x92,
	"“": 0x93,
	"”": 0x94,
	"•": 0x95,
	"–": 0x96,
	"—": 0x97,
	"−": 0x96,
	"˜": 0x98,
	"™": 0x99,
	š: 0x9a,
	"›": 0x9b,
	œ: 0x9c,
	ž: 0x9e,
	Ÿ: 0x9f,
	ß: 0xdf,
	ä: 0xe4,
	ö: 0xf6,
	ü: 0xfc,
	Ä: 0xc4,
	Ö: 0xd6,
	Ü: 0xdc
};

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const LINES_PER_PAGE = 46;
const LINE_WIDTH = 88;

function pdfEscape(text: string) {
	let out = "";
	for (const char of text) {
		if (char === "\\") {
			out += "\\\\";
			continue;
		}
		if (char === "(" || char === ")") {
			out += `\\${char}`;
			continue;
		}
		const code = char.charCodeAt(0);
		if (code >= 32 && code <= 126) {
			out += char;
			continue;
		}
		const mapped = WIN_ANSI[char];
		if (mapped) {
			out += `\\${mapped.toString(8).padStart(3, "0")}`;
			continue;
		}
		if (code >= 160 && code <= 255) {
			out += `\\${code.toString(8).padStart(3, "0")}`;
			continue;
		}
		out += "?";
	}
	return out;
}

function wrapLine(text: string) {
	const words = text.split(/\s+/).filter(Boolean);
	if (words.length === 0) return [""];
	const lines: string[] = [];
	let current = "";
	const pushWord = (word: string) => {
		if (word.length <= LINE_WIDTH) {
			const next = current ? `${current} ${word}` : word;
			if (next.length > LINE_WIDTH) {
				if (current) lines.push(current);
				current = word;
			} else {
				current = next;
			}
			return;
		}
		if (current) {
			lines.push(current);
			current = "";
		}
		for (let index = 0; index < word.length; index += LINE_WIDTH) {
			lines.push(word.slice(index, index + LINE_WIDTH));
		}
	};
	for (const word of words) pushWord(word);
	if (current) lines.push(current);
	return lines;
}

function paginate(lines: string[]) {
	const wrapped = lines.flatMap((line) => wrapLine(line));
	const pages: string[][] = [];
	for (let index = 0; index < wrapped.length; index += LINES_PER_PAGE) {
		pages.push(wrapped.slice(index, index + LINES_PER_PAGE));
	}
	if (pages.length === 0) pages.push([""]);
	return pages;
}

function pageStream(lines: string[]) {
	const commands = ["BT", "/F1 10 Tf", "56 790 Td", "14 TL"];
	for (const line of lines) {
		commands.push(`(${pdfEscape(line)}) Tj`, "T*");
	}
	commands.push("ET");
	return commands.join("\n");
}

function concatBytes(parts: Uint8Array[]) {
	const length = parts.reduce((sum, part) => sum + part.length, 0);
	const out = new Uint8Array(length);
	let offset = 0;
	for (const part of parts) {
		out.set(part, offset);
		offset += part.length;
	}
	return out;
}

function latin1(value: string) {
	const out = new Uint8Array(value.length);
	for (let index = 0; index < value.length; index += 1) {
		out[index] = value.charCodeAt(index) & 0xff;
	}
	return out;
}

export function buildPdf(lines: string[]) {
	const pages = paginate(lines);
	const objects: string[] = [];

	objects.push("<< /Type /Catalog /Pages 2 0 R >>");
	const pageObjectIds = pages.map((_, index) => 4 + index * 2);
	objects.push(
		`<< /Type /Pages /Count ${pages.length} /Kids [${pageObjectIds
			.map((id) => `${id} 0 R`)
			.join(" ")}] >>`
	);
	objects.push(
		"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"
	);

	pages.forEach((pageLines, index) => {
		const pageId = pageObjectIds[index] ?? 4;
		const contentId = pageId + 1;
		objects.push(
			`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Contents ${contentId} 0 R /Resources << /Font << /F1 3 0 R >> >> >>`
		);
		const stream = pageStream(pageLines);
		objects.push(
			`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
		);
	});

	const header = latin1("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
	const chunks: Uint8Array[] = [header];
	let offset = header.length;
	const offsets = [0];

	objects.forEach((body, index) => {
		const piece = latin1(`${index + 1} 0 obj\n${body}\nendobj\n`);
		offsets.push(offset);
		chunks.push(piece);
		offset += piece.length;
	});

	const xrefStart = offset;
	let xref = `xref\n0 ${objects.length + 1}\n`;
	xref += "0000000000 65535 f \n";
	for (let index = 1; index < offsets.length; index += 1) {
		xref += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
	}
	xref += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
	chunks.push(latin1(xref));
	return concatBytes(chunks);
}

export function downloadPdf(lines: string[], filename: string) {
	const bytes = buildPdf(lines);
	const blob = new Blob([bytes], { type: "application/pdf" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	URL.revokeObjectURL(url);
}

export function pdfFilename(title: string) {
	const slug = title
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.replaceAll("ß", "ss")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
	return `patwork-${slug || "projekt"}.pdf`;
}
