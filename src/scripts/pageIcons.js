// Petits groupes d'icônes posés dans les espaces libres des pages CRÉA et DEV.
// Même famille de pictos que la page d'accueil, en version minimaliste : quelques grappes homogènes
// (même taille, même couleur, même alignement) qui ne recouvrent jamais les cartes, les textes ni le menu.
// La souris les pousse ; ils ricochent sur ces éléments puis regagnent doucement leur place.
import { INK, DEV_GREEN, CREA_SHAPES, DEV_ICON_SHAPES, CREA_BADGES, DEV_BADGES, SHORT_TOKENS, REF, TEXT_REF, getSprite } from './mosaicHero.js';
import { createFixedClock } from './fixedClock.js';

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const TAU = Math.PI * 2;

// Éléments traités comme des blocs pleins (on ne descend pas dedans).
const BOX_TAGS = new Set(['IMG', 'SVG', 'VIDEO', 'PICTURE', 'CANVAS', 'BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA', 'ARTICLE', 'IFRAME', 'HR']);
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'DIALOG']);

// Relève, en coordonnées de page, tout ce qui est visible : blocs (cartes, boutons, images) et lignes de texte.
function collectObstacles(canvas) {
  const rects = [];
  const sx = window.scrollX;
  const sy = window.scrollY;
  const push = (r) => {
    if (r.width < 1 || r.height < 1) return;
    rects.push({ left: r.left + sx, top: r.top + sy, right: r.right + sx, bottom: r.bottom + sy });
  };
  const range = document.createRange();
  const visit = (el) => {
    if (el === canvas || SKIP_TAGS.has(el.tagName) || el.inert) return;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return;
    if (BOX_TAGS.has(el.tagName.toUpperCase())) {
      push(el.getBoundingClientRect());
      return;
    }
    for (const node of el.childNodes) {
      if (node.nodeType === 3 && node.textContent.trim()) {
        range.selectNodeContents(node);
        for (const r of range.getClientRects()) push(r);
      } else if (node.nodeType === 1) visit(node);
    }
  };
  for (const child of document.body.children) visit(child);
  return rects;
}

// Souris immobile : elle cesse de repousser les éléments après ce délai, pour que la boucle puisse s'arrêter.
const POINTER_IDLE = 1000;
// Deux secondes et demie (en pas de 1/60 s) sans pointeur : plus de chocs, chaque élément regagne sa place.
const SETTLE_FRAMES = 150;

