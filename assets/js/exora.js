/* EXORA website — shared chrome, components and content rendering.
   Load after the content/*.js files a page needs.

   Authoring shortcuts usable in any page's HTML:
     <figure class="media" data-ph="Title" data-team="2" style="--ratio:4/3"></figure>  image placeholder
     <em data-tbc="What is missing" data-team="1"></em>                                 inline TBC value
     <p data-pend="What is missing" data-team="3"></p>                                   pending text block
   Everything marked this way is listed in the Content status panel (footer button, or add ?review to the URL). */
(function () {
  'use strict';
  var X = window.EXORA = window.EXORA || {};
  var site = X.site || { nav: [], contact: {}, social: [] };
  var page = document.body.getAttribute('data-page') || '';
  var TEAMS = { 1: 'Hardware', 2: 'VR', 3: 'Usability', 4: 'Marketing' };
  var STATUS = {
    prototype: 'Clickable prototype', simulated: 'Simulated in prototype', dev: 'In development',
    concept: 'Concept', designed: 'Design requirement', draft: 'Draft, to be confirmed', tbc: 'To be confirmed'
  };

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function teamWord(t) { return String(t).indexOf(',') > -1 ? 'Teams ' + t : 'Team ' + t; }
  function pend(team, label) { return ' data-pending data-team="' + esc(team) + '" data-label="' + esc(label) + '"'; }
  function status(key, label) { return '<span class="status" data-s="' + esc(key) + '">' + esc(label || STATUS[key] || key) + '</span>'; }
  function tbc(team, label) { return '<em class="tbc"' + pend(team, label) + '>TBC</em>'; }
  function pendingText(team, label, text) {
    return '<span class="pending"' + pend(team, label) + '><b>To be added by ' + teamWord(team) + ':</b> ' + esc(text || label) + '</span>';
  }
  function media(title, team, ratio, dark) {
    return '<figure class="media" style="--ratio:' + (ratio || '16/9') + '"' + pend(team, title) + '><figcaption><b>' + esc(title) + '</b>To be added by ' + teamWord(team) + '</figcaption></figure>';
  }
  function lcFirst(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function list(arr) { return '<ul>' + arr.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>'; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  X.ui = { esc: esc, status: status, tbc: tbc, pendingText: pendingText, media: media };

  /* ---------- header ---------- */
  function header() {
    var slot = $('[data-site-header]');
    if (!slot) return;
    var links = site.nav.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : '') + '>' + esc(n.label) + '</a></li>';
    }).join('');
    slot.outerHTML =
      '<header class="site-header"><div class="bar">' +
      '<a class="logo-link" href="index.html" aria-label="EXORA home"' + (page === 'home' ? ' aria-current="page"' : '') + '><img src="assets/exora-wordmark.svg" width="472" height="158" alt="EXORA"></a>' +
      '<nav class="site-nav" id="site-nav" aria-label="Main"><ul>' + links + '<li class="nav-contact"><a href="contact.html"' + (page === 'contact' ? ' aria-current="page"' : '') + '>Contact and demonstrations</a></li></ul></nav>' +
      '<a class="btn btn-primary btn-sm header-cta" href="contact.html"' + (page === 'contact' ? ' aria-current="page"' : '') + '>Request a demo</a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>' +
      '</div></header>';
    var btn = $('.menu-btn'), nav = $('#site-nav');
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Close' : 'Menu';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.textContent = 'Menu'; btn.focus();
      }
    });
  }

  /* ---------- footer ---------- */
  function footer() {
    var slot = $('[data-site-footer]');
    if (!slot) return;
    var nav = site.nav;
    var col = function (items) {
      return '<ul>' + items.map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + '</a></li>'; }).join('') + '</ul>';
    };
    var c = site.contact || {};
    var social = (site.social || []).map(function (s) {
      return s.url ? '<li><a href="' + esc(s.url) + '" rel="noopener">' + esc(s.name) + '</a></li>'
        : '<li><span' + pend(4, 'Social link: ' + s.name) + '>' + esc(s.name) + ' (link to follow)</span></li>';
    }).join('');
    slot.outerHTML =
      '<footer class="site-footer"><div class="container">' +
      '<div class="top">' +
      '<div class="brand"><a href="index.html" aria-label="EXORA home"><img src="assets/exora-logo.svg" width="660" height="354" alt="EXORA: Experience a new dimension of learning" loading="lazy"></a>' +
      '<p class="small" style="margin-top:16px">A university research and development project at ' + esc(site.university) + '. Devices shown are prototypes and concepts, not products for sale.</p></div>' +
      '<div><h2>Explore</h2>' + col(nav.slice(0, 4)) + '</div>' +
      '<div><h2>Learn more</h2>' + col(nav.slice(4)) + '</div>' +
      '<div><h2>Contact</h2><ul><li><a href="contact.html">Request a demonstration</a></li>' +
      '<li>' + (c.email ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : '<span' + pend(4, 'Project email') + '>Email to follow</span>') + '</li>' +
      social + '</ul></div>' +
      '</div>' +
      '<div class="bottom"><span>EXORA, a ' + esc(site.university) + ' research project, 2026</span>' +
      '<button class="review-toggle" type="button" aria-expanded="false" aria-controls="review-panel">Content status</button></div>' +
      '</div></footer>';
  }

  /* ---------- authoring shortcuts ---------- */
  function shortcuts() {
    $$('[data-ph]').forEach(function (el) {
      var t = el.getAttribute('data-ph'), team = el.getAttribute('data-team') || '?';
      el.setAttribute('data-pending', ''); el.setAttribute('data-label', t);
      if (!el.innerHTML.trim()) el.innerHTML = '<figcaption><b>' + esc(t) + '</b>To be added by ' + teamWord(team) + '</figcaption>';
    });
    $$('[data-tbc]').forEach(function (el) {
      el.classList.add('tbc'); el.setAttribute('data-pending', ''); el.setAttribute('data-label', el.getAttribute('data-tbc'));
      if (!el.textContent.trim()) el.textContent = 'TBC';
    });
    $$('[data-pend]').forEach(function (el) {
      var t = el.getAttribute('data-pend'), team = el.getAttribute('data-team') || '?';
      el.classList.add('pending'); el.setAttribute('data-pending', ''); el.setAttribute('data-label', el.getAttribute('data-label') || t);
      el.innerHTML = '<b>To be added by ' + teamWord(team) + ':</b> ' + esc(t);
    });
  }

  /* ---------- renderers ---------- */
  function plantCard(p) {
    var pic = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">'
      : '<span>Photo to be added</span>';
    return '<article class="plant-card" style="--accent:' + esc(p.accent) + '">' +
      '<div class="swatch"' + (p.image ? '' : pend(2, p.name + ': plant photo')) + '>' + pic + '</div>' +
      '<div class="body"><h3>' + esc(p.name) + '</h3><span class="latin">' + esc(p.latin) + '</span>' +
      '<p class="focus">' + esc(p.focus) + '</p>' +
      '<div class="meta">' + status(p.status === 'draft' ? 'draft' : p.status, p.status === 'draft' ? 'Provisional' : null) + '<span class="view" aria-hidden="true">View plant</span></div></div>' +
      '<a class="cover" href="plant.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(p.name) + ': view plant"></a></article>';
  }

  function fieldValue(v, team, label, text) {
    if (v == null || (Array.isArray(v) && !v.length)) return pendingText(team, label, text);
    if (Array.isArray(v)) return list(v);
    return '<p>' + esc(v) + '</p>';
  }

  function plantDetail(el) {
    var plants = X.plants || [];
    var id = new URLSearchParams(location.search).get('id');
    var i = plants.findIndex(function (p) { return p.id === id; });
    if (i < 0) {
      el.innerHTML = '<section class="section"><div class="container"><h1>Plant not found</h1><p class="lead">There is no plant with this address in the library.</p><div class="actions"><a class="btn btn-primary" href="library.html">Open the plant library</a></div></div></section>';
      return;
    }
    var p = plants[i];
    document.title = p.name + ' – EXORA plant library';
    var prev = plants[(i - 1 + plants.length) % plants.length], next = plants[(i + 1) % plants.length];
    var fields = (X.plantFields || []).map(function (f) {
      var label = p.name + ': ' + lcFirst(f.label);
      var body = fieldValue(p[f.key], f.team, label, lcFirst(f.label));
      if (f.key === 'intro' && p.intro && p.status === 'draft') body += '<span class="draft-mark"' + pend(2, p.name + ': confirm introduction') + '>Draft text, to be confirmed by Team 2</span>';
      return '<section class="field' + (f.wide ? ' wide' : '') + '"><h2>' + esc(f.label) + '</h2>' + body + '</section>';
    }).join('');
    el.innerHTML =
      '<header class="plant-head" style="--accent:' + esc(p.accent) + '"><div class="container split center">' +
      '<div class="a"><div class="accent-bar"></div><p class="small muted" style="margin-bottom:8px"><a class="text-link" href="library.html">Plant library</a></p>' +
      '<h1>' + esc(p.name) + '</h1><span class="latin">' + esc(p.latin) + '</span>' +
      '<p><strong>Learning focus:</strong> ' + esc(p.focus) + '</p>' +
      status(p.status === 'draft' ? 'draft' : p.status, p.status === 'draft' ? 'Provisional plant, to be confirmed' : null) + '</div>' +
      '<div class="b">' + (p.image ? '<figure class="media has-art" style="--ratio:4/3"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" style="width:100%;height:100%;object-fit:cover"></figure>' : media(p.name + ': plant image', 2, '4/3')) + '</div>' +
      '</div></header>' +
      '<section class="section tight"><div class="container"><div class="fields">' + fields + '</div>' +
      '<nav class="pager" aria-label="More plants"><a href="plant.html?id=' + encodeURIComponent(prev.id) + '">Previous: ' + esc(prev.name) + '</a><a href="plant.html?id=' + encodeURIComponent(next.id) + '">Next: ' + esc(next.name) + '</a></nav>' +
      '</div></section>';
  }

  function specCell(product, row, team) {
    var label = row[0], val = row[1];
    team = team || 1;
    if (!val) return tbc(team, product.name + ': ' + label.toLowerCase());
    return esc(val.v) + (val.draft ? '<span class="draft-mark"' + pend(team, product.name + ': confirm ' + label.toLowerCase()) + '>to be confirmed</span>' : '');
  }
  function findProduct(el) { return (X.products || []).find(function (x) { return x.id === el.getAttribute('data-id'); }); }

  function productPricing(el) {
    var p = findProduct(el);
    if (!p || !p.pricing) return;
    el.innerHTML = '<table class="spec"><caption>Pricing and availability</caption><tbody>' + p.pricing.map(function (r) {
      return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + specCell(p, r, 4) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  function productPrice(el) {
    var p = findProduct(el);
    if (!p || !p.pricing) return;
    var get = function (l) { return p.pricing.find(function (r) { return r[0] === l; }); };
    var price = get('Price'), avail = get('Availability');
    el.innerHTML = '<p class="price-line"><span class="price-label">Price</span> ' + specCell(p, price, 4) +
      (avail && avail[1] ? '<span class="price-avail">' + esc(avail[1].v) + '</span>' : '') + '</p>';
  }

  function productSpecs(el) {
    var p = (X.products || []).find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!p) return;
    el.innerHTML = '<table class="spec"><caption>Specifications</caption><tbody>' + p.specs.map(function (r) {
      return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + specCell(p, r) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  function productDescription(el) {
    var p = (X.products || []).find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!p) return;
    var d = p.description;
    el.innerHTML = '<p class="lead">' + esc(p.summary) + '</p>' + (d ? '<p>' + esc(d.v) + (d.draft ? '<span class="draft-mark"' + pend(1, p.name + ': confirm description') + '>to be confirmed by Team 1</span>' : '') + '</p>' : pendingText(1, p.name + ': description', 'product description'));
  }

  function productCompare(el) {
    var ps = X.products || [];
    var labels = [];
    ps.forEach(function (p) { p.specs.forEach(function (r) { if (labels.indexOf(r[0]) < 0) labels.push(r[0]); }); });
    var pricing = el.hasAttribute('data-pricing');
    var head = '<tr><th scope="col">Specification</th>' + ps.map(function (p) { return '<th scope="col">' + esc(p.name) + '</th>'; }).join('') + '</tr>';
    var rows = labels.map(function (l) {
      return '<tr><th scope="row">' + esc(l) + '</th>' + ps.map(function (p) {
        var r = p.specs.find(function (x) { return x[0] === l; });
        return '<td>' + (r ? specCell(p, r) : '<span class="muted">Not a listed field for this concept</span>') + '</td>';
      }).join('') + '</tr>';
    }).join('');
    var priceRows = '';
    if (pricing) {
      var pl = [];
      ps.forEach(function (p) { (p.pricing || []).forEach(function (r) { if (pl.indexOf(r[0]) < 0) pl.push(r[0]); }); });
      priceRows = '<tbody><tr class="group-row"><th scope="colgroup" colspan="' + (ps.length + 1) + '">Pricing and availability</th></tr>' + pl.map(function (l) {
        return '<tr><th scope="row">' + esc(l) + '</th>' + ps.map(function (p) {
          var r = (p.pricing || []).find(function (x) { return x[0] === l; });
          return '<td>' + (r ? specCell(p, r, 4) : tbc(4, p.name + ': ' + l.toLowerCase())) + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody>';
    }
    el.innerHTML = '<div class="table-wrap"><table class="spec compare"><caption class="sr-only">Comparison of the two device concepts</caption><thead>' + head + '</thead><tbody>' +
      (pricing ? '<tr class="group-row"><th scope="colgroup" colspan="' + (ps.length + 1) + '">Specifications</th></tr>' : '') + rows + '</tbody>' + priceRows + '</table></div>';
  }

  function techStatus(el) {
    var rows = (X.techStatus || []).map(function (r) {
      return '<tr><th scope="row">' + esc(r.part) + '</th><td>' + status(r.status) + '</td><td>' + teamWord(r.team) + '</td><td>' +
        (r.note ? esc(r.note) : tbc(r.team, r.part + ': current status')) + '</td></tr>';
    }).join('');
    el.innerHTML = '<div class="table-wrap"><table class="spec"><thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Owner</th><th scope="col">Notes</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function techFields(el) {
    var f = X.techFields || {};
    var defs = [
      ['headset', 'Headset and platform', 2], ['engine', 'Software platform', 2], ['terminology', 'VR or MR terminology', 2],
      ['protocol', 'Signal from software to device', '1, 2'], ['latency', 'Time from activation to scent', 1],
      ['dosing', 'How the amount of scent is controlled', 1], ['clearing', 'How scent is cleared between plants', 1]
    ];
    el.innerHTML = '<table class="spec"><caption>Technical details</caption><tbody>' + defs.map(function (d) {
      return '<tr><th scope="row">' + esc(d[1]) + '</th><td>' + (f[d[0]] ? esc(f[d[0]]) : tbc(d[2], d[1])) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  function safety(el) {
    el.innerHTML = (X.safety || []).map(function (g) {
      var id = g.group.toLowerCase().replace(/[^a-z]+/g, '-');
      return '<section class="safety-group" id="' + id + '"><h2>' + esc(g.group) + '</h2><ul class="plain s-list">' + g.items.map(function (it) {
        return '<li class="s-item"><div class="s-title"><h3>' + esc(it.title) + '</h3>' + status(it.status) + '</div><div>' +
          (it.text ? '<p>' + esc(it.text) + '</p>' + (it.status === 'designed' ? '<p class="small muted">Source: Team 3 design system v1.0. To be verified in testing.</p>' : '')
            : pendingText(it.team, it.title, 'approved guidance on ' + it.title.toLowerCase() + (it.note ? '. ' + it.note : ''))) +
          '</div></li>';
      }).join('') + '</ul></section>';
    }).join('');
  }

  function research(el) {
    var r = X.research || {}, part = el.getAttribute('data-part');
    var out = '';
    if (part === 'objectives') out = fieldValue(r.objectives, 3, 'Research objectives', 'research objectives');
    else if (part === 'questions') out = fieldValue(r.questions, 3, 'Research questions', 'research questions');
    else if (part === 'methodology') out = fieldValue(r.methodology, 3, 'Methodology', 'methodology, including participants, setting and measures');
    else if (part === 'studies') out = (r.studies || []).map(function (s) {
      return '<article class="study"><h3>' + esc(s.title) + '</h3>' + status(s.status) +
        (s.summary ? '<p>' + esc(s.summary) + '</p>' : pendingText(3, s.title + ': summary', 'aim, method and current state of ' + s.title)) +
        (s.note ? '<p class="small muted">' + esc(s.note) + '</p>' : '') + '</article>';
    }).join('');
    else if (part === 'findings') out = (r.findings && r.findings.length ? r.findings.map(function (f) { return '<article class="study"><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p></article>'; }).join('') :
      pendingText(3, 'Evaluation results', 'approved evaluation results. No results are published yet')) +
      '<div class="cols" style="--n:2;margin-top:28px">' + (r.charts || []).map(function (c) {
        return '<figure class="chart-frame"' + pend(c.team, 'Chart: ' + c.title) + ' style="margin:0"><h4>' + esc(c.title) + '</h4><div class="axes" aria-hidden="true"><i style="height:40%"></i><i style="height:65%"></i><i style="height:50%"></i><i style="height:80%"></i></div><figcaption class="small muted">Layout only. Bars are not data. To be added by Team ' + esc(c.team) + '.</figcaption></figure>';
      }).join('') + '</div>';
    else if (part === 'feedback') out = r.feedback && r.feedback.length ? r.feedback.map(function (q) { return '<blockquote class="quote-frame">' + esc(q) + '</blockquote>'; }).join('')
      : '<div class="quote-frame"' + pend(3, 'Approved participant feedback') + '>Approved participant feedback will appear here. Only quotes cleared with participants and the ethics process are published.</div>';
    else if (part === 'documents') out = r.documents && r.documents.length ? '<ul>' + r.documents.map(function (d) { return '<li><a class="text-link" href="' + esc(d.href) + '">' + esc(d.title) + '</a></li>'; }).join('') + '</ul>'
      : pendingText(3, 'Research documentation', 'study protocols, questionnaires and reports cleared for publication');
    else if (part === 'references') out = r.references && r.references.length ? '<ol class="ref-list">' + r.references.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'
      : pendingText(3, 'Publications and references', 'publications and the references behind the research motivation');
    el.innerHTML = out;
  }

  function teams(el) {
    el.innerHTML = (X.teams || []).map(function (t) {
      var people = t.members && t.members.length ? t.members.map(function (m) {
        return '<div class="profile">' + (m.photo ? '<figure class="media has-art" style="--ratio:1/1"><img src="' + esc(m.photo) + '" alt="' + esc(m.name) + '" style="width:100%;height:100%;object-fit:cover"></figure>' : media('Photo: ' + m.name, t.n, '1/1')) +
          '<b>' + esc(m.name) + '</b><span>' + esc(m.role || '') + '</span></div>';
      }).join('') : [1, 2, 3].map(function () {
        return '<div class="profile"><figure class="media" style="--ratio:1/1" aria-hidden="true"></figure><b class="muted">Name to be added</b><span>Role to be added</span></div>';
      }).join('');
      return '<article class="team" id="team-' + t.n + '"><div><span class="num">Team ' + t.n + '</span><h3>' + esc(t.name) + '</h3><p class="small muted" style="margin-top:8px">' + esc(t.scope) + '</p>' +
        (t.members && t.members.length ? '' : '<p' + pend(t.n, 'Team ' + t.n + ' members, roles and photos') + ' class="small" style="margin-top:12px"><span class="team-tag">Members, roles and photos to follow</span></p>') +
        '</div><div class="profiles">' + people + '</div></article>';
    }).join('');
  }

  function milestones(el) {
    el.innerHTML = '<ol class="timeline">' + (X.milestones || []).map(function (m) {
      return '<li' + (m.done ? ' data-done' : '') + (m.now ? ' data-now' : '') + '><h3>' + esc(m.title) + '</h3>' +
        (m.text ? '<p>' + esc(m.text) + '</p>' : '<p><em data-tbc="Final demonstration: date and place" data-team="4"></em></p>') +
        '<p class="small">' + (m.done ? 'Done' : m.now ? 'In progress' : 'Upcoming') + '</p></li>';
    }).join('') + '</ol>';
  }

  function applications(el) {
    el.innerHTML = '<div class="table-wrap"><table class="spec"><thead><tr><th scope="col">Setting</th><th scope="col">How EXORA could be used</th><th scope="col">Device</th><th scope="col">Status</th></tr></thead><tbody>' +
      (X.applications || []).map(function (a) {
        return '<tr><th scope="row">' + esc(a.setting) + '</th><td>' + esc(a.use) + '</td><td>' + esc(a.device) + '</td><td' + pend(4, 'Validate setting: ' + a.setting) + '>' + status(a.status, a.status === 'concept' ? 'Concept' : 'To be validated') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function contactDetails(el) {
    var c = site.contact || {};
    var row = function (label, val, team, key) { return '<div><dt>' + label + '</dt><dd>' + (val || tbc(team, key || label)) + '</dd></div>'; };
    el.innerHTML = '<dl class="details">' +
      row('Email', c.email ? '<a class="text-link" href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : null, 4, 'Project email') +
      row('Phone', c.phone ? esc(c.phone) : null, 4, 'Phone (optional)') +
      row('University', esc(site.university) + (c.campus ? ', ' + esc(c.campus) : ''), 4) +
      (c.campus ? '' : row('Campus', null, 4, 'Campus')) +
      row('Final demonstration', c.demoDate ? esc(c.demoDate) : null, 4, 'Final demonstration: date and place') +
      row('Social media', (site.social || []).filter(function (s) { return s.url; }).map(function (s) { return '<a class="text-link" href="' + esc(s.url) + '">' + esc(s.name) + '</a>'; }).join(', ') || null, 4, 'Social media links') +
      '</dl>';
  }

  var RENDER = {
    'plant-cards': function (el) {
      var n = parseInt(el.getAttribute('data-limit'), 10) || 99;
      el.innerHTML = (X.plants || []).slice(0, n).map(plantCard).join('');
    },
    'plant-detail': plantDetail, 'product-specs': productSpecs, 'product-pricing': productPricing, 'product-price': productPrice, 'product-description': productDescription,
    'product-compare': productCompare, 'tech-status': techStatus, 'tech-fields': techFields, safety: safety,
    research: research, teams: teams, milestones: milestones, applications: applications, 'contact-details': contactDetails
  };
  function render() {
    $$('[data-render]').forEach(function (el) {
      var fn = RENDER[el.getAttribute('data-render')];
      if (fn) fn(el);
    });
  }

  /* ---------- content status panel ---------- */
  function review() {
    var btn = $('.review-toggle');
    var panel = document.createElement('aside');
    panel.className = 'review-panel'; panel.id = 'review-panel'; panel.hidden = true;
    panel.setAttribute('aria-labelledby', 'review-title'); panel.tabIndex = -1;
    document.body.appendChild(panel);
    function build() {
      var items = $$('[data-pending]'), by = {};
      items.forEach(function (e) {
        var t = e.getAttribute('data-team') || '?', l = e.getAttribute('data-label') || e.textContent.trim().slice(0, 80);
        (by[t] = by[t] || {})[l] = ((by[t] || {})[l] || 0) + 1;
      });
      var keys = Object.keys(by).sort();
      var html = '<header><h2 id="review-title">Content status</h2><button class="close" type="button">Close</button></header>' +
        '<p class="muted">' + items.length + ' items on this page need content or confirmation. They are outlined with a dashed line.</p>';
      keys.forEach(function (k) {
        var names = String(k).split(/,\s*/).map(function (n) { return TEAMS[n] ? n + ' ' + TEAMS[n] : n; }).join(' and ');
        html += '<h3>' + (String(k).indexOf(',') > -1 ? 'Teams ' : 'Team ') + esc(names) + '</h3><ul>' + Object.keys(by[k]).map(function (l) { return '<li>' + esc(l) + (by[k][l] > 1 ? ' (' + by[k][l] + ')' : '') + '</li>'; }).join('') + '</ul>';
      });
      if ((X.conflicts || []).length) {
        html += '<h3>Conflicts to resolve</h3>' + X.conflicts.map(function (c) {
          return '<div class="conflict"><b>' + esc(c.topic) + '</b> (' + teamWord(c.teams.join(', ')) + ')<br>' + esc(c.a) + '<br>' + esc(c.b) + '</div>';
        }).join('');
      }
      panel.innerHTML = html;
      $('.close', panel).addEventListener('click', close);
    }
    function open() { build(); panel.hidden = false; document.body.classList.add('review-on'); if (btn) btn.setAttribute('aria-expanded', 'true'); panel.focus(); }
    function close() { panel.hidden = true; document.body.classList.remove('review-on'); if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.focus(); } }
    if (btn) btn.addEventListener('click', function () { panel.hidden ? open() : close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) close(); });
    if (new URLSearchParams(location.search).has('review')) open();
  }

  /* ---------- enquiry form (not connected to a backend) ---------- */
  function forms() {
    $$('form[data-enquiry]').forEach(function (f) {
      var type = new URLSearchParams(location.search).get('type');
      if (type) { var r = f.querySelector('input[name=type][value="' + type + '"]'); if (r) r.checked = true; }
      var msg = $('.form-msg', f);
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = f.elements.name.value.trim(), email = f.elements.email.value.trim(), t = f.querySelector('input[name=type]:checked');
        var missing = [];
        if (!t) missing.push('what your enquiry is about');
        if (!name) missing.push('your name');
        if (!/^\S+@\S+\.\S+$/.test(email)) missing.push('a valid email address');
        msg.className = 'form-msg';
        if (missing.length) {
          msg.classList.add('err');
          msg.textContent = 'Add ' + (missing.length > 1 ? missing.slice(0, -1).join(', ') + ' and ' + missing[missing.length - 1] : missing[0]) + ' to continue.';
          return;
        }
        msg.classList.add('ok');
        msg.textContent = 'Your enquiry was not sent: this form is not connected yet. Nothing has been stored.';
      });
    });
  }

  /* ---------- hero: scent particles condensing into an arc (plays once) ---------- */
  function particles() {
    var svg = $('[data-particles]');
    if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var cx = 300, cy = 300, R = 210;
    var lav = [174, 153, 216], mint = [155, 204, 175], mist = [244, 245, 250];
    function mix(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(',') + ')'; }
    function ramp(x, y) { var t = 0.5 + ((x - cx) - (y - cy)) / (2 * R * 1.414); return Math.max(0, Math.min(1, t)); }
    var dots = [];
    var i, a, r, x, y;
    for (i = 0; i < 230; i++) { // the arc
      var u = i / 229;
      a = (196 + 328 * u + (rnd() - 0.5) * 2) * Math.PI / 180;
      r = R + (rnd() - 0.5) * 22 * rnd();
      x = cx + r * Math.cos(a); y = cy + r * Math.sin(a);
      dots.push({ x: x, y: y, s: 2.6 + rnd() * 4.2 * (0.5 + 0.5 * Math.sin(u * Math.PI)), c: mix(lav, mint, ramp(x, y)), o: 0.95, far: 1 });
    }
    for (i = 0; i < 110; i++) { // the inner cloud
      a = rnd() * Math.PI * 2; r = R * 0.56 * Math.pow(rnd(), 1.4);
      x = cx + r * Math.cos(a); y = cy + r * Math.sin(a);
      dots.push({ x: x, y: y, s: 1.6 + 3.8 * (1 - r / (R * 0.56)), c: mix(lav, mist, rnd() * 0.35), o: 0.55 + 0.45 * (1 - r / (R * 0.56)), far: 0.7 });
    }
    for (i = 0; i < 46; i++) { // particles still diffusing outside
      a = rnd() * Math.PI * 2; r = R * (1.16 + rnd() * 0.32);
      x = cx + r * Math.cos(a); y = cy + r * Math.sin(a);
      dots.push({ x: x, y: y, s: 1.4 + rnd() * 2, c: mix(lav, mint, rnd()), o: 0.35, far: 0.4 });
    }
    var els = dots.map(function (d) {
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', d.x.toFixed(1)); c.setAttribute('cy', d.y.toFixed(1)); c.setAttribute('r', d.s.toFixed(2)); c.setAttribute('fill', d.c);
      if (!reduce) {
        var ang = rnd() * Math.PI * 2, dist = (90 + rnd() * 240) * d.far;
        c.style.transform = 'translate(' + (Math.cos(ang) * dist).toFixed(1) + 'px,' + (Math.sin(ang) * dist).toFixed(1) + 'px)';
        c.style.opacity = '0';
        c.style.transitionDelay = Math.round(rnd() * 900) + 'ms';
      } else { c.style.opacity = d.o; }
      svg.appendChild(c);
      return c;
    });
    if (reduce) return;
    var done = false;
    function settle() {
      if (done) return; done = true;
      els.forEach(function (c, k) { c.style.transform = 'translate(0,0)'; c.style.opacity = dots[k].o; });
      // the entrance lasts up to 900 ms delay + 2.6 s transition; then the ring can react to the cursor
      setTimeout(function () { repel(svg, els, dots); }, 3600);
    }
    function start() {
      svg.getBoundingClientRect(); // commit the start positions before transitioning
      requestAnimationFrame(function () { requestAnimationFrame(settle); });
      setTimeout(settle, 120); // fallback if animation frames are throttled (background tab)
    }
    // When the opening intro is playing (index.html, see intro.js), the ring waits for it
    // to finish so its entrance continues the intro instead of running hidden beneath it.
    if (document.documentElement.classList.contains('intro-pending')) {
      document.addEventListener('exora:intro-done', start, { once: true });
    } else {
      start();
    }
  }

  /* Hero ring: particles near the cursor drift gently away and spring back.
     Mouse / trackpad only (never touch), never with reduced motion. Runs only while
     something is moving, so it costs nothing when the cursor is elsewhere. */
  function repel(svg, els, dots) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (!svg.getScreenCTM) return;
    var RADIUS = 80, PUSH = 16, EASE = 0.1;      // in hero-ring units (the viewBox is 680 wide; the ring radius is 210)
    var off = dots.map(function () { return { x: 0, y: 0 }; });
    var cursor = null, running = false, pt = svg.createSVGPoint();
    els.forEach(function (c) { c.style.transition = 'opacity 2.2s ease'; });   // transform is now driven here

    function frame() {
      var moving = false;
      for (var k = 0; k < dots.length; k++) {
        var d = dots[k], tx = 0, ty = 0;
        if (cursor) {
          var dx = d.x - cursor.x, dy = d.y - cursor.y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < RADIUS && dist > 0.01) {
            var f = 1 - dist / RADIUS, push = PUSH * f * f * (d.far > 0.5 ? 1 : 0.6);
            tx = dx / dist * push; ty = dy / dist * push;
          }
        }
        var o = off[k], nx = o.x + (tx - o.x) * EASE, ny = o.y + (ty - o.y) * EASE;
        if (Math.abs(tx - nx) < 0.05 && Math.abs(ty - ny) < 0.05) { nx = tx; ny = ty; }   // land exactly
        if (nx !== o.x || ny !== o.y) {
          moving = true;
          o.x = nx; o.y = ny;
          els[k].style.transform = 'translate(' + nx.toFixed(2) + 'px,' + ny.toFixed(2) + 'px)';
        }
      }
      running = moving;
      if (moving) requestAnimationFrame(frame);
    }
    function wake() { if (!running) { running = true; requestAnimationFrame(frame); } }

    window.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var m = svg.getScreenCTM();
      if (!m) return;
      pt.x = e.clientX; pt.y = e.clientY;
      var p = pt.matrixTransform(m.inverse());
      var near = p.x > -40 - RADIUS && p.x < 640 + RADIUS && p.y > -40 - RADIUS && p.y < 640 + RADIUS;
      if (!near && !cursor) return;
      cursor = near ? { x: p.x, y: p.y } : null;
      wake();
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', function () { cursor = null; wake(); });
  }

  header();
  footer();
  render();
  shortcuts();
  review();
  forms();
  particles();
})();
