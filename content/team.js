/* EXORA — project teams.
   Add people as { name: 'Full name', role: 'Role', photo: 'assets/team/name.jpg' }.
   Leave members empty until names and photos are approved for publication. */
window.EXORA = window.EXORA || {};

EXORA.teams = [
  { n: 1, name: 'Hardware', scope: 'Physical device design, product images, CAD renders, specifications, the scent mechanism, maintenance and hardware safety.', members: [] },
  { n: 2, name: 'VR', scope: 'The virtual botanical environment, headset and platform, plant interactions, learning content, screenshots and hardware integration.', members: [] },
  { n: 3, name: 'Usability', scope: 'User research, the user journey, usability testing, interaction design, consent, accessibility, comfort and approved evaluation results.', members: [] },
  { n: 4, name: 'Marketing', scope: 'Brand identity, positioning, target audiences, product communication, competitor research, institutional applications and website content.', members: [] }
];

/* Project milestones. done / now flags drive the timeline markers. */
EXORA.milestones = [
  { title: 'Concept and research', text: 'Problem framing and competitor research.', done: true },
  { title: 'Design system', text: 'Team 3 design system v1.0 for the in-headset interface.', done: true },
  { title: 'UI prototype', text: 'Clickable garden journey with simulated scent.', now: true },
  { title: 'Device prototype', text: 'Tabletop Scent Station in development.', now: true },
  { title: 'Final demonstration', text: null }
];
