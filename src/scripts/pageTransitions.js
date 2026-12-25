import { navigate } from 'astro:transitions/client';

// Installe une entrée légère uniquement sur les deux pages portfolio après un chargement classique ou un swap Astro.
const setupPortfolioPageEntry = () => {
  const page = document.body.dataset.portfolioPage;
  if (page !== 'creative' && page !== 'dev') return;

  // Réutilise la direction de la home lorsqu'elle existe ; une visite directe reçoit la direction naturelle de la page.
  document.documentElement.dataset.portfolioTransition ||= page;
  document.body.classList.remove('is-portfolio-page-entering');
  window.requestAnimationFrame(() => document.body.classList.add('is-portfolio-page-entering'));

  // Retire l'information après la transition pour ne pas influencer les navigations ultérieures entre pages internes.
  window.setTimeout(() => {
    delete document.documentElement.dataset.portfolioTransition;
    delete document.documentElement.dataset.bloom;
  }, 450);
};

let switchViewportTop = null;
const switchNavigationKey = 'portfolio-switch-viewport-top';

// Fait défiler la page pour que le switch reste exactement là où il a été cliqué.
const placeSwitch = () => {
  const stored = switchViewportTop ?? sessionStorage.getItem(switchNavigationKey);
  const target = document.querySelector('.mode-switch');
  if (stored === null || !target || !Number.isFinite(Number(stored))) return;
  window.scrollBy({ top: target.getBoundingClientRect().top - Number(stored), behavior: 'instant' });
};

const restoreSwitchViewportPosition = () => {
  const storedTop = sessionStorage.getItem(switchNavigationKey);
  if (switchViewportTop === null && storedTop === null) return;
  placeSwitch();
  document.querySelector('.mode-switch')?.focus({ preventScroll: true });
  switchViewportTop = null;
  sessionStorage.removeItem(switchNavigationKey);
  delete document.documentElement.dataset.switchNavigation;
};

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target.closest('.mode-switch') : null;
  if (!(target instanceof HTMLAnchorElement) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  // Transition déjà en cours : un deuxième clic ne la relance pas.
  if (document.querySelector('.switch-bloom')) { event.preventDefault(); return; }
  switchViewportTop = target.getBoundingClientRect().top;
  sessionStorage.setItem(switchNavigationKey, String(switchViewportTop));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.dataset.switchNavigation = 'true';
    return;
  }
  event.preventDefault();
  openSwitchBloom(target);
}, { capture: true });

// Même geste que sur l'accueil : la pastille du switch s'étire en ovale et couvre l'écran,
// d'abord dans la couleur de l'univers, puis dans le fond de la page d'arrivée.
const SWITCH_BLOOM_DURATION = 620;
let bloomDestination = null;

function openSwitchBloom(link) {
  const side = link.classList.contains('is-creative') ? 'dev' : 'creative';
  const bloom = document.createElement('div');
  bloom.className = `switch-bloom switch-bloom--${side}`;
  bloom.setAttribute('aria-hidden', 'true');
  const lead = bloom.appendChild(document.createElement('span'));
  const page = bloom.appendChild(document.createElement('span'));
  document.body.append(bloom);

  const pill = link.getBoundingClientRect();
  // Taille réelle du calque : elle exclut la barre de défilement et suit la barre du navigateur mobile.
  const { width: vw, height: vh } = bloom.getBoundingClientRect();
  const x = pill.left + pill.width / 2;
  const y = pill.top + pill.height / 2;
  // Ovale final : assez grand pour couvrir le coin le plus éloigné, plus large que haut comme le switch.
  const ratio = Math.min(1.8, Math.max(1.35, (vw / vh) * 1.1));
  const endH = Math.hypot(Math.max(x, vw - x) / ratio, Math.max(y, vh - y)) + 10;
  // Rectangle arrondi centré sur le switch (demi-largeur, demi-hauteur, rayons) : pastille au départ, ovale à l'arrivée.
  const oval = (w, h, rx = w, ry = h) => `inset(${y - h}px ${vw - x - w}px ${vh - y - h}px ${x - w}px round ${rx}px / ${ry}px)`;
  const start = oval(pill.width / 2, pill.height / 2, pill.height / 2, pill.height / 2);
  const end = oval(endH * ratio, endH);

  const timing = { easing: 'cubic-bezier(.6, 0, .25, 1)', fill: 'both' };
  lead.animate({ clipPath: [start, end] }, { ...timing, duration: SWITCH_BLOOM_DURATION * 0.8 });
  // Le switch prend d'abord la couleur de l'univers, sans apparition brutale.
  lead.animate({ opacity: [0, 1] }, { duration: 90, fill: 'both' });
  const done = page.animate({ clipPath: [oval(0, 0), end] }, { ...timing, delay: SWITCH_BLOOM_DURATION * 0.16, duration: SWITCH_BLOOM_DURATION * 0.84 });
  done.finished.catch(() => {}).then(() => {
    bloomDestination = side;
    markBloom();
    return navigate(link.href);
  }).catch(() => { window.location.href = link.href; });
}

// Indique aux styles que l'écran a déjà la couleur de la page : seul son contenu apparaît en fondu.
const markBloom = () => {
  if (!bloomDestination) return;
  document.documentElement.dataset.portfolioTransition = bloomDestination;
  document.documentElement.dataset.bloom = '';
};
// Le swap d'Astro remet à zéro les attributs de <html> ; le switch est aussi replacé avant la première image de la nouvelle page.
document.addEventListener('astro:after-swap', () => {
  markBloom();
  bloomDestination = null;
  placeSwitch();
});

// Rend le fallback CSS disponible lors d'une visite initiale et après chaque navigation ClientRouter.
setupPortfolioPageEntry();
document.addEventListener('astro:page-load', setupPortfolioPageEntry);
document.addEventListener('astro:page-load', () => requestAnimationFrame(() => requestAnimationFrame(() => {
  restoreSwitchViewportPosition();
})));
