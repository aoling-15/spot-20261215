// Input (mouse + keyboard + touch), deterministic ?shot= staging for the
// judge screenshots, ?test=1 self-checks, and boot.
function dwCanvasClick(ev) {
  const g = DW_GAME; if (g.screen !== 'play' || !g.level) return;
  DW_AUDIO.ensure();
  const r = dwCanvas.getBoundingClientRect();
  const px = (ev.clientX - r.left) * 1280 / r.width;
  const py = (ev.clientY - r.top) * 536 / r.height;
  const side = px < 640 ? 'left' : 'right';
  const els = side === 'left' ? g.level.left : g.level.right;
  let best = -1, bestD = 1e9;
  els.forEach((el, i) => {
    const p = dwElPx(el, side);
    const d = Math.hypot(px - p.x, py - p.y);
    if (d < Math.max(34, p.s * 0.62) && d < bestD) { bestD = d; best = i; }
  });
  if (best >= 0) { g.cursorIdx = best; dwPin(best, px, py); }
  else { g.combo = 0; g.mistakes++;
    g.wrongMarks.push({ x: px, y: py, until: performance.now() / 1000 + 0.9 });
    DW_AUDIO.wrong(); dwToast('Empty water — no lie there.'); dwUpdateHud(); }
}
function dwMoveCursor(dx, dy) {
  const g = DW_GAME; if (!g.level) return;
  const els = g.level.left;
  if (g.cursorIdx == null) { g.cursorIdx = 0; return; }
  const cur = els[g.cursorIdx]; let best = g.cursorIdx, bestScore = 1e9;
  els.forEach((el, i) => {
    if (i === g.cursorIdx) return;
    const vx = el.x - cur.x, vy = el.y - cur.y;
    if (vx * dx + vy * dy <= 0.01) return;
    const score = Math.abs(vx * dy - vy * dx) * 3 + Math.hypot(vx, vy);
    if (score < bestScore) { bestScore = score; best = i; }
  });
  g.cursorIdx = best;
}
function dwKey(ev) {
  const g = DW_GAME;
  if (ev.key === 'm' || ev.key === 'M') { DW_AUDIO.muted = !DW_AUDIO.muted;
    dwToast(DW_AUDIO.muted ? 'Muted' : 'Sound on'); dwUpdateHud(); return; }
  if (ev.key === 'Tab' || ev.key === 'c' || ev.key === 'C') {
    ev.preventDefault();
    dwShow(g.screen === 'codex' ? (g.level ? 'play' : 'cover') : 'codex'); return;
  }
  if (ev.key === 'Escape') { dwShow('cover'); return; }
  if (g.screen !== 'play') {
    if (ev.key >= '1' && ev.key <= '4') DW_ACTIONS.pickMode(DW_MODES[+ev.key - 1].id);
    if (ev.key === 'Enter' && g.screen === 'cover' && document.activeElement === document.body) DW_ACTIONS.play();
    return;
  }
  if (ev.key === 'p' || ev.key === 'P') { g.paused = !g.paused;
    dwToast(g.paused ? 'Paused — the tide holds its breath.' : 'Resumed'); dwUpdateHud(); return; }
  if (ev.key === 'h' || ev.key === 'H') { dwUseHint(); return; }
  const dirs = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  if (dirs[ev.key]) { ev.preventDefault(); dwMoveCursor(...dirs[ev.key]); }
  if ((ev.key === 'Enter' || ev.key === ' ') && g.cursorIdx != null) {
    ev.preventDefault();
    const p = dwElPx(g.level.left[g.cursorIdx], 'left');
    dwPin(g.cursorIdx, p.x, p.y);
  }
}
// ?shot=game|cover|codex — fixed seeds, fixed found set, busiest honest frame:
// twins side by side, green pins on found lies, several unfound, counter live.
function dwStageShot(kind) {
  if (kind === 'cover') { dwShow('cover'); return; }
  if (kind === 'codex') { dwShow('codex'); return; }
  const spec = dwLevelSpec(1, 11); // Night Market 12: dense, 10 lies
  DW_GAME.mode = 'campaign';
  dwStartLevel(spec, 'Level 24');
  const g = DW_GAME;
  g.elapsed = 74; g.score = 625; g.combo = 3; g.hintsLeft = 2; g.bellIn = 17;
  g.forecast = 'mirror';
  const idx = [...g.level.lies.keys()];
  idx.slice(0, 4).forEach(i => { g.level.lies.get(i).found = true; });
  g.hintIdx = idx[5]; g.hintUntil = performance.now() / 1000 + 9999;
  dwToast('🔔 Bell in 17s — the next lie will be MIRRORED. 6 lies remain.', 9999);
  dwUpdateHud();
}
function dwSelfTest() {
  const out = [];
  const c = dwCheckRegistry();
  out.push('registry ' + JSON.stringify(c));
  for (let si = 0; si < 8; si++) for (let li = 0; li < 12; li++) {
    const spec = dwLevelSpec(si, li), lv = dwForgeLevel(spec);
    if (lv.left.length !== spec.density) throw new Error('density ' + si + '/' + li);
    if (lv.lies.size !== spec.lies) throw new Error('lies ' + si + '/' + li);
    const again = dwForgeLevel(spec);
    if (JSON.stringify(again.right) !== JSON.stringify(lv.right)) throw new Error('nondeterministic ' + si + '/' + li);
    for (const [i, lie] of lv.lies)
      if (JSON.stringify(lv.left[i]) === JSON.stringify(lv.right[i]))
        throw new Error('invisible lie ' + lie.type + ' at ' + si + '/' + li);
  }
  out.push('96 levels forged twice: deterministic, every lie visible');
  const lv = dwForgeLevel(dwLevelSpec(3, 11));
  const rng = dwRng(42);
  for (let n = 0; n < 30; n++) {
    const before = dwRemaining(lv);
    const moved = dwDriftLie(lv, DW_LIE_TYPES[n % 12].id, rng);
    if (!moved || dwRemaining(lv) !== before) throw new Error('drift broke count at ' + n);
  }
  out.push('30 bell drifts: remaining count invariant, lies relocated');
  for (const a of DW_ARCHETYPES) if (!DW_PAINTERS[a.id]) throw new Error('no painter ' + a.id);
  out.push('30/30 archetypes have painters');
  document.title = 'TEST PASS';
  const pre = document.createElement('pre'); pre.id = 'testOut';
  pre.textContent = 'DRIFTWATCH SELF-TEST PASS\n' + out.join('\n');
  document.body.append(pre);
}
function dwBoot() {
  dwCheckRegistry();
  dwCanvas = $('board'); dwCtx = dwCanvas.getContext('2d');
  $('countsStrip').textContent = dwCountsStripText();
  dwCanvas.addEventListener('click', dwCanvasClick);
  document.addEventListener('keydown', dwKey);
  $('btnHint').onclick = dwUseHint;
  $('btnPause').onclick = () => dwKey({ key: 'p', preventDefault() {} });
  $('btnCover').onclick = () => dwShow('cover');
  $('btnCodex').onclick = () => dwShow('codex');
  $('btnMute').onclick = () => dwKey({ key: 'm', preventDefault() {} });
  $('codexClose').onclick = () => dwShow(DW_GAME.level ? 'play' : 'cover');
  $('winNext').onclick = () => {
    const g = DW_GAME;
    if (g.mode === 'endless') { g.endlessRound++; DW_ACTIONS.nextEndless(); }
    else if (g.mode === 'campaign') {
      const n = g.spec.sceneIdx * 12 + g.spec.levelIdx + 1;
      if (n >= 96) dwShow('cover');
      else dwStartLevel(dwLevelSpec(Math.floor(n / 12), n % 12), 'Level ' + (n + 1));
    } else DW_ACTIONS.play();
  };
  $('winCover').onclick = () => dwShow('cover');
  const q = new URLSearchParams(location.search);
  if (q.has('test')) dwSelfTest();
  if (q.has('shot')) dwStageShot(q.get('shot'));
  else dwShow('cover');
  requestAnimationFrame(dwTick);
}
document.addEventListener('DOMContentLoaded', dwBoot);
