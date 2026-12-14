/* EXORA — botanical learning library.
   The plant selection is PROVISIONAL (see EXORA.conflicts in site.js).

   To add a plant: copy one object, give it a unique lowercase id, and fill only
   confirmed information. Leave anything unknown as null; it shows as "TBC".
   Lists (anatomy, facts, objectives) take an array of short strings.
   accent: the station colour from the Team 3 design system.
   status: 'draft' until Team 2 confirms the plant and its content. */
window.EXORA = window.EXORA || {};

EXORA.plants = [
  {
    id: 'lavender',
    name: 'Lavender',
    latin: 'Lavandula angustifolia',   // species to be confirmed by Team 2
    accent: '#B9A5D4',
    status: 'draft',
    focus: 'Flower structure and aromatic oils',   // source: Team 3 design system
    intro: 'Explore the flower spikes and the tiny oil glands that hold its familiar scent.',
    image: null,               // path to a photo, e.g. 'assets/plants/lavender.jpg'
    characteristics: null,
    anatomy: null,             // e.g. ['Flower spike', 'Calyx', 'Oil glands']
    facts: null,
    scent: 'Lavender',
    scentDescription: null,
    objectives: null,
    vrInteraction: null,
    more: null
  },
  {
    id: 'eucalyptus',
    name: 'Eucalyptus',
    latin: 'Eucalyptus globulus',
    accent: '#9BBE9B',
    status: 'draft',
    focus: 'Leaf structure and aromatic compounds',
    intro: 'Leathery leaves dotted with oil glands give it a fresh, cooling smell.',
    image: null,
    characteristics: null,
    anatomy: null,
    facts: null,
    scent: 'Eucalyptus',
    scentDescription: null,
    objectives: null,
    vrInteraction: null,
    more: null
  },
  {
    id: 'lemon',
    name: 'Lemon',
    latin: 'Citrus limon',
    accent: '#F1D56F',
    status: 'draft',
    focus: 'Fruit structure and citrus aroma',
    intro: 'The bright scent lives in small oil sacs in the peel, not in the juice.',
    image: null,
    characteristics: null,
    anatomy: null,
    facts: null,
    scent: 'Lemon',
    scentDescription: null,
    objectives: null,
    vrInteraction: null,
    more: null
  },
  {
    id: 'cinnamon',
    name: 'Cinnamon',
    latin: 'Cinnamomum verum',
    accent: '#B87950',
    status: 'draft',
    focus: 'Bark structure and aromatic compounds',
    intro: 'Its warm spice comes from the inner bark, peeled from young shoots.',
    image: null,
    characteristics: null,
    anatomy: null,
    facts: null,
    scent: 'Cinnamon',
    scentDescription: null,
    objectives: null,
    vrInteraction: null,
    more: null
  }
];

/* Field labels and owners, used by the plant detail page. */
EXORA.plantFields = [
  { key: 'intro', label: 'Introduction', team: 2 },
  { key: 'characteristics', label: 'Botanical characteristics', team: 2 },
  { key: 'anatomy', label: 'Plant anatomy', team: 2 },
  { key: 'facts', label: 'Interesting facts', team: 2 },
  { key: 'scent', label: 'Associated scent', team: 1 },
  { key: 'scentDescription', label: 'Scent description', team: 1 },
  { key: 'objectives', label: 'Learning objectives', team: 3 },
  { key: 'vrInteraction', label: 'Related VR interaction', team: 2 },
  { key: 'more', label: 'Additional learning information', team: 2, wide: true }
];
