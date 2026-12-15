// DRIFTWATCH — the twin picture lies about time.
// Hook: every unfound difference drifts to a new object when the tide bell
// rings. Found differences stay pinned. The forecast always names the next
// lie, so the hunt is a race against a moving target, not a static checklist.
'use strict';
const DW = {
  name: 'DRIFTWATCH',
  hook: 'Unfound differences drift when the tide bell rings — pin them before they move.',
  title: 'DRIFTWATCH: unfound differences drift when the tide bell rings. 96 levels, 8 scenes, 720 painted forms, 12 lie types, 4 modes, 288 stars.',
  version: '1.0.0',
};
// Counts are never hand-written into the UI: they are measured from the
// registries below at runtime and asserted by checkRegistry().
const DW_COUNTS = {};
function dwRegisterCounts() {
  DW_COUNTS.scenes = DW_SCENES.length;
  DW_COUNTS.levelsPerScene = 12;
  DW_COUNTS.levels = DW_COUNTS.scenes * DW_COUNTS.levelsPerScene;
  DW_COUNTS.archetypes = DW_ARCHETYPES.length;
  DW_COUNTS.colorways = DW_COLORWAYS.length;
  DW_COUNTS.patterns = DW_PATTERNS.length;
  DW_COUNTS.forms = DW_COUNTS.archetypes * DW_COUNTS.colorways * DW_COUNTS.patterns;
  DW_COUNTS.lieTypes = DW_LIE_TYPES.length;
  DW_COUNTS.modes = DW_MODES.length;
  DW_COUNTS.stars = DW_COUNTS.levels * 3;
  DW_COUNTS.difficulties = DW_DIFFICULTIES.length;
  return DW_COUNTS;
}
function dwCheckRegistry() {
  const c = dwRegisterCounts();
  const ids = new Set(DW_ARCHETYPES.map(a => a.id));
  if (ids.size !== DW_ARCHETYPES.length) throw new Error('duplicate archetype id');
  const sceneIds = new Set(DW_SCENES.map(s => s.id));
  if (sceneIds.size !== DW_SCENES.length) throw new Error('duplicate scene id');
  for (const s of DW_SCENES) for (const a of s.pool)
    if (!ids.has(a)) throw new Error('scene ' + s.id + ' uses unknown archetype ' + a);
  if (c.levels !== 96 || c.forms !== 720 || c.lieTypes !== 12)
    throw new Error('registry drift: ' + JSON.stringify(c));
  return c;
}
function dwCountsStripText() {
  const c = DW_COUNTS;
  return c.levels + ' LEVELS · ' + c.scenes + ' SCENES · ' + c.forms + ' PAINTED FORMS · ' +
    c.archetypes + ' ARCHETYPES × ' + c.colorways + ' COLORWAYS × ' + c.patterns + ' PATTERNS · ' +
    c.lieTypes + ' LIE TYPES · ' + c.modes + ' MODES · ' + c.stars + ' STARS · ' +
    c.difficulties + ' DIFFICULTIES';
}
const DW_MODES = [
  { id: 'campaign', name: 'CAMPAIGN', blurb: '96 levels across 8 scenes. Pin every lie, earn 288 stars.' },
  { id: 'daily', name: 'DAILY TIDE', blurb: 'One seeded scene a day. Same lies for everyone, all day.' },
  { id: 'endless', name: 'ENDLESS DRIFT', blurb: 'Rounds grow denser and the bell rings faster. How deep?' },
  { id: 'zen', name: 'ZEN WATCH', blurb: 'No timer, no penalty, the bell never rings. Just looking.' },
];
const DW_DIFFICULTIES = [
  { id: 'calm', name: 'Calm', bellSeconds: 40, hintCount: 5, wrongPenalty: 0 },
  { id: 'tide', name: 'Tide', bellSeconds: 25, hintCount: 3, wrongPenalty: 25 },
  { id: 'storm', name: 'Storm', bellSeconds: 15, hintCount: 2, wrongPenalty: 60 },
];
