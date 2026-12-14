/* EXORA — site-wide content.
   Any value set to null is shown on the site as a "TBC" placeholder and
   listed in the Content status panel under the owning team.
   Teams: 1 Hardware · 2 VR · 3 Usability · 4 Marketing */
window.EXORA = window.EXORA || {};

EXORA.site = {
  name: 'EXORA',
  tagline: 'Experience a new dimension of learning.',
  university: 'Hochschule Rhein-Waal',
  nav: [
    { id: 'experience', label: 'Experience', href: 'experience.html' },
    { id: 'library', label: 'Plant library', href: 'library.html' },
    { id: 'technology', label: 'Technology', href: 'technology.html' },
    { id: 'products', label: 'Products', href: 'products.html' },
    { id: 'safety', label: 'Safety', href: 'safety.html' },
    { id: 'research', label: 'Research', href: 'research.html' },
    { id: 'educators', label: 'Educators', href: 'educators.html' },
    { id: 'about', label: 'About', href: 'about.html' }
  ],
  contact: {
    email: null,          // Team 4: public project email
    phone: null,          // optional
    campus: null,         // Team 4: campus (Kleve or Kamp-Lintfort)
    demoDate: null        // final demonstration date and place
  },
  social: [               // set url to a full https:// link once the account exists
    { name: 'Instagram', url: null },
    { name: 'LinkedIn', url: null },
    { name: 'YouTube', url: null }
  ]
};

/* Conflicts between sources. Shown in the Content status panel until resolved.
   Remove an entry once the teams agree. */
EXORA.conflicts = [
  {
    topic: 'Plant set',
    a: 'Team 3 design system: Lavender, Eucalyptus, Lemon, Cinnamon (four stations).',
    b: 'Study B notes: Peppermint, Lavender, Rosemary (three stations).',
    teams: [2, 3]
  },
  {
    topic: 'VR or MR',
    a: 'Project title says "Mixed Reality".',
    b: 'Design system, prototypes and the website brief say "VR".',
    teams: [2]
  }
];
