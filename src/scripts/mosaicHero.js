// Mosaïque interactive de la page d'accueil : outils de création en haut, fragments de code en bas.
// Côté CRÉA, le pointeur disperse et fait tourner les pictos. Côté DEV, un bloc de code le suit, s'écrit ligne après ligne et repousse les fragments autour.
// Un élément qui traverse la ligne centrale se traduit dans l'autre langage. Tout revient ensuite lentement à sa place.
import { TO_CODE, TO_TOOL, PROGRAMS } from './mosaicLexicon.js';

const INK = '#111111';
const BLUE = '#0000ff';
const PAPER = '#f7f6f2';
// Couleurs de survol, reprises des deux univers du site :
// CRÉA passe à l'orange, DEV passe au vert sur le fond sombre des pages DEV.
const ORANGE = '#ff6a00';
const DEV_GREEN = '#9af57f';
const DEV_NIGHT = '7, 16, 13';
const HOT = { crea: ORANGE, dev: DEV_GREEN };
const BASE = { crea: INK, dev: BLUE };

// Pictos en trait, grille 24 × 24 (même dessin que les icônes du site : trait arrondi).
const CREA_ICONS = {
  cursor: { d: 'M5 3l14 7-6.5 1.8L10.5 18z', fill: true },
  pen: { d: 'M12 2l6 10-4 8h-4l-4-8zM12 2v8M10 20h4' },
  bezier: { d: 'M4 18C8 7 16 7 20 18M4 18 9 6M20 18 15 6M2.5 16.5h3v3h-3zM18.5 16.5h3v3h-3z' },
  crop: { d: 'M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2' },
  move: { d: 'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3' },
  type: { d: 'M4 7V4h16v3M9 20h6M12 4v16' },
  pencil: { d: 'M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5zM15 5l4 4' },
  pipette: { d: 'M2 22l1-1h3l9-9M3 21v-3l9-9M15 6l3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4z' },
  zoom: { d: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM21 21l-5-5' },
  hand: { d: 'M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15' },
  layers: { d: 'M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
  marquee: { d: 'M3 3h3M9 3h3M15 3h3M21 3v3M21 9v3M21 15v3M21 21h-3M15 21h-3M9 21H6M3 21v-3M3 15v-3M3 9V6' },
  lasso: { d: 'M7 22a5 5 0 0 1-2-4M3.3 14A6.8 6.8 0 0 1 2 10c0-4.4 4.5-8 10-8s10 3.6 10 8-4.5 8-10 8a12 12 0 0 1-5-1M7 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0z' },
  scissors: { d: 'M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12' },
  eraser: { d: 'M7 21l-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21M22 21H7M5 11l9 9' },
  bucket: { d: 'M19 11 11 3l-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0zM5 2l5 5M2 13h15M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4z' },
  vector: { d: 'M7 5h10M7 19h10M5 7v10M19 7v10M3 3h4v4H3zM17 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4z' },
  star: { d: 'M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6l-6.3 3.5 1.5-7L2 9.3l7-.8z' },
  align: { d: 'M12 2v20M8 6H4v4h4zM20 14h-4v4h4zM8 6h8v4H8zM4 14h12v4H4z' },
  ruler: { d: 'M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0zM14.5 12.5l2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2' },
  wand: { d: 'M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5' },
  anchor: { d: 'M4 19 11 6l9 9M2.5 17.5h3v3h-3zM9.5 4.5h3v3h-3zM18.5 13.5h3v3h-3z' },
  shapes: { d: 'M8.3 10a.7.7 0 0 1-.6-1L11.4 3a.7.7 0 0 1 1.2 0L16.3 9a.7.7 0 0 1-.6 1zM3 14h7v7H3zM21 17.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z' },
  grid: { d: 'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18' },
  frame: { d: 'M22 6H2M22 18H2M6 2v20M18 2v20' },
  // Outils Illustrator.
  directSelect: { d: 'M5 3l14 7-6.5 1.8L10.5 18z' },
  penPlus: { d: 'M10 2l5 9-3.5 7h-3L5 11zM10 2v7M19 15v6M16 18h6' },
  penMinus: { d: 'M10 2l5 9-3.5 7h-3L5 11zM10 2v7M16 18h6' },
  curvature: { d: 'M4 18c3-11 7-11 9-5s5 6 7-5M5.5 18a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM21.5 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z' },
  pathfinder: { d: 'M3 3h11v11H3zM10 10h11v11H10z' },
  artboard: { d: 'M6 2v3M18 2v3M6 19v3M18 19v3M2 6h3M19 6h3M2 18h3M19 18h3M6 6h12v12H6z' },
  rotate: { d: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5' },
  reflect: { d: 'M12 2v20M9 6 3 18h6zM15 6l6 12h-6z' },
  ellipse: { d: 'M21 12c0 3.9-4 7-9 7s-9-3.1-9-7 4-7 9-7 9 3.1 9 7z' },
  line: { d: 'M4 20 20 4M2.5 18.5h3v3h-3zM18.5 2.5h3v3h-3z' },
  shapeBuilder: { d: 'M4 3l12 6-5.5 1.5L9 16zM18 15v6M15 18h6' },
  widthTool: { d: 'M3 12c4-6 14-6 18 0-4 6-14 6-18 0zM12 7v10M10 9l2-2 2 2M10 15l2 2 2-2' },
  blend: { d: 'M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 12h6' },
  gradient: { d: 'M3 3h18v18H3zM7 3v18M11 3v18M15 3v18' },
  polygon: { d: 'M12 2l9.5 7-3.6 11H6.1L2.5 9z' },
};

// Raccourcis vers les logiciels : pastille noire pleine et lettres blanches.
const CREA_BADGES = ['Ai', 'Ai', 'Ai', 'Ps', 'Ps', 'Id', 'Ae', 'Pr', 'Lr'];

const DEV_ICONS = {
  code: { d: 'M16 18l6-6-6-6M8 6l-6 6 6 6' },
  braces: { d: 'M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1' },
  terminal: { d: 'M4 17l6-6-6-6M12 19h8' },
  branch: { d: 'M6 3v12M21 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM18 9a9 9 0 0 1-9 9' },
  hexagon: { d: 'M12 2l9 5v10l-9 5-9-5V7z' },
  database: { d: 'M21 5c0 1.7-4 3-9 3S3 6.7 3 5s4-3 9-3 9 1.3 9 3zM3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3' },
  bug: { d: 'M8 2l1.9 1.9M14.1 3.9 16 2M9 7.1V6a3 3 0 1 1 6 0v1.1M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6zM12 20v-9M6.5 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4' },
  atom: { atom: true },
  slash: { d: 'M15 3 9 21M7 7l-5 5 5 5M17 7l5 5-5 5' },
  server: { d: 'M3 3h18v7H3zM3 14h18v7H3zM7 6.5h.01M7 17.5h.01' },
  cloud: { d: 'M17.5 19H8a6 6 0 1 1 5.7-7.9A4.5 4.5 0 1 1 17.5 19z' },
  cpu: { d: 'M6 6h12v12H6zM10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4' },
  window: { d: 'M2 4h20v16H2zM2 9h20M5.5 6.5h.01M8.5 6.5h.01' },
  hash: { d: 'M4 9h16M4 15h16M10 3 8 21M16 3l-2 18' },
  merge: { d: 'M6 3v18M18 15a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6 9a9 9 0 0 0 9 6M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z' },
  plug: { d: 'M12 22v-5M9 8V2M15 8V2M18 8v5a6 6 0 0 1-12 0V8z' },
};

const DEV_BADGES = ['JS', 'TS', 'npm', 'CSS', 'HTML', 'API', 'JS', 'git', 'SQL', 'JSON'];

const DEV_TOKENS = [
  '<html>', '</div>', '<body>', '<section>', '<main>', '<a>', '<p>', '</>', '<nav>', '<img />', '<style>', '<script>', '<!-- -->',
  '{ }', '( )', '[ ]', '=>', '===', '!==', '&&', '||', '?.', '...', ';',
  'const', 'let', 'async', 'await', 'import', 'export', 'return', 'null', 'true', 'false', 'fetch()', '.map()', 'useState',
  '.class', '#id', ':hover', '::before', '@media', 'flex', 'grid', 'rem', 'z-index', '/* */', '// TODO', '010101', 'git push', 'npm run dev', '$_', '0xff',
  '<div>', '</p>', '<h1>', '<ul>', '<li>', '<form>', '<input>', '<button>', '<svg>', '/>', '<>', '`${}`', 'if', 'else', 'for', 'new', 'this', 'props', 'useEffect', 'async ()', '.then()', 'try', 'catch', 'JSON', 'GET', 'POST', '200', '404', 'px', '%', 'vh', 'color:', 'margin:', ':root', '--var', '!important', '1', '0', '{ ... }', '[]', '()', '=', '+=', '?', ':', '/', '*', '#',
];

const SHORT_TOKENS = DEV_TOKENS.filter((token) => token.length <= 4);

const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Pré-rend chaque picto une seule fois : l'animation ne fait ensuite que des drawImage.
// Tous les pictos sont pré-rendus dans quelques grandes planches partagées (atlas) plutôt que dans un canvas chacun :
// créer des centaines de petits canvas coûtait l'essentiel du temps de chargement sur téléphone.
const ATLAS_SIZE = 1024;
const ATLAS_GAP = 2;
const atlas = { pages: [], ctx: null, x: 0, y: 0, row: 0 };

function atlasPage() {
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_SIZE;
  canvas.height = ATLAS_SIZE;
  atlas.pages.push(canvas);
  atlas.ctx = canvas.getContext('2d');
  atlas.x = 0;
  atlas.y = 0;
  atlas.row = 0;
}

function makeSprite(draw, width, height, dpr) {
  const sw = Math.min(ATLAS_SIZE, Math.ceil(width * dpr));
  const sh = Math.min(ATLAS_SIZE, Math.ceil(height * dpr));
  if (!atlas.ctx) atlasPage();
  if (atlas.x + sw > ATLAS_SIZE) {
    atlas.x = 0;
    atlas.y += atlas.row + ATLAS_GAP;
    atlas.row = 0;
  }
  if (atlas.y + sh > ATLAS_SIZE) atlasPage();
  const sx = atlas.x;
  const sy = atlas.y;
  atlas.x += sw + ATLAS_GAP;
  atlas.row = Math.max(atlas.row, sh);
  const ctx = atlas.ctx;
  ctx.save();
  ctx.beginPath();
  ctx.rect(sx, sy, sw, sh);
  ctx.clip();
  ctx.translate(sx, sy);
  ctx.scale(dpr, dpr);
  draw(ctx);
  ctx.restore();
  return { canvas: atlas.pages[atlas.pages.length - 1], sx, sy, sw, sh, width, height };
}

function iconSprite(icon, size, color, dpr) {
  const pad = 2;
  return makeSprite((ctx) => {
    ctx.translate(pad, pad);
    ctx.scale(size / 24, size / 24);
    ctx.lineWidth = 1.75;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    if (icon.atom) {
      ctx.beginPath(); ctx.arc(12, 12, 1.6, 0, Math.PI * 2); ctx.fill();
      for (const angle of [0, Math.PI / 3, -Math.PI / 3]) {
        ctx.beginPath(); ctx.ellipse(12, 12, 10.5, 4.2, angle, 0, Math.PI * 2); ctx.stroke();
      }
      return;
    }
    const path = new Path2D(icon.d);
    if (icon.fill) ctx.fill(path);
    ctx.stroke(path);
  }, size + pad * 2, size + pad * 2, dpr);
}

function badgeSprite(label, size, color, dpr) {
  const fontSize = size * (label.length > 2 ? 0.36 : 0.46);
  const width = label.length > 2 ? size * 1.45 : size;
  return makeSprite((ctx) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(0, 0, width, size, size * 0.22); ctx.fill();
    // Sur la pastille verte (survol DEV), le sigle passe en sombre pour rester lisible.
    ctx.fillStyle = color === DEV_GREEN ? `rgb(${DEV_NIGHT})` : PAPER;
    ctx.font = `700 ${fontSize}px Portfolio, 'Helvetica Neue', Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, width / 2, size / 2 + fontSize * 0.04);
  }, width, size, dpr);
}

function figmaSprite(size, dpr, color = INK) {
  return makeSprite((ctx) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(0, 0, size, size, size * 0.22); ctx.fill();
    const u = size / 24;
    ctx.scale(u, u);
    // Logo Figma : deux colonnes, trois rangées (feuille, feuille / feuille, cercle / goutte), centré dans la pastille.
    ctx.translate(12, 12);
    ctx.scale(0.84, 0.84);
    ctx.translate(-12, -12);
    const pieces = [
      'M12 3v6H9a3 3 0 0 1 0-6z',
      'M12 3h3a3 3 0 0 1 0 6h-3z',
      'M12 9v6H9a3 3 0 0 1 0-6z',
      'M18 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
      'M12 15v3a3 3 0 1 1-3-3z',
    ];
    ctx.fillStyle = PAPER;
    ctx.strokeStyle = color;
    // Fin liseré noir entre les cinq formes, comme les séparations du logo d'origine.
    ctx.lineWidth = 1.1;
    for (const piece of pieces) {
      const path = new Path2D(piece);
      ctx.fill(path);
      ctx.stroke(path);
    }
  }, size, size, dpr);
}

let probe = null;

function textSprite(text, fontSize, color, dpr) {
  const font = `500 ${fontSize}px 'Portfolio Mono', ui-monospace, Menlo, Consolas, monospace`;
  probe ||= document.createElement('canvas').getContext('2d');
  probe.font = font;
  const width = Math.ceil(probe.measureText(text).width) + 2;
  const height = Math.ceil(fontSize * 1.3);
  return makeSprite((ctx) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 1, height / 2);
  }, width, height, dpr);
}

// Chaque forme n'est dessinée qu'une fois par taille de référence et par couleur, puis réduite à l'affichage.
// Avant : un canvas par taille réelle, soit plus de 3 000 dessins au chargement.
const spriteCache = new Map();
const REF = { hi: 30, lo: 17 };
const TEXT_REF = { hi: 18, lo: 11 };

function getSprite(shape, tier, color, dpr) {
  const key = `${shape.type}|${shape.id}|${tier}|${color}|${dpr}`;
  let sprite = spriteCache.get(key);
  if (!sprite) {
    if (shape.type === 'icon') sprite = iconSprite(shape.icon, REF[tier], color, dpr);
    else if (shape.type === 'badge') sprite = badgeSprite(shape.id, REF[tier], color, dpr);
    else if (shape.type === 'figma') sprite = figmaSprite(REF[tier], dpr, color);
    else sprite = textSprite(shape.id, TEXT_REF[tier], color, dpr);
    spriteCache.set(key, sprite);
  }
  return sprite;
}

const CREA_SHAPES = [
  ...Object.entries(CREA_ICONS).map(([id, icon]) => ({ type: 'icon', id, icon })),
];
const DEV_ICON_SHAPES = Object.entries(DEV_ICONS).map(([id, icon]) => ({ type: 'icon', id, icon }));

// Les lettres ne sont dessinées qu'une fois dans le canvas : on attend les deux polices, une seconde au plus.
let fontsPromise;
export function fontsReady() {
  fontsPromise ||= Promise.race([
    Promise.all([document.fonts.load("700 16px 'Portfolio'"), document.fonts.load("500 16px 'Portfolio Mono'")]),
    new Promise((resolve) => setTimeout(resolve, 1000)),
  ]).catch(() => {});
  return fontsPromise;
}

// La physique avance par pas fixes de 1/60 s : même vitesse sur un écran 60, 120 ou 144 Hz.
const TICK = 1000 / 60;
// Une souris immobile cesse de repousser les pictos après ce délai : ils reviennent, puis la boucle s'arrête.
const POINTER_IDLE = 1000;
// Écrans tactiles : durée de l'animation automatique à l'arrivée, puis après chaque toucher.
const AMBIENT_DURATION = 5000;
// Deux secondes et demie (en pas) sans pointeur ni onde : les pictos ne se bousculent plus et regagnent tous leur place.
const SETTLE_TICKS = 150;
// Certains pictos sont coupés par le bord : leur place est jusqu'à 8 px hors cadre, les parois doivent la laisser accessible.
const EDGE = 8;
// Attente (en pas) avant qu'un picto touché reparte vers sa place, puis force du rappel.
const REST_TICKS = 55;
const RETURN_FORCE = 0.009;
// Bloc de code : caractères tapés par pas, puis temps d'affichage une fois le programme terminé.
const TYPE_SPEED = 1.7;
const CODE_HOLD = 1100;
// Largeur d'un caractère de JetBrains Mono, en proportion du corps.
const MONO_ADVANCE = 0.6;
// Durée d'ouverture du cercle au clic, partagée avec la transition de MosaicHero.astro.
export const BLOOM_DURATION = 620;

// Équivalent d'un picto dans l'autre univers.
const toolNames = Object.keys(CREA_ICONS);
function twinShape(item) {
  if (item.side === 'crea') return { type: 'text', id: TO_CODE[item.shape.id] ?? '<svg>' };
  const id = TO_TOOL[item.shape.id] ?? toolNames[item.i % toolNames.length];
  return { type: 'icon', id, icon: CREA_ICONS[id] };
}

export function initMosaicHero(root) {
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const cards = [...root.querySelectorAll('[data-mosaic-card]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let items = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let vertical = false;
  let small = false;
  let frame = 0;
  let idleFrames = 0;
  let disposed = false;
  const heat = { crea: 0, dev: 0 };
  const heatTarget = { crea: 0, dev: 0 };
  // Mode ambiant (écrans tactiles, sans survol) : pendant quelques secondes, les pictos vibrent et des ondes de choc les font s'entrechoquer.
  // ?ambient=1 permet de le prévisualiser sur ordinateur.
  const ambient = !reducedMotion && (window.matchMedia('(hover: none)').matches || new URLSearchParams(location.search).has('ambient'));
  let ambientUntil = 0;
  let calm = 0;
  let lastTime = 0;
  let elapsed = 0;
  let nextWave = 0;
  let waveSide = 0;
  const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false, movedAt: 0 };
  let orb = null;
  // Bloc de code en cours d'écriture, et position qu'il vise.
  let code = null;
  let programIndex = Math.floor(Math.random() * PROGRAMS.length);
  let ghost = null;
  let bloomStart = 0;
  let lastCrossing = 0;

  // Construit la mosaïque : une grille irrégulière dont chaque case reçoit un picto, orienté au hasard.
  // Prépare les versions colorées (survol) quand le navigateur est libre, pour que le premier survol ne saccade pas.
  let warmHandle = 0;
  const idle = window.requestIdleCallback || ((fn) => setTimeout(() => fn({ timeRemaining: () => 8 }), 50));
  const cancelIdle = window.cancelIdleCallback || clearTimeout;
  function warmHotSprites() {
    cancelIdle(warmHandle);
    let index = 0;
    const work = (deadline) => {
      if (disposed) return;
      while (index < items.length && deadline.timeRemaining() > 2) {
        const item = items[index];
        getSprite(item.shape, item.tier, HOT[item.side], dpr);
        index += 1;
      }
      if (index < items.length) warmHandle = idle(work);
    };
    warmHandle = idle(work);
  }

  function build() {
    const rect = root.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    // CRÉA en haut, DEV en bas, sur tous les écrans : la ligne centrale coupe le cercle d'entrée en deux.
    vertical = true;
    // Pictos plus petits sur tout écran de téléphone, quelle que soit l'orientation.
    small = width < 760 || height < 500;
    // Zone laissée libre autour du cercle d'entrée (ou, à défaut, des cartes).
    const orbEl = root.querySelector('[data-mosaic-orb]');
    const orbRect = orbEl?.getBoundingClientRect();
    orb = orbRect && { x: orbRect.left - rect.left + orbRect.width / 2, y: orbRect.top - rect.top + orbRect.height / 2, r: orbRect.width / 2 + 10 };
    // Le logo et le badge aussi : aucun picto n'est coupé par leur fond.
    const holes = [...(orb ? [] : cards), ...root.querySelectorAll('[data-mosaic-clear]')].map((element) => {
      const r = element.getBoundingClientRect();
      return { left: r.left - rect.left, right: r.right - rect.left, top: r.top - rect.top, bottom: r.bottom - rect.top };
    });
    code = null;

    // Choisit un picto pour un côté et un facteur de taille k : renvoie sa forme, sa taille de référence et ses dimensions affichées.
    const choose = (crea, k) => {
      const roll = Math.random();
      let shape;
      let size;
      if (crea) {
        size = k * ((small ? 14 : 18) + Math.random() * (small ? 7 : 11));
        if (roll < 0.13) {
          shape = { type: 'badge', id: pick(CREA_BADGES) };
          size += 2;
        } else if (roll < 0.17) {
          shape = { type: 'figma', id: 'figma' };
          size += 3;
        } else shape = pick(CREA_SHAPES);
      } else if (roll < 0.12) {
        shape = { type: 'badge', id: pick(DEV_BADGES) };
        size = k * ((small ? 16 : 19) + Math.random() * 7);
      } else if (roll < 0.3) {
        shape = pick(DEV_ICON_SHAPES);
        size = k * ((small ? 15 : 18) + Math.random() * 9);
      } else {
        shape = { type: 'text', id: pick(k < 1 ? SHORT_TOKENS : DEV_TOKENS) };
        size = Math.max(9, k * ((small ? 10 : 12) + Math.random() * (small ? 5 : 6)));
      }
      const text = shape.type === 'text';
      const tier = size > (text ? 12.5 : 19) ? 'hi' : 'lo';
      const sprite = getSprite(shape, tier, crea ? INK : BLUE, dpr);
      const scale = size / (text ? TEXT_REF[tier] : REF[tier]);
      return { shape, tier, sprite, w: sprite.width * scale, h: sprite.height * scale };
    };

    // Placement sans chevauchement sur rectangles orientés, en trois passages de grilles irrégulières :
    // grands pictos, puis plus petits, puis minuscules fragments qui comblent les trous. Environ 20 fois moins de calculs
    // qu'un tirage au hasard pur, pour une densité équivalente.
    items = [];
    const gap = small ? 0.6 : 0.8;
    const bucket = 40;
    const buckets = new Map();
    const overlaps = (p, q) => {
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      if (dx * dx + dy * dy > (p.r + q.r) ** 2) return false;
      const axes = [p.ax, p.ay, q.ax, q.ay];
      for (let i = 0; i < 4; i += 1) {
        const ux = axes[i][0];
        const uy = axes[i][1];
        const pc = p.x * ux + p.y * uy;
        const pe = Math.abs(p.ax[0] * ux + p.ax[1] * uy) * p.hw + Math.abs(p.ay[0] * ux + p.ay[1] * uy) * p.hh;
        const qc = q.x * ux + q.y * uy;
        const qe = Math.abs(q.ax[0] * ux + q.ax[1] * uy) * q.hw + Math.abs(q.ay[0] * ux + q.ay[1] * uy) * q.hh;
        if (pc + pe < qc - qe || qc + qe < pc - pe) return false;
      }
      return true;
    };
    const tryPlace = (hx, hy, k) => {
      if (hx < -8 || hx > width + 8 || hy < -8 || hy > height + 8) return;
      if (orb && (hx - orb.x) ** 2 + (hy - orb.y) ** 2 < orb.r ** 2) return;
      const crea = vertical ? hy < height / 2 : hx < width / 2;
      const pickd = choose(crea, k);
      // Les fragments de code restent lisibles (inclinaison limitée) ; les outils partent dans tous les sens.
      const angle = crea ? Math.random() * Math.PI * 2 : (Math.random() - 0.5) * Math.PI * 0.6;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const hw = pickd.w / 2 + gap / 2;
      const hh = pickd.h / 2 + gap / 2;
      const box = { x: hx, y: hy, hw, hh, ax: [cos, sin], ay: [-sin, cos], r: Math.hypot(hw, hh) };
      // Emprise réelle du picto incliné, pour qu'il ne passe pas sous le logo ou le badge.
      const ex = Math.abs(cos) * hw + Math.abs(sin) * hh;
      const ey = Math.abs(sin) * hw + Math.abs(cos) * hh;
      if (holes.some((h) => hx + ex > h.left && hx - ex < h.right && hy + ey > h.top && hy - ey < h.bottom)) return;
      const x0 = Math.floor((hx - box.r) / bucket);
      const x1 = Math.floor((hx + box.r) / bucket);
      const y0 = Math.floor((hy - box.r) / bucket);
      const y1 = Math.floor((hy + box.r) / bucket);
      for (let gx = x0; gx <= x1; gx += 1) {
        for (let gy = y0; gy <= y1; gy += 1) {
          const list = buckets.get(gx * 10000 + gy);
          if (list) for (const other of list) if (overlaps(box, other)) return;
        }
      }
      for (let gx = x0; gx <= x1; gx += 1) {
        for (let gy = y0; gy <= y1; gy += 1) {
          const key = gx * 10000 + gy;
          let list = buckets.get(key);
          if (!list) buckets.set(key, (list = []));
          list.push(box);
        }
      }
      // Rayon de choc : cercle inscrit dans le rectangle. Deux rectangles disjoints ont des cercles inscrits disjoints,
      // donc rien ne se repousse au repos ; la masse suit la surface du picto.
      items.push({
        ...pickd, side: crea ? 'crea' : 'dev', x: hx, y: hy, hx, hy, ha: angle, a: angle, vx: 0, vy: 0, va: 0, rest: 0,
        // Traduction en cours : forme affichée à la place (to) et avancement (mix) ; fly : traversée de la ligne centrale.
        to: null, mix: 0, fly: 0,
        i: items.length, r: Math.min(pickd.w, pickd.h) / 2, m: pickd.w * pickd.h,
      });
    };
    const passes = small
      ? [{ cell: 21, k: 0.92, tries: 3 }, { cell: 14, k: 0.7, tries: 3 }, { cell: 9, k: 0.54, tries: 3 }]
      : [{ cell: 24, k: 0.92, tries: 3 }, { cell: 16, k: 0.7, tries: 3 }, { cell: 10, k: 0.54, tries: 3 }];
    for (const pass of passes) {
      const cells = [];
      for (let y = 0; y < height; y += pass.cell) for (let x = 0; x < width; x += pass.cell) cells.push([x, y]);
      // Ordre mélangé : évite que la grille se devine.
      for (let i = cells.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [cells[i], cells[j]] = [cells[j], cells[i]];
      }
      for (const [x, y] of cells) {
        for (let t = 0; t < pass.tries; t += 1) tryPlace(x + Math.random() * pass.cell, y + Math.random() * pass.cell, pass.k);
      }
    }
    canvas.classList.add('is-ready');
    idleFrames = 0;
    ambientUntil = performance.now() + AMBIENT_DURATION;
    draw();
    warmHotSprites();
    wake();
  }

  const blit = (sprite, w, h) => ctx.drawImage(sprite.canvas, sprite.sx, sprite.sy, sprite.sw, sprite.sh, -w / 2, -h / 2, w, h);

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    // Survol DEV : la moitié DEV prend le fond sombre des pages DEV, sur lequel le vert ressort.
    if (heat.dev > 0.01) {
      ctx.fillStyle = `rgba(${DEV_NIGHT}, ${Math.min(1, heat.dev)})`;
      if (vertical) ctx.fillRect(0, height / 2, width, height / 2);
      else ctx.fillRect(width / 2, 0, width / 2, height);
    }
    for (const item of items) {
      const cos = Math.cos(item.a);
      const sin = Math.sin(item.a);
      ctx.setTransform(cos * dpr, sin * dpr, -sin * dpr, cos * dpr, item.x * dpr, item.y * dpr);
      // La couleur suit la moitié où se trouve le picto, pas celle d'où il vient.
      const half = item.y < height / 2 ? 'crea' : 'dev';
      if (item.mix < 0.99) paint(item, half, 1 - item.mix, 1 - item.mix * 0.4);
      if (item.mix > 0.01) paint(item.to, half, item.mix, 0.6 + item.mix * 0.4);
    }
    drawCode();
  }

  // Bloc de code : une ligne par rangée, et le curseur plein au bout de la dernière.
  function drawCode() {
    if (!code) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `500 ${code.size}px 'Portfolio Mono', ui-monospace, Menlo, Consolas, monospace`;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = heat.dev > 0.5 ? DEV_GREEN : BLUE;
    for (const row of code.rows) {
      ctx.globalAlpha = row.alpha;
      ctx.fillText(row.text.slice(0, Math.floor(row.typed)), code.x, code.y + row.y);
    }
    ctx.globalAlpha = 1;
    const last = code.rows[code.rows.length - 1];
    if (last) ctx.fillRect(code.x + Math.floor(last.typed) * code.size * MONO_ADVANCE + 2, code.y + last.y - code.size * 0.56, code.size * 0.52, code.size * 1.08);
  }

  // Dessine une forme avec le fondu entre la couleur de base et la couleur de survol de la moitié.
  function paint(look, half, alpha, scale) {
    const level = heat[half];
    const w = look.w * scale;
    const h = look.h * scale;
    if (level < 0.99) {
      const sprite = look.side === half ? look.sprite : getSprite(look.shape, look.tier, BASE[half], dpr);
      ctx.globalAlpha = alpha * (level > 0.01 ? 1 - level : 1);
      blit(sprite, w, h);
    }
    if (level > 0.01) {
      ctx.globalAlpha = alpha * Math.min(1, level);
      blit(getSprite(look.shape, look.tier, HOT[half], dpr), w, h);
    }
    ctx.globalAlpha = 1;
  }

  // Prépare l'affichage d'une forme de remplacement à une taille donnée.
  function lookOf(shape, size) {
    const text = shape.type === 'text';
    const tier = size > (text ? 12.5 : 19) ? 'hi' : 'lo';
    const sprite = getSprite(shape, tier, INK, dpr);
    const scale = size / (text ? TEXT_REF[tier] : REF[tier]);
    return { shape, tier, w: sprite.width * scale, h: sprite.height * scale };
  }

  // Téléphone en paysage : cinq lignes de code ne tiennent pas sous le cercle, seulement à côté.
  const sideOnly = () => Boolean(orb) && small && height - orb.y - orb.r < 100;

  // Où placer le bloc pour qu'il soit près du pointeur, dans la moitié DEV et hors du cercle d'entrée.
  function codeTarget(px, py) {
    const w = code.columns * code.size * MONO_ADVANCE;
    const h = Math.max(1, code.rows.length) * code.rowHeight;
    const half = height / 2;
    let x = Math.max(16, Math.min(width - w - 16, px + 20));
    let y = Math.max(half + 14, Math.min(height - h - 14, py - h / 2));
    if (orb) {
      // Distance verticale entre le bloc et le centre du cercle, puis largeur du cercle à cette hauteur.
      const dy = Math.max(0, y - orb.y);
      const reach = orb.r + 16;
      if (dy < reach) {
        const chord = Math.sqrt(reach ** 2 - dy ** 2);
        if (px < orb.x && orb.x - chord - w >= 16) x = Math.min(x, orb.x - chord - w);
        else if (px >= orb.x && orb.x + chord + w <= width - 16) x = Math.max(x, orb.x + chord);
        else if (x < orb.x + chord && x + w > orb.x - chord) {
          // Pas la place sur le côté (téléphone) : le bloc passe sous le cercle.
          if (!sideOnly()) y = Math.min(height - h - 14, orb.y + reach);
          // Ni en dessous (téléphone en paysage) : il se cale contre le bord de l'écran.
          else x = px < orb.x ? 10 : width - w - 10;
        }
      }
    }
    return { x, y };
  }

  // Fait vivre le bloc d'un pas : il rejoint le pointeur, tape, défile, puis s'efface quand on ne s'en sert plus.
  function writeCode(px, py, wanted, now) {
    if (!code) {
      if (!wanted) return;
      let size = small ? 11 : 16;
      // Très petit écran en paysage : la plus longue ligne (29 caractères) doit tenir entre le bord et le cercle.
      if (sideOnly()) size = Math.max(9, Math.min(size, (orb.x - orb.r - 10) / (29 * MONO_ADVANCE)));
      code = { x: 0, y: 0, size, rowHeight: size * 1.5, columns: 10, rows: [], program: PROGRAMS[programIndex % PROGRAMS.length], next: 0, pause: 0, until: 0 };
      programIndex += 1;
      code.columns = Math.max(...code.program.map((text) => text.length)) + 1;
      Object.assign(code, codeTarget(px, py));
    }
    if (wanted) {
      const target = codeTarget(px, py);
      code.x += (target.x - code.x) * 0.16;
      code.y += (target.y - code.y) * 0.16;
      code.until = 0;
    }
    const maxRows = small ? 5 : 6;
    let last = code.rows[code.rows.length - 1];
    if (code.until && now > code.until) {
      // Effacement rapide, de bas en haut.
      if (!last) { code = null; return; }
      last.typed -= 7;
      if (last.typed <= 0) code.rows.pop();
    } else if (last && last.typed < last.text.length) {
      last.typed = Math.min(last.text.length, last.typed + TYPE_SPEED);
      // Chaque frappe donne un petit coup aux voisins.
      shock(code.x + last.typed * code.size * MONO_ADVANCE, code.y + last.y, small ? 48 : 78, small ? 1.6 : 2.4);
    } else if (code.pause > 0) code.pause -= 1;
    else {
      if (code.next >= code.program.length && wanted) {
        code.program = PROGRAMS[programIndex % PROGRAMS.length];
        programIndex += 1;
        code.next = 0;
        code.columns = Math.max(code.columns, ...code.program.map((text) => text.length + 1));
      }
      if (code.next < code.program.length) {
        last = { text: code.program[code.next], typed: 0, y: (code.rows.length + 0.5) * code.rowHeight, alpha: 1 };
        code.rows.push(last);
        code.next += 1;
        code.pause = 2;
        // Retour à la ligne : l'onde part de la nouvelle rangée.
        shock(code.x + code.size * 2, code.y + last.y, small ? 90 : 150, small ? 3 : 5);
      } else if (!code.until) code.until = now + CODE_HOLD;
    }
    // Défilement : au-delà du nombre de rangées visibles, la plus ancienne monte et disparaît.
    const extra = code.rows.length - maxRows;
    code.rows.forEach((row, index) => {
      row.y += ((index - Math.max(0, extra) + 0.5) * code.rowHeight - row.y) * 0.3;
      if (index < extra) row.alpha -= 0.16;
    });
    code.rows = code.rows.filter((row) => row.alpha > 0);
  }

  const turnTo = (item, angle) => {
    let da = (angle - item.a) % (Math.PI * 2);
    if (da > Math.PI) da -= Math.PI * 2;
    if (da < -Math.PI) da += Math.PI * 2;
    return da;
  };

  // Physique : répulsion autour du pointeur, entraînement dans le sens du geste, frottement, puis retour lent.
  // Onde de choc : écarte les pictos autour d'un point, ils se percutent ensuite entre eux.
  function shock(x, y, radius, strength) {
    for (const item of items) {
      const dx = item.x - x;
      const dy = item.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist >= radius) continue;
      const force = (1 - dist / radius) ** 1.5 * strength;
      const angle = Math.atan2(dy, dx);
      item.vx += Math.cos(angle) * force;
      item.vy += Math.sin(angle) * force;
      item.va += (Math.random() - 0.5) * force * 0.06;
      item.rest = 0;
    }
  }

  // Collisions entre pictos : une grille de cases ne compare que les voisins proches.
  function collide() {
    const size = small ? 40 : 52;
    const grid = new Map();
    for (const item of items) {
      if (item.fly) continue;
      const key = Math.floor(item.x / size) * 1000 + Math.floor(item.y / size);
      const cell = grid.get(key);
      if (cell) cell.push(item);
      else grid.set(key, [item]);
    }
    for (const a of items) {
      if (a.fly) continue;
      const cx = Math.floor(a.x / size);
      const cy = Math.floor(a.y / size);
      for (let gx = cx - 1; gx <= cx + 1; gx += 1) {
        for (let gy = cy - 1; gy <= cy + 1; gy += 1) {
          const cell = grid.get(gx * 1000 + gy);
          if (!cell) continue;
          for (const b of cell) {
            if (b.i <= a.i) continue;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const min = a.r + b.r;
            const square = dx * dx + dy * dy;
            // Mots traduits : on compare leurs emprises réelles, pour qu'ils ne se superposent pas.
            if ((a.mix > 0.3 || b.mix > 0.3) && a.rest < 200 && b.rest < 200 && a.y > height / 2 && b.y > height / 2) {
              const [aw, ah] = a.mix > 0.3 ? [a.to.w, a.to.h] : [a.w, a.h];
              const [bw, bh] = b.mix > 0.3 ? [b.to.w, b.to.h] : [b.w, b.h];
              const ox = (aw + bw) / 2 + 4 - Math.abs(dx);
              const oy = (ah + bh) * 0.42 - Math.abs(dy);
              if (ox > 0 && oy > 0) {
                // On écarte par le plus court chemin ; le plus petit des deux cède la place.
                const share = (bw * bh) / (aw * ah + bw * bh);
                if (oy < ox * 0.8) {
                  const push = Math.min(oy, 8) * 0.3 * (dy < 0 ? -1 : 1);
                  a.y -= push * share; b.y += push * (1 - share);
                } else {
                  const push = Math.min(ox, 12) * 0.3 * (dx < 0 ? -1 : 1);
                  a.x -= push * share; b.x += push * (1 - share);
                }
              }
            }
            if (square >= min * min) continue;
            const dist = Math.sqrt(square) || 0.01;
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = (min - dist) / 2;
            a.x -= nx * overlap; a.y -= ny * overlap;
            b.x += nx * overlap; b.y += ny * overlap;
            // Choc élastique amorti selon la masse (taille) de chaque picto, avec une petite rotation.
            const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rel < 0) {
              const impulse = (-1.7 * rel) / (1 / a.m + 1 / b.m);
              a.vx -= (impulse / a.m) * nx; a.vy -= (impulse / a.m) * ny;
              b.vx += (impulse / b.m) * nx; b.vy += (impulse / b.m) * ny;
              const spin = Math.min(Math.abs(rel), 4) * 0.012;
              a.va += (Math.random() - 0.5) * spin;
              b.va += (Math.random() - 0.5) * spin;
              // Seul un vrai choc relance l'attente ; un frottement n'empêche pas le retour.
              if (rel < -1.2) a.rest = b.rest = Math.min(a.rest, b.rest, 30);
            }
          }
        }
      }
    }
  }

  function step(now) {
    frame = 0;
    elapsed += lastTime ? now - lastTime : TICK;
    lastTime = now;
    const ticks = Math.round(elapsed / TICK);
    elapsed -= ticks * TICK;
    // Après un ralentissement ou un retour d'onglet, on ne rattrape que quelques pas.
    for (let i = 0; i < Math.min(ticks, 3); i += 1) tick(now);
    if (ticks) draw();
    // La boucle s'arrête quand tout est revenu au calme : aucun calcul inutile au repos.
    if (idleFrames < 30) frame = requestAnimationFrame(step);
    else lastTime = elapsed = 0;
  }

  function tick(now) {
    const live = ambient && now < ambientUntil;
    if (pointer.active && now - pointer.movedAt > POINTER_IDLE) leave();
    calm = pointer.active || live || code || bloomStart ? 0 : calm + 1;
    const settling = calm > SETTLE_TICKS;
    const radius = small ? 78 : 120;
    let moving = Boolean(code) || bloomStart > 0;
    const half = height / 2;
    const overOrb = orb && Math.hypot(pointer.x - orb.x, pointer.y - orb.y) < orb.r;
    const writing = pointer.active && pointer.y > half && !overOrb;
    if (ghost && now > ghost.until) ghost = null;
    if (writing) ghost = null;
    if (!bloomStart) writeCode(ghost ? ghost.x : pointer.x, ghost ? ghost.y : pointer.y, writing || Boolean(ghost), now);
    for (const side of ['crea', 'dev']) {
      if (Math.abs(heatTarget[side] - heat[side]) > 0.005) {
        heat[side] += (heatTarget[side] - heat[side]) * 0.2;
        moving = true;
      } else heat[side] = heatTarget[side];
    }
    if (live && now > nextWave) {
      // Une onde par moitié, en alternance, à un endroit différent à chaque fois.
      waveSide = 1 - waveSide;
      const x = vertical ? Math.random() * width : (waveSide + Math.random()) * (width / 2);
      const y = vertical ? (waveSide + Math.random()) * (height / 2) : Math.random() * height;
      // Côté DEV, l'onde laisse place à un bloc de code qui s'écrit seul, sous le cercle.
      if (y > half) { if (!pointer.active) ghost = { x: width * 0.12, y: height - 90, until: ambientUntil }; }
      else shock(x, y, small ? 120 : 170, small ? 6 : 8);
      nextWave = now + 1400 + Math.random() * 1400;
    }
    const bloom = bloomStart ? bloomRadius((now - bloomStart) / BLOOM_DURATION) + 50 : 0;
    // Emprise du bloc de code, qui grandit avec le texte tapé.
    const hole = code && code.rows.length ? {
      left: code.x - 14,
      right: code.x + Math.max(...code.rows.map((row) => row.typed)) * code.size * MONO_ADVANCE + code.size * 1.2 + 10,
      top: code.y - 10,
      bottom: code.y + code.rows[code.rows.length - 1].y + code.rowHeight * 0.5 + 10,
    } : null;
    for (const item of items) {
      if (item.fly) item.fly -= 1;
      // Traduction : dès qu'un picto est nettement passé de l'autre côté de la ligne, il change de langage.
      const crossed = item.side === 'crea' ? item.y > half + 5 : item.y < half - 5;
      if (crossed && item.mix < 0.02) item.to = lookOf(twinShape(item), item.side === 'crea' ? (small ? 13 : 17) : (small ? 19 : 26));
      if (item.to) {
        item.mix += ((crossed ? 1 : 0) - item.mix) * 0.14;
        // Un outil devenu mot se redresse pour être lu.
        if (crossed && item.side === 'crea') item.va += turnTo(item, 0) * 0.02;
        if (!crossed && item.mix < 0.02) { item.mix = 0; item.to = null; }
        else if (item.mix < 0.98) moving = true;
      }
      // Le bloc de code creuse sa place : les pictos sont expulsés par le côté le plus proche.
      if (hole && item.x > hole.left && item.x < hole.right && item.y > hole.top && item.y < hole.bottom) {
        const toLeft = item.x - hole.left;
        const toRight = hole.right - item.x;
        const toTop = item.y - hole.top;
        const toBottom = hole.bottom - item.y;
        const nearest = Math.min(toLeft, toRight, toTop, toBottom);
        const push = 1.6 + Math.min(nearest, 60) * 0.09;
        if (nearest === toTop) item.vy -= push;
        else if (nearest === toBottom) item.vy += push;
        else if (nearest === toLeft) item.vx -= push;
        else item.vx += push;
        item.va += (Math.random() - 0.5) * 0.12;
        item.rest = 0;
      }
      // Ouverture du cercle au clic : les pictos sont balayés vers l'extérieur.
      if (bloom) {
        const dx = item.x - orb.x;
        const dy = item.y - orb.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < bloom) { item.vx += (dx / dist) * 5; item.vy += (dy / dist) * 5; item.va += (Math.random() - 0.5) * 0.08; }
      }
      if (live) {
        // Vibration légère, comme des pictos posés sur une table qui tremble.
        item.vx += (Math.random() - 0.5) * 0.35;
        item.vy += (Math.random() - 0.5) * 0.35;
        item.va += (Math.random() - 0.5) * 0.006;
      }
      if (pointer.active) {
        const dx = item.x - pointer.x;
        const dy = item.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (item.fly) {
          // En plein vol au-dessus de la ligne : le pointeur ne le freine pas.
        } else if (!writing && dist < radius) {
          const force = (1 - dist / radius) ** 2;
          const nx = dist > 0.01 ? dx / dist : Math.random() - 0.5;
          const ny = dist > 0.01 ? dy / dist : Math.random() - 0.5;
          item.vx += nx * force * 7 + pointer.vx * force * 0.35;
          item.vy += ny * force * 7 + pointer.vy * force * 0.35;
          item.va += (nx * pointer.vy - ny * pointer.vx) * force * 0.004 + (Math.random() - 0.5) * force * 0.2;
          item.rest = 0;
        }
      }
      item.rest += 1;
      // Environ une seconde sans être touché : le picto regagne sa place, avec un léger rebond.
      if (settling || item.rest > REST_TICKS) {
        item.vx += (item.hx - item.x) * RETURN_FORCE;
        item.vy += (item.hy - item.y) * RETURN_FORCE;
        item.va += turnTo(item, item.ha) * 0.008;
      }
      item.vx *= 0.9;
      item.vy *= 0.9;
    }
    if (!settling) collide();
    for (const item of items) {
      item.va *= 0.9;
      item.x += item.vx;
      item.y += item.vy;
      item.a += item.va;
      if (item.x < -EDGE || item.x > width + EDGE) { item.vx *= -0.6; item.x = Math.max(-EDGE, Math.min(width + EDGE, item.x)); }
      if (item.y < -EDGE || item.y > height + EDGE) { item.vy *= -0.6; item.y = Math.max(-EDGE, Math.min(height + EDGE, item.y)); }
      if (Math.abs(item.vx) + Math.abs(item.vy) + Math.abs(item.va) > 0.01 || Math.abs(item.x - item.hx) + Math.abs(item.y - item.hy) > 0.5) moving = true;
    }
    pointer.vx *= 0.5;
    pointer.vy *= 0.5;
    idleFrames = moving || live ? 0 : idleFrames + 1;
  }

  // Rayon du cercle pendant l'ouverture : du cercle d'entrée jusqu'au coin le plus éloigné.
  function bloomRadius(progress) {
    const t = Math.min(1, Math.max(0, progress));
    const end = Math.hypot(Math.max(orb.x, width - orb.x), Math.max(orb.y, height - orb.y));
    return orb.r + (end - orb.r) * t * t * (3 - 2 * t);
  }

  function wake() {
    if (!frame && !reducedMotion && !disposed) frame = requestAnimationFrame(step);
  }

  function move(event) {
    const rect = root.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (pointer.active) {
      pointer.vx = x - pointer.x;
      pointer.vy = y - pointer.y;
      // En traversant la ligne centrale, le pointeur emporte quelques pictos avec lui.
      const way = Math.sign(y - height / 2);
      if (way !== Math.sign(pointer.y - height / 2) && performance.now() - lastCrossing > 250) {
        lastCrossing = performance.now();
        // Vitesse calculée pour qu'ils se posent de l'autre côté malgré le frottement.
        const top = height / 2;
        items
          .filter((item) => !item.to && (way > 0 ? item.side === 'crea' : item.side === 'dev'))
          .map((item) => ({ item, distance: Math.hypot(item.x - x, item.y - top) }))
          .filter(({ distance }) => distance < 230)
          .sort((p, q) => p.distance - q.distance)
          .slice(0, small ? 4 : 9)
          .forEach(({ item }) => {
            item.vx = (x + (Math.random() - 0.5) * (small ? 130 : 260) - item.x) / 9;
            item.vy = (top + way * (24 + Math.random() * 80) - item.y) / 9;
            item.va += (Math.random() - 0.5) * 0.3;
            item.rest = 0;
            // Quelques instants sans choc, pour franchir la foule.
            item.fly = 26;
          });
      }
    }
    pointer.x = x;
    pointer.y = y;
    pointer.active = true;
    pointer.movedAt = performance.now();
    ambientUntil = pointer.movedAt + AMBIENT_DURATION;
    idleFrames = 0;
    wake();
  }

  function leave() {
    pointer.active = false;
    pointer.x = pointer.y = -9999;
  }

  // Survol (ou toucher) d'une carte : les pictos de son univers prennent sa couleur de survol.
  const setHeat = (side, value) => {
    heatTarget[side] = value;
    idleFrames = 0;
    if (reducedMotion) {
      heat[side] = value;
      draw();
    } else wake();
  };
  for (const card of cards) {
    const side = card.dataset.mosaicCard;
    if (side !== 'crea' && side !== 'dev') continue;
    card.addEventListener('pointerenter', () => setHeat(side, 1));
    card.addEventListener('pointerleave', () => setHeat(side, 0));
    card.addEventListener('focus', () => setHeat(side, 1));
    card.addEventListener('blur', () => setHeat(side, 0));
  }

  root.addEventListener('pointermove', move, { passive: true });
  root.addEventListener('pointerdown', (event) => {
    move(event);
    // Au toucher côté CRÉA, une onde part du doigt : les pictos voisins s'écartent et se cognent. Côté DEV, le bloc de code s'écrit.
    if (event.pointerType !== 'mouse' && pointer.y < height / 2) shock(pointer.x, pointer.y, small ? 150 : 190, small ? 9 : 11);
  }, { passive: true });
  root.addEventListener('pointerleave', leave);
  root.addEventListener('pointerup', (event) => {
    if (event.pointerType === 'mouse') return;
    // Doigt levé côté DEV : le bloc de code continue de s'écrire à cet endroit pendant deux secondes.
    if (pointer.y > height / 2) ghost = { x: pointer.x - 60, y: pointer.y, until: performance.now() + 2000 };
    leave();
  });
  root.addEventListener('pointercancel', leave);
  root.addEventListener('mosaic:bloom', () => {
    if (!orb) return;
    bloomStart = performance.now();
    leave();
    code = null;
    ghost = null;
    idleFrames = 0;
    wake();
  });

  // Reconstruit seulement si la taille change vraiment : l'observateur se déclenche aussi une fois au démarrage.
  let resizeTimer = 0;
  const observer = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const rect = root.getBoundingClientRect();
      if (Math.round(rect.width) !== Math.round(width) || Math.round(rect.height) !== Math.round(height)) start();
    }, 150);
  });
  const start = () => { if (!disposed) build(); };
  fontsReady().then(() => {
    if (disposed) return;
    start();
    observer.observe(root);
  });

  // Nettoyage avant un changement de page (transitions Astro) : plus d'animation ni d'observateur en arrière-plan.
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    cancelIdle(warmHandle);
    frame = 0;
    clearTimeout(resizeTimer);
    observer.disconnect();
  };
}

// Pictos, couleurs et sprites partagés avec les petits groupes d'icônes des pages CRÉA et DEV.
export { INK, BLUE, DEV_GREEN, CREA_SHAPES, DEV_ICON_SHAPES, CREA_BADGES, DEV_BADGES, SHORT_TOKENS, REF, TEXT_REF, getSprite };
