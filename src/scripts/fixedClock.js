// Horloge des animations : la physique avance toujours de 60 pas par seconde,
// quelle que soit la fréquence de l'écran (30, 60, 120, 144 Hz…).
const TICK = 1000 / 60;
// Après un ralentissement ou un retour d'onglet, on ne rattrape que quelques pas.
const MAX_CATCH_UP = 3;

export function createFixedClock() {
  let last = 0;
  let elapsed = 0;
  return {
    // Nombre de pas à jouer pour cette image ; `now` est l'heure donnée par requestAnimationFrame.
    ticks(now) {
      elapsed += last ? now - last : TICK;
      last = now;
      const count = Math.round(elapsed / TICK);
      elapsed -= count * TICK;
      return Math.max(0, Math.min(count, MAX_CATCH_UP));
    },
    // À appeler quand la boucle s'arrête, pour ne pas compter le temps de pause.
    reset() { last = elapsed = 0; },
  };
}
