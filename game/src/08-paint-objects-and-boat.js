// Painters, part 3: objects and the boat. Every archetype also carries a
// small asymmetry dot (drawn by the renderer) so flips read clearly.
Object.assign(DW_PAINTERS, {
  lantern(c,s,k){ dwLine(c,0,-s*0.55,0,-s*0.34,k.dark,3);
    c.beginPath();c.ellipse(0,0,s*0.3,s*0.4,0,0,7);c.fillStyle=k.main;c.fill();
    for(const dx of [-0.16,0,0.16]){c.beginPath();c.ellipse(dx*s,0,s*0.1,s*0.4,0,0,7);c.lineWidth=2;c.strokeStyle=k.dark;c.stroke();}
    dwRect(c,-s*0.16,-s*0.44,s*0.32,s*0.1,k.dark); dwRect(c,-s*0.16,s*0.36,s*0.32,s*0.1,k.dark);
    dwCircle(c,0,0,s*0.09,k.accent); },
  jar(c,s,k){ c.beginPath();c.moveTo(-s*0.18,-s*0.4);c.lineTo(s*0.18,-s*0.4);
    c.quadraticCurveTo(s*0.42,-s*0.1,s*0.34,s*0.3);c.quadraticCurveTo(s*0.3,s*0.48,0,s*0.48);
    c.quadraticCurveTo(-s*0.3,s*0.48,-s*0.34,s*0.3);c.quadraticCurveTo(-s*0.42,-s*0.1,-s*0.18,-s*0.4);
    c.fillStyle=k.main;c.fill();
    dwRect(c,-s*0.22,-s*0.5,s*0.44,s*0.12,k.dark);
    c.beginPath();c.arc(0,s*0.08,s*0.15,0,7);c.lineWidth=4;c.strokeStyle=k.accent;c.stroke(); },
  teapot(c,s,k){ c.beginPath();c.ellipse(0,s*0.12,s*0.38,s*0.3,0,0,7);c.fillStyle=k.main;c.fill();
    dwTri(c,s*0.3,-s*0.02,s*0.62,-s*0.3,s*0.42,s*0.14,k.dark);
    c.beginPath();c.arc(-s*0.42,s*0.1,s*0.18,-1.2,1.2);c.lineWidth=s*0.07;c.strokeStyle=k.dark;c.stroke();
    dwRect(c,-s*0.14,-s*0.26,s*0.28,s*0.1,k.dark); dwCircle(c,0,-s*0.32,s*0.07,k.accent); },
  book(c,s,k){ dwRect(c,-s*0.34,-s*0.44,s*0.68,s*0.88,k.main);
    dwRect(c,-s*0.34,-s*0.44,s*0.14,s*0.88,k.dark);
    dwRect(c,-s*0.1,-s*0.3,s*0.34,s*0.1,k.light);
    dwCircle(c,s*0.07,s*0.08,s*0.13,k.accent);
    dwRect(c,-s*0.1,s*0.3,s*0.34,s*0.06,k.light); },
  key(c,s,k){ c.beginPath();c.arc(-s*0.24,-s*0.18,s*0.24,0,7);c.lineWidth=s*0.11;c.strokeStyle=k.accent;c.stroke();
    dwLine(c,-s*0.08,-s*0.02,s*0.42,s*0.42,k.accent,s*0.11);
    dwLine(c,s*0.26,s*0.26,s*0.42,s*0.12,k.accent,s*0.09);
    dwLine(c,s*0.4,s*0.4,s*0.56,s*0.26,k.accent,s*0.09);
    dwCircle(c,-s*0.24,-s*0.18,s*0.07,k.main); },
  crown(c,s,k){ c.beginPath();c.moveTo(-s*0.44,s*0.34);c.lineTo(-s*0.44,-s*0.2);c.lineTo(-s*0.2,s*0.05);
    c.lineTo(0,-s*0.44);c.lineTo(s*0.2,s*0.05);c.lineTo(s*0.44,-s*0.2);c.lineTo(s*0.44,s*0.34);
    c.closePath();c.fillStyle=k.accent;c.fill();c.lineWidth=3;c.strokeStyle=k.dark;c.stroke();
    for(const [x,col] of [[-s*0.24,k.main],[0,k.dark],[s*0.24,k.main]]) dwCircle(c,x,s*0.16,s*0.08,col); },
  wheel(c,s,k){ c.beginPath();c.arc(0,0,s*0.44,0,7);c.lineWidth=s*0.1;c.strokeStyle=k.dark;c.stroke();
    for(let i=0;i<6;i++){const a=i*Math.PI/3;dwLine(c,0,0,Math.cos(a)*s*0.42,Math.sin(a)*s*0.42,k.main,s*0.06);}
    dwCircle(c,0,0,s*0.12,k.accent); },
  umbrella(c,s,k){ c.beginPath();c.arc(0,s*0.05,s*0.48,Math.PI,0);c.closePath();c.fillStyle=k.main;c.fill();
    for(const dx of [-0.24,0,0.24]){c.beginPath();c.arc(dx*s,s*0.05,s*0.24,Math.PI,0);c.lineWidth=2;c.strokeStyle=k.dark;c.stroke();}
    dwLine(c,0,-s*0.43,0,s*0.42,k.dark,s*0.05);
    c.beginPath();c.arc(s*0.1,s*0.42,s*0.1,Math.PI,0,true);c.lineWidth=s*0.05;c.strokeStyle=k.dark;c.stroke(); },
  signpost(c,s,k){ dwRect(c,-s*0.05,-s*0.1,s*0.1,s*0.58,k.dark);
    dwTri(c,-s*0.05,-s*0.44,s*0.46,-s*0.32,-s*0.05,-s*0.18,k.main);
    dwTri(c,s*0.05,-s*0.12,-s*0.42,0,s*0.05,s*0.12,k.accent);
    dwCircle(c,0,-s*0.52,s*0.07,k.dark); },
  boat(c,s,k){ dwTri(c,-s*0.46,s*0.22,s*0.46,s*0.22,s*0.3,s*0.48,k.dark);
    dwTri(c,-s*0.46,s*0.22,s*0.3,s*0.48,-s*0.3,s*0.48,k.dark);
    dwLine(c,0,s*0.22,0,-s*0.52,k.dark,s*0.06);
    dwTri(c,s*0.04,-s*0.5,s*0.04,s*0.14,s*0.4,s*0.14,k.light);
    dwTri(c,-s*0.04,-s*0.4,-s*0.04,s*0.14,-s*0.32,s*0.14,k.main);
    dwTri(c,0,-s*0.52,s*0.2,-s*0.44,0,-s*0.36,k.accent); },
});
