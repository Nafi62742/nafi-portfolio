/**
 * Renders the Data Analyst, AWS Cloud Engineer & Applied ML Researcher portfolio.
 * Data source: Supabase (if configured in config.js) or data/portfolio-data.js.
 * Zero external runtime dependencies; charts, scroll animations, and live
 * telemetry canvas run natively in HTML/CSS, SVG, and Canvas 2D.
 */
(function (global) {
  'use strict';

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var THEME_KEY = 'research-portfolio-theme';

  /* ---------- helpers ---------- */

  function esc(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function safeUrl(url) {
    return /^(https?:|mailto:|tel:|\.{0,2}\/)/i.test(String(url || '')) ? esc(url) : '#';
  }

  function parsePeriod(p) {
    if (p === null || p === undefined || p === '') { return null; }
    var parts = String(p).split('-');
    return { y: Number(parts[0]), m: parts[1] ? Number(parts[1]) : null };
  }

  function toDecimal(p) {
    var d = parsePeriod(p);
    return d.y + ((d.m || 1) - 1) / 12;
  }

  function nowDecimal() {
    var n = new Date();
    return n.getFullYear() + n.getMonth() / 12 + (n.getDate() - 1) / 365;
  }

  function fmtPeriod(p) {
    var d = parsePeriod(p);
    if (!d) { return 'Present'; }
    return d.m ? MONTHS[d.m - 1] + ' ' + d.y : String(d.y);
  }

  function monthsBetween(start, end) {
    var s = parsePeriod(start);
    var e = end ? parsePeriod(end) : { y: new Date().getFullYear(), m: new Date().getMonth() + 1 };
    return Math.max(1, (e.y * 12 + (e.m || 12)) - (s.y * 12 + (s.m || 1)) + 1);
  }

  function durationText(months) {
    var y = Math.floor(months / 12);
    var m = months % 12;
    var parts = [];
    if (y) { parts.push(y + (y === 1 ? ' year' : ' years')); }
    if (m) { parts.push(m + (m === 1 ? ' month' : ' months')); }
    return parts.join(' ') || '1 month';
  }

  function chips(items, cls) {
    return (items || []).map(function (t) {
      return '<span class="chip' + (cls ? ' ' + cls : '') + '">' + esc(t) + '</span>';
    }).join('');
  }

  function highlightAuthor(authors, name) {
    var safe = esc(authors);
    var safeName = esc(name);
    return safe.split(safeName).join('<strong class="me">' + safeName + '</strong>');
  }

  function techFrequency(projects) {
    var counts = {};
    (projects || []).forEach(function (p) {
      (p.tech || []).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
    });
    return Object.keys(counts)
      .map(function (k) { return { name: k, count: counts[k] }; })
      .sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
  }

  /* ---------- sections ---------- */

  function buildNav(data) {
    var items = [
      ['abstract', 'Abstract'], ['publications', 'Publications'], ['experience', 'Experience'],
      ['projects', 'Systems'], ['methods', 'Methods'], ['timeline', 'Timeline'], ['contact', 'Contact']
    ];
    return '<header class="topbar">' +
      '<div class="scroll-progress" aria-hidden="true"><span id="scroll-progress-bar"></span></div>' +
      '<div class="wrap topbar__row">' +
      '<a class="topbar__brand" href="#top">' + esc(data.profile.name) + '</a>' +
      '<nav aria-label="Sections" class="topbar__nav">' +
      items.map(function (i) { return '<a href="#' + i[0] + '" data-nav-target="' + i[0] + '">' + i[1] + '</a>'; }).join('') +
      '</nav>' +
      '<div class="topbar__tools">' +
      '<button type="button" class="tool-btn" id="print-btn" title="Print or Save as PDF">PDF</button>' +
      '<button type="button" class="tool-btn" id="theme-toggle" aria-pressed="false" title="Toggle Light / Dark reading mode">Dark</button>' +
      '</div></div></header>';
  }

  function buildHero(data) {
    var p = data.profile;
    return '<section class="hero" id="top">' +
      '<div class="hero__bg-grid" aria-hidden="true"></div>' +
      '<div class="wrap hero__grid">' +
      '<div class="hero__copy" data-reveal style="--reveal-delay:0ms">' +
      '<p class="eyebrow">Data Analyst · AWS Cloud Engineer · Applied ML Researcher</p>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<p class="hero__title">' + esc(p.title) + '</p>' +
      '<p class="hero__headline">' + esc(p.headline) + '</p>' +
      '<p class="hero__status"><span class="dot" aria-hidden="true"></span>' + esc(p.availability) + '</p>' +
      '<div class="hero__actions">' +
      '<a class="btn btn--primary" href="#publications">Explore publications</a>' +
      (p.resumeUrl ? '<a class="btn" href="' + safeUrl(p.resumeUrl) + '" target="_blank" rel="noopener">Download CV (PDF)</a>' : '') +
      '<a class="btn" href="#contact">Research inquiry</a>' +
      '</div></div>' +
      '<aside class="hero__aside" data-reveal style="--reveal-delay:120ms" aria-label="Interactive AWS, Data, and ML Visualizer">' +
      '<div class="viz-card">' +
      '<div class="viz-card__head">' +
      '<span class="viz-card__live"><i class="viz-pulse" aria-hidden="true"></i>Live Lab Monitor</span>' +
      '<div class="viz-tabs" role="tablist" aria-label="Visualization mode">' +
      '<button type="button" role="tab" aria-selected="true" class="viz-tab is-active" data-viz-mode="aws">AWS Pipeline</button>' +
      '<button type="button" role="tab" aria-selected="false" class="viz-tab" data-viz-mode="forecast">Forecast</button>' +
      '<button type="button" role="tab" aria-selected="false" class="viz-tab" data-viz-mode="ml">ML Loss</button>' +
      '</div></div>' +
      '<div class="viz-stage">' +
      '<canvas id="hero-viz" width="460" height="205" aria-label="Interactive visualization of AWS serverless pipeline, time-series forecast, and ML model convergence"></canvas>' +
      '</div>' +
      '<div class="viz-caption" id="viz-caption">Hover a node to inspect Nafi\'s AWS serverless ingestion &amp; CI/CD architecture.</div>' +
      '</div>' +
      '<div class="hero__card">' +
      '<h2 class="card-label">Research &amp; Cloud Focus</h2>' +
      '<ul class="focus-list">' + (data.interests || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
      '</div>' +
      '</aside>' +
      '</div></section>';
  }

  function buildKpis(data) {
    var jobs = data.experience || [];
    var earliest = jobs.length ? jobs.reduce(function (a, e) { return toDecimal(e.start) < toDecimal(a.start) ? e : a; }) : null;
    var months = earliest ? monthsBetween(earliest.start, null) : 0;
    var yrs = Number((months / 12).toFixed(1));
    var edu = (data.education || [])[0];
    var cgpaMatch = edu && /CGPA\s*([\d.]+)/.exec(edu.detail || '');
    var cgpaNum = cgpaMatch ? Number(cgpaMatch[1]) : 3.208;
    var shipped = (data.projects || []).filter(function (p) { return p.org !== 'Personal'; }).length;
    var pubsCount = (data.publications || []).length;
    var creds = data.credentials || [];
    var ielts = creds.find(function (c) { return /ielts/i.test(c.label); });

    var cells = [
      { v: String(pubsCount), target: pubsCount, dec: 0, suffix: '', l: 'Peer-reviewed publications (IEEE / JSTR)' },
      { v: shipped + '+', target: shipped, dec: 0, suffix: '+', l: 'AWS & client systems shipped' },
      { v: yrs.toFixed(1) + ' yrs', target: yrs, dec: 1, suffix: ' yrs', l: 'Industry experience (XORGeek)' },
      { v: cgpaNum.toFixed(3), target: cgpaNum, dec: 3, suffix: '', l: ielts ? 'B.Sc. CGPA · ' + ielts.label + ' ' + ielts.value : 'B.Sc. CGPA (4.00 scale)' }
    ];
    return '<section class="kpis" id="kpis" aria-label="Key figures"><div class="wrap kpis__grid">' +
      cells.map(function (c, idx) {
        return '<div class="kpi" data-reveal style="--reveal-delay:' + (idx * 70) + 'ms">' +
          '<span class="kpi__v" data-count-target="' + c.target + '" data-count-dec="' + c.dec + '" data-count-suffix="' + esc(c.suffix) + '">' + esc(c.v) + '</span>' +
          '<span class="kpi__l">' + esc(c.l) + '</span></div>';
      }).join('') + '</div></section>';
  }

  function sectionHead(num, id, title, lede) {
    return '<header class="sec__head" data-reveal><span class="sec__num">' + num + '</span>' +
      '<div><h2 id="' + id + '-title">' + esc(title) + '</h2>' +
      (lede ? '<p class="sec__lede">' + esc(lede) + '</p>' : '') + '</div></header>';
  }

  function buildAbstract(data) {
    return '<section class="sec" id="abstract" aria-labelledby="abstract-title"><div class="wrap">' +
      sectionHead('01', 'abstract', 'Research Abstract', 'Bridging experimental machine learning research with production AWS cloud data engineering.') +
      '<div class="prose" data-reveal style="--reveal-delay:80ms">' + (data.summary || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '</div></section>';
  }

  function buildMetric(m, idx) {
    if (m.bar) {
      var shown = m.value + (m.suffix || '');
      return '<div class="metric" style="--bar-delay:' + (idx * 120) + 'ms"><div class="metric__top"><span>' + esc(m.label) + '</span><b>' + esc(shown) + '</b></div>' +
        '<div class="metric__track" role="img" aria-label="' + esc(m.label + ': ' + shown) + '"><i style="--v:' + Number(m.value) + '%"></i></div></div>';
    }
    return '<p class="stat"><b>' + esc(m.display) + '</b><span>' + esc(m.label) + '</span></p>';
  }

  function buildPublications(data) {
    var name = data.profile.name;
    var pubs = (data.publications || []).slice().sort(function (a, b) {
      return (a.year - b.year) || ((a.month || 0) - (b.month || 0));
    });
    var items = pubs.map(function (p, i) {
      var pubId = esc(p.id || ('pub-' + i));
      var actions = '<div class="pub__actions">' +
        '<a class="mini-btn" href="' + safeUrl(p.url) + '" target="_blank" rel="noopener">View Paper / DOI ↗</a>' +
        (p.bibtex ? '<button type="button" class="mini-btn" data-copy-bib="' + pubId + '">Copy BibTeX</button>' : '') +
        (p.methodology ? '<button type="button" class="mini-btn" data-toggle-method="' + pubId + '" aria-expanded="false">Methodology ▾</button>' : '') +
        '</div>';
      var methodBlock = p.methodology
        ? '<div class="pub__method" id="method-' + pubId + '" hidden><span>Methodology &amp; Pipeline</span><p>' + esc(p.methodology) + '</p></div>'
        : '';
      return '<article class="pub" data-pub-id="' + pubId + '" data-reveal style="--reveal-delay:' + (i * 90) + 'ms">' +
        '<span class="pub__idx" aria-hidden="true">[' + (i + 1) + ']</span>' +
        '<div class="pub__body">' +
        '<p class="pub__meta"><span>' + esc(p.type) + '</span><span>' + esc(p.year) + '</span>' +
        (p.role ? '<span class="pub__role">' + esc(p.role) + '</span>' : '') + '</p>' +
        '<h3><a href="' + safeUrl(p.url) + '" target="_blank" rel="noopener">' + esc(p.title) + '</a></h3>' +
        '<p class="pub__authors">' + highlightAuthor(p.authors, name) + '</p>' +
        '<p class="pub__venue">' + esc(p.venue) + '</p>' +
        '<p class="pub__finding"><span>Key Finding</span>' + esc(p.finding) + '</p>' +
        methodBlock +
        ((p.metrics || []).length ? '<div class="metrics" data-chart-reveal>' + p.metrics.map(buildMetric).join('') + '</div>' : '') +
        '<div class="chips">' + chips(p.keywords, 'chip--kw') + '</div>' +
        actions +
        '</div></article>';
    }).join('');
    return '<section class="sec sec--tint" id="publications" aria-labelledby="publications-title"><div class="wrap">' +
      sectionHead('02', 'publications', 'Peer-Reviewed Publications', 'Computer vision, biometric deep learning, and time-series forecasting — ordered chronologically with BibTeX export.') +
      '<div class="pubs">' + items + '</div></div></section>';
  }

  function buildExperience(data) {
    var items = (data.experience || []).map(function (e, i) {
      var months = monthsBetween(e.start, e.end);
      return '<article class="job" data-reveal style="--reveal-delay:' + (i * 100) + 'ms">' +
        '<div class="job__when"><span>' + esc(fmtPeriod(e.start)) + ' – ' + esc(fmtPeriod(e.end)) + '</span>' +
        '<em>' + esc(durationText(months)) + '</em></div>' +
        '<div class="job__body"><h3>' + esc(e.role) + ' <span>· ' + esc(e.org) + '</span></h3>' +
        '<p class="job__loc">' + esc(e.location) + '</p>' +
        '<ul>' + (e.bullets || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
        '<div class="chips">' + chips(e.tags) + '</div></div></article>';
    }).join('');
    return '<section class="sec" id="experience" aria-labelledby="experience-title"><div class="wrap">' +
      sectionHead('03', 'experience', 'Industry & AWS Cloud Experience', 'Serverless AWS pipelines, real-time telemetry engines, and data architectures shipped in production.') +
      '<div class="jobs">' + items + '</div></div></section>';
  }

  function buildProjects(data) {
    var projects = data.projects || [];
    var orgs = ['All'];
    projects.forEach(function (p) {
      if (orgs.indexOf(p.org) === -1) { orgs.push(p.org); }
    });
    var filterBar = '<div class="filter-bar" data-reveal role="toolbar" aria-label="Filter projects">' +
      '<div class="filter-bar__group">' +
      orgs.map(function (org, idx) {
        return '<button type="button" class="filter-pill' + (idx === 0 ? ' is-active' : '') + '" data-org-filter="' + esc(org) + '">' + esc(org) + '</button>';
      }).join('') +
      '</div>' +
      '<div class="filter-bar__meta">' +
      '<span id="tech-filter-pill" class="tech-filter-tag" hidden></span>' +
      '<span id="project-count" class="filter-count">Showing ' + projects.length + ' of ' + projects.length + ' systems</span>' +
      '</div></div>';

    var cards = projects.map(function (p, i) {
      var title = p.url
        ? '<a href="' + safeUrl(p.url) + '" target="_blank" rel="noopener">' + esc(p.name) + ' ↗</a>'
        : esc(p.name);
      var techList = (p.tech || []).join('|');
      return '<article class="proj" data-reveal style="--reveal-delay:' + ((i % 3) * 75) + 'ms" data-org="' + esc(p.org) + '" data-tech="' + esc(techList) + '">' +
        '<p class="proj__kind">' + esc(p.kind) + ' · ' + esc(p.org) + '</p>' +
        '<h3>' + title + '</h3>' +
        '<p class="proj__summary">' + esc(p.summary) + '</p>' +
        (p.dataImpact ? '<p class="proj__impact"><span>Data angle:</span> ' + esc(p.dataImpact) + '</p>' : '') +
        '<div class="chips">' + chips(p.tech) + '</div></article>';
    }).join('');
    return '<section class="sec sec--tint" id="projects" aria-labelledby="projects-title"><div class="wrap">' +
      sectionHead('04', 'projects', 'Data Systems & AWS Case Studies', 'Filter by organisation or click any bar in Section 05 to cross-filter matching cloud and data systems.') +
      filterBar +
      '<div class="proj-grid" id="proj-grid">' + cards + '</div></div></section>';
  }

  function buildFrequency(data) {
    var freq = techFrequency(data.projects).slice(0, 10);
    var total = (data.projects || []).length;
    var max = freq.length ? freq[0].count : 1;
    var rows = freq.map(function (f, idx) {
      return '<li style="--bar-delay:' + (idx * 65) + 'ms"><button type="button" class="freq__row" data-tech-filter="' + esc(f.name) + '" title="Filter projects using ' + esc(f.name) + '">' +
        '<span class="freq__name">' + esc(f.name) + '</span>' +
        '<span class="freq__track"><i style="--v:' + Math.round((f.count / max) * 100) + '%"></i></span>' +
        '<span class="freq__n">' + f.count + '/' + total + '</span></button></li>';
    }).join('');
    return '<div class="panel" data-reveal data-chart-reveal style="--reveal-delay:100ms"><h3 class="panel__title">Technology frequency across ' + total + ' projects</h3>' +
      '<p class="panel__note">Derived directly from shipped systems above. Click any bar to filter Section 04.</p>' +
      '<ul class="freq" aria-label="Interactive technology frequency chart">' + rows + '</ul></div>';
  }

  function buildMethods(data) {
    var groups = (data.skills || []).map(function (g, i) {
      return '<div class="skillgroup" data-reveal style="--reveal-delay:' + (i * 70) + 'ms"><h3>' + esc(g.group) + '</h3><div class="chips">' + chips(g.items) + '</div></div>';
    }).join('');
    return '<section class="sec" id="methods" aria-labelledby="methods-title"><div class="wrap">' +
      sectionHead('05', 'methods', 'Methods, AWS Cloud & Analytics Stack', 'Core statistical, ML, BI, and AWS serverless data engineering capabilities.') +
      '<div class="methods"><div class="methods__groups">' + groups + '</div>' + buildFrequency(data) + '</div>' +
      '</div></section>';
  }

  function buildTimeline(data) {
    var edu = data.education || [];
    var jobs = data.experience || [];
    var pubs = data.publications || [];
    var now = nowDecimal();

    var starts = edu.concat(jobs).map(function (x) { return toDecimal(x.start); });
    pubs.forEach(function (p) { starts.push(p.year); });
    var minY = Math.floor(Math.min.apply(null, starts));
    var maxY = Math.ceil(now) + 1;

    var W = 760, L = 96, R = 24, T = 30, rowH = 46;
    var H = T + rowH * 3 + 34;
    var span = W - L - R;
    function x(d) { return L + ((d - minY) / (maxY - minY)) * span; }
    function cy(row) { return T + rowH * row + rowH / 2; }

    var out = ['<svg class="tl" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Timeline of education, industry work and publications">'];

    var labels = ['Education', 'Industry', 'Research'];
    labels.forEach(function (name, i) {
      out.push('<text x="0" y="' + (cy(i) + 4) + '" class="tl__row">' + name + '</text>');
    });

    for (var yr = minY; yr <= maxY; yr++) {
      out.push('<line x1="' + x(yr) + '" y1="' + T + '" x2="' + x(yr) + '" y2="' + (T + rowH * 3) + '" class="tl__grid"/>');
      out.push('<text x="' + x(yr) + '" y="' + (T + rowH * 3 + 18) + '" text-anchor="middle" class="tl__year">' + yr + '</text>');
    }

    var barIdx = 0;
    function bar(row, start, end, cls, label, detail) {
      var x1 = x(start);
      var w = Math.max(6, x(end) - x1);
      var delay = (barIdx++) * 140;
      out.push('<g class="tl__item" tabindex="0" data-tl-detail="' + esc(detail) + '" style="--tl-delay:' + delay + 'ms"><title>' + esc(detail) + '</title>' +
        '<rect x="' + x1 + '" y="' + (cy(row) - 10) + '" width="' + w + '" height="20" rx="4" class="' + cls + '"/>');
      if (w > 90 && label) {
        out.push('<text x="' + (x1 + 8) + '" y="' + (cy(row) + 4) + '" class="tl__bar-label">' + esc(label) + '</text>');
      }
      out.push('</g>');
    }

    edu.forEach(function (e) {
      var end = e.end ? toDecimal(e.end) : now;
      bar(0, toDecimal(e.start), end, 'tl__bar tl__bar--edu', 'B.Sc. CSE · AUST',
        e.degree + ' — ' + e.school + ' (' + fmtPeriod(e.start) + ' – ' + fmtPeriod(e.end) + ')');
    });

    jobs.forEach(function (j) {
      var end = j.end ? toDecimal(j.end) + 1 / 12 : now;
      var cls = j.kind === 'internship' ? 'tl__bar tl__bar--intern' : 'tl__bar tl__bar--work';
      bar(1, toDecimal(j.start), end, cls, j.org + ' (AWS)',
        j.role + ' @ ' + j.org + ' (' + fmtPeriod(j.start) + ' – ' + fmtPeriod(j.end) + ')');
    });

    var byYear = {};
    var dotIdx = 0;
    pubs.forEach(function (p) { (byYear[p.year] = byYear[p.year] || []).push(p); });
    Object.keys(byYear).forEach(function (yearKey) {
      var group = byYear[yearKey];
      group.forEach(function (p, i) {
        var base = p.month ? Number(p.year) + (p.month - 1) / 12 : Number(p.year) + 0.5;
        var offset = group.length > 1 && !p.month ? (i - (group.length - 1) / 2) * 0.24 : 0;
        var px = x(base + offset);
        var detail = p.type + ' (' + p.year + '): ' + p.title;
        var delay = 360 + (dotIdx++) * 130;
        out.push('<g class="tl__item tl__pub-group" tabindex="0" data-tl-detail="' + esc(detail) + '" style="--tl-delay:' + delay + 'ms"><title>' + esc(detail) + '</title>' +
          '<circle cx="' + px + '" cy="' + cy(2) + '" r="11" class="tl__pub-ring"/>' +
          '<circle cx="' + px + '" cy="' + cy(2) + '" r="7" class="tl__pub"/></g>');
      });
      var mid = group.reduce(function (s, p) {
        var base = p.month ? Number(p.year) + (p.month - 1) / 12 : Number(p.year) + 0.5;
        return s + base;
      }, 0) / group.length;
      out.push('<text x="' + x(mid) + '" y="' + (cy(2) - 15) + '" text-anchor="middle" class="tl__pub-label">' + yearKey + (group.length > 1 ? ' ×' + group.length : '') + '</text>');
    });

    out.push('<line x1="' + x(now) + '" y1="' + (T - 8) + '" x2="' + x(now) + '" y2="' + (T + rowH * 3) + '" class="tl__now"/>');
    out.push('<text x="' + x(now) + '" y="' + (T - 12) + '" text-anchor="middle" class="tl__now-label">today</text>');
    out.push('</svg>');

    var readout = '<div class="tl-readout" id="tl-readout">Hover or tap any timeline bar or publication dot to inspect details.</div>';
    var legend = '<ul class="legend"><li><i class="sw sw--edu"></i>Education</li><li><i class="sw sw--work"></i>Full-time (AWS)</li>' +
      '<li><i class="sw sw--intern"></i>Internship</li><li><i class="sw sw--pub"></i>Publication</li></ul>';

    return '<section class="sec sec--tint" id="timeline" aria-labelledby="timeline-title"><div class="wrap">' +
      sectionHead('06', 'timeline', 'Academic & Career Timeline', 'Education, industry cloud engineering, and peer-reviewed publications aligned on a single axis.') +
      '<div class="panel panel--wide" data-reveal data-chart-reveal>' + out.join('') + readout + legend + '</div>' +
      '<div class="two-col">' +
      '<div class="panel" data-reveal style="--reveal-delay:80ms"><h3 class="panel__title">Education &amp; Credentials</h3>' +
      edu.map(function (e) {
        return '<p class="edu"><b>' + esc(e.degree) + '</b><span>' + esc(e.school) + '</span><span>' +
          esc(fmtPeriod(e.start)) + ' – ' + esc(fmtPeriod(e.end)) + '</span><span>' + esc(e.detail) + '</span></p>';
      }).join('') +
      (data.credentials || []).map(function (c) {
        return '<p class="edu"><b>' + esc(c.label) + '</b><span>' + esc(c.value) + '</span></p>';
      }).join('') + '</div>' +
      '<div class="panel" data-reveal style="--reveal-delay:160ms"><h3 class="panel__title">Academic Leadership</h3>' +
      (data.leadership || []).map(function (l) {
        return '<p class="edu"><b>' + esc(l.role) + '</b><span>' + esc(l.org) + '</span><span>' + esc(l.period) + '</span></p>';
      }).join('') + '</div></div>' +
      '</div></section>';
  }

  function buildContact(data, source, hasSupabase) {
    var p = data.profile;
    var links = (p.links || []).map(function (l) {
      return '<a class="btn" href="' + safeUrl(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>';
    }).join('');
    var formHint = hasSupabase
      ? 'Messages are saved directly to your Supabase database (research_inquiries table).'
      : 'Supabase keys are not set in config.js yet — submitting opens a pre-filled email draft.';

    return '<section class="sec" id="contact" aria-labelledby="contact-title"><div class="wrap">' +
      sectionHead('07', 'contact', 'Contact & Research Inquiries', 'Open to PhD / MSc supervision, research collaborations, AWS cloud engineering, and data analyst roles.') +
      '<div class="contact-grid">' +
      '<div class="contact" data-reveal>' +
      '<p><span>Email</span><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a></p>' +
      '<p><span>Phone</span><a href="tel:' + esc(p.phone) + '">' + esc(p.phone) + '</a></p>' +
      '<p><span>Based in</span>' + esc(p.location) + '</p>' +
      '<div class="contact__links">' + links + '</div></div>' +
      '<form class="panel inquiry-form" id="inquiry-form" data-reveal style="--reveal-delay:100ms" novalidate>' +
      '<h3 class="panel__title">Send an inquiry</h3>' +
      '<p class="panel__note">' + esc(formHint) + '</p>' +
      '<div class="form-row">' +
      '<label><span>Name</span><input type="text" name="name" required placeholder="Dr. Jane Smith"></label>' +
      '<label><span>Email</span><input type="email" name="email" required placeholder="name@university.edu"></label>' +
      '</div>' +
      '<div class="form-row">' +
      '<label><span>Lab / Organisation</span><input type="text" name="organization" placeholder="University or Company"></label>' +
      '<label><span>Topic</span><select name="topic">' +
      '<option value="Graduate Research (PhD / MSc)">Graduate Research (PhD / MSc)</option>' +
      '<option value="Data Analyst / AWS Cloud Role">Data Analyst / AWS Cloud Role</option>' +
      '<option value="Research Collaboration">Research Collaboration</option>' +
      '<option value="General Inquiry">General Inquiry</option>' +
      '</select></label>' +
      '</div>' +
      '<label><span>Message</span><textarea name="message" rows="3" required placeholder="Share your lab focus, role details, or collaboration idea..."></textarea></label>' +
      '<div class="form-foot">' +
      '<button type="submit" class="btn btn--primary" id="inquiry-submit">Send inquiry</button>' +
      '<span id="inquiry-status" class="form-status" role="status" aria-live="polite"></span>' +
      '</div></form>' +
      '</div></div></section>' +
      '<footer class="foot"><div class="wrap foot__row"><span>© ' + new Date().getFullYear() + ' ' + esc(p.name) + ' · Data Analyst, AWS Cloud Engineer &amp; ML Researcher</span>' +
      '<span class="foot__src">Data source: ' + esc(source) + '</span></div></footer>';
  }

  function buildHTML(data, source, hasSupabase) {
    return buildNav(data) +
      '<main id="main">' +
      buildHero(data) + buildKpis(data) + buildAbstract(data) + buildPublications(data) +
      buildExperience(data) + buildProjects(data) + buildMethods(data) + buildTimeline(data) +
      buildContact(data, source || 'local file', Boolean(hasSupabase)) +
      '</main>';
  }

  /* ---------- live hero data / AWS / ML canvas ---------- */

  function initHeroViz(root, reducedMotion) {
    var canvas = root.querySelector('#hero-viz');
    if (!canvas || !canvas.getContext) { return; }
    var ctx = canvas.getContext('2d');
    var captionEl = root.querySelector('#viz-caption');
    var mode = 'aws';
    var mouse = { x: -1, y: -1, inside: false };
    var t = 0;
    var rafId = null;
    var W = 460, H = 205;

    var CAPTIONS = {
      aws: 'Hover a node to inspect Nafi\'s AWS serverless ingestion & CI/CD architecture.',
      forecast: 'Move cursor to inspect Hybrid Holt-Winters + LSTM vs. observed SPI signal.',
      ml: 'Training convergence across Face-ete CNN (98.50%) & secondary benchmark (88.29%).'
    };

    var AWS_NODES = [
      { id: 'gh',   label: 'GitHub',    sub: 'Source',    x: 0.10, y: 0.28, desc: 'GitHub Repo -> triggers automated CodeBuild CI/CD pipeline' },
      { id: 'cb',   label: 'CodeBuild', sub: 'CI/CD',     x: 0.34, y: 0.28, desc: 'AWS CodeBuild -> builds & deploys Angular SPAs to S3 + CloudFront' },
      { id: 'cf',   label: 'CloudFront',sub: 'Route53',   x: 0.62, y: 0.28, desc: 'CloudFront + Route53 -> custom client domains & global HTTPS CDN' },
      { id: 'apigw',label: 'API GW',    sub: 'REST',      x: 0.14, y: 0.72, desc: 'Amazon API Gateway -> secure REST endpoints & HttpOnly auth' },
      { id: 'lam',  label: 'Lambda',    sub: 'Python/JS', x: 0.44, y: 0.72, desc: 'AWS Lambda -> serverless business logic & JSON data ingestion' },
      { id: 'ddb',  label: 'DynamoDB',  sub: 'NoSQL',     x: 0.76, y: 0.58, desc: 'Amazon DynamoDB + PostgreSQL -> low-latency operational & bidding stores' },
      { id: 'sqs',  label: 'S3 / SQS',  sub: 'Events',    x: 0.84, y: 0.84, desc: 'Amazon S3 + SQS/SNS -> async event queues & automated PDF reports' }
    ];

    var AWS_EDGES = [
      [0, 1, 0.0], [1, 2, 0.35],
      [3, 4, 0.15], [4, 5, 0.55], [4, 6, 0.78], [2, 5, 0.45]
    ];

    function getColors() {
      var st = global.getComputedStyle(document.documentElement);
      return {
        bg: st.getPropertyValue('--paper').trim() || '#fcfbf8',
        tint: st.getPropertyValue('--tint').trim() || '#eeece4',
        ink: st.getPropertyValue('--ink').trim() || '#161a23',
        muted: st.getPropertyValue('--muted').trim() || '#616d7e',
        line: st.getPropertyValue('--line').trim() || '#d8d4c6',
        accent: st.getPropertyValue('--accent').trim() || '#0b6e6e',
        accent2: st.getPropertyValue('--accent-2').trim() || '#2b9a8f',
        amber: st.getPropertyValue('--amber').trim() || '#a85206',
        isDark: document.documentElement.getAttribute('data-theme') === 'dark'
      };
    }

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      W = Math.max(280, Math.round(rect.width || 460));
      H = 205;
      var dpr = Math.min(2, global.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    function drawGrid(c) {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = c.line;
      ctx.globalAlpha = c.isDark ? 0.35 : 0.45;
      ctx.lineWidth = 1;
      for (var gx = 32; gx < W; gx += 44) {
        ctx.beginPath(); ctx.moveTo(gx, 10); ctx.lineTo(gx, H - 18); ctx.stroke();
      }
      for (var gy = 26; gy < H - 14; gy += 36) {
        ctx.beginPath(); ctx.moveTo(12, gy); ctx.lineTo(W - 12, gy); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function drawAws(c) {
      var hovered = null;
      // Edges + animated packets
      AWS_EDGES.forEach(function (edge, idx) {
        var a = AWS_NODES[edge[0]], b = AWS_NODES[edge[1]];
        var ax = a.x * W, ay = a.y * H, bx = b.x * W, by = b.y * H;
        var mx = (ax + bx) / 2, my = (ay + by) / 2 - (idx % 2 === 0 ? 10 : -10);

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo(mx, my, bx, by);
        ctx.strokeStyle = idx < 2 ? c.amber : c.accent;
        ctx.globalAlpha = 0.38;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.globalAlpha = 1;

        var u = (t * 0.28 + edge[2]) % 1;
        var px = (1 - u) * (1 - u) * ax + 2 * (1 - u) * u * mx + u * u * bx;
        var py = (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * my + u * u * by;

        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = idx < 2 ? c.amber : c.accent;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = idx < 2 ? c.amber : c.accent;
        ctx.globalAlpha = 0.2;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Nodes
      AWS_NODES.forEach(function (n, idx) {
        var nx = n.x * W, ny = n.y * H;
        var dist = mouse.inside ? Math.hypot(mouse.x - nx, mouse.y - ny) : 999;
        var isHot = dist < 34;
        if (isHot) { hovered = n; }

        var rw = 66, rh = 30;
        var rx = nx - rw / 2, ry = ny - rh / 2;
        var accentCol = idx < 3 ? c.amber : c.accent;

        ctx.fillStyle = c.bg;
        ctx.strokeStyle = isHot ? accentCol : c.line;
        ctx.lineWidth = isHot ? 2 : 1.2;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(rx, ry, rw, rh, 6) : ctx.rect(rx, ry, rw, rh);
        ctx.fill();
        ctx.stroke();

        // Status LED
        ctx.beginPath();
        ctx.arc(rx + 8, ry + 9, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = accentCol;
        ctx.fill();

        ctx.fillStyle = c.ink;
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, nx + 2, ny - 1);

        ctx.fillStyle = c.muted;
        ctx.font = '500 8px "JetBrains Mono", monospace';
        ctx.fillText(n.sub, nx, ny + 10);
      });

      if (captionEl) {
        captionEl.textContent = hovered ? hovered.desc : CAPTIONS.aws;
      }
    }

    function drawForecast(c) {
      var padL = 24, padR = 16, padT = 24, padB = 26;
      var gw = W - padL - padR, gh = H - padT - padB;
      var N = 48;
      var obs = [], pred = [];
      for (var i = 0; i <= N; i++) {
        var u = i / N;
        var phase = t * 0.7;
        var base = Math.sin(u * Math.PI * 3.1 + phase * 0.45) * 0.34 + Math.cos(u * Math.PI * 1.4 - phase * 0.2) * 0.16;
        var noise = Math.sin(i * 2.7 + 1.3) * 0.06;
        obs.push(0.5 + base + noise);
        pred.push(0.5 + base * 0.96);
      }

      function px(i) { return padL + (i / N) * gw; }
      function py(v) { return padT + (1 - v) * gh; }

      // Confidence band
      ctx.beginPath();
      for (var i = 0; i <= N; i++) { ctx.lineTo(px(i), py(Math.min(0.96, pred[i] + 0.08))); }
      for (var j = N; j >= 0; j--) { ctx.lineTo(px(j), py(Math.max(0.04, pred[j] - 0.08))); }
      ctx.closePath();
      ctx.fillStyle = c.accent;
      ctx.globalAlpha = c.isDark ? 0.14 : 0.12;
      ctx.fill();
      ctx.globalAlpha = 1;

      // Observed dashed amber
      ctx.beginPath();
      for (var k = 0; k <= N; k++) { k === 0 ? ctx.moveTo(px(k), py(obs[k])) : ctx.lineTo(px(k), py(obs[k])); }
      ctx.strokeStyle = c.amber;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Hybrid Holt-Winters + LSTM solid teal
      ctx.beginPath();
      for (var m = 0; m <= N; m++) { m === 0 ? ctx.moveTo(px(m), py(pred[m])) : ctx.lineTo(px(m), py(pred[m])); }
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Legend
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = c.accent; ctx.fillText('— Hybrid HW+LSTM', padL, 14);
      ctx.fillStyle = c.amber; ctx.fillText('-- Observed SPI', padL + 115, 14);

      // Interactive cursor crosshair
      if (mouse.inside && mouse.x >= padL && mouse.x <= W - padR) {
        var idx = Math.round(((mouse.x - padL) / gw) * N);
        idx = Math.max(0, Math.min(N, idx));
        var cx = px(idx);
        ctx.beginPath(); ctx.moveTo(cx, padT); ctx.lineTo(cx, H - padB);
        ctx.strokeStyle = c.muted; ctx.lineWidth = 1; ctx.setLineDash([2, 2]); ctx.stroke(); ctx.setLineDash([]);

        ctx.beginPath(); ctx.arc(cx, py(pred[idx]), 4, 0, Math.PI * 2);
        ctx.fillStyle = c.accent; ctx.fill();
        ctx.beginPath(); ctx.arc(cx, py(obs[idx]), 3.5, 0, Math.PI * 2);
        ctx.fillStyle = c.amber; ctx.fill();

        var spiPred = ((pred[idx] - 0.5) * 3.4).toFixed(2);
        var spiObs = ((obs[idx] - 0.5) * 3.4).toFixed(2);
        var resid = Math.abs(Number(spiObs) - Number(spiPred)).toFixed(2);
        if (captionEl) {
          captionEl.textContent = 'Window #' + (idx + 1) + ' · Observed SPI: ' + spiObs + ' · Forecast: ' + spiPred + ' · |Δ| ' + resid;
        }
      } else if (captionEl) {
        captionEl.textContent = CAPTIONS.forecast;
      }
    }

    function drawMl(c) {
      var padL = 32, padR = 18, padT = 24, padB = 26;
      var gw = W - padL - padR, gh = H - padT - padB;
      var steps = 44;
      var progress = reducedMotion ? 1 : Math.min(1, ((t * 0.26) % 1.35));
      var maxStep = Math.max(2, Math.floor(progress * steps));

      function fx(i) { return padL + (i / steps) * gw; }
      function fy(pct) { return padT + (1 - pct / 100) * gh; }

      // Reference target line 98.5%
      ctx.beginPath(); ctx.moveTo(padL, fy(98.5)); ctx.lineTo(W - padR, fy(98.5));
      ctx.strokeStyle = c.accent; ctx.globalAlpha = 0.28; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;

      // Curve 1: Face-ete CNN (converges to 98.50%)
      ctx.beginPath();
      for (var i = 0; i <= maxStep; i++) {
        var u = i / steps;
        var acc1 = 42 + (98.5 - 42) * (1 - Math.exp(-5.4 * u));
        i === 0 ? ctx.moveTo(fx(i), fy(acc1)) : ctx.lineTo(fx(i), fy(acc1));
      }
      ctx.strokeStyle = c.accent; ctx.lineWidth = 2.2; ctx.stroke();

      // Curve 2: Secondary benchmark (converges to 88.29%)
      ctx.beginPath();
      for (var j = 0; j <= maxStep; j++) {
        var v = j / steps;
        var acc2 = 38 + (88.29 - 38) * (1 - Math.exp(-4.6 * v));
        j === 0 ? ctx.moveTo(fx(j), fy(acc2)) : ctx.lineTo(fx(j), fy(acc2));
      }
      ctx.strokeStyle = c.amber; ctx.lineWidth = 1.9; ctx.stroke();

      // Active epoch tracer dots
      var uNow = maxStep / steps;
      var cur1 = 42 + (98.5 - 42) * (1 - Math.exp(-5.4 * uNow));
      var cur2 = 38 + (88.29 - 38) * (1 - Math.exp(-4.6 * uNow));

      ctx.beginPath(); ctx.arc(fx(maxStep), fy(cur1), 4, 0, Math.PI * 2); ctx.fillStyle = c.accent; ctx.fill();
      ctx.beginPath(); ctx.arc(fx(maxStep), fy(cur2), 4, 0, Math.PI * 2); ctx.fillStyle = c.amber; ctx.fill();

      // Labels
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = c.accent; ctx.fillText('Face-ete CNN: ' + cur1.toFixed(1) + '%', padL, 14);
      ctx.fillStyle = c.amber; ctx.fillText('Benchmark: ' + cur2.toFixed(1) + '%', padL + 138, 14);

      ctx.fillStyle = c.muted; ctx.textAlign = 'right';
      ctx.fillText('100%', padL - 4, padT + 4);
      ctx.fillText('50%', padL - 4, padT + gh / 2 + 3);
      ctx.textAlign = 'center';
      ctx.fillText('Epoch 1', padL + 16, H - 8);
      ctx.fillText('Epoch 50', W - padR - 20, H - 8);

      if (captionEl) {
        captionEl.textContent = CAPTIONS.ml;
      }
    }

    function drawFrame() {
      var c = getColors();
      drawGrid(c);
      if (mode === 'aws') { drawAws(c); }
      else if (mode === 'forecast') { drawForecast(c); }
      else { drawMl(c); }
    }

    function loop() {
      t += 0.016;
      drawFrame();
      rafId = global.requestAnimationFrame(loop);
    }

    canvas.addEventListener('mousemove', function (ev) {
      var r = canvas.getBoundingClientRect();
      mouse.x = ev.clientX - r.left;
      mouse.y = ev.clientY - r.top;
      mouse.inside = true;
      if (reducedMotion) { drawFrame(); }
    });
    canvas.addEventListener('mouseleave', function () {
      mouse.inside = false;
      if (reducedMotion) { drawFrame(); }
    });

    root.querySelectorAll('[data-viz-mode]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        mode = tab.getAttribute('data-viz-mode');
        t = 0.05;
        root.querySelectorAll('[data-viz-mode]').forEach(function (b) {
          var active = b === tab;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        drawFrame();
      });
    });

    global.addEventListener('resize', resize);
    resize();
    if (!reducedMotion && global.requestAnimationFrame) {
      rafId = global.requestAnimationFrame(loop);
    }
    return function redrawOnTheme() { drawFrame(); };
  }

  /* ---------- scroll animations, KPI count-up & scrollspy ---------- */

  function animateCounter(el) {
    if (el.getAttribute('data-counted') === '1') { return; }
    el.setAttribute('data-counted', '1');
    var target = Number(el.getAttribute('data-count-target'));
    var dec = Number(el.getAttribute('data-count-dec') || 0);
    var suffix = el.getAttribute('data-count-suffix') || '';
    if (isNaN(target)) { return; }

    var start = null;
    var dur = 1100;
    function step(ts) {
      if (!start) { start = ts; }
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var current = target * eased;
      el.textContent = current.toFixed(dec) + suffix;
      if (p < 1) { global.requestAnimationFrame(step); }
      else { el.textContent = target.toFixed(dec) + suffix; }
    }
    global.requestAnimationFrame(step);
  }

  function initScrollChoreography(root, reducedMotion) {
    // 1. Reading progress bar + active nav scrollspy
    var bar = root.querySelector('#scroll-progress-bar');
    var navLinks = Array.prototype.slice.call(root.querySelectorAll('[data-nav-target]'));
    var sections = navLinks.map(function (a) {
      return { link: a, el: document.getElementById(a.getAttribute('data-nav-target')) };
    }).filter(function (s) { return Boolean(s.el); });

    var ticking = false;
    function updateScroll() {
      ticking = false;
      var scrollTop = global.scrollY || document.documentElement.scrollTop || 0;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - global.innerHeight);
      if (bar) {
        bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, scrollTop / maxScroll)).toFixed(4) + ')';
      }
      var marker = scrollTop + Math.min(220, global.innerHeight * 0.35);
      var activeId = null;
      sections.forEach(function (s) {
        if (s.el.offsetTop <= marker) { activeId = s.el.id; }
      });
      navLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('data-nav-target') === activeId);
      });
    }
    global.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        global.requestAnimationFrame(updateScroll);
      }
    }, { passive: true });
    updateScroll();

    // 2. Scroll-triggered reveals, chart fills, timeline draw & KPI counters
    var revealEls = root.querySelectorAll('[data-reveal], [data-chart-reveal]');
    var kpiEls = root.querySelectorAll('[data-count-target]');

    if (reducedMotion || typeof global.IntersectionObserver === 'undefined') {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    document.documentElement.classList.add('has-motion');

    var observer = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    revealEls.forEach(function (el) { observer.observe(el); });

    var kpiSection = root.querySelector('#kpis');
    if (kpiSection && kpiEls.length) {
      var kpiObs = new global.IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { return; }
          kpiEls.forEach(animateCounter);
          kpiObs.disconnect();
        });
      }, { threshold: 0.25 });
      kpiObs.observe(kpiSection);
    }
  }

  /* ---------- interactivity ---------- */

  function applyTheme(theme) {
    var html = document.documentElement;
    if (theme === 'dark') { html.setAttribute('data-theme', 'dark'); }
    else { html.removeAttribute('data-theme'); }
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? 'Light' : 'Dark';
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  }

  function initTheme() {
    var saved = null;
    try { saved = global.localStorage.getItem(THEME_KEY); } catch (_) { /* ignore */ }
    if (!saved && global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches) {
      saved = 'dark';
    }
    applyTheme(saved === 'dark' ? 'dark' : 'light');
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (e) { reject(e); }
    });
  }

  function bindInteractions(root, data, cfg, onThemeChange) {
    var activeOrg = 'All';
    var activeTech = null;

    var themeBtn = root.querySelector('#theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { global.localStorage.setItem(THEME_KEY, next); } catch (_) { /* ignore */ }
        if (onThemeChange) { onThemeChange(); }
      });
    }

    var printBtn = root.querySelector('#print-btn');
    if (printBtn) {
      printBtn.addEventListener('click', function () { global.print(); });
    }

    var pubById = {};
    (data.publications || []).forEach(function (p, i) { pubById[p.id || ('pub-' + i)] = p; });

    root.querySelectorAll('[data-copy-bib]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pub = pubById[btn.getAttribute('data-copy-bib')];
        if (!pub || !pub.bibtex) { return; }
        copyText(pub.bibtex).then(function () {
          var prev = btn.textContent;
          btn.textContent = 'BibTeX Copied ✓';
          btn.classList.add('is-copied');
          setTimeout(function () {
            btn.textContent = prev;
            btn.classList.remove('is-copied');
          }, 1800);
        });
      });
    });

    root.querySelectorAll('[data-toggle-method]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-toggle-method');
        var panel = root.querySelector('#method-' + id);
        if (!panel) { return; }
        var open = panel.hasAttribute('hidden');
        if (open) {
          panel.removeAttribute('hidden');
          btn.setAttribute('aria-expanded', 'true');
          btn.textContent = 'Methodology ▴';
        } else {
          panel.setAttribute('hidden', '');
          btn.setAttribute('aria-expanded', 'false');
          btn.textContent = 'Methodology ▾';
        }
      });
    });

    function updateProjectFilter() {
      var cards = root.querySelectorAll('#proj-grid .proj');
      var shown = 0;
      cards.forEach(function (card) {
        var orgOk = activeOrg === 'All' || card.getAttribute('data-org') === activeOrg;
        var techs = (card.getAttribute('data-tech') || '').split('|');
        var techOk = !activeTech || techs.indexOf(activeTech) !== -1;
        var visible = orgOk && techOk;
        card.hidden = !visible;
        if (visible) {
          shown++;
          card.classList.add('is-visible');
        }
      });

      var countEl = root.querySelector('#project-count');
      if (countEl) {
        countEl.textContent = 'Showing ' + shown + ' of ' + cards.length + ' systems';
      }

      var pill = root.querySelector('#tech-filter-pill');
      if (pill) {
        if (activeTech) {
          pill.hidden = false;
          pill.innerHTML = 'Tech: ' + esc(activeTech) + ' <button type="button" class="clear-tech" aria-label="Clear technology filter">×</button>';
          var clearBtn = pill.querySelector('.clear-tech');
          if (clearBtn) {
            clearBtn.addEventListener('click', function () {
              activeTech = null;
              updateProjectFilter();
            });
          }
        } else {
          pill.hidden = true;
          pill.innerHTML = '';
        }
      }

      root.querySelectorAll('[data-org-filter]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-org-filter') === activeOrg);
      });
      root.querySelectorAll('[data-tech-filter]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-tech-filter') === activeTech);
      });
    }

    root.querySelectorAll('[data-org-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeOrg = btn.getAttribute('data-org-filter');
        updateProjectFilter();
      });
    });

    root.querySelectorAll('[data-tech-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tech = btn.getAttribute('data-tech-filter');
        activeTech = activeTech === tech ? null : tech;
        updateProjectFilter();
        var projSec = document.getElementById('projects');
        if (activeTech && projSec && projSec.scrollIntoView) {
          projSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    var readout = root.querySelector('#tl-readout');
    if (readout) {
      root.querySelectorAll('.tl__item').forEach(function (el) {
        function show() {
          readout.textContent = el.getAttribute('data-tl-detail') || '';
          readout.classList.add('is-active');
        }
        el.addEventListener('mouseenter', show);
        el.addEventListener('focus', show);
        el.addEventListener('click', show);
      });
    }

    var form = root.querySelector('#inquiry-form');
    if (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var status = root.querySelector('#inquiry-status');
        var submitBtn = root.querySelector('#inquiry-submit');
        var fd = new FormData(form);
        var payload = {
          name: String(fd.get('name') || '').trim(),
          email: String(fd.get('email') || '').trim(),
          organization: String(fd.get('organization') || '').trim(),
          topic: String(fd.get('topic') || 'General Inquiry').trim(),
          message: String(fd.get('message') || '').trim()
        };

        if (!payload.name || !payload.email || !payload.message) {
          status.textContent = 'Please fill in your name, email, and message.';
          status.className = 'form-status is-err';
          return;
        }

        if (cfg.supabaseUrl && cfg.supabaseAnonKey) {
          submitBtn.disabled = true;
          status.textContent = 'Saving inquiry to Supabase...';
          status.className = 'form-status';
          submitInquiryToSupabase(cfg, payload)
            .then(function () {
              form.reset();
              status.textContent = 'Inquiry saved. Thank you for reaching out!';
              status.className = 'form-status is-ok';
            })
            .catch(function () {
              status.textContent = 'Could not reach Supabase right now. Try emailing directly.';
              status.className = 'form-status is-err';
            })
            .finally(function () { submitBtn.disabled = false; });
        } else {
          var subject = encodeURIComponent('[' + payload.topic + '] ' + payload.name + (payload.organization ? ' (' + payload.organization + ')' : ''));
          var body = encodeURIComponent('From: ' + payload.name + ' <' + payload.email + '>\nOrganisation: ' + (payload.organization || 'N/A') + '\n\n' + payload.message);
          global.location.href = 'mailto:' + data.profile.email + '?subject=' + subject + '&body=' + body;
          status.textContent = 'Opened your email client with a pre-filled draft.';
          status.className = 'form-status is-ok';
        }
      });
    }
  }

  /* ---------- Supabase REST helpers ---------- */

  function loadFromSupabase(cfg) {
    var base = String(cfg.supabaseUrl).replace(/\/+$/, '');
    var url = base + '/rest/v1/' + encodeURIComponent(cfg.table || 'portfolio_documents') +
      '?id=eq.' + encodeURIComponent(cfg.rowId || 'main') + '&select=data';
    return fetch(url, {
      headers: { apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + cfg.supabaseAnonKey }
    }).then(function (res) {
      if (!res.ok) { throw new Error('Supabase responded with ' + res.status); }
      return res.json();
    }).then(function (rows) {
      if (!rows.length || !rows[0].data) { throw new Error('No row found'); }
      return rows[0].data;
    });
  }

  function submitInquiryToSupabase(cfg, payload) {
    var base = String(cfg.supabaseUrl).replace(/\/+$/, '');
    var url = base + '/rest/v1/' + encodeURIComponent(cfg.inquiriesTable || 'research_inquiries');
    return fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: cfg.supabaseAnonKey,
        Authorization: 'Bearer ' + cfg.supabaseAnonKey,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (!res.ok) { throw new Error('Supabase insert failed: ' + res.status); }
    });
  }

  function loadData() {
    var cfg = global.PORTFOLIO_CONFIG || {};
    if (cfg.supabaseUrl && cfg.supabaseAnonKey) {
      return loadFromSupabase(cfg)
        .then(function (data) { return { data: data, source: 'Supabase', hasSupabase: true }; })
        .catch(function (err) {
          if (global.console) { global.console.warn('Supabase load failed, using local data.', err); }
          return { data: global.PORTFOLIO_DATA, source: 'local file (Supabase unavailable)', hasSupabase: true };
        });
    }
    return Promise.resolve({ data: global.PORTFOLIO_DATA, source: 'local file', hasSupabase: false });
  }

  function init(root) {
    var cfg = global.PORTFOLIO_CONFIG || {};
    var reducedMotion = Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    loadData().then(function (result) {
      if (!result.data) {
        root.textContent = 'No portfolio data found.';
        return;
      }
      root.innerHTML = buildHTML(result.data, result.source, result.hasSupabase);
      document.title = result.data.profile.name + ' · ' + result.data.profile.title;
      initTheme();
      var redrawViz = initHeroViz(root, reducedMotion);
      bindInteractions(root, result.data, cfg, redrawViz);
      initScrollChoreography(root, reducedMotion);
    });
  }

  global.PortfolioApp = { buildHTML: buildHTML, techFrequency: techFrequency };

  if (typeof document !== 'undefined' && document.getElementById) {
    var root = document.getElementById('app');
    if (root) { init(root); }
  }
}(typeof window !== 'undefined' ? window : globalThis));
