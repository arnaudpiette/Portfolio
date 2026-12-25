// Installe une entrée légère uniquement sur les deux pages portfolio après un chargement classique ou un swap Astro.
const setupPortfolioPageEntry = () => {
  const page = document.body.dataset.portfolioPage;
  if (page !== 'creative' && page !== 'dev') return;

  // Réutilise la direction de la home lorsqu'elle existe ; une visite directe reçoit la direction naturelle de la page.
  document.documentElement.dataset.portfolioTransition ||= page;
  document.body.classList.remove('is-portfolio-page-entering');
  window.requestAnimationFrame(() => document.body.classList.add('is-portfolio-page-entering'));

  // Marge large : sur un appareil lent le fondu démarre tard, le retirer trop tôt le couperait en route.
  // Retire l'information après la transition pour ne pas influencer les navigations ultérieures entre pages internes.
  window.setTimeout(() => {
    delete document.documentElement.dataset.portfolioTransition;
    delete document.documentElement.dataset.bloom;
  }, 900);
};

let switchViewportTop = null;
const switchNavigationKey = 'portfolio-switch-viewport-top';

const restoreSwitchViewportPosition = () => {
  const storedTop = sessionStorage.getItem(switchNavigationKey);
  if (switchViewportTop === null && storedTop === null) return;
  const savedTop = switchViewportTop ?? Number(storedTop);
  if (!Number.isFinite(savedTop)) return;
  const target = document.querySelector('.mode-switch');
  if (target instanceof HTMLElement) {
    window.scrollBy({ top: target.getBoundingClientRect().top - savedTop, behavior: 'instant' });
    target.focus({ preventScroll: true });
  }
  switchViewportTop = null;
  sessionStorage.removeItem(switchNavigationKey);
  delete document.documentElement.dataset.switchNavigation;
};

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target.closest('.mode-switch') : null;
  if (!(target instanceof HTMLAnchorElement) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  switchViewportTop = target.getBoundingClientRect().top;
  sessionStorage.setItem(switchNavigationKey, String(switchViewportTop));
  document.documentElement.dataset.switchNavigation = 'true';
}, { capture: true });

// Le switch est remis à sa place dès l'échange des pages, avant la première image affichée. Attendre « page-load » laissait
// voir le haut de la page, surtout au premier clic : les scripts de l'autre page ne sont pas encore chargés.
document.addEventListener('astro:after-swap', () => {
  if (switchViewportTop === null) return;
  // Le swap vide les attributs de <html> : on fixe tout de suite le fondu, pour qu'il ne reparte pas en cours de route.
  document.documentElement.dataset.portfolioTransition = document.body.dataset.portfolioPage;
  restoreSwitchViewportPosition();
});

// Rend le fallback CSS disponible lors d'une visite initiale et après chaque navigation ClientRouter.
setupPortfolioPageEntry();
document.addEventListener('astro:page-load', setupPortfolioPageEntry);
document.addEventListener('astro:page-load', () => requestAnimationFrame(() => requestAnimationFrame(() => {
  // Chargement complet seulement : sinon « after-swap » s'en est chargé, et une valeur en mémoire appartient déjà au clic suivant.
  if (switchViewportTop === null) restoreSwitchViewportPosition();
})));
