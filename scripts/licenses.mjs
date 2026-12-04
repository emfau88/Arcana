// Third-party license list for release builds (V07.5, D-77).
//
// Usage:
//   node scripts/licenses.mjs docs/THIRD_PARTY_LICENSES.md [--android <gradle-deps.txt>] [--json src/features/profile/licenses.json] [--web-from <licenses.json>]
//
// --json also writes the data of the license page in the app (Ich › Einstellungen › Lizenzen, V07.5):
// the same packages and libraries, the license text of each web package and the Apache 2.0 terms
// once (read from the local TypeScript package, which ships them verbatim).
//
// The web part comes from the production dependencies (`npm ls --omit=dev --all`): name, version,
// license and the package's own license file, verbatim. The Android part comes from the release
// runtime classpath, written beforehand with
//   (cd android && ./gradlew -q :app:dependencies --configuration releaseRuntimeClasspath) > deps.txt
// and the license entries of each library's POM in the local Gradle cache. Nothing is downloaded.
// Own project modules (`project :…`) are the npm packages of the web part.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const [out, ...rest] = process.argv.slice(2);
if (!out) throw new Error('usage: node scripts/licenses.mjs <out.md> [--android <gradle-deps.txt>]');
const androidAt = rest.indexOf('--android');
const androidFile = androidAt >= 0 ? rest[androidAt + 1] : undefined;
const jsonAt = rest.indexOf('--json');
const jsonFile = jsonAt >= 0 ? rest[jsonAt + 1] : undefined;

/* ------------------------------------------------------------------ npm */

// In a git worktree whose node_modules is shared, npm reports the dev packages as extraneous and
// exits with an error, but still prints the tree of the production dependencies.
function npmTree() {
  try {
    return execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['ls', '--omit=dev', '--all', '--json'], { encoding: 'utf8', shell: process.platform === 'win32', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
  } catch (e) {
    if (typeof e.stdout === 'string' && e.stdout.trim().startsWith('{')) return e.stdout;
    throw e;
  }
}
const webAt = rest.indexOf('--web-from');
const webFrom = webAt >= 0 ? rest[webAt + 1] : undefined;
const tree = webFrom ? { dependencies: {} } : JSON.parse(npmTree());
const packages = new Map();
(function walk(deps) {
  for (const [name, info] of Object.entries(deps ?? {})) {
    if (!info.version) continue;
    packages.set(`${name}@${info.version}`, { name, version: info.version });
    walk(info.dependencies);
  }
})(tree.dependencies);

const LICENSE_FILE = /^(licen[cs]e|copying|ofl)(\.(md|txt))?$/i;
/*
 * --web-from <licenses.json>: keeps the web part of an earlier run. For a git worktree that shares
 * its node_modules, where `npm ls` cannot tell production from development packages; only valid
 * while package.json lists the same dependencies as in that run.
 */
const npm = webFrom
  ? JSON.parse(readFileSync(webFrom, 'utf8')).web
  : [...packages.values()]
  .sort((a, b) => a.name.localeCompare(b.name))
  .map(({ name, version }) => {
    const dir = join('node_modules', ...name.split('/'));
    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
    const file = readdirSync(dir).find((f) => LICENSE_FILE.test(f));
    const repo = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url;
    const source = (repo ?? pkg.homepage ?? '').replace(/^git\+/, '').replace(/\.git$/, '').replace(/^git:\/\//, 'https://');
    return { name, version, license: pkg.license ?? 'unbekannt', source, text: file ? readFileSync(join(dir, file), 'utf8').replace(/\r\n/g, '\n').trim() : null };
  });

/* ------------------------------------------------------------- Android */

/*
 * Gradle keeps only the module metadata of Google's Maven repository, so most AndroidX POMs are
 * not in the cache. These groups publish every library under the Apache License 2.0; the entry for
 * ionfilesystem was read from its LICENSE file (29.11.2026), because its POM names no license.
 */
const APACHE = { name: 'Apache License, Version 2.0', url: 'https://www.apache.org/licenses/LICENSE-2.0.txt' };
const ANDROID_SDK = { name: 'Android Software Development Kit License', url: 'https://developer.android.com/studio/terms.html' };
const KNOWN = {
  'androidx.*': APACHE,
  'org.jetbrains.kotlin*': APACHE,
  'org.jetbrains:annotations': APACHE,
  'org.jspecify:jspecify': APACHE,
  'com.google.guava:listenablefuture': APACHE,
  'org.apache.cordova:framework': APACHE,
  // V08.3, Google Play Billing and what it brings along (POMs not in the cache; licenses as
  // published by Google: the SDK license for Play libraries, Apache 2.0 for the open-source parts).
  'com.android.billingclient:billing': ANDROID_SDK,
  'com.google.android.gms:*': ANDROID_SDK,
  // 0.9.3, the rating dialog of Google Play (Play In-App Review) and its common part.
  'com.google.android.play:*': { name: 'Play Core Software Development Kit Terms of Service', url: 'https://developer.android.com/guide/playcore/license' },
  'com.google.android.datatransport:*': APACHE,
  'com.google.firebase:firebase-encoders*': APACHE,
  'javax.inject:javax.inject': APACHE,
  'io.ionic.libs:ionfilesystem-android': { name: 'MIT License, Copyright (c) 2025 Ionic', url: 'https://github.com/ionic-team/ion-android-filesystem/blob/main/LICENSE' },
};

function androidLibraries(file) {
  const found = new Map();
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!/[+\\]---/.test(line) || line.includes('project :')) continue;
    const m = /---\s+([\w.-]+):([\w.-]+)(?::([\w.-]+))?(?:\s+->\s+([\w.-]+))?/.exec(line);
    if (!m) continue;
    const [, group, artifact, declared, resolved] = m;
    const version = resolved ?? declared;
    if (version) found.set(`${group}:${artifact}`, { group, artifact, version });
  }
  const cache = join(process.env.GRADLE_USER_HOME ?? join(homedir(), '.gradle'), 'caches', 'modules-2', 'files-2.1');
  return [...found.values()]
    .sort((a, b) => `${a.group}:${a.artifact}`.localeCompare(`${b.group}:${b.artifact}`))
    .map((lib) => {
      const base = join(cache, lib.group, lib.artifact, lib.version);
      let pom = null;
      if (existsSync(base)) {
        for (const hash of readdirSync(base)) {
          const p = join(base, hash, `${lib.artifact}-${lib.version}.pom`);
          if (existsSync(p)) pom = readFileSync(p, 'utf8');
        }
      }
      const fromPom = pom ? [...pom.matchAll(/<license>\s*<name>([^<]+)<\/name>\s*(?:<url>([^<]+)<\/url>)?/g)].map((m) => ({ name: m[1].trim(), url: m[2]?.trim() ?? '' })) : [];
      const known = KNOWN[`${lib.group}:${lib.artifact}`] ?? Object.entries(KNOWN).find(([k]) => k.endsWith('*') && `${lib.group}:${lib.artifact}`.startsWith(k.slice(0, -1).replace(/.$/, '')))?.[1];
      // A POM that only says "License" with a link is replaced by the checked entry.
      const vague = fromPom.length === 1 && fromPom[0].name === 'License';
      const licenses = fromPom.length && !vague ? fromPom : known ? [known] : fromPom;
      return { ...lib, licenses, note: !fromPom.length && known ? 'POM nicht im Cache, Lizenz der Gruppe' : vague && known ? 'Lizenzdatei geprüft' : '' };
    });
}

