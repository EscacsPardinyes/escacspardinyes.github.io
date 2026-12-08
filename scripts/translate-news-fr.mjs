// Tradueix al francès les notícies que encara no ho estan, amb el model local d'Ollama.
// Desa a src/data/news-fr.js després de cada notícia: es pot aturar i tornar a llançar.
//   npm run i18n:news            -> totes les que falten
//   npm run i18n:news -- <id>    -> només aquesta (la torna a fer encara que hi sigui)
// Cal Ollama obert (http://localhost:11434) amb el model gemma2:9b. Va lent en CPU.
// Revisa el resultat abans de publicar-lo.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = `${ROOT}src/data/news-fr.js`;
const MODEL = process.env.OLLAMA_MODEL || 'gemma2:9b';
const HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

// Importa les notícies sense el francès per defecte (que és l'anglès)
const raw = (await import(`${new URL('../src/data/news.js', import.meta.url)}?t=${Date.now()}`)).news;
const done = { ...(await import(`${new URL('../src/data/news-fr.js', import.meta.url)}?t=${Date.now()}`)).default };

const only = process.argv[2];
const todo = raw.filter((n) => (only ? n.id === only : !done[n.id]));
console.log(`${todo.length} notícies per traduir amb ${MODEL}`);

const SYSTEM = `You are a professional translator for a chess club website in Lleida (Catalonia).
Translate the user's English text into natural, correct French.
Rules:
- Output ONLY the French translation, nothing else: no notes, no quotes, no explanations.
- Keep every HTML tag, attribute and link exactly as it is; translate only the visible text.
- Keep emojis, numbers, dates, and proper names (people, clubs, places, tournaments' own names) unchanged.
- Chess terms: "Grandmaster" = "Grand Maître", "International Master" = "Maître International", "rapid" = "rapide", "blitz" = "blitz", "simultaneous exhibition" = "partie simultanée".`;

async function ask(text) {
    const res = await fetch(`${HOST}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            model: MODEL,
            stream: false,
            options: { temperature: 0.2, num_ctx: 8192 },
            messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: text }],
        }),
    });
    if (!res.ok) throw new Error(`Ollama ${res.status}: ${await res.text()}`);
    return (await res.json()).message.content.trim().replace(/^```(?:html)?\s*|\s*```$/g, '');
}

// Etiquetes i atributs han de ser idèntics (alt i title es tradueixen)
const tags = (s) => (s.match(/<\/?[a-z][^>]*>/gi) || []).join('').replace(/ (alt|title)="[^"]*"/g, '');
// El model de vegades hi enganxa les instruccions o s'inventa un text molt més llarg
const looksWrong = (src, out) => out.length > src.length * 2 + 40 || /Output ONLY|Keep every HTML|Règles\s*:|Rules\s*:/i.test(out);

async function translate(text) {
    if (!text || !text.trim()) return text;
    for (let i = 0; i < 3; i++) {
        let out;
        try { out = await ask(text); } catch (e) {
            if (/ECONNREFUSED/.test(String(e.cause))) throw e;
            console.log(`   error de connexió (${e.message}), ho torno a provar`);
            continue;
        }
        if (tags(out) === tags(text) && !looksWrong(text, out)) return out;
        console.log('   resultat sospitós (HTML diferent o text inventat), ho torno a provar');
    }
    return null;
}

// Talla l'HTML en trossos d'uns 700 caràcters, sempre després d'un tancament de bloc
function chunks(html, max = 700) {
    const parts = html.split(/(?<=<\/(?:p|ul|ol|h[1-6]|div|table|blockquote)>)/i);
    const out = [];
    let cur = '';
    for (const p of parts) {
        if (cur && cur.length + p.length > max) { out.push(cur); cur = ''; }
        cur += p;
    }
    if (cur) out.push(cur);
    return out;
}

function save() {
    const body = JSON.stringify(done, null, 4);
    writeFileSync(OUT, `// Traduccions al francès de les notícies, generades amb scripts/translate-news-fr.mjs\n// (model local gemma2:9b) i revisades. Clau: id de la notícia.\nexport default ${body}\n`);
}

let n = 0;
for (const item of todo) {
    n++;
    const t0 = Date.now();
    console.log(`[${n}/${todo.length}] ${item.id}`);
    try {
        const title = await translate(item.title.en);
        const summary = await translate(item.summary.en);
        const pieces = [];
        let ok = title !== null && summary !== null;
        for (const c of chunks(item.content.en)) {
            const t = await translate(c);
            if (t === null) { ok = false; break; }
            pieces.push(t);
        }
        if (!ok) { console.log('   NO TRADUÏDA: la deixo en anglès'); continue; }
        done[item.id] = { title, summary, content: pieces.join('') };
        save();
        console.log(`   feta en ${Math.round((Date.now() - t0) / 1000)} s`);
    } catch (e) {
        console.log(`   ERROR: ${e.message}`);
        if (/ECONNREFUSED/.test(String(e.cause))) process.exit(1);
    }
}
console.log('Acabat.');
