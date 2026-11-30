/* Page templates — shared by the browser (index.html) and the build step (build.mjs).
   Turns config.js into HTML. No DOM access except in mount(). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PortfolioRender = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');   // *accent*  **bold**
  const icon = (n, extra = '') => `<svg class="ic"${extra}><use href="#i-${esc(n)}"/></svg>`;
  const each = (a, fn) => (a || []).map(fn).join('');

  const tplNav = C => {
    const n = C.nav, [pre, rest] = C.site.handle;
    return `<div class="nav-in">
      <a class="brand" href="#home" data-s="text" aria-label="${esc(pre + rest)} — back to top"><span class="b-pre">${esc(pre)}</span>${esc(rest)}</a>
      <nav class="links" id="primary-nav" data-s="text" aria-label="Primary">
        <a href="#home">${esc(n.home)}</a><a href="#about">${esc(n.about)}</a><a href="#work">${esc(n.work)}</a><a href="#journey">${esc(n.journey)}</a><a href="#contact">${esc(n.contact)}</a>
      </nav>
      <div class="nav-right">
        <a class="btn btn-outline" href="#contact" data-s="pop">${esc(n.cta)}</a>
        <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav" data-s="pop">${icon('menu')}</button>
      </div>
    </div>`;
  };

  const tplHero = C => {
    const h = C.hero, p = C.person;
    const where = (p.location || p.status) ? `<p class="where" data-build="block" data-at="1120">
          ${p.location ? `${icon('pin', ' data-s="pop"')}<span data-s="text">Based in ${esc(p.location)}</span>` : ''}
          ${p.location && p.status ? '<i class="sep"></i>' : ''}
          ${p.status ? `<span class="avail"><i class="pulse" data-s="pop"></i><span data-s="text">${esc(p.status)}</span></span>` : ''}
        </p>` : '';
    const POS = ['b-top', 'b-mid', 'b-bot'], AT = [620, 760, 900];
    return `<div class="glow glow-indigo" data-s="pop" aria-hidden="true"></div>
    <div class="wrap hero-in">
      <div class="hero-left">
        <p class="eyebrow fit" data-build="text" data-at="140"><i class="dot"></i>${(h.eyebrow || []).map(esc).join(' <b>•</b> ')}</p>
        <h1 class="name fit" data-build="text" data-at="260">${(p.name || []).map(n => `<span>${esc(n)}</span>`).join('')}</h1>
        <p class="headline fit" data-build="text" data-at="560">${fmt(h.headline)}</p>
        <p class="summary" data-build="text" data-at="720">${fmt(h.summary)}</p>
        <div class="cta-row" data-build="block" data-at="980">
          <a class="btn btn-primary" href="#work" data-s="pop">${esc(h.primaryCta)} ${icon('arrow')}</a>
          <a class="btn btn-glass" href="#contact" data-s="pop">${esc(h.secondaryCta)}</a>
        </div>
        ${where}
        <div class="meta" data-build="block" data-at="1230">${each(h.meta, m => `
          <div class="meta-item"><span class="ico" data-s="pop">${icon(m.icon)}</span><div><small data-s="text">${esc(m.label)}</small><b data-s="text">${esc(m.value)}</b></div></div>`)}
        </div>
      </div>
      <div class="portrait-wrap">
        <div class="portrait" data-build="block" data-at="200">
          <div class="glow glow-crimson" data-s="pop" aria-hidden="true"></div>
          <div class="frame" data-s="pop"><img class="avatar-img" src="${esc(p.avatar)}" alt="${esc(p.avatarAlt)}" width="440" height="550" decoding="async"></div>
        </div>${each((h.badges || []).slice(0, 3), (b, i) => `
        <div class="badge ${POS[i]}" data-build="block" data-at="${AT[i]}">
          <span class="ico" data-s="pop">${icon(b.icon)}</span>
          <div><b data-s="text">${esc(b.title)}</b><small data-s="text">${esc(b.sub)}</small></div>
        </div>`)}
      </div>
    </div>`;
  };

  /* Bars rise from startYear to endYear; the trend line is a smooth curve through their tops. */
  function chartSVG(im) {
    const y0 = +im.startYear || 2020, y1 = +im.endYear || y0 + 6;
    const n = clamp(y1 - y0 + 1, 3, 10);
    const W = 320, base = 140, minH = 24, maxH = 128, pad = 14;
    const bw = Math.min(30, (W - 2 * pad) / n * 0.68), step = (W - 2 * pad - bw) / (n - 1);
    const bars = [], pts = [];
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), h = minH + (maxH - minH) * Math.pow(t, 1.35), x = pad + i * step;
      const op = i === n - 1 ? '' : `;opacity:${(0.26 + 0.74 * Math.pow(t, 1.15)).toFixed(2)}`;
      bars.push(`<rect class="bar" style="--i:${i}${op}" x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="6"/>`);
      pts.push([x + bw / 2, base - h - 14]);
    }
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n - 1; i++) {                       // Catmull-Rom → cubic Bézier
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, f = v => v.toFixed(1);
      d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)}, ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)}, ${f(p2[0])} ${f(p2[1])}`;
    }
    const last = pts[n - 1];
    const labels = pts.map(([cx], i) => `<text x="${cx.toFixed(1)}" y="157">’${String(y0 + i).slice(-2)}</text>`).join('');
    return `<svg class="chart" data-s="chart" viewBox="0 0 320 168" role="img" aria-label="Illustrative chart: testing scope grows from ${y0} to ${y1}"><g>${bars.join('')}</g><path class="trend" pathLength="1" d="${d}"/><circle class="trend-dot" cx="${last[0].toFixed(1)}" cy="${(last[1] + 2).toFixed(1)}" r="4.2"/><g class="axis">${labels}</g></svg>`;
  }

  const tplAbout = C => {
    const a = C.about, im = a.impact || {};
    return `<div class="wrap about-grid">
      <div class="about-left">
        <h2 class="h2 fit" data-build="text">${fmt(a.title)}</h2>
        <div class="story" data-build="block">${each(a.paragraphs, t => `
          <p data-s="text">${fmt(t)}</p>`)}
        </div>
        <div class="pills" data-build="block">${each(a.pills, t => `
          <span class="pill-b" data-s="pop"><i></i>${esc(t)}</span>`)}
        </div>
        <div data-build="block" class="fit">
          <a class="btn btn-primary" href="#${esc(a.button.target)}">${esc(a.button.label)} ${icon('arrow')}</a>
        </div>
      </div>
      <div class="bento">${each(a.stats, s => `
        <article class="card stat" data-build="block">
          <p class="mono-tag" data-s="text">${esc(s.label)}</p>
          <p class="big"><span data-s="count" data-count="${esc(s.value)}" data-suffix="${esc(s.suffix || '')}">${esc(s.value)}${esc(s.suffix || '')}</span>${s.unit ? `<span class="big-unit" data-s="text">${esc(s.unit)}</span>` : ''}</p>
          <p class="cap" data-s="text">${esc(s.caption)}</p>
        </article>`)}${each(a.domains, d => `
        <article class="card mini" data-build="block">
          <span class="ico" data-s="pop">${icon(d.icon)}</span>
          <h3 data-s="text">${esc(d.title)}</h3>
          <p data-s="text">${esc(d.text)}</p>
        </article>`)}
        <article class="card impact" data-build="block">
          <div class="glow glow-metrics" data-s="pop" aria-hidden="true"></div>
          <div class="impact-l">
            <p class="mono-tag" data-s="text">${esc(im.title)}</p>
            ${chartSVG(im)}
            <p class="mono-tag" style="text-transform:none;letter-spacing:.04em;color:var(--dim);font-weight:500;font-size:10px" data-s="text">${esc(im.caption)}</p>
          </div>
          <ul class="impact-r">${each(im.bullets, t => `
            <li data-s="text">${esc(t)}</li>`)}
          </ul>
        </article>
      </div>
    </div>`;
  };

  const tplWork = C => {
    const w = C.work, t = w.toolkit || {}, n = (w.projects || []).length;
    const span = i => (i === n - 1 && i % 2 === 0) ? 'w12' : ((i % 4 === 0 || i % 4 === 3) ? 'w7' : 'w5');   // 7|5 / 5|7 rhythm
    return `<div class="wrap">
      <div class="sec-head" data-build="block">
        <p class="kicker" data-s="text">${esc(w.kicker)}</p>
        <h2 class="h2" data-s="text">${fmt(w.title)}</h2>
        <p class="lead" data-s="text">${fmt(w.lead)}</p>
      </div>
      <div class="proj-grid">${each(w.projects, (p, i) => `
        <article class="card proj ${span(i)}" data-build="block">
          <div class="proj-top" data-s="text"><span class="period">${esc(p.period)}</span><span class="state${p.current ? '' : ' past'}">${p.current ? '● ' : ''}${esc(p.status || (p.current ? 'Current' : 'Delivered'))}</span></div>
          <h3 data-s="text">${esc(p.title)}</h3>
          <p class="proj-meta" data-s="text">${(p.meta || []).map(([k, v]) => `<b>${esc(k)}</b> ${esc(v)}`).join(' · ')}</p>
          <p class="proj-desc" data-s="text">${esc(p.description)}</p>
          <ul class="proj-list">${each(p.highlights, h => `
            <li data-s="text">${esc(h)}</li>`)}
          </ul>
          <div class="chips" data-s="pop">${each(p.tags, c => `<span class="chip">${esc(c)}</span>`)}</div>
        </article>`)}
      </div>
      <div class="sub-head" data-build="block">
        <p class="kicker" data-s="text">${esc(t.kicker)}</p>
        <h2 class="h2" data-s="text">${fmt(t.title)}</h2>
      </div>
      <div class="skills">${each(t.groups, g => `
        <article class="card skill" data-build="block">
          <h3 data-s="text">${esc(g.title)}</h3>
          <div class="chips" data-s="pop">${each(g.chips, c => `<span class="chip">${esc(c)}</span>`)}</div>
        </article>`)}
      </div>
    </div>`;
  };

  /* Testimonials: hidden unless config.testimonials.items has at least one entry */
  const tplVoices = C => {
    const v = C.testimonials || {}, items = v.items || [];
    if (!items.length) return '';
    return `
      <div class="voices">
        <div class="sec-head" data-build="block">
          <p class="kicker" data-s="text">${esc(v.kicker)}</p>
          <h2 class="h2" data-s="text">${fmt(v.title)}</h2>
        </div>${each(items, t => `
        <figure class="card quote" data-build="block">
          <blockquote>${each(t.quote, para => `
            <p data-s="text">${esc(para)}</p>`)}
          </blockquote>
          <figcaption>
            <span class="q-who"><b data-s="text">${esc(t.name)}</b><span data-s="text">${esc(t.role)}</span></span>${t.source ? (t.source.url
              ? `
            <a class="q-src" href="${esc(t.source.url)}" target="_blank" rel="noopener" data-s="pop">${esc(t.source.label)} ${icon('external')}</a>`
              : `
            <span class="q-src" data-s="text">${esc(t.source.label)}</span>`) : ''}
          </figcaption>
        </figure>`)}
      </div>`;
  };

  const tplJourney = C => {
    const j = C.journey, emp = j.employers || {}, cert = j.certifications || {};
    return `<div class="wrap">
      <div class="sec-head" data-build="block">
        <p class="kicker" data-s="text">${esc(j.kicker)}</p>
        <h2 class="h2" data-s="text">${fmt(j.title)}</h2>
      </div>
      <div class="journey-grid">
        <div class="tl">${each(j.timeline, t => `
          <article class="card tl-item${t.hollow ? ' hollow' : ''}" data-build="block">
            <span class="tl-dot" data-s="pop"></span>
            <p class="period" data-s="text">${esc(t.period)}</p>
            <h3 data-s="text">${esc(t.title)}</h3>
            <p class="tl-role" data-s="text">${esc(t.role)}</p>${t.text ? `
            <p class="d" data-s="text">${esc(t.text)}</p>` : ''}
          </article>`)}
        </div>
        <div class="side-stack">${(emp.items || []).length ? `
          <article class="card side-card" data-build="block">
            <span class="ico" data-s="pop">${icon('briefcase')}</span>
            <h3 data-s="text">${esc(emp.title)}</h3>${each(emp.items, e => `
            <div class="emp" data-s="text"><b>${esc(e.company)}</b><span>${esc(e.role)}</span><span class="mono">${esc(e.period)}</span></div>`)}
          </article>` : ''}${(cert.items || []).length ? `
          <article class="card side-card" data-build="block">
            <span class="ico" data-s="pop">${icon('award')}</span>
            <h3 data-s="text">${esc(cert.title)}</h3>${each(cert.items, c => `
            <div class="emp" data-s="text"><b>${esc(c.title)}</b><span>${esc(c.issuer)}</span></div>`)}
          </article>` : ''}
        </div>
      </div>${tplVoices(C)}
    </div>`;
  };

  const tplContact = C => {
    const c = C.contact, p = C.person;
    const mail = `mailto:${esc(p.email)}`;
    return `<div class="wrap contact-grid">
      <div class="card contact-main" data-build="block">
        <div class="glow" data-s="pop" aria-hidden="true"></div>
        <p class="kicker" data-s="text">${esc(c.kicker)}</p>
        <h2 class="h2" data-s="text">${fmt(c.title)}</h2>
        <p class="lead" data-s="text">${fmt(c.lead)}</p>
        <div class="btn-row" data-s="pop">
          <a class="btn btn-primary" href="${mail}">${esc(c.emailLabel)} ${icon('mail')}</a>
          <button class="btn btn-glass" type="button" data-copy="${esc(p.email)}">${icon('copy')}<span class="lbl">${esc(c.copyLabel)}</span></button>${p.resume ? `
          <a class="btn btn-glass" href="${esc(p.resume)}" download>${esc(c.resumeLabel)} ${icon('download')}</a>` : ''}${each(p.links, l => `
          <a class="btn btn-glass" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ${icon('external')}</a>`)}
        </div>
      </div>
      <div class="card contact-side" data-build="block">
        <dl>
          <div data-s="text"><dt>Email</dt><dd><a href="${mail}">${esc(p.email)}</a></dd></div>${p.location ? `
          <div data-s="text"><dt>Location</dt><dd>${esc(p.location)}</dd></div>` : ''}${p.status ? `
          <div data-s="text"><dt>Availability</dt><dd class="avail"><i class="pulse"></i>${esc(p.status)}</dd></div>` : ''}${each(c.details, d => `
          <div data-s="text"><dt>${esc(d.label)}</dt><dd>${esc(d.value)}</dd></div>`)}${each(p.links, l => `
          <div data-s="text"><dt>${esc(l.label)}</dt><dd><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(String(l.url).replace(/^https?:\/\/(www\.)?/, ''))}</a></dd></div>`)}
        </dl>
      </div>
    </div>`;
  };

  const tplFoot = C => `<div class="wrap"><div class="foot-in" data-build="text">
        <span>${esc(C.footer.left)}</span>
        <span><b>${esc(C.site.handle[0])}</b>${esc(C.site.handle[1])} · ${esc(C.footer.right)}</span>
      </div></div>`;

  /* HTML for every region of the page */
  function sections(C) {
    return {
      nav: tplNav(C), home: tplHero(C), about: tplAbout(C), work: tplWork(C),
      journey: tplJourney(C), contact: tplContact(C), foot: tplFoot(C),
    };
  }

  /* Tiny deterministic fingerprint of the config. The build step stamps it on <html>; if it matches
     in the browser, the pre-built markup is already correct and is not rebuilt. */
  function hash(C) {
    const s = JSON.stringify(C);
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  /* Browser: fill the page skeleton from the config */
  function mount(C, doc) {
    doc = doc || document;
    const S = sections(C), q = s => doc.querySelector(s);
    q('header.nav').innerHTML = S.nav;
    q('#home').innerHTML = S.home;
    q('#about').innerHTML = S.about;
    q('#work').innerHTML = S.work;
    q('#journey').innerHTML = S.journey;
    q('#contact').innerHTML = S.contact;
    q('footer.foot').innerHTML = S.foot;
    doc.title = C.site.title;
    const d = q('meta[name="description"]'); if (d) d.setAttribute('content', C.site.description);
  }

  return { esc, fmt, sections, hash, mount };
});
