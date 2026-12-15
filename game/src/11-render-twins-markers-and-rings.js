// Rendering the twins: two panels, identical backdrops, elements in depth
// order, found rings on BOTH panels, hint pulse, wrong-click X, key cursor.
const DW_PANEL = { w: 605, h: 520, y: 8, leftX: 8, rightX: 667 };
function dwPanelX(side) { return side === 'left' ? DW_PANEL.leftX : DW_PANEL.rightX; }
function dwElPx(el, side) {
  return { x: dwPanelX(side) + el.x * DW_PANEL.w, y: DW_PANEL.y + el.y * DW_PANEL.h, s: 54 * el.scale };
}
function dwDrawElement(c, el, side, time) {
  if (el.gone) return;
  const { x, y, s } = dwElPx(el, side);
  const k = DW_COLORWAYS[el.colorway];
  c.save(); c.translate(x, y); c.rotate(el.rot); if (el.flip) c.scale(-1, 1);
  c.beginPath(); c.ellipse(0, s * 0.5, s * 0.4, s * 0.1, 0, 0, 7);
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fill();
  if (el.glow) { const g = c.createRadialGradient(0, 0, 2, 0, 0, s * 0.85);
    g.addColorStop(0, 'rgba(255,240,160,0.85)'); g.addColorStop(1, 'rgba(255,240,160,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, s * 0.85, 0, 7); c.fill(); }
  if (el.hollow) { c.globalAlpha = 0.25; }
  DW_PAINTERS[el.arch](c, s, k);
  c.globalAlpha = 1;
  if (el.pattern) dwPaintPattern(c, el.pattern, s, k.dark);
  if (el.hollow) { c.beginPath(); c.arc(0, 0, s * 0.48, 0, 7);
    c.setLineDash([5, 4]); c.lineWidth = 2.5; c.strokeStyle = k.dark; c.stroke(); c.setLineDash([]); }
  dwCircle(c, s * 0.34, s * 0.34, Math.max(2.5, s * 0.05), k.accent); // asymmetry dot
  if (el.twin) { c.save(); c.translate(s * 0.62, s * 0.3); c.scale(0.45, 0.45);
    DW_PAINTERS[el.arch](c, s, k); c.restore(); }
  c.restore();
}
function dwDrawRing(c, el, side, color, width, dash) {
  const { x, y, s } = dwElPx(el, side);
  c.save(); c.beginPath(); c.arc(x, y, s * 0.62, 0, 7);
  c.lineWidth = width; c.strokeStyle = color; if (dash) c.setLineDash(dash);
  c.stroke(); c.restore();
  return { x, y, s };
}
function dwRender(c, game, time) {
  const { level } = game;
  c.clearRect(0, 0, 1280, 536);
  for (const side of ['left', 'right']) {
    const x = dwPanelX(side);
    c.save(); c.beginPath(); c.roundRect(x, DW_PANEL.y, DW_PANEL.w, DW_PANEL.h, 14); c.clip();
    dwPaintBackdrop(c, level.scene, x, DW_PANEL.y, DW_PANEL.w, DW_PANEL.h, level.spec.seed);
    const els = side === 'left' ? level.left : level.right;
    for (const el of els) dwDrawElement(c, el, side, time);
    c.restore();
    c.beginPath(); c.roundRect(x, DW_PANEL.y, DW_PANEL.w, DW_PANEL.h, 14);
    c.lineWidth = 3; c.strokeStyle = side === 'left' ? '#7bf1d3' : '#ffd23f'; c.stroke();
    c.font = 'bold 15px system-ui, sans-serif'; c.fillStyle = '#fff';
    c.fillText(side === 'left' ? 'TRUTH' : 'THE LYING TWIN', x + 14, DW_PANEL.y + 24);
  }
  // Found markers on both panels + check badge.
  for (const [idx, lie] of level.lies) if (lie.found) {
    for (const side of ['left', 'right']) {
      const el = (side === 'left' ? level.left : level.right)[idx];
      const { x, y, s } = dwDrawRing(c, el, side, '#2ee66b', 4);
      dwCircle(c, x + s * 0.44, y - s * 0.44, 11, '#2ee66b');
      c.strokeStyle = '#08331a'; c.lineWidth = 3; c.beginPath();
      c.moveTo(x + s * 0.44 - 5, y - s * 0.44); c.lineTo(x + s * 0.44 - 1, y - s * 0.44 + 5);
      c.lineTo(x + s * 0.44 + 6, y - s * 0.44 - 5); c.stroke();
    }
  }
  if (game.hintIdx != null && time < game.hintUntil) {
    const pulse = 3 + Math.sin(time * 6) * 1.5;
    for (const side of ['left', 'right'])
      dwDrawRing(c, (side === 'left' ? level.left : level.right)[game.hintIdx], side, '#ff8fab', pulse, [8, 6]);
  }
  if (game.driftFlash && time < game.driftFlash.until) {
    dwDrawRing(c, level.right[game.driftFlash.idx], 'right', 'rgba(255,210,63,0.9)', 3, [4, 5]);
  }
  for (const m of game.wrongMarks) if (time < m.until) {
    c.strokeStyle = '#ff4757'; c.lineWidth = 4; c.beginPath();
    c.moveTo(m.x - 10, m.y - 10); c.lineTo(m.x + 10, m.y + 10);
    c.moveTo(m.x + 10, m.y - 10); c.lineTo(m.x - 10, m.y + 10); c.stroke();
  }
  if (game.cursorIdx != null) {
    for (const side of ['left', 'right'])
      dwDrawRing(c, (side === 'left' ? level.left : level.right)[game.cursorIdx], side, 'rgba(255,255,255,0.85)', 2.5, [3, 4]);
  }
}
