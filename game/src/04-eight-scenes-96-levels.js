// 8 scenes × 12 levels = 96 campaign levels. Density and lie count rise
// inside every scene; later scenes start denser than earlier ones end.
const DW_SCENES = [
  { id:'harbor', name:'Harbor Dawn', motif:'masts', sky:['#ffd9a0','#ff9e7d'], far:'#7a4a63', ground:'#3d6e8c', ground2:'#2c546e', sun:'#fff3b0',
    pool:['boat','lighthouse','lantern','fish','crab','bird','jar','signpost','cloud','star','wheel','house'] },
  { id:'market', name:'Night Market', motif:'roofs', sky:['#2b2a5e','#6a3d7a'], far:'#3a2a55', ground:'#4a3560', ground2:'#38284a', sun:'#ffe9a8',
    pool:['stall','lantern','jar','teapot','cat','umbrella','signpost','book','crown','kite','flower','house'] },
  { id:'snowpine', name:'Snowpine Ridge', motif:'peaks', sky:['#bfe3f2','#e8f6fc'], far:'#7fa8c4', ground:'#eef7fb', ground2:'#d4e9f4', sun:'#ffffff',
    pool:['pine','snowman','house','lantern','bird','star','moon','signpost','mushroom','cat','cloud','tower'] },
  { id:'sakura', name:'Sakura Garden', motif:'hills', sky:['#ffe3ee','#ffc7d9'], far:'#c48bb0', ground:'#7ab87a', ground2:'#5d9a5d', sun:'#fff7d6',
    pool:['blossom','flower','cat','bird','lantern','arch','umbrella','mushroom','kite','jar','book','pine'] },
  { id:'bazaar', name:'Desert Bazaar', motif:'dunes', sky:['#ffe0a3','#ffb26b'], far:'#c47b4a', ground:'#e8c07a', ground2:'#d4a85a', sun:'#fff3b0',
    pool:['stall','jar','crown','key','umbrella','signpost','arch','teapot','wheel','balloon','cat','tower'] },
  { id:'workshop', name:'Clockwork Workshop', motif:'gears', sky:['#4a4038','#7a6a55'], far:'#3a322a', ground:'#5e5040', ground2:'#4a3e30', sun:'#ffd23f',
    pool:['wheel','key','book','lantern','jar','teapot','tower','windmill','signpost','crown','cat','arch'] },
  { id:'coral', name:'Coral Cove', motif:'waves', sky:['#a8e3f0','#5ec8d8'], far:'#2a8aa8', ground:'#f2e2b8', ground2:'#e3cd94', sun:'#fff7d6',
    pool:['fish','crab','boat','umbrella','flower','star','shellfish','lantern','kite','bird','jar','arch'].map(a=>a==='shellfish'?'mushroom':a) },
  { id:'observatory', name:'Star Observatory', motif:'domes', sky:['#141433','#2e2a5e'], far:'#23204a', ground:'#2e2a52', ground2:'#211d3e', sun:'#ffe9a8',
    pool:['tower','star','moon','cloud','lantern','book','key','kite','bird','cat','arch','balloon'] },
];
function dwLevelSpec(sceneIdx, levelIdx) {
  const density = 20 + sceneIdx * 2 + levelIdx * 2;        // 20 → 56 elements
  const lies = Math.min(12, 5 + Math.floor(levelIdx / 2) + Math.floor(sceneIdx / 3)); // 5 → 12
  const par = 60 + lies * 18 + levelIdx * 5;
  return { sceneIdx, levelIdx, density, lies, par,
    seed: dwHashSeed('driftwatch-' + DW_SCENES[sceneIdx].id + '-' + (levelIdx + 1)) };
}
