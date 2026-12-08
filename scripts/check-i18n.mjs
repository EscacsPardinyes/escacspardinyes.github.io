// Comprovador de traduccions: diu què falta traduir i on.
//   npm run i18n            informe complet
//   npm run i18n -- --ci    només errors; surt amb codi 1 si n'hi ha (el fa servir GitHub)
//
// Errors (trenquen la web o la deixen en català en un altre idioma):
//   - claus que es fan servir al codi amb t('...') i no existeixen a ca.js
//   - claus de ca.js que falten a es.js, en.js o fr.js
//   - notícies sense títol, resum o contingut en es o en
//   - tornejos del circuit sense traducció es/en/fr (circuitTranslations.js)
//   - text escrit directament dins d'un .jsx (s'hauria de posar a translations/ i fer servir t())
// Avisos (no bloquegen):
//   - claus que en francès tenen el mateix text que en anglès (potser sense traduir)
//   - notícies sense francès (es mostren en anglès)
//
// Per a un text que no s'ha de traduir (un nom propi, un exemple), posa el comentari
// i18n-ignore a la mateixa línia del .jsx.
import fs from 'fs';
import path from 'path';
import { pathToFileURL, fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CI = process.argv.includes('--ci');
const load = async (rel) => (await import(pathToFileURL(path.join(ROOT, rel)).href));

// Pàgines que només existeixen en català a propòsit
const CATALAN_ONLY = new Set(['Patrocini.jsx', 'PatrociniForm.jsx']);

const errors = [];
const warnings = [];
const err = (group, msg) => errors.push([group, msg]);
const warn = (group, msg) => warnings.push([group, msg]);

// ---------- 1. Textos de la interfície (translations/*.js) ----------
const L = {};
for (const l of ['ca', 'es', 'en', 'fr']) L[l] = (await load(`src/data/translations/${l}.js`)).default;
const caKeys = Object.keys(L.ca);

for (const l of ['es', 'en', 'fr']) {
    for (const k of caKeys) if (!(k in L[l])) err(`Falten a ${l}.js`, `${k} = ${JSON.stringify(L.ca[k]).slice(0, 90)}`);
}
// Francès igual que l'anglès (i no és un nom igual en català): probablement està sense traduir
for (const k of caKeys) {
    const v = L.fr[k];
    // Només frases (3 paraules o més): «Contact» o «Masterclass» són correctes en francès
    if (v !== undefined && v === L.en[k] && v !== L.ca[k] && String(v).replace(/<[^>]+>/g, '').trim().split(/\s+/).length >= 3) warn('En francès surten en anglès', k);
}

// ---------- 2. Fitxers del codi ----------
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : /\.(jsx?|mjs)$/.test(d.name) ? [p] : [];
});
const srcFiles = walk(path.join(ROOT, 'src')).filter((f) => !f.includes(`${path.sep}translations${path.sep}`));

