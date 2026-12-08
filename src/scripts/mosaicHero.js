// Mosaïque interactive de la page d'accueil (test) :
// à gauche les outils de création en noir, à droite des fragments de code en bleu.
// Le pointeur écarte, fait tourner et mélange les pictos ; ils reviennent lentement à leur place après un temps de repos.

const INK = '#111111';
const BLUE = '#0000ff';
const PAPER = '#f7f6f2';
// Orange du site : couleur que prennent les pictos CRÉA au survol de la carte CRÉA.
const ORANGE = '#ff6a00';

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

// Pré-rend chaque picto une seule fois dans un petit canvas : l'animation ne fait ensuite que des drawImage.
function makeSprite(draw, width, height, dpr) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * dpr);
  canvas.height = Math.ceil(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  draw(ctx);
  return { canvas, width, height };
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
    ctx.fillStyle = PAPER;
    ctx.font = `700 ${fontSize}px Inter, 'Helvetica Neue', Arial, sans-serif`;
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

function textSprite(text, fontSize, color, dpr) {
  const font = `500 ${fontSize}px ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace`;
  const probe = document.createElement('canvas').getContext('2d');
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
  let frame = 0;
  let idleFrames = 0;
  let disposed = false;
  let heat = 0;
  let heatTarget = 0;
  // Mode ambiant (écrans tactiles, sans survol) : les pictos vibrent en continu et des ondes de choc les font s'entrechoquer.
  // ?ambient=1 permet de le prévisualiser sur ordinateur.
  const ambient = !reducedMotion && (window.matchMedia('(hover: none)').matches || new URLSearchParams(location.search).has('ambient'));
  let nextWave = 0;
  let waveSide = 0;
  const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };

  // Construit la mosaïque : une grille irrégulière dont chaque case reçoit un picto, orienté au hasard.
  function build() {
    const rect = root.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    vertical = width < 760;
    const small = width < 760;
    const cache = new Map();
    const sprite = (key, factory) => {
      if (!cache.has(key)) cache.set(key, factory());
      return cache.get(key);
    };
    const holes = cards.map((card) => {
      const r = card.getBoundingClientRect();
      return { left: r.left - rect.left - 6, right: r.right - rect.left + 6, top: r.top - rect.top - 6, bottom: r.bottom - rect.top + 6 };
    });

    // Placement par tirage avec rejet sur rectangles orientés : très serré, sans aucun chevauchement.
    items = [];
    const gap = small ? 1 : 1.5;
    const bucket = 40;
    const buckets = new Map();
    const boxes = [];
    const overlaps = (p, q) => {
      if (Math.hypot(p.x - q.x, p.y - q.y) > p.r + q.r) return false;
      for (const axis of [p.ax, p.ay, q.ax, q.ay]) {
        const project = (o) => {
          const c = o.x * axis[0] + o.y * axis[1];
          const e = Math.abs(o.ax[0] * axis[0] + o.ax[1] * axis[1]) * o.hw + Math.abs(o.ay[0] * axis[0] + o.ay[1] * axis[1]) * o.hh;
          return [c - e, c + e];
        };
        const [p0, p1] = project(p);
        const [q0, q1] = project(q);
        if (p1 < q0 || q1 < p0) return false;
      }
      return true;
    };
    const target = Math.round((width * height) / (small ? 90 : 120));
    const attempts = Math.round((width * height) / (small ? 3.5 : 4.5));
    for (let n = 0; n < attempts && items.length < target; n += 1) {
      const hx = Math.random() * width;
      const hy = Math.random() * height;
      if (holes.some((h) => hx > h.left && hx < h.right && hy > h.top && hy < h.bottom)) continue;
      const crea = vertical ? hy < height / 2 : hx < width / 2;
      const roll = Math.random();
      // Trois passages : grands pictos, puis plus petits, puis minuscules fragments qui comblent les derniers trous.
      const k = n < attempts * 0.35 ? 1 : n < attempts * 0.7 ? 0.75 : 0.58;
      let s;
      let hot = null;
      if (crea) {
        const size = Math.round(k * ((small ? 14 : 18) + Math.random() * (small ? 7 : 11)));
        let key;
        let make;
        if (roll < 0.13) {
          const label = pick(CREA_BADGES);
          key = `b${label}${size}`;
          make = (color) => badgeSprite(label, size + 2, color, dpr);
        } else if (roll < 0.17) {
          key = `f${size}`;
          make = (color) => figmaSprite(size + 3, dpr, color);
        } else {
          const name = pick(Object.keys(CREA_ICONS));
          key = `c${name}${size}`;
          make = (color) => iconSprite(CREA_ICONS[name], size, color, dpr);
        }
        s = sprite(key, () => make(INK));
        // Variante orange, affichée au survol de la carte CRÉA.
        hot = sprite(`${key}o`, () => make(ORANGE));
      } else if (roll < 0.12) {
        const size = Math.round(k * ((small ? 16 : 19) + Math.random() * 7));
        const label = pick(DEV_BADGES);
        s = sprite(`d${label}${size}`, () => badgeSprite(label, size, BLUE, dpr));
      } else if (roll < 0.3) {
        const size = Math.round(k * ((small ? 15 : 18) + Math.random() * 9));
        const name = pick(Object.keys(DEV_ICONS));
        s = sprite(`i${name}${size}`, () => iconSprite(DEV_ICONS[name], size, BLUE, dpr));
      } else {
        const fontSize = Math.round(Math.max(9, k * ((small ? 10 : 12) + Math.random() * (small ? 5 : 6))));
        const token = pick(k < 1 ? SHORT_TOKENS : DEV_TOKENS);
        s = sprite(`t${token}${fontSize}`, () => textSprite(token, fontSize, BLUE, dpr));
      }
      // Les fragments de code restent lisibles (inclinaison limitée) ; les outils partent dans tous les sens.
      const angle = crea ? Math.random() * Math.PI * 2 : (Math.random() - 0.5) * Math.PI * 0.6;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const hw = s.width / 2 + gap / 2;
      const hh = s.height / 2 + gap / 2;
      const box = { x: hx, y: hy, hw, hh, ax: [cos, sin], ay: [-sin, cos], r: Math.hypot(hw, hh) };
      const x0 = Math.floor((hx - box.r) / bucket);
      const x1 = Math.floor((hx + box.r) / bucket);
      const y0 = Math.floor((hy - box.r) / bucket);
      const y1 = Math.floor((hy + box.r) / bucket);
      let blocked = false;
      for (let gx = x0; gx <= x1 && !blocked; gx += 1) {
        for (let gy = y0; gy <= y1 && !blocked; gy += 1) {
          const list = buckets.get(gx * 10000 + gy);
          if (list && list.some((other) => overlaps(box, other))) blocked = true;
        }
      }
      if (blocked) continue;
      for (let gx = x0; gx <= x1; gx += 1) {
        for (let gy = y0; gy <= y1; gy += 1) {
          const key = gx * 10000 + gy;
          if (!buckets.has(key)) buckets.set(key, []);
          buckets.get(key).push(box);
        }
      }
      boxes.push(box);
      // Rayon de choc : cercle inscrit dans le rectangle. Deux rectangles disjoints ont des cercles inscrits disjoints,
      // donc rien ne se repousse au repos ; la masse suit la surface du picto.
      items.push({ s, hot, x: hx, y: hy, hx, hy, ha: angle, a: angle, vx: 0, vy: 0, va: 0, rest: 0, i: items.length, r: Math.min(s.width, s.height) / 2, m: s.width * s.height });
    }
    idleFrames = 0;
    draw();
    wake();
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    for (const item of items) {
      const { width: w, height: h } = item.s;
      const cos = Math.cos(item.a);
      const sin = Math.sin(item.a);
      ctx.setTransform(cos * dpr, sin * dpr, -sin * dpr, cos * dpr, item.x * dpr, item.y * dpr);
      // Fondu entre le noir et l'orange pendant le survol de la carte CRÉA.
      if (item.hot && heat > 0.01) {
        if (heat < 0.99) {
          ctx.globalAlpha = 1 - heat;
          ctx.drawImage(item.s.canvas, -w / 2, -h / 2, w, h);
        }
        ctx.globalAlpha = Math.min(1, heat);
        ctx.drawImage(item.hot.canvas, -w / 2, -h / 2, w, h);
        ctx.globalAlpha = 1;
      } else {
        ctx.drawImage(item.s.canvas, -w / 2, -h / 2, w, h);
      }
    }
  }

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
    const size = vertical ? 48 : 64;
    const grid = new Map();
    for (const item of items) {
      const key = `${Math.floor(item.x / size)},${Math.floor(item.y / size)}`;
      if (!grid.has(key)) grid.set(key, []);
      grid.get(key).push(item);
    }
    for (const a of items) {
      const cx = Math.floor(a.x / size);
      const cy = Math.floor(a.y / size);
      for (let gx = cx - 1; gx <= cx + 1; gx += 1) {
        for (let gy = cy - 1; gy <= cy + 1; gy += 1) {
          const cell = grid.get(`${gx},${gy}`);
          if (!cell) continue;
          for (const b of cell) {
            if (b.i <= a.i) continue;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.01;
            const min = a.r + b.r;
            if (dist >= min) continue;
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
              a.rest = b.rest = Math.min(a.rest, b.rest, 30);
            }
          }
        }
      }
    }
  }

  function step(now = performance.now()) {
    frame = 0;
    const radius = vertical ? 78 : 120;
    let moving = false;
    if (Math.abs(heatTarget - heat) > 0.005) {
      heat += (heatTarget - heat) * 0.2;
      moving = true;
    } else heat = heatTarget;
    if (ambient && now > nextWave) {
      // Une onde par moitié, en alternance, à un endroit différent à chaque fois.
      waveSide = 1 - waveSide;
      const x = vertical ? Math.random() * width : (waveSide + Math.random()) * (width / 2);
      const y = vertical ? (waveSide + Math.random()) * (height / 2) : Math.random() * height;
      shock(x, y, vertical ? 120 : 170, vertical ? 6 : 8);
      nextWave = now + 1400 + Math.random() * 1400;
    }
    for (const item of items) {
      if (ambient) {
        // Vibration permanente, légère, comme des pictos posés sur une table qui tremble.
        item.vx += (Math.random() - 0.5) * 0.35;
        item.vy += (Math.random() - 0.5) * 0.35;
        item.va += (Math.random() - 0.5) * 0.006;
      }
      if (pointer.active) {
        const dx = item.x - pointer.x;
        const dy = item.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < radius) {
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
      // Après environ quatre secondes sans être touché, le picto regagne doucement sa place.
      if (item.rest > (ambient ? 50 : 240)) {
        item.vx += (item.hx - item.x) * 0.0025;
        item.vy += (item.hy - item.y) * 0.0025;
        let da = (item.ha - item.a) % (Math.PI * 2);
        if (da > Math.PI) da -= Math.PI * 2;
        if (da < -Math.PI) da += Math.PI * 2;
        item.va += da * 0.002;
      }
      item.vx *= 0.9;
      item.vy *= 0.9;
    }
    collide();
    for (const item of items) {
      item.va *= 0.9;
      item.x += item.vx;
      item.y += item.vy;
      item.a += item.va;
      if (item.x < 0 || item.x > width) { item.vx *= -0.6; item.x = Math.max(0, Math.min(width, item.x)); }
      if (item.y < 0 || item.y > height) { item.vy *= -0.6; item.y = Math.max(0, Math.min(height, item.y)); }
      if (Math.abs(item.vx) + Math.abs(item.vy) + Math.abs(item.va) > 0.01 || Math.abs(item.x - item.hx) + Math.abs(item.y - item.hy) > 0.5) moving = true;
    }
    pointer.vx *= 0.5;
    pointer.vy *= 0.5;
    draw();
    // La boucle s'arrête quand tout est revenu au calme : aucun calcul inutile au repos.
    idleFrames = moving ? 0 : idleFrames + 1;
    if (ambient || idleFrames < 30) frame = requestAnimationFrame(step);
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
    }
    pointer.x = x;
    pointer.y = y;
    pointer.active = true;
    idleFrames = 0;
    wake();
  }

  function leave() {
    pointer.active = false;
    pointer.x = pointer.y = -9999;
  }

  // Survol (ou toucher) de la carte CRÉA : les pictos CRÉA passent à l'orange du site.
  const creaCard = root.querySelector('[data-mosaic-card="crea"]');
  const setHeat = (value) => {
    heatTarget = value;
    idleFrames = 0;
    if (reducedMotion) {
      heat = value;
      draw();
    } else wake();
  };
  if (creaCard) {
    creaCard.addEventListener('pointerenter', () => setHeat(1));
    creaCard.addEventListener('pointerleave', () => setHeat(0));
    creaCard.addEventListener('focus', () => setHeat(1));
    creaCard.addEventListener('blur', () => setHeat(0));
  }

  root.addEventListener('pointermove', move, { passive: true });
  root.addEventListener('pointerdown', (event) => {
    move(event);
    // Au toucher, une onde part du doigt : les pictos voisins s'écartent et se cognent.
    if (event.pointerType !== 'mouse') shock(pointer.x, pointer.y, vertical ? 150 : 190, vertical ? 9 : 11);
  }, { passive: true });
  root.addEventListener('pointerleave', leave);
  root.addEventListener('pointerup', (event) => { if (event.pointerType !== 'mouse') leave(); });
  root.addEventListener('pointercancel', leave);

  let resizeTimer = 0;
  const observer = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(start, 150);
  });
  observer.observe(root);
  const start = () => { if (!disposed) build(); };
  if (document.fonts?.ready) document.fonts.ready.then(start);
  else start();

  // Nettoyage avant un changement de page (transitions Astro) : plus d'animation ni d'observateur en arrière-plan.
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    frame = 0;
    clearTimeout(resizeTimer);
    observer.disconnect();
  };
}
