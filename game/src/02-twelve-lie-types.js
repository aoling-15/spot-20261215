// The 12 lie types. Each apply() mutates the right-hand twin of one element;
// the left picture always tells the truth. Drift re-rolls one unfound lie.
const DW_LIE_TYPES = [
  { id: 'vanish', name: 'Vanished', tell: 'It is simply not there any more.',
    apply(el) { el.gone = true; } },
  { id: 'recolor', name: 'Recoloured', tell: 'Same shape, wrong colourway.',
    apply(el, rng) { el.colorway = (el.colorway + rng.int(1, 5)) % DW_COLORWAYS.length; } },
  { id: 'shift', name: 'Shifted', tell: 'It slid sideways while you blinked.',
    apply(el, rng) { el.x = Math.min(0.96, Math.max(0.04, el.x + (rng() < 0.5 ? -1 : 1) * rng.range(0.05, 0.09))); } },
  { id: 'resize', name: 'Resized', tell: 'Grown or shrunk against its neighbours.',
    apply(el, rng) { el.scale *= rng() < 0.5 ? 0.62 : 1.45; } },
  { id: 'rotate', name: 'Tilted', tell: 'Leaning at an angle the truth never leans.',
    apply(el, rng) { el.rot += (rng() < 0.5 ? -1 : 1) * rng.range(0.35, 0.6); } },
  { id: 'pattern', name: 'Re-patterned', tell: 'Stripes became dots, dots became rings.',
    apply(el, rng) { el.pattern = (el.pattern + rng.int(1, 3)) % DW_PATTERNS.length; } },
  { id: 'mirror', name: 'Mirrored', tell: 'Flipped left-for-right, a mirror trap.',
    apply(el) { el.flip = !el.flip; el.mirrorMark = true; } },
  { id: 'twin', name: 'Twinned', tell: 'A small copy appeared beside it.',
    apply(el) { el.twin = true; } },
  { id: 'facing', name: 'Turned away', tell: 'It faces the other way now.',
    apply(el) { el.flip = !el.flip; el.facingMark = true; } },
  { id: 'glow', name: 'Lit up', tell: 'It glows when nothing else does.',
    apply(el) { el.glow = !el.glow; } },
  { id: 'morph', name: 'Morphed', tell: 'A different thing stands in its place.',
    apply(el, rng, pool) { let n = rng.pick(pool); if (n === el.arch) n = pool[(pool.indexOf(n) + 1) % pool.length]; el.arch = n; } },
  { id: 'hollow', name: 'Hollowed', tell: 'Only its outline survived the tide.',
    apply(el) { el.hollow = true; } },
];
const DW_LIE_BY_ID = Object.fromEntries(DW_LIE_TYPES.map(l => [l.id, l]));
