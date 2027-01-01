#!/usr/bin/env node
// Skrypt kontrolny przed wysłaniem zmian (etap 1 testów, handoff 009).
// Uruchom w katalogu repo:  node tools/check.mjs
// Porównuje stan roboczy z origin/main (tym, co jest teraz na telefonie) i pilnuje reguł,
// które wcześniej zależały tylko od pamięci. Bez zależności — sam Node.
// Kod wyjścia 0 = wszystko w porządku, 1 = coś trzeba poprawić przed pushem.

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const BASE = 'origin/main';
const APP_FILES = /^(app\.js|style\.css|index\.html|sw\.js|manifest\.webmanifest|icons\/)/;
const problems = [];
const notes = [];
const ok = (msg) => console.log('  ✓ ' + msg);
const bad = (msg) => { problems.push(msg); console.log('  ✗ ' + msg); };

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const atBase = (file) => { try { return git('show', `${BASE}:${file}`); } catch { return null; } };
const grab = (src, re) => src?.match(re)?.[1] ?? null;

console.log(`Zakamarki · kontrola przed wysłaniem (porównanie z ${BASE})\n`);

// 1. Składnia: czy pliki JS w ogóle dają się wczytać.
for (const f of ['app.js', 'sw.js']) {
  const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' });
  if (r.status === 0) ok(`składnia ${f}`);
  else bad(`błąd składni w ${f}:\n${r.stderr.split('\n').slice(0, 5).join('\n')}`);
}

// 2. Pliki z listy SHELL w sw.js muszą istnieć — brak jednego psuje instalację i tryb offline.
const sw = readFileSync('sw.js', 'utf8');
const shell = [...(grab(sw, /const SHELL = \[([\s\S]*?)\]/) || '').matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]).filter(Boolean);
const missing = shell.filter((f) => !existsSync(f));
if (missing.length) bad(`sw.js wymienia pliki, których nie ma: ${missing.join(', ')}`);
else ok(`pliki z listy SHELL istnieją (${shell.length})`);

// 3. CACHE: zmienione pliki aplikacji → nowa nazwa pamięci, inaczej telefon pokaże starą wersję.
const changed = git('diff', '--name-only', BASE).split('\n').filter(Boolean);
const untracked = git('ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean);
const appChanged = [...changed, ...untracked].filter((f) => APP_FILES.test(f));
const cacheNow = grab(sw, /const CACHE = '([^']+)'/);
const cacheBase = grab(atBase('sw.js'), /const CACHE = '([^']+)'/);
if (!appChanged.length) ok('pliki aplikacji bez zmian — CACHE nie musi się zmieniać');
else if (cacheNow !== cacheBase) ok(`zmienione: ${appChanged.join(', ')} · CACHE ${cacheBase} → ${cacheNow}`);
else bad(`zmieniły się pliki aplikacji (${appChanged.join(', ')}), a CACHE w sw.js dalej '${cacheNow}' — podbij wersję`);

// 4. Schemat bazy: nowe DB_VERSION wymaga kroku migracji i nowej wersji kopii zapasowej.
const app = readFileSync('app.js', 'utf8');
const dbNow = Number(grab(app, /const DB_VERSION = (\d+)/));
const dbBase = Number(grab(atBase('app.js'), /const DB_VERSION = (\d+)/));
const bkNow = Number(grab(app, /const BACKUP_VERSION = (\d+)/));
const bkBase = Number(grab(atBase('app.js'), /const BACKUP_VERSION = (\d+)/));
if (dbNow === dbBase) ok(`schemat bazy bez zmian (DB_VERSION ${dbNow})`);
else {
  if (!app.includes(`oldVersion < ${dbNow}`)) bad(`DB_VERSION ${dbBase} → ${dbNow}, ale brak kroku „oldVersion < ${dbNow}” w onupgradeneeded`);
  else ok(`krok migracji oldVersion < ${dbNow} jest`);
  if (bkNow === bkBase) bad(`DB_VERSION się zmieniło, a BACKUP_VERSION dalej ${bkNow} — podbij wersję kopii`);
  else ok(`BACKUP_VERSION ${bkBase} → ${bkNow}`);
  notes.push('ZMIANA SCHEMATU BAZY: przed pushem zrób świeżą kopię zapasową na telefonie (ekran startowy → Kopia zapasowa → „Zapisz kopię”).');
}

// 5. Repo jest publiczne: żaden plik kopii zapasowej (z prawdziwymi danymi) nie może do niego trafić.
const toShip = [...new Set([...git('ls-files').split('\n'), ...untracked])].filter((f) => f.endsWith('.json') && existsSync(f));
const leaks = toShip.filter((f) => /"app"\s*:\s*"zakamarki"/.test(readFileSync(f, 'utf8').slice(0, 200)));
if (leaks.length) bad(`pliki wyglądają na kopię zapasową z danymi — nie wysyłaj: ${leaks.join(', ')}`);
else ok('brak plików kopii zapasowej w repo');

// 6. Kontrast kafli statystyk: tekst i podpisy co najmniej 6:1, słupki i wyróżnione co najmniej 3:1 do tła.
const css = readFileSync('style.css', 'utf8');
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (c) => c.map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const weak = [];
let tiles = 0;
for (const [, name, body] of css.matchAll(/\.st-(\w+) \{([^}]*--st-b:[^}]*)\}/g)) {
  const v = Object.fromEntries([...body.matchAll(/--st-([\w-]+):\s*(#[0-9a-f]{6}|[\d.]+)/gi)].map((m) => [m[1], m[2]]));
  if (!v.b || !v.i) { weak.push(`.st-${name}: kolory --st-b i --st-i podaj jako #rrggbb`); continue; }
  tiles++;
  const bg = rgb(v.b), o = Number(v['bar-o'] ?? 0.8);
  const bar = rgb(v.bar || v.i).map((x, i) => x * o + bg[i] * (1 - o));
  for (const [what, col, min] of [['tekst', rgb(v.i), 6], ['podpisy', rgb(v.m || v.i), 6], ['słupki', bar, 3], ...(v.a ? [['wyróżnione', rgb(v.a), 3]] : []), ...(v.star ? [['gwiazdka', rgb(v.star), 3]] : [])]) {
    const q = ratio(bg, col);
    if (q < min) weak.push(`.st-${name}: ${what} ${q.toFixed(1)}:1, potrzeba ${min}:1`);
  }
}
if (weak.length) bad('za słaby kontrast w kaflach statystyk:\n    ' + weak.join('\n    '));
else ok(`kontrast kafli statystyk (${tiles})`);

console.log('');
for (const n of notes) console.log('! ' + n);
if (problems.length) { console.log(`\n${problems.length} do poprawienia przed pushem.`); process.exit(1); }
console.log('Wszystko w porządku — można wysyłać.');
