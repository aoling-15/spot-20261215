// Painters, part 2: creatures and sky things. Asymmetric details (eye,
// beak, tail) make mirror/facing lies honestly visible.
Object.assign(DW_PAINTERS, {
  cat(c,s,k){ dwCircle(c,0,s*0.14,s*0.3,k.main); dwCircle(c,0,-s*0.24,s*0.24,k.main);
    dwTri(c,-s*0.22,-s*0.36,-s*0.2,-s*0.58,-s*0.02,-s*0.42,k.dark);
    dwTri(c,s*0.22,-s*0.36,s*0.2,-s*0.58,s*0.02,-s*0.42,k.dark);
    dwCircle(c,-s*0.09,-s*0.26,s*0.035,'#222'); dwCircle(c,s*0.09,-s*0.26,s*0.035,'#222');
    c.beginPath();c.arc(s*0.34,s*0.3,s*0.2,-1.4,0.6);c.lineWidth=s*0.08;c.strokeStyle=k.dark;c.stroke();
    dwCircle(c,0,s*0.16,s*0.12,k.light); },
  bird(c,s,k){ c.beginPath();c.ellipse(0,s*0.05,s*0.34,s*0.24,-0.3,0,7);c.fillStyle=k.main;c.fill();
    dwCircle(c,s*0.3,-s*0.18,s*0.17,k.main);
    dwTri(c,s*0.44,-s*0.2,s*0.66,-s*0.12,s*0.44,-s*0.06,k.accent);
    dwCircle(c,s*0.34,-s*0.22,s*0.035,'#222');
    dwTri(c,-s*0.3,s*0.02,-s*0.58,-s*0.14,-s*0.52,s*0.18,k.dark);
    c.beginPath();c.ellipse(-s*0.02,s*0.02,s*0.2,s*0.12,-0.4,0,7);c.fillStyle=k.light;c.fill(); },
  fish(c,s,k){ c.beginPath();c.ellipse(0,0,s*0.38,s*0.22,0,0,7);c.fillStyle=k.main;c.fill();
    dwTri(c,-s*0.34,0,-s*0.6,-s*0.24,-s*0.6,s*0.24,k.dark);
    dwCircle(c,s*0.2,-s*0.05,s*0.045,'#222');
    c.beginPath();c.arc(s*0.05,0,s*0.16,-1,1);c.lineWidth=3;c.strokeStyle=k.light;c.stroke();
    dwTri(c,-s*0.05,-s*0.2,s*0.12,-s*0.36,s*0.16,-s*0.16,k.accent); },
  crab(c,s,k){ c.beginPath();c.ellipse(0,s*0.1,s*0.34,s*0.22,0,0,7);c.fillStyle=k.main;c.fill();
    dwCircle(c,-s*0.44,-s*0.18,s*0.16,k.main); dwCircle(c,s*0.44,-s*0.18,s*0.16,k.main);
    dwCircle(c,-s*0.12,-s*0.16,s*0.06,'#fff'); dwCircle(c,s*0.12,-s*0.16,s*0.06,'#fff');
    dwCircle(c,-s*0.12,-s*0.16,s*0.03,'#222'); dwCircle(c,s*0.12,-s*0.16,s*0.03,'#222');
    for(const d of [-1,1]) for(let i=0;i<3;i++) dwLine(c,d*s*0.3,s*0.22,d*s*0.52,s*(0.3+i*0.1),k.dark,s*0.05); },
  snowman(c,s,k){ dwCircle(c,0,s*0.26,s*0.3,'#ffffff'); dwCircle(c,0,-s*0.24,s*0.21,'#ffffff');
    dwTri(c,0,-s*0.24,s*0.3,-s*0.19,0,-s*0.15,k.accent);
    dwCircle(c,-s*0.07,-s*0.3,s*0.03,'#222');
    dwRect(c,-s*0.2,-s*0.52,s*0.4,s*0.08,k.main); dwRect(c,-s*0.13,-s*0.72,s*0.26,s*0.22,k.main);
    dwLine(c,-s*0.26,s*0.14,-s*0.5,-s*0.08,k.dark,s*0.05); dwLine(c,s*0.26,s*0.14,s*0.5,-s*0.02,k.dark,s*0.05);
    dwCircle(c,0,s*0.18,s*0.04,k.dark); dwCircle(c,0,s*0.34,s*0.04,k.dark); },
  star(c,s,k){ c.beginPath();
    for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?s*0.2:s*0.48;
      const x=Math.cos(a)*r,y=Math.sin(a)*r;i?c.lineTo(x,y):c.moveTo(x,y);}
    c.closePath();c.fillStyle=k.accent;c.fill();c.lineWidth=3;c.strokeStyle=k.dark;c.stroke();
    dwCircle(c,s*0.1,-s*0.08,s*0.05,k.main); },
  moon(c,s,k){ c.beginPath();c.arc(0,0,s*0.44,Math.PI*0.32,Math.PI*1.68);
    c.quadraticCurveTo(s*0.34,0,Math.cos(Math.PI*0.32)*s*0.44,Math.sin(Math.PI*0.32)*s*0.44);
    c.closePath();c.fillStyle=k.accent;c.fill();c.lineWidth=3;c.strokeStyle=k.dark;c.stroke();
    dwCircle(c,s*0.34,s*0.3,s*0.07,k.light); },
  cloud(c,s,k){ for(const [x,y,r] of [[-s*0.26,s*0.1,s*0.24],[0,-s*0.08,s*0.32],[s*0.28,s*0.1,s*0.24],[0,s*0.16,s*0.28]])
      dwCircle(c,x,y,r,k.light);
    dwCircle(c,s*0.12,-s*0.16,s*0.06,k.accent); },
  kite(c,s,k){ dwTri(c,0,-s*0.5,-s*0.32,0,0,s*0.1,k.main); dwTri(c,0,-s*0.5,s*0.32,0,0,s*0.1,k.accent);
    dwTri(c,0,s*0.1,-s*0.32,0,0,s*0.42,k.dark); dwTri(c,0,s*0.1,s*0.32,0,0,s*0.42,k.light);
    c.beginPath();c.moveTo(0,s*0.42);c.quadraticCurveTo(s*0.2,s*0.6,-s*0.05,s*0.78);
    c.lineWidth=2;c.strokeStyle='#333';c.stroke(); },
  balloon(c,s,k){ c.beginPath();c.ellipse(0,-s*0.16,s*0.36,s*0.44,0,0,7);c.fillStyle=k.main;c.fill();
    c.beginPath();c.ellipse(-s*0.12,-s*0.16,s*0.13,s*0.42,0,0,7);c.fillStyle=k.light;c.fill();
    dwLine(c,-s*0.2,s*0.24,-s*0.1,s*0.44,k.dark,2); dwLine(c,s*0.2,s*0.24,s*0.1,s*0.44,k.dark,2);
    dwRect(c,-s*0.13,s*0.44,s*0.26,s*0.18,k.dark); },
});
