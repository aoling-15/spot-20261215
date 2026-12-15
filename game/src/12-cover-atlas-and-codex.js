// Cover = the manual: hook sentence, mode cards, 8×12 level atlas, counts
// strip. Codex (Tab/C) = the scale page: every scene, lie type, archetype.
const DW_PROGRESS_KEY = 'driftwatch-progress-v1';
function dwLoadProgress() {
  try { return JSON.parse(localStorage.getItem(DW_PROGRESS_KEY)) || { stars: {}, unlocked: 1 }; }
  catch (e) { return { stars: {}, unlocked: 1 }; }
}
function dwSaveProgress(p) { try { localStorage.setItem(DW_PROGRESS_KEY, JSON.stringify(p)); } catch (e) {} }
function dwEl(tag, cls, text) {
  const e = document.createElement(tag); if (cls) e.className = cls;
  if (text != null) e.textContent = text; return e;
}
function dwBuildCover(root, game, actions) {
  root.innerHTML = '';
  const head = dwEl('div', 'cover-head');
  head.append(dwEl('h1', 'game-title', 'DRIFTWATCH'));
  head.append(dwEl('p', 'hook', DW.hook));
  head.append(dwEl('p', 'subhook',
    'Two pictures. One tells the truth. The other lies — and every unfound lie ' +
    'drifts to a new object when the tide bell rings. The forecast names the next lie. Pin them all.'));
  root.append(head);
  const modes = dwEl('div', 'mode-row');
  for (const m of DW_MODES) {
    const card = dwEl('button', 'mode-card' + (game.mode === m.id ? ' active' : ''));
    card.append(dwEl('span', 'mode-name', m.name), dwEl('span', 'mode-blurb', m.blurb));
    card.onclick = () => actions.pickMode(m.id);
    modes.append(card);
  }
  root.append(modes);
  const diffRow = dwEl('div', 'diff-row');
  diffRow.append(dwEl('span', 'diff-label', 'DIFFICULTY'));
  for (const d of DW_DIFFICULTIES) {
    const b = dwEl('button', 'diff-btn' + (game.difficulty.id === d.id ? ' active' : ''),
      d.name + ' · bell ' + d.bellSeconds + 's · ' + d.hintCount + ' hints');
    b.onclick = () => actions.pickDifficulty(d.id);
    diffRow.append(b);
  }
  const play = dwEl('button', 'play-btn', game.mode === 'campaign' ? '▶  PLAY — LEVEL ' + Math.min(game.progress.unlocked, 96)
    : '▶  PLAY ' + DW_MODES.find(m => m.id === game.mode).name);
  play.id = 'playBtn';
  play.onclick = () => actions.play();
  diffRow.append(play);
  root.append(diffRow);
  // Level atlas: 8 scenes × 12 levels, stars + locks.
  const atlas = dwEl('div', 'atlas');
  DW_SCENES.forEach((scene, si) => {
    const row = dwEl('div', 'atlas-row');
    const label = dwEl('div', 'atlas-label');
    label.append(dwEl('span', 'atlas-scene', (si + 1) + '. ' + scene.name),
      dwEl('span', 'atlas-meta', scene.pool.length + ' kinds · lies ' +
        dwLevelSpec(si, 0).lies + '→' + dwLevelSpec(si, 11).lies));
    row.append(label);
    const grid = dwEl('div', 'atlas-grid');
    for (let li = 0; li < 12; li++) {
      const n = si * 12 + li + 1;
      const stars = game.progress.stars[n] || 0;
      const locked = false; // every level open to try; stars track mastery
      const b = dwEl('button', 'level-btn' + (locked ? ' locked' : '') + (stars ? ' done' : ''),
        locked ? '🔒' : String(li + 1) + (stars ? ' ' + '★'.repeat(stars) : ''));
      b.title = scene.name + ' ' + (li + 1) + ' — ' + dwLevelSpec(si, li).density +
        ' objects, ' + dwLevelSpec(si, li).lies + ' lies';
      if (!locked) b.onclick = () => actions.playLevel(si, li);
      grid.append(b);
    }
    row.append(grid);
    atlas.append(row);
  });
  root.append(atlas);
  const keys = dwEl('p', 'keys-line',
    'Click either picture to pin a lie · Arrow keys + Enter also pin · H hint · Tab codex · P pause · M mute · Esc cover');
  root.append(keys);
}
function dwBuildCodex(root) {
  const c = DW_COUNTS;
  root.innerHTML = '';
  root.append(dwEl('h2', 'codex-title', 'THE WATCHER’S CODEX'));
  const nums = dwEl('div', 'codex-nums');
  for (const [n, label] of [[c.levels, 'levels'], [c.scenes, 'scenes'], [c.forms, 'painted forms'],
      [c.archetypes, 'archetypes'], [c.lieTypes, 'lie types'], [c.modes, 'modes'],
      [c.stars, 'stars to earn'], [c.difficulties, 'difficulties']]) {
    const box = dwEl('div', 'codex-num');
    box.append(dwEl('span', 'codex-n', String(n)), dwEl('span', 'codex-l', label));
    nums.append(box);
  }
  root.append(nums);
  root.append(dwEl('h3', 'codex-h', 'THE 12 LIES — AND HOW THE BELL MOVES THEM'));
  const lies = dwEl('div', 'codex-grid');
  for (const l of DW_LIE_TYPES) {
    const cell = dwEl('div', 'codex-cell');
    cell.append(dwEl('b', '', l.name), dwEl('span', '', l.tell));
    lies.append(cell);
  }
  root.append(lies);
  root.append(dwEl('h3', 'codex-h', '8 SCENES × 12 LEVELS'));
  const scenes = dwEl('div', 'codex-grid');
  DW_SCENES.forEach((s, si) => {
    const cell = dwEl('div', 'codex-cell');
    cell.append(dwEl('b', '', (si + 1) + '. ' + s.name),
      dwEl('span', '', s.pool.map(id => DW_ARCHETYPES.find(a => a.id === id).name).join(', ') +
        ' · objects ' + dwLevelSpec(si, 0).density + '→' + dwLevelSpec(si, 11).density +
        ' · lies ' + dwLevelSpec(si, 0).lies + '→' + dwLevelSpec(si, 11).lies));
    scenes.append(cell);
  });
  root.append(scenes);
  root.append(dwEl('h3', 'codex-h', '30 ARCHETYPES × 6 COLORWAYS × 4 PATTERNS = 720 FORMS'));
  root.append(dwEl('p', 'codex-p',
    DW_ARCHETYPES.map(a => a.name).join(' · ') + ' — in ' +
    DW_COLORWAYS.map(k => k.name).join(', ') + '; patterns: ' + DW_PATTERNS.join(', ') + '.'));
  root.append(dwEl('p', 'codex-p',
    'The bell: when it rings, one unfound lie is forgiven where it was and re-planted ' +
    'as the forecast type on a fresh object. Found lies stay pinned forever. Zen Watch silences the bell.'));
}
