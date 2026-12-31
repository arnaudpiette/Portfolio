// Génère les versions WebP des visuels de galerie CRÉA, en plusieurs largeurs. Les originaux restent intacts.
// À relancer après l'ajout ou le remplacement d'un visuel : npm run optimize:galleries (Node 22.18 ou plus récent).
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, parse } from 'node:path';
import sharp from 'sharp';
import { fallbackProjects } from '../src/data/creativeProjects.ts';

const WIDTHS = [480, 800, 1200, 1600, 2000];
const publicDir = join(process.cwd(), 'public');
const outputDir = join(publicDir, 'galeries');
const sources = new Set(fallbackProjects.flatMap((project) => [...project.media, ...(project.chapters ?? []).flatMap((chapter) => chapter.groups.map((group) => group.cover))].map((media) => media?.src)).filter((src) => src && !src.endsWith('.svg')));

await mkdir(outputDir, { recursive: true });
const existing = new Set(await readdir(outputDir));
const kept = new Set();
const manifest = {};

for (const src of [...sources].sort()) {
  const file = await readFile(join(publicDir, decodeURIComponent(src)));
  // L'empreinte du fichier source change le nom : pas d'ancienne image gardée en cache.
  const hash = createHash('sha1').update(src).update(file).digest('hex').slice(0, 8);
  const base = parse(decodeURIComponent(src)).name.normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();
  const meta = await sharp(file).metadata();
  // Aplats et textes nets (PNG) : qualité plus haute.
  const quality = meta.format === 'png' ? 88 : 82;
  const variants = [];
  // La largeur d'origine (2000 au plus), et en dessous les seules tailles nettement plus petites.
  const largest = Math.min(meta.width, WIDTHS.at(-1));
  for (const width of [...WIDTHS.filter((value) => value < largest * 0.85), largest]) {
    const name = `${base}-${hash}-${width}.webp`;
    // Version déjà générée pour ce fichier : rien à refaire.
    if (existing.has(name)) { kept.add(name); variants.push({ src: `/galeries/${name}`, width }); continue; }
    const output = await sharp(file, { animated: true }).resize({ width }).webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
    // Une version qui ne fait rien gagner n'est pas gardée : l'original est servi tel quel.
    if (width === meta.width && output.length >= file.length) { variants.push({ src, width }); continue; }
    if (output.length >= file.length) continue;
    await writeFile(join(outputDir, name), output);
    kept.add(name);
    variants.push({ src: `/galeries/${name}`, width });
  }
  manifest[src] = { width: meta.width, height: meta.pageHeight ?? meta.height, variants };
}

for (const name of existing) if (!kept.has(name)) await rm(join(outputDir, name));
await writeFile(join(process.cwd(), 'src/data/galleryThumbnails.json'), `${JSON.stringify(manifest)}\n`);
console.log(`${sources.size} visuels, ${kept.size} versions`);
