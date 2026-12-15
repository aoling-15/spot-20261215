// Level forge: seeded placement on a jittered grid (no overlaps), twin
// copies, lies applied to the right twin only, and the tide-bell drift that
// moves one unfound lie to a fresh object. Found lies never move.
function dwForgeLevel(spec) {
  const scene = DW_SCENES[spec.sceneIdx];
  const rng = dwRng(spec.seed);
  const cols = Math.ceil(Math.sqrt(spec.density * 1.5));
  const rows = Math.ceil(spec.density / cols);
  const cells = rng.shuffle(Array.from({ length: cols * rows }, (_, i) => i)).slice(0, spec.density);
  const left = cells.map(cell => {
    const cx = cell % cols, cy = Math.floor(cell / cols);
    const y = 0.16 + (cy + 0.5) / rows * 0.78;
    return {
      arch: rng.pick(scene.pool),
      x: 0.05 + (cx + 0.5) / cols * 0.9 + rng.range(-0.018, 0.018),
      y: y + rng.range(-0.02, 0.02),
      scale: (0.55 + y * 0.75) * rng.range(0.85, 1.15),
      colorway: rng.int(0, DW_COLORWAYS.length - 1),
      pattern: rng.int(0, DW_PATTERNS.length - 1),
      flip: rng() < 0.3, rot: rng.range(-0.05, 0.05),
      glow: false, gone: false, twin: false, hollow: false,
    };
  }).sort((a, b) => a.y - b.y);
  const right = left.map(dwClone);
  const lieIdx = rng.shuffle(left.map((_, i) => i)).slice(0, spec.lies);
  const lies = new Map();
  const typeBag = rng.shuffle(DW_LIE_TYPES.map(l => l.id));
  lieIdx.forEach((idx, n) => {
    const typeId = typeBag[n % typeBag.length];
    DW_LIE_BY_ID[typeId].apply(right[idx], rng, scene.pool);
    lies.set(idx, { type: typeId, found: false });
  });
  return { spec, scene, left, right, lies, rngState: spec.seed ^ 0x51ab };
}
// Drift: revert one unfound lie, plant the forecast lie on a fresh object.
// Returns {fromIdx, toIdx, type} or null when nothing can drift.
function dwDriftLie(level, forecastType, rng) {
  const unfound = [...level.lies.entries()].filter(([, l]) => !l.found).map(([i]) => i);
  if (!unfound.length) return null;
  const fromIdx = rng.pick(unfound);
  const free = level.left.map((_, i) => i).filter(i => !level.lies.has(i));
  if (!free.length) return null;
  const toIdx = rng.pick(free);
  level.right[fromIdx] = dwClone(level.left[fromIdx]);
  level.lies.delete(fromIdx);
  DW_LIE_BY_ID[forecastType].apply(level.right[toIdx], rng, level.scene.pool);
  level.lies.set(toIdx, { type: forecastType, found: false });
  return { fromIdx, toIdx, type: forecastType };
}
function dwRemaining(level) {
  return [...level.lies.values()].filter(l => !l.found).length;
}
