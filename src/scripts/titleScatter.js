// Titre « Think it. Design it. Build it. » des pages CRÉA et DEV : chaque lettre réagit comme un picto
// de la page d'accueil (poussée par la souris ou le doigt, frottement, chocs, retour à sa place après
// quelques secondes). Quand les lettres s'écartent, quelques pictos de l'accueil cachés derrière elles
// apparaissent et bougent à leur tour, puis tout se remet en place et les pictos disparaissent.
import { INK, DEV_GREEN, CREA_SHAPES, DEV_ICON_SHAPES, CREA_BADGES, DEV_BADGES, REF, getSprite } from './mosaicHero.js';
import { createFixedClock } from './fixedClock.js';

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const TAU = Math.PI * 2;
const EXT_TOP = 70;
const EXT_BOTTOM = 34;

// Découpe chaque mot en lettres (chaque mot reste insécable pour garder les mêmes retours à la ligne).
function splitLetters(group) {
  const letters = [];
  const walk = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === 1) { walk(child); continue; }
      if (child.nodeType !== 3) continue;
      const frag = document.createDocumentFragment();
      for (const part of child.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); continue; }
        const word = document.createElement('span');
        word.className = 'sig-word';
        for (const char of part) {
          const letter = document.createElement('span');
          letter.className = 'sig-letter';
          letter.textContent = char;
          word.append(letter);
          letters.push(letter);
        }
        frag.append(word);
      }
      child.replaceWith(frag);
    }
  };
  walk(group);
  return letters;
}

// Souris immobile : elle cesse de repousser les éléments après ce délai, pour que la boucle puisse s'arrêter.
const POINTER_IDLE = 700;
// Une demi-seconde (en pas de 1/60 s) sans pointeur : plus de chocs, les lettres se croisent librement pour regagner leur place.
const SETTLE_FRAMES = 30;

