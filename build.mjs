// Builds dist/abyss-appletv.js: ONE self-contained script (CSS + hero page + loader + dock).
// Paste it into a JS-injector plugin. Needs no CDN, no mirror and no files on the server.
// Usage: node build.mjs   (minifies if `esbuild` is installed, otherwise writes readable output)
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const read = (p) => readFile(new URL(p, import.meta.url), 'utf8');
let esbuild = null;
try { esbuild = await import('esbuild'); } catch { /* optional */ }
const minCss = async (css) => esbuild ? (await esbuild.transform(css, { loader: 'css', minify: true })).code : css;
const minJs = async (js) => esbuild ? (await esbuild.transform(js, { loader: 'js', minify: true })).code : js;

const font = (await readFile(new URL('assets/material-icons-round.woff2', import.meta.url))).toString('base64');
const base = (await read('abyss.css')).replace(/url\(https:\/\/cdn\.jsdelivr\.net\/npm\/material-icons[^)]*\)/, () => `url(data:font/woff2;base64,${font})`);
if (/https?:\/\/(?!www\.w3\.org)/.test(base.replace(/\/\*[\s\S]*?\*\//g, ''))) throw new Error('abyss.css still references an external URL');
const css = await minCss(base + '\n' + (await read('styles/abyss-appletv.css')));
const heroCss = await minCss(await read('scripts/spotlight/spotlight.css'));
let hero = await read('scripts/spotlight/spotlight.html');
hero = hero.replace(/<link rel="stylesheet" href="spotlight\.css"\s*\/>/, () => `<style>${heroCss}</style>`);
if (hero.includes('spotlight.css')) throw new Error('spotlight.css link was not inlined');
const loader = await read('scripts/spotlight/spotlight-loader.js');

const out = await minJs(`(function(){
if (window.__abyssBoot) return; window.__abyssBoot = true;
var st = document.createElement("style"); st.id = "abyss-appletv-css"; st.textContent = ${JSON.stringify(css)};
(document.head || document.documentElement).appendChild(st);
window.__ABYSS_HTML = ${JSON.stringify(hero)};
})();
${loader}`);
await mkdir(new URL('dist/', import.meta.url), { recursive: true });
await writeFile(new URL('dist/abyss-appletv.js', import.meta.url), out);
console.log(`dist/abyss-appletv.js ${(out.length / 1024).toFixed(0)} KB${esbuild ? '' : ' (not minified)'}`);
