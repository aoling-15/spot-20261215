// 30 archetypes × 6 colorways × 4 patterns = 720 painted forms, all drawn
// procedurally on canvas. No images, no network, no borrowed art.
const DW_ARCHETYPES = [
  ['pine','Pine','plant'],['blossom','Blossom tree','plant'],['flower','Flower','plant'],
  ['mushroom','Mushroom','plant'],['house','House','building'],['lighthouse','Lighthouse','building'],
  ['tower','Tower','building'],['windmill','Windmill','building'],['stall','Market stall','building'],
  ['arch','Arch','building'],['lantern','Lantern','object'],['jar','Jar','object'],
  ['teapot','Teapot','object'],['book','Book','object'],['key','Key','object'],
  ['crown','Crown','object'],['wheel','Wheel','object'],['umbrella','Umbrella','object'],
  ['kite','Kite','sky'],['balloon','Balloon','sky'],['star','Star','sky'],
  ['moon','Moon','sky'],['cloud','Cloud','sky'],['bird','Bird','creature'],
  ['cat','Cat','creature'],['fish','Fish','creature'],['crab','Crab','creature'],
  ['snowman','Snowman','creature'],['boat','Boat','vehicle'],['signpost','Signpost','object'],
].map(([id, name, cat]) => ({ id, name, cat }));
const DW_COLORWAYS = [
  { name: 'Ember', main: '#e4572e', dark: '#9c3418', light: '#ffb59d', accent: '#ffd23f' },
  { name: 'Lagoon', main: '#1789a8', dark: '#0d5a70', light: '#a8e3f0', accent: '#ffe66d' },
  { name: 'Violet', main: '#7b4fa6', dark: '#4e2d70', light: '#d9c2f2', accent: '#7bf1d3' },
  { name: 'Meadow', main: '#4c9a4c', dark: '#2f662f', light: '#c4ecc4', accent: '#ff8fab' },
  { name: 'Honey', main: '#e8a812', dark: '#9a6d08', light: '#ffe9a8', accent: '#e4572e' },
  { name: 'Rose', main: '#d94f7a', dark: '#94304f', light: '#ffc7d9', accent: '#4ecdc4' },
];
const DW_PATTERNS = ['plain', 'stripes', 'dots', 'rings'];
