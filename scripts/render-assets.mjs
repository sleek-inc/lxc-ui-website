// Renders the site's raster assets into public/:
//   social-preview.png   1200×630 share image (og:image)
//   social-preview-os.png  the same card for the LXC UI OS pages under /os/
//   apple-touch-icon.png 180×180
//   icon-192.png, icon-512.png  web manifest icons
//   favicon.ico          32×32, for clients that ignore favicon.svg
//
// Run it after changing favicon.svg or
// the landing page's headline or facts:
//
//   node scripts/render-assets.mjs
//
// It drives Chromium through Playwright, which is not a dependency of this
// site: cloud sessions have it preinstalled, and elsewhere `npx playwright`
// or a global install works. The images are committed, so building the site
// never needs it. The share image uses the site's own Inter and JetBrains
// Mono from public/static/, inlined as data URLs.

import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = fileURLToPath(new URL('..', import.meta.url));
const out = (p) => fileURLToPath(new URL(p, pathToFileURL(root)));

// The image names no release: the install command always fetches the latest
// one, so a release tag here would go stale (Tista, 2026-12-02).
const SOURCE = 'github.com/sleek-inc/lxc-ui';

// The landing page's h1, the first sentence of its lead, and three of its
// facts (src/pages/index.astro).
const headline = 'A container console whose web app has no rights of its own.';
const lead = 'Each tenant logs in through Cloudflare Access and manages their own LXC containers in one Incus project, and sees nothing else.';
const facts = [
	['Web app runs as', 'lxcui'],
	['Listens on', '/run/lxc-ui/http.sock'],
	['Inbound ports', 'SSH only'],
];

// LXC UI OS: the h1 of src/pages/os/index.astro, the middle of its lead, and
// three of its facts. No release here either; the page names the current one.
const os = {
	mark: 'lxc-ui os',
	source: 'github.com/sleek-inc/lxc-ui-distro',
	headline: 'One ISO turns a bare machine into an LXC UI host.',
	lead: 'Based on Arch Linux. It installs LXC UI with post-quantum key exchange on every network path the system owns.',
	facts: [
		['Key exchange', 'hybrid ML-KEM only'],
		['SSH keys', 'ssh-mldsa44-ed25519'],
		['Kernel modules', 'ML-DSA-87 signed'],
	],
	columns: '1fr 1.1fr 1fr',
};

// Inlined: a page set from a string cannot load file:// stylesheets or the
// fonts tokens.css loads from /static/, so each font becomes a data URL.
let tokens = await readFile(out('src/styles/tokens.css'), 'utf8');
for (const f of ['Inter-latin.woff2', 'JetBrainsMono-latin.woff2']) {
	const b64 = (await readFile(out(`public/static/${f}`))).toString('base64');
	tokens = tokens.replace(`url("/static/${f}")`, `url(data:font/woff2;base64,${b64})`);
}

const card = ({ mark = 'lxc-ui', source = SOURCE, headline: h = headline, lead: l = lead, facts: f = facts, columns = '.8fr 1.45fr 1fr' } = {}) => `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<style>
${tokens}
  html,body{margin:0}
  body{width:1200px;height:630px;display:grid;grid-template-rows:auto 1fr;background:var(--bg);color:var(--ink);font-family:var(--font-sans);-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;font-feature-settings:"cv01","ss03"}
  header{display:flex;align-items:center;justify-content:space-between;height:96px;padding:0 72px;background:var(--bg);border-bottom:2px solid var(--border)}
  .mark{font:600 32px/44px var(--font-mono)}
  .rel{font:400 26px/36px var(--font-mono);color:var(--ink-muted)}
  main{display:grid;align-content:space-between;padding:56px 72px 56px}
  h1{margin:0;font:590 70px/1.06 var(--font-sans);letter-spacing:-.022em;text-wrap:balance}
  p{margin:24px 0 0;max-width:62ch;font:400 26px/1.45 var(--font-sans);color:var(--ink-muted);text-wrap:pretty}
  dl{display:grid;grid-template-columns:${columns};gap:40px;margin:0;padding-top:28px;border-top:2px solid var(--border)}
  dt{font:500 17px/24px var(--font-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-muted)}
  dd{margin:8px 0 0;font:500 30px/40px var(--font-mono);letter-spacing:-.01em;white-space:nowrap}
  dd,dt,.mark,.rel{font-feature-settings:normal}
</style>
</head>
<body>
<header><span class="mark">${mark}</span><span class="rel">${source}</span></header>
<main>
  <div><h1>${h}</h1><p>${l}</p></div>
  <dl>${f.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
</main>
</body>
</html>`;

// The favicon's mark, full bleed for icons the platform rounds or masks itself.
// The square sits inside the central 50%, clear of the maskable safe zone.
const tile = (size) => `<!doctype html><html><head><style>html,body{margin:0}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">
<rect width="32" height="32" fill="#f4f6f9"/>
<rect x="8" y="8" width="16" height="16" rx="3" fill="none" stroke="#0a0b0d" stroke-width="2"/>
</svg></body></html>`;

// favicon.svg's light variant, rounded, on a transparent ground.
const favicon = (await readFile(out('public/favicon.svg'), 'utf8')).replace(/<style>.*?<\/style>/s, '<style>.g{fill:#111827}.m{stroke:#ffffff}</style>');

const browser = await chromium.launch();
try {
	const shoot = async (html, width, height, { transparent = false } = {}) => {
		const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, colorScheme: 'dark' });
		await page.setContent(html, { waitUntil: 'load' });
		const png = await page.screenshot({ omitBackground: transparent, clip: { x: 0, y: 0, width, height } });
		await page.close();
		return png;
	};

	await writeFile(out('public/social-preview.png'), await shoot(card(), 1200, 630));
	await writeFile(out('public/social-preview-os.png'), await shoot(card(os), 1200, 630));
	await writeFile(out('public/apple-touch-icon.png'), await shoot(tile(180), 180, 180));
	await writeFile(out('public/icon-192.png'), await shoot(tile(192), 192, 192));
	await writeFile(out('public/icon-512.png'), await shoot(tile(512), 512, 512));

	const ico32 = await shoot(
		`<!doctype html><html><head><style>html,body{margin:0;background:transparent}svg{display:block;width:32px;height:32px}</style></head><body>${favicon}</body></html>`,
		32, 32, { transparent: true },
	);
	await writeFile(out('public/favicon.ico'), icoFromPng(ico32, 32));
} finally {
	await browser.close();
}

console.log(`Rendered social-preview.png, social-preview-os.png, apple-touch-icon.png, icon-192.png, icon-512.png and favicon.ico into public/.`);

/** An ICO file holding one PNG image, which every current browser reads. */
function icoFromPng(png, size) {
	const header = Buffer.alloc(6 + 16);
	header.writeUInt16LE(0, 0); // reserved
	header.writeUInt16LE(1, 2); // type: icon
	header.writeUInt16LE(1, 4); // one image
	header.writeUInt8(size, 6); // width
	header.writeUInt8(size, 7); // height
	header.writeUInt8(0, 8); // no palette
	header.writeUInt8(0, 9); // reserved
	header.writeUInt16LE(1, 10); // colour planes
	header.writeUInt16LE(32, 12); // bits per pixel
	header.writeUInt32LE(png.length, 14); // image size
	header.writeUInt32LE(22, 18); // image offset
	return Buffer.concat([header, png]);
}
