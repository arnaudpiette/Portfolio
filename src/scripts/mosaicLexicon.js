// Vocabulaire de la page d'accueil : traduction outil ↔ code et programmes tapés sous la souris.

// Un outil qui traverse la ligne centrale devient son équivalent en code.
export const TO_CODE = {
  cursor: ':hover', pen: '<svg>', bezier: '<path>', crop: 'overflow', move: 'translate', type: '<h1>', pencil: 'stroke:',
  pipette: 'color:', zoom: 'scale()', hand: 'cursor:', layers: 'z-index', marquee: 'border:', lasso: 'clip-path', scissors: '.slice()',
  eraser: 'delete', bucket: 'fill:', vector: 'viewBox', star: ':root', align: 'flex', ruler: 'width:', wand: '.filter()',
  anchor: '<path>', shapes: '<div>', grid: 'grid', frame: '<main>', directSelect: ':focus', penPlus: '.push()', penMinus: '.pop()',
  curvature: '<path>', pathfinder: 'mask:', artboard: '<body>', rotate: 'rotate()', reflect: '.reverse()', ellipse: '<circle>',
  line: '<hr>', shapeBuilder: '.concat()', widthTool: 'min-width', blend: 'opacity:', gradient: 'gradient', polygon: '<polygon>',
  Ai: '.svg', Ps: '.webp', Id: '.pdf', Ae: '@keyframes', Pr: '<video>', Lr: 'filter:', figma: 'CSS',
};

// Dans l'autre sens : ce que devient un fragment de code côté CRÉA. Les autres reçoivent un outil quelconque, toujours le même.
export const TO_TOOL = {
  '<svg>': 'pen', '<h1>': 'type', '<p>': 'type', '<div>': 'frame', '</div>': 'frame', '<section>': 'frame', '<main>': 'artboard', '<body>': 'artboard',
  '<html>': 'artboard', '<img />': 'marquee', flex: 'align', grid: 'grid', 'color:': 'pipette', 'margin:': 'ruler', px: 'ruler', rem: 'ruler', vh: 'ruler', '%': 'ruler',
  'z-index': 'layers', ':hover': 'cursor', '<a>': 'hand', '<button>': 'hand', '<style>': 'bucket', '@media': 'crop', ':root': 'star', '<input>': 'cursor',
  code: 'pen', braces: 'bezier', terminal: 'cursor', branch: 'curvature', hexagon: 'polygon', atom: 'ellipse', window: 'artboard', merge: 'pathfinder', hash: 'grid', cloud: 'shapes',
};

// Programmes tapés sous la souris, ligne après ligne, l'un à la suite de l'autre.
// Caractères simples uniquement (la police de code est réduite à ceux-ci), 32 caractères au plus par ligne.
export const PROGRAMS = [
  ['const idea = think();', 'const site = design(idea);', 'while (curious) {', '  learn();', '  build(site);', '}', 'ship(site);'],
  ['<section class="work">', '  <h1>Think it.</h1>', '  <p>Design it.</p>', '  <a href="/dev">Build it.</a>', '</section>'],
  ['.hero {', '  display: grid;', '  color: blue;', '  transition: all .3s;', '}'],
  ['$ git add ideas', '$ git commit -m "Design it."', '$ npm run build', '$ git push'],
];
