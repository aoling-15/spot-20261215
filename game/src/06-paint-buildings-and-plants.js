// Painters, part 1: buildings and plants. Each draws centred on (0,0),
// roughly s wide, using the element's colorway (main/dark/light/accent).
const DW_PAINTERS = {
  pine(c,s,k){ dwRect(c,-s*0.05,s*0.18,s*0.1,s*0.3,k.dark);
    dwTri(c,-s*0.42,s*0.22,0,-s*0.5,s*0.42,s*0.22,k.main);
    dwTri(c,-s*0.32,-s*0.02,0,-s*0.62,s*0.32,-s*0.02,k.dark);
    dwCircle(c,s*0.16,-s*0.1,s*0.07,k.accent); },
  blossom(c,s,k){ dwLine(c,0,s*0.48,0,-s*0.05,k.dark,s*0.09);
    dwLine(c,0,s*0.1,-s*0.3,-s*0.2,k.dark,s*0.06); dwLine(c,0,s*0.05,s*0.3,-s*0.25,k.dark,s*0.06);
    for(const [x,y,r] of [[0,-s*0.34,s*0.3],[-s*0.3,-s*0.18,s*0.22],[s*0.3,-s*0.2,s*0.24]]) dwCircle(c,x,y,r,k.main);
    for(const [x,y] of [[-s*0.14,-s*0.4],[s*0.18,-s*0.3],[0,-s*0.16]]) dwCircle(c,x,y,s*0.06,k.light); },
  flower(c,s,k){ dwLine(c,0,s*0.48,0,-s*0.05,'#2f662f',s*0.06);
    dwTri(c,0,s*0.25,-s*0.3,s*0.12,0,s*0.05,'#4c9a4c');
    for(let i=0;i<6;i++){const a=i*Math.PI/3;dwCircle(c,Math.cos(a)*s*0.2,-s*0.22+Math.sin(a)*s*0.2,s*0.15,k.main);}
    dwCircle(c,0,-s*0.22,s*0.13,k.accent); },
  mushroom(c,s,k){ dwRect(c,-s*0.13,-s*0.02,s*0.26,s*0.42,k.light);
    c.beginPath();c.arc(0,-s*0.02,s*0.44,Math.PI,0);c.closePath();c.fillStyle=k.main;c.fill();
    for(const [x,y] of [[-s*0.2,-s*0.24],[s*0.14,-s*0.32],[s*0.02,-s*0.14]]) dwCircle(c,x,y,s*0.07,'#fff'); },
  house(c,s,k){ dwRect(c,-s*0.36,-s*0.05,s*0.72,s*0.52,k.light);
    dwTri(c,-s*0.46,-s*0.05,0,-s*0.48,s*0.46,-s*0.05,k.main);
    dwRect(c,-s*0.1,s*0.14,s*0.2,s*0.33,k.dark);
    dwRect(c,-s*0.3,s*0.08,s*0.15,s*0.15,k.accent); dwRect(c,s*0.16,s*0.08,s*0.15,s*0.15,k.accent); },
  lighthouse(c,s,k){ dwTri(c,-s*0.2,s*0.48,-s*0.12,-s*0.3,s*0.12,-s*0.3,k.light);
    dwTri(c,s*0.2,s*0.48,s*0.12,-s*0.3,-s*0.12,-s*0.3,k.light);
    dwRect(c,-s*0.16,-s*0.12,s*0.32,s*0.16,k.main); dwRect(c,-s*0.19,s*0.18,s*0.38,s*0.16,k.main);
    dwRect(c,-s*0.14,-s*0.46,s*0.28,s*0.17,k.dark); dwCircle(c,0,-s*0.38,s*0.08,k.accent); },
  tower(c,s,k){ dwRect(c,-s*0.22,-s*0.42,s*0.44,s*0.9,k.main);
    for(let i=0;i<3;i++) dwRect(c,-s*0.26+i*s*0.19,-s*0.56,s*0.13,s*0.16,k.dark);
    dwRect(c,-s*0.08,-s*0.2,s*0.16,s*0.2,k.accent); dwRect(c,-s*0.08,s*0.2,s*0.16,s*0.28,k.dark); },
  windmill(c,s,k){ dwTri(c,-s*0.24,s*0.48,-s*0.1,-s*0.15,s*0.24,s*0.48,k.light);
    dwTri(c,s*0.24,s*0.48,s*0.1,-s*0.15,-s*0.1,-s*0.15,k.light);
    for(let i=0;i<4;i++){const a=i*Math.PI/2+0.5;dwLine(c,0,-s*0.24,Math.cos(a)*s*0.44,-s*0.24+Math.sin(a)*s*0.44,k.main,s*0.07);}
    dwCircle(c,0,-s*0.24,s*0.08,k.dark); dwRect(c,-s*0.08,s*0.2,s*0.16,s*0.28,k.dark); },
  stall(c,s,k){ dwRect(c,-s*0.4,s*0.05,s*0.8,s*0.4,k.dark);
    for(let i=0;i<4;i++) dwTri(c,-s*0.48+i*s*0.24,-s*0.12,-s*0.36+i*s*0.24,-s*0.44,-s*0.24+i*s*0.24,-s*0.12,i%2?k.light:k.main);
    for(let i=0;i<4;i++) dwCircle(c,-s*0.28+i*s*0.19,s*0.22,s*0.08,[k.accent,k.main,k.light,k.accent][i]); },
  arch(c,s,k){ dwRect(c,-s*0.42,-s*0.1,s*0.18,s*0.58,k.main); dwRect(c,s*0.24,-s*0.1,s*0.18,s*0.58,k.main);
    c.beginPath();c.arc(0,-s*0.1,s*0.42,Math.PI,0);c.lineWidth=s*0.18;c.strokeStyle=k.dark;c.stroke();
    dwCircle(c,0,-s*0.52,s*0.09,k.accent); },
};