// 2a. t('clau') que no existeix
const used = new Set();
for (const f of srcFiles) {
    const s = fs.readFileSync(f, 'utf8');
    for (const m of s.matchAll(/\bt(?:Html)?\(\s*['"]([a-z0-9_]+\.[a-z0-9_.]+)['"]/gi)) {
        used.add(m[1]);
        if (!(m[1] in L.ca)) {
            const line = s.slice(0, m.index).split('\n').length;
            err('Claus que no existeixen', `${path.relative(ROOT, f)}:${line}  ${m[1]}`);
        }
    }
}

// 2b. Text escrit directament als .jsx de pàgines i components
const LETTERS = /[a-zàèéíïòóúüç]{3,}/i;
const looksLikeText = (t) => {
    const s = t.trim();
    if (s.length < 4 || !LETTERS.test(s)) return false;
    if (/^[\w.-]+@[\w.-]+$|^https?:|^[A-Z0-9 .,:+·/()-]+$/.test(s)) return false; // correus, URLs, sigles, números
    if (/^(Club Escacs Pardinyes|Chess\.com|Lichess|FIDE|FCE|Elo|ELO|WhatsApp|Instagram|Facebook|YouTube|TikTok|Google Maps|Ajuntament de Lleida|Diputació de Lleida|La Paeria - Ajuntament de Lleida)$/i.test(s)) return false;
    // Ha de semblar una frase: alguna paraula funcional en català, castellà o anglès.
    // Així no marca noms de jugadors, clubs, marques o navegadors.
    return /(^|[\s'’])(de|del|dels|la|les|el|els|i|a|al|als|per|amb|un|una|que|en|no|ens|et|teu|teva|nostre|nostra|the|of|to|and|for|your|our|with|y|con|los|las|para)(?=[\s,.!?:]|$)/i.test(s) || /^[A-ZÀ-Ú][a-zà-ú]+ [a-zà-ú]{3,}/.test(s);
};
for (const f of srcFiles.filter((f) => f.endsWith('.jsx') && /[\\/](pages|components)[\\/]/.test(f))) {
    if (CATALAN_ONLY.has(path.basename(f))) continue;
    const lines = fs.readFileSync(f, 'utf8').split('\n');
    lines.forEach((line, i) => {
        if (/i18n-ignore|^\s*(\/\/|\*|\/\*|\{\/\*)/.test(line) || /console\.(log|error|warn)/.test(line)) return;
        const hits = [];
        // text entre etiquetes: >Text<  o línia que només conté text dins de JSX
        for (const m of line.matchAll(/>([^<>{}]+)</g)) if (looksLikeText(m[1])) hits.push(m[1].trim());
        // text just després d'una expressió: {t('x')} Text fix
        for (const m of line.matchAll(/\}([^<>{}=;`]+)(?=[<{]|$)/g)) if (looksLikeText(m[1])) hits.push(m[1].trim());
        const bare = line.match(/^\s+([A-ZÀ-Ú¡¿][^<>{}=;()[\]]*[a-zàèéíòóúç.!?:])\s*$/);
        if (bare && looksLikeText(bare[1]) && !/^(return|const|let|import|export|if|else)\b/.test(bare[1])) hits.push(bare[1].trim());
        // atributs visibles amb text literal
        for (const m of line.matchAll(/\b(alt|title|placeholder|aria-label|label)="([^"]+)"/g)) if (looksLikeText(m[2])) hits.push(`${m[1]}="${m[2]}"`);
        for (const h of hits) err('Text escrit al codi (cal passar-lo a translations/)', `${path.relative(ROOT, f)}:${i + 1}  ${h.slice(0, 80)}`);
    });
}

// ---------- 3. Notícies ----------
const { news } = await load('src/data/news.js');
let newsNoFr = 0;
for (const item of news) {
    for (const field of ['title', 'summary', 'content']) {
        const v = item[field];
        if (!v || typeof v !== 'object') continue;
        for (const l of ['es', 'en']) if (!v[l] || !String(v[l]).trim()) err('Notícies sense traduir', `${item.id}: falta ${field}.${l}`);
        if (v.fr === v.en && field === 'title') newsNoFr++;
    }
}
if (newsNoFr) warn('Notícies sense francès (surten en anglès)', `${newsNoFr} de ${news.length}`);

// ---------- 4. Tornejos del circuit ----------
const { circuitConfig } = await load('src/data/circuitConfig.js');
const { circuitTranslations } = await load('src/data/circuitTranslations.js');
for (const id of Object.keys(circuitConfig)) {
    for (const l of ['es', 'en', 'fr']) if (!circuitTranslations[id]?.[l]) err('Tornejos del circuit sense traduir', `${id}: falta ${l} a circuitTranslations.js`);
}

// ---------- Informe ----------
const print = (title, list) => {
    const groups = {};
    for (const [g, m] of list) (groups[g] ||= []).push(m);
    for (const [g, items] of Object.entries(groups)) {
        console.log(`\n${title} · ${g} (${items.length})`);
        for (const m of items.slice(0, CI ? 200 : 60)) console.log(`   ${m}`);
        if (items.length > (CI ? 200 : 60)) console.log(`   ... i ${items.length - 60} més`);
    }
};
print('ERROR', errors);
if (!CI) print('AVÍS', warnings);
console.log(`\nTraduccions: ${errors.length} errors, ${warnings.length} avisos (${caKeys.length} claus, ${used.size} fetes servir al codi, ${news.length} notícies).`);
if (CI && errors.length) process.exit(1);
