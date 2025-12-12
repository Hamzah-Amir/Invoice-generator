const fs = require('fs');
const path = require('path');
const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');

async function extractFromPdf(pdfPath) {
	const data = new Uint8Array(fs.readFileSync(pdfPath));
	const loadingTask = pdfjsLib.getDocument({ data });
	const pdfDocument = await loadingTask.promise;

	const pages = [];
	for (let i = 1; i <= pdfDocument.numPages; i++) {
		const page = await pdfDocument.getPage(i);
		const textContent = await page.getTextContent({ normalizeWhitespace: true });

		const items = textContent.items.map((item) => {
			// `transform` is an array: [a, b, c, d, e, f]
			// where e,f are the text position in PDF user space units
			const t = item.transform || [];
			const x = typeof t[4] === 'number' ? t[4] : null;
			const y = typeof t[5] === 'number' ? t[5] : null;

			return {
				str: item.str,
				x,
				y,
				width: item.width || null,
				height: item.height || null,
				transform: t,
				fontName: item.fontName || null,
			};
		});

		pages.push({ page: i, items });
	}

	return { numPages: pdfDocument.numPages, pages };
}

async function run() {
	try {
		const templatesDir = path.join(process.cwd(), 'public', 'templates', 'synnex');
		if (!fs.existsSync(templatesDir)) {
			console.error('Templates directory not found:', templatesDir);
			process.exit(1);
		}

		const files = fs.readdirSync(templatesDir).filter((f) => f.toLowerCase().endsWith('.pdf'));
		if (files.length === 0) {
			console.log('No PDF files found in', templatesDir);
			return;
		}

		const outDir = path.join(process.cwd(), 'public', 'pdf');
		if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

		const results = {};

		for (const file of files) {
			const fullPath = path.join(templatesDir, file);
			console.log('Processing', file);
			const res = await extractFromPdf(fullPath);
			results[file] = res;
			const outFile = path.join(outDir, `${path.parse(file).name}_coordinates.json`);
			fs.writeFileSync(outFile, JSON.stringify(res, null, 2), 'utf8');
			console.log('Wrote coordinates to', outFile);
		}

		// Write a combined summary file as well
		const summaryFile = path.join(outDir, 'synnex_coordinates_summary.json');
		fs.writeFileSync(summaryFile, JSON.stringify(results, null, 2), 'utf8');
		console.log('Summary written to', summaryFile);
	} catch (err) {
		console.error('Error extracting coordinates:', err);
		process.exit(2);
	}
}

if (require.main === module) {
	run();
}

module.exports = { extractFromPdf };