export function initPageIcons(canvas) {
  const side = canvas.dataset.pageIcons === 'dev' ? 'dev' : 'crea';
  const color = side === 'dev' ? DEV_GREEN : INK;
  // « sparse » : juste une poignée de petites grappes (pages projet), au lieu du semis des pages liste.
  const sparse = canvas.dataset.density === 'sparse';
  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let dpr = 1;
  let vw = 0;
  let vh = 0;
  let pageW = 0;
  let pageH = 0;
  let small = false;
  let obstacles = [];
  let grid = new Map();
  let clusters = [];
  let items = [];
  let frame = 0;
  let idleFrames = 0;
  let drawnScroll = 0;
  const clock = createFixedClock();
  let disposed = false;
  let rebuildTimer = 0;
  let lastWidth = 0;
  const pointer = { x: -9999, y: -9999, cx: -9999, cy: -9999, vx: 0, vy: 0, active: false, moved: false, movedAt: 0 };
  let calm = 0;

  const CELL = 160;
  const PAD = 10;

  // Grille spatiale des obstacles (légèrement agrandis) pour ne tester que le voisinage.
  function indexObstacles() {
    grid = new Map();
    obstacles.forEach((o, i) => {
      for (let gx = Math.floor((o.left - PAD) / CELL); gx <= Math.floor((o.right + PAD) / CELL); gx += 1) {
        for (let gy = Math.floor((o.top - PAD) / CELL); gy <= Math.floor((o.bottom + PAD) / CELL); gy += 1) {
          const key = gx * 100000 + gy;
          let list = grid.get(key);
          if (!list) grid.set(key, (list = []));
          list.push(i);
        }
      }
    });
  }

  const nearObstacles = (x, y, r) => {
    const found = new Set();
    for (let gx = Math.floor((x - r) / CELL); gx <= Math.floor((x + r) / CELL); gx += 1) {
      for (let gy = Math.floor((y - r) / CELL); gy <= Math.floor((y + r) / CELL); gy += 1) {
        const list = grid.get(gx * 100000 + gy);
        if (list) for (const i of list) found.add(i);
      }
    }
    return found;
  };

  // Un cercle (x, y, r) touche-t-il un obstacle agrandi de `pad` ?
  const hitsObstacle = (x, y, r, pad) => {
    for (const i of nearObstacles(x, y, r + pad)) {
      const o = obstacles[i];
      const cx = Math.max(o.left - pad, Math.min(x, o.right + pad));
      const cy = Math.max(o.top - pad, Math.min(y, o.bottom + pad));
      if ((x - cx) ** 2 + (y - cy) ** 2 < r * r) return true;
    }
    return false;
  };

  // Choisit une forme homogène pour toute la grappe : même type, même taille.
  function clusterKind() {
    const roll = Math.random();
    if (side === 'crea') return roll < 0.82 ? 'icon' : 'badge';
    return roll < 0.45 ? 'token' : roll < 0.85 ? 'icon' : 'badge';
  }

  function makeItem(kind, size) {
    let shape;
    if (kind === 'icon') shape = pick(side === 'crea' ? CREA_SHAPES : DEV_ICON_SHAPES);
    else if (kind === 'badge') shape = { type: 'badge', id: pick(side === 'crea' ? CREA_BADGES : DEV_BADGES) };
    else shape = { type: 'text', id: pick(SHORT_TOKENS) };
    const text = kind === 'token';
    const tier = size > (text ? 12.5 : 19) ? 'hi' : 'lo';
    const sprite = getSprite(shape, tier, color, dpr);
    const scale = size / (text ? TEXT_REF[tier] : REF[tier]);
    return { shape, tier, sprite, w: sprite.width * scale, h: sprite.height * scale };
  }

  // Formations sobres et serrées : une ligne, un bloc de 2 × 2 ou 2 × 3, ou un escalier.
  function formation(count, step) {
    const kind = Math.random();
    const pts = [];
    if (kind < 0.4) {
      for (let i = 0; i < count; i += 1) pts.push([(i - (count - 1) / 2) * step, 0]);
    } else if (kind < 0.75) {
      const cols = count > 4 ? 3 : 2;
      const rows = Math.ceil(count / cols);
      for (let i = 0; i < count; i += 1) pts.push([((i % cols) - (cols - 1) / 2) * step, (Math.floor(i / cols) - (rows - 1) / 2) * step]);
    } else {
      for (let i = 0; i < count; i += 1) pts.push([(i - (count - 1) / 2) * step * 0.85, (i - (count - 1) / 2) * step * 0.6]);
    }
    return pts;
  }

  // Fragments de code : deux ou trois « lignes » alignées à gauche, comme un extrait d'éditeur.
  function codeLines(members, size) {
    const lines = [];
    let line = [];
    for (const it of members) {
      line.push(it);
      if (line.length === (Math.random() < 0.5 ? 1 : 2)) { lines.push(line); line = []; }
    }
    if (line.length) lines.push(line);
    const gap = size * 0.7;
    const lead = size * 1.7;
    const widths = lines.map((l) => l.reduce((sum, it) => sum + it.w, 0) + gap * (l.length - 1));
    const left = -Math.max(...widths) / 2;
    const pts = [];
    lines.forEach((l, row) => {
      let x = left + (row % 2) * size * 1.2;
      for (const it of l) {
        pts.push([x + it.w / 2, (row - (lines.length - 1) / 2) * lead]);
        x += it.w + gap;
      }
    });
    return pts;
  }

  // Construit une grappe autour de (x, y) ; renvoie null si elle déborde sur un élément de la page.
  function buildCluster(x, y) {
    const kind = clusterKind();
    const size = kind === 'token' ? (small ? 11 : 13) : kind === 'badge' ? (small ? 15 : 18) : (small ? 15 : 19);
    const count = 3 + Math.floor(Math.random() * (sparse ? 2 : kind === 'token' ? 3 : 4));
    // Les fragments de code restent droits (lisibles), les outils partagent un angle discret.
    const angle = kind === 'token' ? 0 : pick([0, 0, 0, 0.18, -0.18, Math.PI / 4, -Math.PI / 4]);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const shapes = Array.from({ length: count }, () => makeItem(kind, size));
    const points = kind === 'token' ? codeLines(shapes, size) : formation(count, size * 1.55);
    const members = [];
    for (let k = 0; k < shapes.length; k += 1) {
      const it = shapes[k];
      const [px, py] = points[k];
      const hx = x + px * cos - py * sin;
      const hy = y + px * sin + py * cos;
      const bound = Math.hypot(it.w, it.h) / 2;
      if (hx < bound + 6 || hx > pageW - bound - 6 || hy < bound + 6 || hy > pageH - bound - 6) return null;
      if (hitsObstacle(hx, hy, bound, PAD)) return null;
      members.push({
        ...it, x: hx, y: hy, hx, hy, a: angle, ha: angle, vx: 0, vy: 0, va: 0, rest: 999,
        r: Math.min(it.w, it.h) / 2, bound,
      });
    }
    // Aucun picto d'une même grappe ne doit en toucher un autre.
    if (kind !== 'token') for (let i = 0; i < members.length; i += 1) {
      for (let j = i + 1; j < members.length; j += 1) {
        const a = members[i];
        const b = members[j];
        if (Math.hypot(a.hx - b.hx, a.hy - b.hy) < (Math.max(a.w, a.h) + Math.max(b.w, b.h)) * 0.42) return null;
      }
    }
    return { x, y, items: members };
  }

  const clusterValid = (cluster) => cluster.items.every((it) => it.hx > it.bound && it.hx < pageW - it.bound && it.hy < pageH - it.bound && !hitsObstacle(it.hx, it.hy, it.bound, PAD));

  // Répartit les grappes « par-ci par-là » : parmi plusieurs emplacements libres tirés au hasard,
  // on garde à chaque fois le plus éloigné des grappes existantes.
  function fillClusters() {
    const target = sparse
      ? Math.round(Math.min(small ? 4 : 7, Math.max(3, (pageW * pageH) / (small ? 500000 : 700000))))
      : Math.round(Math.min(small ? 12 : 26, Math.max(small ? 5 : 8, (pageW * pageH) / (small ? 110000 : 140000))));
    const minGap = sparse ? (small ? 260 : 380) : (small ? 110 : 170);
    let guard = 0;
    while (clusters.length < target && guard < target * 6) {
      guard += 1;
      let best = null;
      let bestDist = -1;
      for (let tries = 0; tries < 90; tries += 1) {
        const cand = buildCluster(20 + Math.random() * (pageW - 40), 20 + Math.random() * (pageH - 40));
        if (!cand) continue;
        let dist = Infinity;
        for (const other of clusters) dist = Math.min(dist, Math.hypot(other.x - cand.x, other.y - cand.y));
        if (dist < minGap) continue;
        if (dist > bestDist) {
          best = cand;
          bestDist = dist;
        }
        if (bestDist === Infinity || tries > 30) break;
      }
      if (best) clusters.push(best);
    }
    items = clusters.flatMap((cluster) => cluster.items);
  }

  function measure() {
    vw = document.documentElement.clientWidth;
    vh = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    pageW = vw;
    pageH = Math.max(document.documentElement.scrollHeight, vh);
    small = vw < 760;
  }

  // Relève la page, garde les grappes encore libres et complète si besoin.
  function rebuild() {
    if (disposed) return;
    measure();
    obstacles = collectObstacles(canvas);
    indexObstacles();
    if (Math.abs(vw - lastWidth) > 40) clusters = [];
    lastWidth = vw;
    clusters = clusters.filter(clusterValid);
    for (const cluster of clusters) for (const it of cluster.items) { it.x = it.hx; it.y = it.hy; it.a = it.ha; it.vx = it.vy = it.va = 0; }
    fillClusters();
    canvas.classList.add('is-ready');
    draw();
  }

  const scheduleRebuild = () => {
    clearTimeout(rebuildTimer);
    rebuildTimer = setTimeout(rebuild, 140);
  };

  const blit = (s, w, h) => ctx.drawImage(s.canvas, s.sx, s.sy, s.sw, s.sh, -w / 2, -h / 2, w, h);

  function draw() {
    const sy = window.scrollY;
    drawnScroll = sy;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const it of items) {
      const y = it.y - sy;
      if (y < -40 || y > vh + 40) continue;
      const cos = Math.cos(it.a);
      const sin = Math.sin(it.a);
      ctx.setTransform(cos * dpr, sin * dpr, -sin * dpr, cos * dpr, it.x * dpr, y * dpr);
      blit(it.sprite, it.w, it.h);
    }
  }

  // Rebond sur les cartes, textes et boutons : le picto est repoussé hors de l'obstacle et sa vitesse réfléchie.
  function bounceOffObstacles(it) {
    const r = it.bound * 0.92;
    for (const i of nearObstacles(it.x, it.y, r + 2)) {
      const o = obstacles[i];
      const left = o.left - 2;
      const right = o.right + 2;
      const top = o.top - 2;
      const bottom = o.bottom + 2;
      const cx = Math.max(left, Math.min(it.x, right));
      const cy = Math.max(top, Math.min(it.y, bottom));
      let dx = it.x - cx;
      let dy = it.y - cy;
      let dist = Math.hypot(dx, dy);
      if (dist >= r) continue;
      if (dist < 0.001) {
        // Centre entré dans l'obstacle : sortie par le côté le plus proche.
        const exits = [[it.x - left, -1, 0], [right - it.x, 1, 0], [it.y - top, 0, -1], [bottom - it.y, 0, 1]].sort((p, q) => p[0] - q[0]);
        dx = exits[0][1];
        dy = exits[0][2];
        dist = -exits[0][0];
      } else {
        dx /= dist;
        dy /= dist;
      }
      const push = r - dist;
      it.x += dx * push;
      it.y += dy * push;
      const vn = it.vx * dx + it.vy * dy;
      if (vn < 0) {
        it.vx -= 1.75 * vn * dx;
        it.vy -= 1.75 * vn * dy;
        it.va += (Math.random() - 0.5) * Math.min(0.08, Math.abs(vn) * 0.02);
      }
    }
  }

  function collideItems() {
    for (let i = 0; i < items.length; i += 1) {
      const a = items[i];
      for (let j = i + 1; j < items.length; j += 1) {
        const b = items[j];
        const min = a.r + b.r;
        const dx = b.x - a.x;
        if (dx > min || dx < -min) continue;
        const dy = b.y - a.y;
        if (dy > min || dy < -min) continue;
        const d = Math.hypot(dx, dy);
        if (d >= min || d < 0.001) continue;
        const nx = dx / d;
        const ny = dy / d;
        const push = (min - d) / 2;
        a.x -= nx * push; a.y -= ny * push;
        b.x += nx * push; b.y += ny * push;
        const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (rel < 0) {
          a.vx += rel * nx * 0.8; a.vy += rel * ny * 0.8;
          b.vx -= rel * nx * 0.8; b.vy -= rel * ny * 0.8;
        }
      }
    }
  }

  // Un pas de physique (1/60 s).
  function tick() {
    if (pointer.active && performance.now() - pointer.movedAt > POINTER_IDLE) onPointerLeave();
    calm = pointer.active ? 0 : calm + 1;
    const settling = calm > SETTLE_FRAMES;
    let moving = false;
    const radius = small ? 70 : 95;
    for (const it of items) {
      if (pointer.active) {
        const dx = it.x - pointer.x;
        const dy = it.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < radius) {
          const force = (1 - dist / radius) ** 2;
          const nx = dist > 0.01 ? dx / dist : Math.random() - 0.5;
          const ny = dist > 0.01 ? dy / dist : Math.random() - 0.5;
          it.vx += nx * force * 5 + pointer.vx * force * 0.3;
          it.vy += ny * force * 5 + pointer.vy * force * 0.3;
          it.va += (nx * pointer.vy - ny * pointer.vx) * force * 0.003 + (Math.random() - 0.5) * force * 0.12;
          it.rest = 0;
        }
      }
      it.rest += 1;
      // Retour en douceur à sa place dans la grappe moins d'une seconde après le dernier contact, comme sur l'accueil.
      if (settling || it.rest > 55) {
        it.vx += (it.hx - it.x) * 0.009;
        it.vy += (it.hy - it.y) * 0.009;
        let da = (it.ha - it.a) % TAU;
        if (da > Math.PI) da -= TAU;
        if (da < -Math.PI) da += TAU;
        it.va += da * 0.008;
      }
      it.vx *= 0.9;
      it.vy *= 0.9;
      it.va *= 0.9;
      it.x += it.vx;
      it.y += it.vy;
      it.a += it.va;
      if (it.x < it.r || it.x > pageW - it.r) { it.vx *= -0.7; it.x = Math.max(it.r, Math.min(pageW - it.r, it.x)); }
      if (it.y < it.r || it.y > pageH - it.r) { it.vy *= -0.7; it.y = Math.max(it.r, Math.min(pageH - it.r, it.y)); }
    }
    if (!settling) collideItems();
    for (const it of items) {
      if (!settling) bounceOffObstacles(it);
      if (Math.abs(it.vx) + Math.abs(it.vy) + Math.abs(it.va) > 0.01 || Math.abs(it.x - it.hx) + Math.abs(it.y - it.hy) > 0.5) moving = true;
    }
    pointer.vx *= 0.5;
    pointer.vy *= 0.5;
    pointer.moved = false;
    idleFrames = moving ? 0 : idleFrames + 1;
  }

  function step(now) {
    frame = 0;
    const ticks = clock.ticks(now);
    for (let i = 0; i < ticks; i += 1) tick();
    // Page en cours de défilement : on redessine aussi entre deux pas, sinon les pictos traînent.
    if (ticks || window.scrollY !== drawnScroll) draw();
    if (idleFrames < 20) frame = requestAnimationFrame(step);
    else clock.reset();
  }

  const wake = () => {
    idleFrames = 0;
    if (!frame && !reducedMotion && !disposed) frame = requestAnimationFrame(step);
  };

  // Défilement : le canvas est fixe, on redessine simplement la portion visible.
  let scrollFrame = 0;
  const onScroll = () => {
    if (pointer.active) {
      pointer.x = pointer.cx + window.scrollX;
      pointer.y = pointer.cy + window.scrollY;
    }
    if (frame || scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => { scrollFrame = 0; draw(); });
  };

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const x = event.clientX + window.scrollX;
    const y = event.clientY + window.scrollY;
    if (pointer.active) {
      // Sur un écran rapide, plusieurs mouvements arrivent entre deux pas : on les additionne.
      pointer.vx = (pointer.moved ? pointer.vx : 0) + x - pointer.x;
      pointer.vy = (pointer.moved ? pointer.vy : 0) + y - pointer.y;
      pointer.moved = true;
    }
    pointer.x = x;
    pointer.y = y;
    pointer.cx = event.clientX;
    pointer.cy = event.clientY;
    pointer.active = true;
    pointer.movedAt = performance.now();
    wake();
  };
  const onPointerLeave = () => { pointer.active = false; pointer.x = pointer.y = -9999; };

  // Au doigt (la page doit continuer à défiler) : un toucher envoie une petite onde de choc autour du point.
  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' || reducedMotion) return;
    const x = event.clientX + window.scrollX;
    const y = event.clientY + window.scrollY;
    for (const it of items) {
      const dx = it.x - x;
      const dy = it.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist > 120 || dist < 0.01) continue;
      const force = (1 - dist / 120) * 9;
      it.vx += (dx / dist) * force;
      it.vy += (dy / dist) * force;
      it.va += (Math.random() - 0.5) * 0.15;
      it.rest = 0;
    }
    calm = 0;
    wake();
  };

  const onResize = () => scheduleRebuild();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  if (finePointer) {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
  }
  window.addEventListener('pointerdown', onPointerDown, { passive: true });

  // La page change de hauteur (images, filtres) : on relève à nouveau les obstacles.
  const resizeObserver = new ResizeObserver(scheduleRebuild);
  resizeObserver.observe(document.body);
  const mutationObserver = new MutationObserver(scheduleRebuild);
  const main = document.querySelector('main');
  if (main) mutationObserver.observe(main, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'inert', 'aria-hidden', 'style'] });

  rebuild();
  // Les polices web modifient la largeur des textes : nouveau relevé une fois chargées.
  document.fonts?.ready.then(() => { if (!disposed) scheduleRebuild(); });

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    cancelAnimationFrame(scrollFrame);
    clearTimeout(rebuildTimer);
    resizeObserver.disconnect();
    mutationObserver.disconnect();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onPointerMove);
    document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('pointerdown', onPointerDown);
  };
}
