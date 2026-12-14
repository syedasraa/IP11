/* EXORA — product concepts. Specs owner: Team 1 (Hardware). Pricing owner: Team 4 (Marketing).
   Every spec value is { v: value, draft: true|false } or null.
   null shows "TBC". draft:true shows the value with a "to be confirmed" mark.
   Never enter a number until Team 1 has confirmed it. */
window.EXORA = window.EXORA || {};

EXORA.products = [
  {
    id: 'tabletop',
    name: 'Tabletop Scent Station',
    status: 'dev',      // prototype in development
    pricing: [          // owner: Team 4. Enter a price only once it is approved.
      ['Price', null],                    // format: { v: 'EUR <amount> (excl. VAT)', draft: true }
      ['Pricing model', null],            // e.g. purchase, licence, loan, pilot programme
      ['What\'s included', null],         // e.g. device, starter scents, software licence
      ['Running costs', null],            // e.g. scent refills, maintenance
      ['Availability', { v: 'Not available to buy yet', draft: false }]
    ],
    summary: 'A compact shared unit that sits beside the learner during the immersive experience.',
    description: { v: 'Scent is filled from the top and carried out through a louvred front vent, aimed toward the person at the station. Based on Team 1\'s CAD render.', draft: true },
    image: null,        // product photo
    render: null,       // clean CAD render (CAD handles hidden)
    specs: [
      ['Dimensions', null],
      ['Weight', null],
      ['Materials', null],
      ['Power source', null],
      ['Connectivity', null],
      ['Scent channels', null],
      ['Scent storage', { v: 'Top-fill reservoir (as shown in the CAD render)', draft: true }],
      ['Scent release mechanism', null],
      ['Maintenance', null],
      ['Compatibility', { v: 'EXORA virtual garden (intended)', draft: true }],
      ['Development status', { v: 'Prototype in development', draft: false }]
    ]
  },
  {
    id: 'wearable',
    name: 'Wearable Scent Module',
    status: 'concept',
    pricing: [          // owner: Team 4. Enter a price only once it is approved.
      ['Price', null],                    // format: { v: 'EUR <amount> (excl. VAT)', draft: true }
      ['Pricing model', null],            // e.g. purchase, licence, loan, pilot programme
      ['What\'s included', null],         // e.g. device, starter scents, software licence
      ['Running costs', null],            // e.g. scent refills, maintenance
      ['Availability', { v: 'Not available to buy yet', draft: false }]
    ],
    summary: 'A personal scent-delivery concept worn by one learner.',
    description: { v: 'Worn close to the nose, so a smaller amount of scent could reach one learner without filling the room.', draft: true },
    image: null,
    render: null,
    specs: [
      ['Dimensions', null],
      ['Weight', null],
      ['Materials', null],
      ['Power source', null],
      ['Connectivity', null],
      ['Scent mechanism', null],
      ['Wearability and comfort', null],
      ['Maintenance', null],
      ['Compatibility', { v: 'EXORA virtual garden (intended)', draft: true }],
      ['Development status', { v: 'Concept', draft: false }]
    ]
  }
];
