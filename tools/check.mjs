/**
 * Verificación de enlaces internos y assets referenciados.
 * Uso: node tools/check.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.name === 'node_modules' || e.name === 'tools' || e.name.startsWith('.')) return [];
    return e.isDirectory() ? walk(full) : [full];
  });

const files = walk(root);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const problems = [];

for (const file of htmlFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const dir = path.dirname(file);
  const html = fs.readFileSync(file, 'utf8');

  // Referencias href/src
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);

  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(ref)) continue;
    const clean = ref.split('#')[0].split('?')[0];
    if (!clean) continue;
    const target = path.resolve(dir, clean);
    if (!fs.existsSync(target)) {
      problems.push(`${rel}  ->  roto: ${ref}`);
    }
  }

  // Imágenes sin dimensiones (causan layout shift)
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (!/\bwidth=/.test(tag) || !/\bheight=/.test(tag)) {
      problems.push(`${rel}  ->  <img> sin width/height: ${tag.slice(0, 90)}`);
    }
    if (!/\balt=/.test(tag)) {
      problems.push(`${rel}  ->  <img> sin alt: ${tag.slice(0, 90)}`);
    }
    if (/\bloading=/.test(tag) === false) {
      // solo advertencia, el hero no debe ser lazy
    }
  }

  // Encabezados
  const h1 = (html.match(/<h1\b/g) || []).length;
  if (h1 !== 1) problems.push(`${rel}  ->  número de <h1>: ${h1} (debe ser 1)`);

  // Orden secuencial de encabezados (h1 -> h2 -> h3, sin saltos)
  const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  let maxLevel = 1;
  for (const lv of levels) {
    if (lv > maxLevel + 1) {
      problems.push(`${rel}  ->  salto de encabezado: h${maxLevel} -> h${lv}`);
      break;
    }
    maxLevel = Math.max(maxLevel, lv);
  }

  if (!/<html[^>]+lang="es"/.test(html)) problems.push(`${rel}  ->  falta lang="es"`);
  if (!/<meta name="description" content="[^"]{50,}"/.test(html))
    problems.push(`${rel}  ->  meta description ausente o demasiado corta`);
  if (!/<link rel="canonical"/.test(html)) problems.push(`${rel}  ->  falta canonical`);

  // IDs duplicados
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
  if (dup.length) problems.push(`${rel}  ->  IDs duplicados: ${[...new Set(dup)].join(', ')}`);
}

// Anchors internos (#seccion) existentes
for (const file of htmlFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const anchors = [...html.matchAll(/href="([^"]*#)([^"]+)"/g)]
    .map((m) => ({ link: m[1], id: m[2] }))
    .filter((a) => a.link === '#' || a.link.endsWith('#'));

  for (const a of anchors) {
    if (!a.id) continue;
    const targetFile =
      a.link === '#' ? file : path.resolve(path.dirname(file), a.link.slice(0, -1));
    if (!fs.existsSync(targetFile)) {
      problems.push(`${rel}  ->  ancla a archivo inexistente: ${a.link}#${a.id}`);
      continue;
    }
    const targetHtml = fs.readFileSync(targetFile, 'utf8');
    if (!new RegExp(`id="${a.id}"`).test(targetHtml)) {
      problems.push(`${rel}  ->  ancla sin destino: #${a.id}`);
    }
  }
}

if (problems.length) {
  console.log(`⚠ ${problems.length} problemas encontrados:\n`);
  problems.forEach((p) => console.log('  ' + p));
  process.exitCode = 1;
} else {
  console.log('✔ Sin problemas: enlaces, imágenes, encabezados y anclas verificados.');
}
console.log(`\n(${htmlFiles.length} páginas HTML revisadas)`);