/* --------------------------------------------------------------- write */

const cell = (s) => String(s).replace(/\|/g, '\\|');
const lines = [
  '# Lizenzen von Drittanbietern',
  '',
  `Erzeugt mit \`node scripts/licenses.mjs\` am ${new Date().toISOString().slice(0, 10)} (V07.5, D-77). Nicht von Hand ändern, sondern neu erzeugen.`,
  '',
  'Die App enthält nur diese fremden Teile. Bilder, Texte, Icons und Sigillen sind eigene Werke oder stehen mit ihrer Herkunft in `docs/ASSET_LICENSES.md`. Werkzeuge, die nur beim Bauen und Testen laufen (Vite, TypeScript, Vitest, Playwright und andere), landen nicht in der App und stehen hier nicht.',
  '',
  '## Web-Teil (im Bundle und in der Android-App)',
  '',
  '| Paket | Version | Lizenz | Quelle |',
  '|---|---|---|---|',
  ...npm.map((p) => `| ${cell(p.name)} | ${p.version} | ${cell(p.license)} | ${cell(p.source)} |`),
  '',
];
if (androidFile) {
  const libs = androidLibraries(androidFile);
  lines.push(
    '## Android-Bibliotheken (Release-Build, `releaseRuntimeClasspath`)',
    '',
    'Lizenzangaben aus der POM-Datei jeder Bibliothek im lokalen Gradle-Cache. Fehlt die POM dort, steht die Lizenz der Gruppe da (AndroidX, Kotlin und die übrigen hier genannten Gruppen veröffentlichen alles unter Apache 2.0).',
    '',
    '| Bibliothek | Version | Lizenz | Herkunft der Angabe |',
    '|---|---|---|---|',
    ...libs.map((l) => `| ${l.group}:${l.artifact} | ${l.version} | ${l.licenses.length ? l.licenses.map((x) => cell(x.url ? `${x.name} (${x.url})` : x.name)).join('; ') : 'unbekannt'} | ${l.note || (l.licenses.length ? 'POM' : 'keine Angabe')} |`),
    '',
  );
}
lines.push('## Lizenztexte der Web-Pakete', '', 'Wortgleich aus dem jeweiligen Paket.', '');
for (const p of npm) {
  lines.push(`### ${p.name} ${p.version}`, '');
  lines.push(p.text ? ['```text', p.text, '```'].join('\n') : `Keine Lizenzdatei im Paket; Lizenz laut package.json: ${p.license}.`, '');
}
writeFileSync(out, `${lines.join('\n').trimEnd()}\n`);
if (jsonFile) {
  const libs = androidFile ? androidLibraries(androidFile) : [];
  const apache = readFileSync(join('node_modules', 'typescript', 'LICENSE.txt'), 'utf8').replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').trim();
  const data = {
    generated: new Date().toISOString().slice(0, 10),
    web: npm.map(({ name, version, license, source, text }) => ({ name, version, license, source, text })),
    android: libs.map((l) => ({ id: `${l.group}:${l.artifact}`, version: l.version, license: l.licenses.map((x) => x.name).join('; ') || 'unbekannt' })),
    apache,
  };
  writeFileSync(jsonFile, `${JSON.stringify(data, null, 1)}\n`);
  console.log(`${jsonFile}: ${data.web.length} web, ${data.android.length} Android`);
}
console.log(`${out}: ${npm.length} npm packages${androidFile ? `, ${androidLibraries(androidFile).length} Android libraries` : ''}`);
