// Procedural picture-book painting: layered sky, far silhouettes by scene
// motif, ground bands, then elements sorted by depth. Pure canvas, no assets.
function dwCircle(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,7);if(fill){c.fillStyle=fill;c.fill();}}
function dwRect(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h);}
function dwTri(c,x1,y1,x2,y2,x3,y3,fill){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.closePath();c.fillStyle=fill;c.fill();}
function dwLine(c,x1,y1,x2,y2,stroke,w){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=stroke;c.lineWidth=w||2;c.lineCap='round';c.stroke();}
function dwPaintBackdrop(c, scene, x, y, w, h, seed) {
  const rng = dwRng(seed ^ 0x9e3779b9);
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(0.62, scene.sky[1]); g.addColorStop(0.63, scene.ground); g.addColorStop(1, scene.ground2);
  c.fillStyle = g; c.fillRect(x, y, w, h);
  dwCircle(c, x + w * 0.82, y + h * 0.16, h * 0.055, scene.sun);
  dwCircle(c, x + w * 0.82, y + h * 0.16, h * 0.085, 'rgba(255,255,255,0.18)');
  for (let i = 0; i < 26; i++) dwCircle(c, x + rng() * w, y + rng() * h * 0.4, rng.range(1, 2.4), 'rgba(255,255,255,0.5)');
  c.fillStyle = scene.far;
  const base = y + h * 0.63;
  if (scene.motif === 'peaks' || scene.motif === 'hills' || scene.motif === 'dunes') {
    c.beginPath(); c.moveTo(x, base);
    for (let i = 0; i <= 8; i++) c.lineTo(x + w * i / 8, base - h * (0.10 + 0.13 * Math.abs(Math.sin(i * 1.7 + seed % 5))));
    c.lineTo(x + w, base); c.closePath(); c.fill();
  } else if (scene.motif === 'roofs' || scene.motif === 'domes' || scene.motif === 'gears') {
    for (let i = 0; i < 9; i++) {
      const bw = w / 9, bh = h * (0.14 + 0.10 * ((i * 37 + seed) % 5) / 5);
      c.fillRect(x + i * bw, base - bh, bw - 3, bh);
      if (scene.motif === 'domes') { c.beginPath(); c.arc(x + i * bw + bw / 2, base - bh, bw / 2.4, Math.PI, 0); c.fill(); }
      if (scene.motif === 'roofs') dwTri(c, x + i * bw - 2, base - bh, x + i * bw + bw / 2, base - bh - h * 0.06, x + (i + 1) * bw, base - bh, scene.far);
    }
  } else { // masts / waves
    for (let i = 0; i < 7; i++) {
      const mx = x + w * (0.08 + i * 0.14);
      dwLine(c, mx, base, mx, base - h * 0.30, scene.far, 3);
      dwTri(c, mx, base - h * 0.30, mx, base - h * 0.05, mx + w * 0.055, base - h * 0.05, scene.far);
    }
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
    for (let r = 0; r < 4; r++) { c.beginPath();
      for (let i = 0; i <= 24; i++) { const px = x + w * i / 24, py = base + h * (0.06 + r * 0.09) + Math.sin(i * 1.3 + r) * 3; i ? c.lineTo(px, py) : c.moveTo(px, py); }
      c.stroke(); }
  }
  c.fillStyle = 'rgba(0,0,0,0.10)';
  for (let i = 0; i < 40; i++) c.fillRect(x + rng() * w, base + rng() * h * 0.36, rng.range(6, 22), 2);
}
function dwPaintPattern(c, pattern, s, color) {
  c.save(); c.beginPath(); c.arc(0, 0, s * 0.46, 0, 7); c.clip();
  c.globalAlpha = 0.35; c.fillStyle = color; c.strokeStyle = color;
  if (pattern === 1) for (let i = -2; i < 3; i++) c.fillRect(-s / 2, i * s * 0.22 - 2, s, 4);
  else if (pattern === 2) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) dwCircle(c, i * s * 0.3, j * s * 0.3, s * 0.06, color);
  else if (pattern === 3) for (let r = 0.14; r < 0.5; r += 0.13) { c.beginPath(); c.arc(0, 0, s * r, 0, 7); c.lineWidth = 3; c.stroke(); }
  c.restore(); c.globalAlpha = 1;
}
