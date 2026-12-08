// Hook "Stop" de Claude Code: si hi ha canvis a src/, passa el comprovador de
// traduccions i no deixa acabar si hi ha errors (exit 2: el missatge torna a Claude).
// Si ja s'ha bloquejat una vegada (stop_hook_active), deixa acabar però avisa,
// per no entrar en un bucle.
import { execSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch { /* sense entrada */ }

const changed = execSync('git status --porcelain -- src', { encoding: 'utf8' }).trim();
if (!changed) process.exit(0);

const r = spawnSync(process.execPath, ['scripts/check-i18n.mjs', '--ci'], { encoding: 'utf8' });
if (r.status === 0) process.exit(0);

const errors = (r.stdout + r.stderr)
  .split('\n')
  .filter((l) => !/francès surten en anglès|sense francès/i.test(l))
  .join('\n')
  .trim();

if (input.stop_hook_active) {
  console.log(JSON.stringify({ systemMessage: 'Encara hi ha errors de traducció (npm run i18n).' }));
  process.exit(0);
}
process.stderr.write(`Hi ha errors de traducció. Corregeix-los abans d'acabar:\n${errors}\n`);
process.exit(2);
