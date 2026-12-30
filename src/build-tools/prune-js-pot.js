/**
 * Babel's makepot collects every string of every file it compiles, also those of shared components
 * that webpack later drops from the bundles. This keeps in languages/{domain}-js.pot only the strings
 * that are in build/**\/*.js, so the plugin's .pot lists what the plugin really shows.
 *
 * Usage: node src/build-tools/prune-js-pot.js {text-domain}
 */
/* eslint-disable no-console -- a build script that reports to the terminal */
const fs = require('fs');
const path = require('path');

const domain = process.argv[2];
const root = path.resolve(__dirname, '../..');
const potFile = path.join(root, 'languages', `${domain}-js.pot`);

if (!domain || !fs.existsSync(potFile)) {
	console.error(`prune-js-pot: no ${potFile}`);
	process.exit(1);
}

const jsFiles = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
	const file = path.join(dir, entry.name);
	return entry.isDirectory() ? jsFiles(file) : entry.name.endsWith('.js') ? [file] : [];
});
const bundles = jsFiles(path.join(root, 'build')).map(file => fs.readFileSync(file, 'utf8')).join('\n');

// A PO string ("…" lines) to its text
const unquote = lines => lines.map(line => JSON.parse(line.replace(/^(msgid|msgid_plural|msgctxt)\s+/, ''))).join('');

// The ways a minifier writes the text as a string literal
const inBundles = text => {
	const json = JSON.stringify(text).slice(1, -1);
	const single = json.replace(/\\"/g, '"').replace(/'/g, "\\'");
	return bundles.includes(`"${json}"`) || bundles.includes(`'${single}'`) || bundles.includes(`\`${text}\``);
};

const blocks = fs.readFileSync(potFile, 'utf8').split(/\n{2,}/);
let dropped = 0;
const kept = blocks.filter((block, index) => {
	const lines = block.split('\n');
	const start = lines.findIndex(line => line.startsWith('msgid '));
	if (start < 0) return true;
	const msgidLines = [lines[start]];
	for (let i = start + 1; i < lines.length && lines[i].startsWith('"'); i++) msgidLines.push(lines[i]);
	const msgid = unquote(msgidLines);
	if (0 === index || '' === msgid) return true; // the header
	if (inBundles(msgid)) return true;
	dropped++;
	return false;
});

fs.writeFileSync(potFile, kept.join('\n\n').replace(/\n*$/, '\n'));
console.log(`prune-js-pot: kept ${kept.length - 1}, dropped ${dropped} strings not in build/`);
