// Play loop: HUD with forecast + remaining counter, tide bell countdown,
// combo scoring, hints, wrong-click penalty, stars, unlocks, next level.
const DW_GAME = {
  screen: 'cover', mode: 'campaign', difficulty: DW_DIFFICULTIES[1],
  progress: dwLoadProgress(), level: null, spec: null,
  score: 0, combo: 0, mistakes: 0, hintsLeft: 3, elapsed: 0,
  bellIn: 25, forecast: 'vanish', paused: false, won: false,
  hintIdx: null, hintUntil: 0, wrongMarks: [], driftFlash: null,
  cursorIdx: null, endlessRound: 0, toast: '', toastUntil: 0, driftRng: null,
};
let dwCanvas, dwCtx, dwLastTs = 0;
const $ = id => document.getElementById(id);
function dwShow(screen) {
  DW_GAME.screen = screen;
  $('cover').style.display = screen === 'cover' ? 'block' : 'none';
  $('stage').style.display = screen === 'play' ? 'block' : 'none';
  $('codex').style.display = screen === 'codex' ? 'block' : 'none';
  $('winModal').style.display = 'none';
  if (screen === 'cover') {
    dwBuildCover($('cover'), DW_GAME, DW_ACTIONS);
    const b = $('playBtn'); if (b) b.focus({ preventScroll: true });
  }
  if (screen === 'codex') dwBuildCodex($('codexBody'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function dwStartLevel(spec, label) {
  const g = DW_GAME;
  g.spec = spec; g.level = dwForgeLevel(spec); g.label = label;
  g.score = 0; g.combo = 0; g.mistakes = 0; g.elapsed = 0; g.won = false; g.paused = false;
  g.hintsLeft = g.difficulty.hintCount;
  g.bellIn = g.mode === 'zen' ? Infinity : g.difficulty.bellSeconds;
  if (g.mode === 'endless') g.bellIn = Math.max(9, g.difficulty.bellSeconds - g.endlessRound * 2);
  g.driftRng = dwRng(spec.seed ^ 0xbe11);
  g.forecast = g.driftRng.pick(DW_LIE_TYPES).id;
  g.hintIdx = null; g.wrongMarks = []; g.driftFlash = null; g.cursorIdx = null;
  g.toast = ''; dwShow('play'); dwUpdateHud();
}
const DW_ACTIONS = {
  pickMode(id) { DW_GAME.mode = id; dwShow('cover'); },
  pickDifficulty(id) { DW_GAME.difficulty = DW_DIFFICULTIES.find(d => d.id === id); dwShow('cover'); },
  play() {
    const g = DW_GAME; DW_AUDIO.ensure();
    if (g.mode === 'campaign') {
      const n = Math.min(g.progress.unlocked, 96) - 1;
      dwStartLevel(dwLevelSpec(Math.floor(n / 12), n % 12), 'Level ' + (n + 1));
    } else if (g.mode === 'daily') {
      const seed = dwDailySeed(), si = seed % 8;
      dwStartLevel({ sceneIdx: si, levelIdx: 5, density: 38, lies: 9, par: 240, seed },
        'Daily Tide · ' + DW_SCENES[si].name);
    } else if (g.mode === 'endless') {
      g.endlessRound = 0; DW_ACTIONS.nextEndless();
    } else {
      const si = Math.floor(Math.random() * 8);
      dwStartLevel({ sceneIdx: si, levelIdx: 3, density: 34, lies: 8, par: 9999, seed: (Math.random() * 1e9) | 0 },
        'Zen Watch · ' + DW_SCENES[si].name);
    }
  },
  playLevel(si, li) { DW_GAME.mode = 'campaign'; DW_AUDIO.ensure();
    dwStartLevel(dwLevelSpec(si, li), 'Level ' + (si * 12 + li + 1)); },
  nextEndless() {
    const g = DW_GAME, r = g.endlessRound, si = r % 8;
    dwStartLevel({ sceneIdx: si, levelIdx: Math.min(11, r), density: Math.min(60, 26 + r * 4),
      lies: Math.min(14, 6 + r), par: 200, seed: dwHashSeed('endless-' + r + '-' + Date.now()) },
      'Endless Drift · Round ' + (r + 1));
  },
};
function dwToast(msg, secs) { DW_GAME.toast = msg; DW_GAME.toastUntil = performance.now() / 1000 + (secs || 3); }
function dwUpdateHud() {
  const g = DW_GAME; if (!g.level) return;
  const found = g.level.lies.size - dwRemaining(g.level);
  $('hudLevel').textContent = g.label + ' · ' + g.level.scene.name;
  $('hudFound').textContent = 'FOUND ' + found + ' / ' + g.level.lies.size;
  $('hudRemain').textContent = dwRemaining(g.level) + ' LIES REMAIN';
  $('hudTime').textContent = '⏱ ' + dwFmtTime(g.elapsed) + ' / par ' + dwFmtTime(g.spec.par);
  $('hudScore').textContent = 'SCORE ' + g.score + (g.combo > 1 ? ' · COMBO ×' + g.combo : '');
  $('hudHints').textContent = '💡 Hints ' + g.hintsLeft + ' (H)';
  $('hudBell').textContent = g.mode === 'zen' ? '🔕 The bell is silent'
    : '🔔 Bell in ' + Math.ceil(g.bellIn) + 's — next lie: ' + DW_LIE_BY_ID[g.forecast].name.toUpperCase();
  $('hudToast').textContent = performance.now() / 1000 < g.toastUntil ? g.toast : '';
  // Found-lie ledger: names of pinned lies, ? for the rest.
  $('hudLedger').textContent = [...g.level.lies.values()]
    .map(l => l.found ? '✓ ' + DW_LIE_BY_ID[l.type].name : '? ? ?').join('  ·  ');
}
function dwPin(idx, px, py) {
  const g = DW_GAME; if (g.won || g.paused) return;
  const lie = g.level.lies.get(idx);
  if (lie && !lie.found) {
    lie.found = true; g.combo++;
    const gained = 100 + (g.combo - 1) * 25;
    g.score += gained; DW_AUDIO.found(g.combo);
    dwToast('Pinned: ' + DW_LIE_BY_ID[lie.type].name + '  +' + gained +
      (dwRemaining(g.level) ? '  ·  ' + dwRemaining(g.level) + ' remain' : ''));
    if (dwRemaining(g.level) === 0) dwWin();
  } else if (lie && lie.found) {
    dwToast('Already pinned — that lie stays put.');
  } else {
    g.combo = 0; g.mistakes++;
    g.score = Math.max(0, g.score - g.difficulty.wrongPenalty);
    g.wrongMarks.push({ x: px, y: py, until: performance.now() / 1000 + 0.9 });
    DW_AUDIO.wrong();
    dwToast('No lie there.' + (g.difficulty.wrongPenalty ? '  −' + g.difficulty.wrongPenalty : ''));
  }
  dwUpdateHud();
}
function dwWin() {
  const g = DW_GAME; g.won = true; DW_AUDIO.win();
  let stars = 1;
  if (g.elapsed <= g.spec.par && g.mistakes <= 3) stars = 2;
  if (g.elapsed <= g.spec.par * 0.65 && g.mistakes === 0 && g.hintsLeft === g.difficulty.hintCount) stars = 3;
  if (g.mode === 'campaign') {
    const n = g.spec.sceneIdx * 12 + g.spec.levelIdx + 1;
    g.progress.stars[n] = Math.max(g.progress.stars[n] || 0, stars);
    g.progress.unlocked = Math.max(g.progress.unlocked, Math.min(96, n + 1));
    dwSaveProgress(g.progress);
  }
  $('winTitle').textContent = 'ALL LIES PINNED';
  $('winStars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('winStats').textContent = g.label + ' · ' + g.level.scene.name + ' · time ' + dwFmtTime(g.elapsed) +
    ' (par ' + dwFmtTime(g.spec.par) + ') · mistakes ' + g.mistakes + ' · score ' + g.score;
  $('winNext').textContent = g.mode === 'endless' ? 'Next round ▶' : 'Next level ▶';
  $('winModal').style.display = 'flex';
  $('winNext').focus({ preventScroll: true });
}
function dwUseHint() {
  const g = DW_GAME;
  if (g.screen !== 'play' || g.won || g.hintsLeft <= 0) return;
  const unfound = [...g.level.lies.entries()].filter(([, l]) => !l.found).map(([i]) => i);
  if (!unfound.length) return;
  g.hintsLeft--; g.hintIdx = unfound[Math.floor(Math.random() * unfound.length)];
  g.hintUntil = performance.now() / 1000 + 2.2; DW_AUDIO.hint();
  dwToast('A lie pulses pink — pin it before the bell moves it.');
  dwUpdateHud();
}
function dwRingBell() {
  const g = DW_GAME;
  const moved = dwDriftLie(g.level, g.forecast, g.driftRng);
  DW_AUDIO.bell();
  if (moved) {
    g.driftFlash = { idx: moved.toIdx, until: performance.now() / 1000 + 1.2 };
    dwToast('🔔 The bell rings — an unfound lie drifted and became: ' +
      DW_LIE_BY_ID[moved.type].name.toUpperCase(), 4);
  }
  g.forecast = g.driftRng.pick(DW_LIE_TYPES).id;
  g.bellIn = g.mode === 'endless'
    ? Math.max(9, g.difficulty.bellSeconds - g.endlessRound * 2) : g.difficulty.bellSeconds;
}
function dwTick(ts) {
  requestAnimationFrame(dwTick);
  const dt = Math.min(0.1, (ts - dwLastTs) / 1000 || 0); dwLastTs = ts;
  const g = DW_GAME;
  if (g.screen === 'play' && g.level && !g.paused && !g.won) {
    g.elapsed += dt;
    if (g.mode !== 'zen') { g.bellIn -= dt; if (g.bellIn <= 0) dwRingBell(); }
    dwUpdateHud();
  }
  if (g.screen === 'play' && g.level) dwRender(dwCtx, g, ts / 1000);
}
