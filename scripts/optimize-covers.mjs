// Génère les vignettes WebP des cartes CRÉA et DEV à partir des couvertures d'origine, qui restent intactes.
// À relancer après l'ajout ou le remplacement d'une couverture : npm run optimize:covers (Node 22.18 ou plus récent).
import { mkdir, rm, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';
import { fallbackProjects } from '../src/data/creativeProjects.ts';
import { devProjects } from '../src/data/devProjects.ts';

const WIDTHS = [480, 720, 1080, 1440];
const publicDir = join(process.cwd(), 'public');
const outputDir = join(publicDir, 'vignettes');

const covers = new Set([
  ...fallbackProjects.flatMap((project) => [project.cover, project.coverTall]),
  ...devProjects.map((project) => (project.cardCover ?? project.cover)?.src),
].filter((src) => src && !src.endsWith('.svg')));

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

const manifest = {};
for (const src of [...covers].sort()) {
  const file = join(publicDir, decodeURIComponent(src));
  const { size } = await stat(file);
  // L'empreinte du fichier source change le nom de la vignette : pas d'ancienne image gardée en cache.
  const hash = createHash('sha1').update(src).update(await readFile(file)).digest('hex').slice(0, 8);
  const base = parse(decodeURIComponent(src)).name.normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();
  const meta = await sharp(file).metadata();
  const height = meta.pageHeight ?? meta.height;
  // Jamais d'agrandissement : la plus grande vignette s'arrête à la largeur d'origine.
  const widths = [...new Set(WIDTHS.map((width) => Math.min(width, meta.width)))];
  const variants = [];
  for (const width of widths) {
    const name = `${base}-${hash}-${width}.webp`;
    const info = await sharp(file, { animated: true }).resize({ width }).webp({ quality: 80, effort: 6 }).toFile(join(outputDir, name));
    // Un original déjà plus léger que sa vignette reste servi tel quel.
    if (width === meta.width && info.size >= size) {
      await rm(join(outputDir, name));
      variants.push({ src, width });
    } else variants.push({ src: `/vignettes/${name}`, width });
  }
  manifest[src] = { width: meta.width, height, variants };
}

await writeFile(join(process.cwd(), 'src/data/coverThumbnails.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`${covers.size} couvertures traitées`);
