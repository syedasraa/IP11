/* EXORA — technology and development status.
   status keys: prototype | simulated | dev | concept | designed | draft | tbc
   Only change a status when the owning team confirms it. */
window.EXORA = window.EXORA || {};

EXORA.techStatus = [
  { part: 'Virtual garden interface', team: '2, 3', status: 'prototype', note: 'Clickable UI prototype of the garden journey.' },
  { part: 'Scent activation in the interface', team: '2, 3', status: 'simulated', note: 'Labelled as a simulation until the device is connected.' },
  { part: 'Tabletop Scent Station', team: '1', status: 'dev', note: 'Physical prototype being built.' },
  { part: 'Wearable Scent Module', team: '1', status: 'concept', note: 'Functionality and design not yet confirmed.' },
  { part: 'Hardware–VR communication', team: '1, 2', status: 'tbc', note: null },
  { part: 'Headset and platform', team: '2', status: 'tbc', note: null },
  { part: 'Botanical 3D content', team: '2', status: 'tbc', note: null }
];

/* Technical fields shown on the Technology page. null = TBC. */
EXORA.techFields = {
  headset: null,            // Team 2: headset model / platform
  engine: null,             // Team 2: e.g. game engine
  terminology: null,        // Team 2: "VR" or "MR"
  protocol: null,           // Teams 1+2: how the software signals the device
  latency: null,            // Team 1: time from activation to scent
  dosing: null,             // Team 1: how the amount of scent is controlled
  clearing: null            // Team 1: how scent is cleared between plants
};
