/* EXORA — safety and accessibility.
   source 'design' = a requirement in the Team 3 design system v1.0 (how the
   interface must behave). It is a design rule, not a tested safety claim.
   text null = awaiting approved information. Never add certifications or
   statements that a substance is safe without evidence. */
window.EXORA = window.EXORA || {};

EXORA.safety = [
  {
    group: 'Consent and control',
    items: [
      { title: 'Opt-in, never automatic', text: 'A scent is never released when a learner approaches a station. The learner is asked first.', status: 'designed', team: 3 },
      { title: 'Skip at every station', text: 'Skip Scent is visible at every plant station.', status: 'designed', team: 3 },
      { title: 'Stop at any moment', text: 'While a scent is active, Stop Scent stays easy to find.', status: 'designed', team: 3 },
      { title: 'Pause and exit', text: 'Pause and Exit are available throughout the experience.', status: 'designed', team: 3 },
      { title: 'A complete route without scent', text: 'Learners can finish the whole journey without smelling anything.', status: 'designed', team: 3 },
      { title: 'Scent intensity control', text: null, status: 'tbc', team: 1, note: 'Only list this if it is implemented.' }
    ]
  },
  {
    group: 'Scent exposure',
    items: [
      { title: 'Exposure per session', text: null, status: 'tbc', team: 1 },
      { title: 'Fragrance sensitivities', text: null, status: 'tbc', team: 3 },
      { title: 'Allergies and who should skip', text: null, status: 'tbc', team: 3 },
      { title: 'Scent materials used', text: null, status: 'tbc', team: 1 }
    ]
  },
  {
    group: 'Hygiene and maintenance',
    items: [
      { title: 'Device cleaning', text: null, status: 'tbc', team: 1 },
      { title: 'Shared use', text: null, status: 'tbc', team: 1 },
      { title: 'Refilling and storage', text: null, status: 'tbc', team: 1 }
    ]
  },
  {
    group: 'Comfort and accessibility',
    items: [
      { title: 'VR comfort', text: null, status: 'tbc', team: 2 },
      { title: 'Readable interface', text: 'The design system asks for readable text, strong contrast and large targets in the headset.', status: 'designed', team: 3 },
      { title: 'Accessibility', text: null, status: 'tbc', team: 3 },
      { title: 'Safety recommendations', text: null, status: 'tbc', team: 3 }
    ]
  }
];