export function initTitleScatter(title) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const side = title.dataset.signatureScatter === 'dev' ? 'dev' : 'crea';
  const color = side === 'dev' ? DEV_GREEN : INK;

  // Texte lisible d'un seul tenant pour les lecteurs d'écran ; les lettres découpées sont décoratives.
  const label = document.createElement('span');
  label.className = 'sig-sr';
  label.textContent = title.textContent.replace(/\s+/g, ' ').trim();
  const groups = [...title.querySelectorAll('.signature-intro, .signature-build')];
  // Les dégradés sont relevés avant la découpe : chaque lettre en recevra sa portion.
  const gradients = groups.map((group) => {
    const image = getComputedStyle(group).backgroundImage;
    return image && image !== 'none' ? image : null;
  });
  const letterGroups = groups.map((group) => {
    group.setAttribute('aria-hidden', 'true');
    return splitLetters(group);
  });
  title.prepend(label);
  title.classList.add('is-scatter');

  const canvas = document.createElement('canvas');
  canvas.className = 'sig-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  title.prepend(canvas);
  const ctx = canvas.getContext('2d');

  const letters = letterGroups.flatMap((list, g) => list.map((el) => ({ el, g, x: 0, y: 0, hx: 0, hy: 0, a: 0, vx: 0, vy: 0, va: 0, w: 0, h: 0, r: 0, rest: 999 })));
  let icons = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let small = false;
  let frame = 0;
  let idleFrames = 0;
  const clock = createFixedClock();
  let disposed = false;
  let rect = title.getBoundingClientRect();
  const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false, moved: false, movedAt: 0 };
  let calm = 0;

  // Position de repos de chaque lettre (relative au titre) et portion de dégradé qui lui revient.
  function measure() {
    for (const l of letters) l.el.style.transform = '';
    rect = title.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    small = window.innerWidth < 760;
    groups.forEach((group, g) => {
      const box = group.getBoundingClientRect();
      for (const l of letters) {
        if (l.g !== g) continue;
        const r = l.el.getBoundingClientRect();
        l.w = r.width;
        l.h = r.height;
        l.hx = r.left - rect.left + r.width / 2;
        l.hy = r.top - rect.top + r.height / 2;
        l.x = l.hx; l.y = l.hy; l.a = 0; l.vx = l.vy = l.va = 0; l.rest = 999;
        l.r = Math.min(r.width, r.height) * 0.32;
        if (gradients[g]) {
          l.el.style.backgroundImage = gradients[g];
          // Dégradés horizontaux : seule la position en largeur compte, la hauteur couvre jambages et accents.
          l.el.style.backgroundSize = `${box.width}px 100%`;
          l.el.style.backgroundPosition = `${box.left - r.left}px 0`;
        }
      }
    });
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.top = `${-EXT_TOP}px`;
    canvas.style.height = `${height + EXT_TOP + EXT_BOTTOM}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round((height + EXT_TOP + EXT_BOTTOM) * dpr);
    buildIcons();
    render();
  }

  // Quelques pictos de l'accueil, chacun caché derrière une lettre.
  function buildIcons() {
    const count = small ? 6 : 10;
    const fontSize = parseFloat(getComputedStyle(title).fontSize) || 80;
    const size = Math.max(16, Math.min(30, fontSize * 0.3));
    const scale = size / REF.hi;
    const anchors = [...letters].filter((l) => /[a-zA-Z]/.test(l.el.textContent)).sort(() => Math.random() - 0.5).slice(0, count);
    icons = anchors.map((anchor) => {
      const shape = Math.random() < 0.2
        ? { type: 'badge', id: pick(side === 'dev' ? DEV_BADGES : CREA_BADGES) }
        : pick(side === 'dev' ? DEV_ICON_SHAPES : CREA_SHAPES);
      const sprite = getSprite(shape, 'hi', color, dpr);
      const w = sprite.width * scale;
      const h = sprite.height * scale;
      const hx = anchor.hx + (Math.random() - 0.5) * anchor.w * 0.3;
      const hy = anchor.hy + (Math.random() - 0.5) * anchor.h * 0.3;
      const ha = (Math.random() - 0.5) * 0.6;
      return { anchor, sprite, w, h, r: Math.min(w, h) * 0.45, hx, hy, x: hx, y: hy, a: ha, ha, vx: 0, vy: 0, va: 0, rest: 999, alpha: 0, out: false };
    });
  }

  function render() {
    for (const l of letters) {
      const dx = l.x - l.hx;
      const dy = l.y - l.hy;
      l.el.style.transform = Math.abs(dx) + Math.abs(dy) + Math.abs(l.a) < 0.05 ? '' : `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${l.a.toFixed(4)}rad)`;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const it of icons) {
      if (it.alpha < 0.01) continue;
      const s = it.sprite;
      const cos = Math.cos(it.a);
      const sin = Math.sin(it.a);
      ctx.globalAlpha = it.alpha;
      ctx.setTransform(cos * dpr, sin * dpr, -sin * dpr, cos * dpr, it.x * dpr, (it.y + EXT_TOP) * dpr);
      ctx.drawImage(s.canvas, s.sx, s.sy, s.sw, s.sh, -it.w / 2, -it.h / 2, it.w, it.h);
    }
    ctx.globalAlpha = 1;
  }

  // Même mécanique que la mosaïque de l'accueil : répulsion, inertie, chocs, puis retour en place.
  function push(item, radius) {
    if (!pointer.active) return;
    const dx = item.x - pointer.x;
    const dy = item.y - pointer.y;
    const dist = Math.hypot(dx, dy);
    if (dist >= radius) return;
    const force = (1 - dist / radius) ** 2;
    const nx = dist > 0.01 ? dx / dist : Math.random() - 0.5;
    const ny = dist > 0.01 ? dy / dist : Math.random() - 0.5;
    item.vx += nx * force * 7 + pointer.vx * force * 0.35;
    item.vy += ny * force * 7 + pointer.vy * force * 0.35;
    item.va += (nx * pointer.vy - ny * pointer.vx) * force * 0.004 + (Math.random() - 0.5) * force * 0.2;
    item.rest = 0;
  }

  function integrate(item, halfW, halfH) {
    item.rest += 1;
    // Retour plus rapide que sur l'accueil : le titre se recompose moins d’une demi-seconde après le dernier contact.
    const returning = item.rest > 25;
    if (returning) {
      item.vx += (item.hx - item.x) * 0.02;
      item.vy += (item.hy - item.y) * 0.02;
      let da = (item.ha ?? 0) - item.a;
      da %= TAU;
      if (da > Math.PI) da -= TAU;
      if (da < -Math.PI) da += TAU;
      item.va += da * 0.014;
    }
    // Frein plus ferme au retour : les lettres se posent sans osciller longtemps.
    const drag = returning ? 0.84 : 0.9;
    item.vx *= drag;
    item.vy *= drag;
    item.va *= drag;
    item.x += item.vx;
    item.y += item.vy;
    item.a += item.va;
    // Les bords de la zone du titre renvoient les éléments, sans débordement horizontal de la page.
    const minX = halfW;
    const maxX = width - halfW;
    const minY = -EXT_TOP + halfH;
    const maxY = height + EXT_BOTTOM - halfH;
    if (item.x < minX || item.x > maxX) { item.vx *= -0.6; item.x = Math.max(minX, Math.min(maxX, item.x)); }
    if (item.y < minY || item.y > maxY) { item.vy *= -0.6; item.y = Math.max(minY, Math.min(maxY, item.y)); }
  }

  // Chocs entre éléments d'un même plan (les lettres entre elles, les pictos entre eux).
  function collide(list) {
    for (let i = 0; i < list.length; i += 1) {
      const a = list[i];
      for (let j = i + 1; j < list.length; j += 1) {
        const b = list[j];
        const min = a.r + b.r;
        const dx = b.x - a.x;
        if (dx > min || dx < -min) continue;
        const dy = b.y - a.y;
        if (dy > min || dy < -min) continue;
        const d = Math.hypot(dx, dy);
        if (d >= min || d < 0.001) continue;
        const nx = dx / d;
        const ny = dy / d;
        const overlap = (min - d) / 2;
        a.x -= nx * overlap; a.y -= ny * overlap;
        b.x += nx * overlap; b.y += ny * overlap;
        const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (rel < 0) {
          a.vx += rel * nx * 0.8; a.vy += rel * ny * 0.8;
          b.vx -= rel * nx * 0.8; b.vy -= rel * ny * 0.8;
          a.va += (Math.random() - 0.5) * 0.02;
          b.va += (Math.random() - 0.5) * 0.02;
        }
      }
    }
  }

  const displaced = (it) => Math.hypot(it.x - it.hx, it.y - it.hy);

  // Un pas de physique (1/60 s).
  function tick() {
    if (pointer.active && performance.now() - pointer.movedAt > POINTER_IDLE) onPointerLeave();
    calm = pointer.active ? 0 : calm + 1;
    const settling = calm > SETTLE_FRAMES;
    const radius = small ? 78 : 120;
    let moving = false;
    for (const l of letters) push(l, radius);
    for (const it of icons) if (it.out) push(it, radius);
    for (const l of letters) integrate(l, l.w / 2, l.h / 2);
    for (const it of icons) {
      // Le picto se dévoile quand sa lettre s'écarte, puis s'échappe à son tour.
      const reveal = Math.max(displaced(it.anchor), displaced(it)) - 10;
      if (!it.out && reveal > 0) {
        it.out = true;
        const angle = Math.random() * TAU;
        const burst = 3 + Math.random() * 4;
        it.vx += Math.cos(angle) * burst + it.anchor.vx * 0.5;
        it.vy += Math.sin(angle) * burst + it.anchor.vy * 0.5;
        it.va += (Math.random() - 0.5) * 0.3;
        it.rest = 0;
      }
      if (it.out) integrate(it, it.w / 2, it.h / 2);
      const target = it.out ? Math.min(1, Math.max(0, reveal / 26)) : 0;
      it.alpha += (target - it.alpha) * 0.18;
      // Revenu derrière sa lettre, lettre comprise : le picto se cache à nouveau.
      if (it.out && displaced(it.anchor) < 1 && displaced(it) < 1 && it.alpha < 0.02) {
        it.out = false;
        it.x = it.hx; it.y = it.hy; it.a = it.ha; it.vx = it.vy = it.va = 0; it.alpha = 0;
      }
    }
    if (!settling) {
      collide(letters);
      collide(icons.filter((it) => it.out));
    }
    for (const item of [...letters, ...icons]) {
      if (Math.abs(item.vx) + Math.abs(item.vy) + Math.abs(item.va) > 0.01 || Math.abs(item.x - item.hx) + Math.abs(item.y - item.hy) > 0.4) moving = true;
    }
    if (icons.some((it) => it.out || it.alpha > 0.01)) moving = true;
    pointer.vx *= 0.5;
    pointer.vy *= 0.5;
    pointer.moved = false;
    idleFrames = moving ? 0 : idleFrames + 1;
  }

  function step(now) {
    frame = 0;
    const ticks = clock.ticks(now);
    for (let i = 0; i < ticks; i += 1) tick();
    if (ticks) render();
    if (idleFrames < 20) frame = requestAnimationFrame(step);
    else {
      // Retour au calme exact : positions de repos, aucune transformation résiduelle.
      for (const l of letters) { l.x = l.hx; l.y = l.hy; l.a = 0; }
      render();
      clock.reset();
    }
  }

  const wake = () => {
    idleFrames = 0;
    if (!frame && !disposed) frame = requestAnimationFrame(step);
  };

  const setPointer = (clientX, clientY) => {
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (pointer.active) {
      // Sur un écran rapide, plusieurs mouvements arrivent entre deux pas : on les additionne.
      pointer.vx = (pointer.moved ? pointer.vx : 0) + x - pointer.x;
      pointer.vy = (pointer.moved ? pointer.vy : 0) + y - pointer.y;
      pointer.moved = true;
    }
    pointer.x = x;
    pointer.y = y;
    pointer.active = true;
    pointer.movedAt = performance.now();
  };
  const near = () => pointer.x > -140 && pointer.x < width + 140 && pointer.y > -EXT_TOP - 140 && pointer.y < height + EXT_BOTTOM + 140;

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    setPointer(event.clientX, event.clientY);
    if (near() || frame) wake();
  };
  const onPointerLeave = () => { pointer.active = false; pointer.x = pointer.y = -9999; };

  // Au doigt : la page continue de défiler, le titre suit simplement le glissé.
  const onTouch = (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    if (event.type === 'touchstart') pointer.active = false;
    setPointer(touch.clientX, touch.clientY);
    // Un simple toucher écarte déjà les lettres autour du doigt, comme l'onde de choc de l'accueil.
    if (event.type === 'touchstart') {
      for (const l of letters) {
        const dx = l.x - pointer.x;
        const dy = l.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 110 || dist < 0.01) continue;
        const force = (1 - dist / 110) * 8;
        l.vx += (dx / dist) * force;
        l.vy += (dy / dist) * force;
        l.va += (Math.random() - 0.5) * 0.2;
        l.rest = 0;
      }
    }
    wake();
  };
  const onTouchEnd = () => { pointer.active = false; pointer.x = pointer.y = -9999; };

  // Le titre se déplace avec le défilement : on garde son cadre à jour pour situer le pointeur.
  const onScroll = () => { rect = title.getBoundingClientRect(); };
  let resizeTimer = 0;
  let lastWidth = window.innerWidth;
  const onResize = () => {
    if (Math.abs(window.innerWidth - lastWidth) < 2) { rect = title.getBoundingClientRect(); return; }
    lastWidth = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (!disposed) measure(); }, 150);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onPointerLeave);
  title.addEventListener('touchstart', onTouch, { passive: true });
  title.addEventListener('touchmove', onTouch, { passive: true });
  title.addEventListener('touchend', onTouchEnd, { passive: true });
  title.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);

  measure();
  // Les polices web changent la chasse des lettres : nouveau relevé une fois chargées.
  document.fonts?.ready.then(() => { if (!disposed) measure(); });

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    clearTimeout(resizeTimer);
    window.removeEventListener('pointermove', onPointerMove);
    document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    title.removeEventListener('touchstart', onTouch);
    title.removeEventListener('touchmove', onTouch);
    title.removeEventListener('touchend', onTouchEnd);
    title.removeEventListener('touchcancel', onTouchEnd);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
  };
}
