/* Chart labels: pages can set window.I18N = {English: translation}. */
const T = s => (window.I18N && window.I18N[s]) || s;
/* ══════════════════════════════════════════════════════════
   main.js — The Longevity Brief
   ══════════════════════════════════════════════════════════ */

/* ── NAV MOBILE ──────────────────────────────────────────── */
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open'));
});

/* ── SCROLL REVEAL ───────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── STAT COUNTER ANIMATION ──────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('.hstat-num').forEach(el => {
    const target  = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || 0);
    const prefix   = el.dataset.prefix || '';
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const start    = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const val      = target * eased;
      el.textContent = prefix + (decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString()) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}
window.addEventListener('load', animateCounters);

/* ── TFR CHART ───────────────────────────────────────────── */
const tfrData = [
  { name: 'Taiwan',      val2024: 0.885, color: '#0070C0' },
  { name: 'South Korea', val2024: 0.75, color: '#003087' },
  { name: 'Japan',       val2024: 1.15, color: '#D62828' },
  { name: 'Italy',       val2024: 1.18, color: '#777' },
  { name: 'Spain',       val2024: 1.10, color: '#888' },
  { name: 'Germany',     val2024: 1.36, color: '#666' },
  { name: 'China',       val2024: 1.00, color: '#C0392B' },
  { name: 'USA',         val2024: 1.63, color: '#5D9EBF' },
];
const TFR_MAX = 2.5;
const replacementPct = (2.1 / TFR_MAX * 100).toFixed(1);

function buildTFRChart() {
  const container = document.getElementById('tfrChart');
  if (!container) return;

  tfrData.forEach(d => {
    const pct = (d.val2024 / TFR_MAX * 100).toFixed(1);
    const row = document.createElement('div');
    row.className = 'tfr-country-row';
    row.innerHTML = `
      <div class="tfr-country-name">${T(d.name)}</div>
      <div class="tfr-bar-container">
        <div class="tfr-bar" style="width:0%; background:${d.color}40; border-right:3px solid ${d.color}">
          <span class="tfr-bar-label">${d.val2024}</span>
        </div>
        <div class="tfr-replacement" style="width:${replacementPct}%"></div>
      </div>
      <div class="tfr-val">${d.val2024}</div>
    `;
    container.appendChild(row);
  });

  // Animate bars when visible
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.tfr-bar').forEach((bar, i) => {
        const pct = (tfrData[i].val2024 / TFR_MAX * 100).toFixed(1);
        setTimeout(() => { bar.style.width = pct + '%'; }, i * 80);
      });
      obs.disconnect();
    }
  }, { threshold: 0.2 });
  obs.observe(container);
}

/* ── DEPENDENCY RATIO BARS ───────────────────────────────── */
const depData = [
  { name: 'Japan 2024',       val: 48,  color: '#D62828',  danger: true },
  { name: 'Korea 2030↗',     val: 38,  color: '#003087',  danger: true },
  { name: 'Taiwan 2030↗',    val: 38,  color: '#0070C0',  danger: true },
  { name: 'Germany 2024',     val: 33,  color: '#666',     danger: false },
  { name: 'Japan 2040↗',     val: 62,  color: '#C0392B',  danger: true },
  { name: 'Korea 2040↗',     val: 55,  color: '#8B0000',  danger: true },
  { name: 'USA 2040↗',       val: 40,  color: '#5D9EBF',  danger: false },
];
const DEP_MAX = 70;
const thresholdPct = (40 / DEP_MAX * 100).toFixed(1);

function buildDepBars() {
  const container = document.getElementById('depBars');
  if (!container) return;

  depData.forEach(d => {
    const pct = (d.val / DEP_MAX * 100).toFixed(1);
    const row = document.createElement('div');
    row.className = 'dep-row';
    row.innerHTML = `
      <div class="dep-name">${T(d.name)}</div>
      <div class="dep-bar-wrap">
        <div class="dep-bar" style="width:0%; background:${d.color}50; border-right:3px solid ${d.color}">
          <span class="dep-bar-inner">${d.val}</span>
        </div>
        <div class="dep-threshold" style="left:${thresholdPct}%"></div>
      </div>
      <div class="dep-val">${d.val}</div>
    `;
    container.appendChild(row);
  });

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      container.querySelectorAll('.dep-bar').forEach((bar, i) => {
        const pct = (depData[i].val / DEP_MAX * 100).toFixed(1);
        setTimeout(() => { bar.style.width = pct + '%'; }, i * 100);
      });
      obs.disconnect();
    }
  }, { threshold: 0.2 });
  obs.observe(container);
}

/* ── MARKET BAR CHART ────────────────────────────────────── */
const marketData = [
  {
    year: '2026', total: 2.6,
    segs: [
      { name: 'Companion & Monitor', val: 0.8, color: '#E8A020' },
      { name: 'Physical Assist',     val: 0.2, color: '#F5BC50' },
      { name: 'Smart Home / Ambient',val: 1.2, color: '#D4870A' },
      { name: 'Software & Services', val: 0.4, color: '#B8760A' },
    ]
  },
  {
    year: '2030', total: 16.8,
    segs: [
      { name: 'Companion & Monitor', val: 6.2, color: '#E8A020' },
      { name: 'Physical Assist',     val: 2.8, color: '#F5BC50' },
      { name: 'Smart Home / Ambient',val: 5.5, color: '#D4870A' },
      { name: 'Software & Services', val: 2.3, color: '#B8760A' },
    ]
  },
  {
    year: '2035', total: 41.6,
    segs: [
      { name: 'Companion & Monitor', val: 14.1, color: '#E8A020' },
      { name: 'Physical Assist',     val: 11.3, color: '#F5BC50' },
      { name: 'Smart Home / Ambient',val: 9.4,  color: '#D4870A' },
      { name: 'Software & Services', val: 6.8,  color: '#B8760A' },
    ]
  }
];
const MARKET_MAX = 45;

function buildMarketBars() {
  const container = document.getElementById('marketBars');
  if (!container) return;

  // Legend
  const legend = document.createElement('div');
  legend.style.cssText = 'display:flex;gap:1.5rem;flex-wrap:wrap;margin-bottom:1.5rem';
  marketData[0].segs.forEach(s => {
    legend.innerHTML += `<div style="display:flex;align-items:center;gap:0.4rem;font-size:0.78rem;color:#888">
      <div style="width:10px;height:10px;border-radius:2px;background:${s.color};flex-shrink:0"></div>${T(s.name)}
    </div>`;
  });
  container.appendChild(legend);

  marketData.forEach(yr => {
    const group = document.createElement('div');
    group.className = 'market-group';
    group.innerHTML = `<div class="market-year">${yr.year} — ${T('Total')}: $${yr.total}B</div>`;

    yr.segs.forEach(s => {
      const pct = (s.val / MARKET_MAX * 100).toFixed(1);
      const row = document.createElement('div');
      row.className = 'market-seg-row';
      row.innerHTML = `
        <div class="market-seg-name">${T(s.name)}</div>
        <div class="market-bar-wrap">
          <div class="market-bar-fill" data-pct="${pct}" style="width:0%;background:${s.color}80;border-right:3px solid ${s.color}"></div>
        </div>
        <div class="market-val">$${s.val}B</div>
      `;
      group.appendChild(row);
    });
    container.appendChild(group);
  });

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      container.querySelectorAll('.market-bar-fill').forEach((bar, i) => {
        setTimeout(() => { bar.style.width = bar.dataset.pct + '%'; }, i * 60);
      });
      obs.disconnect();
    }
  }, { threshold: 0.1 });
  obs.observe(container);
}

/* ── INIT ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildTFRChart();
  buildDepBars();
  buildMarketBars();
});

/* ── NAV SCROLL HIGHLIGHT ────────────────────────────────── */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
const scrollSpy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => scrollSpy.observe(s));

// Active link styles (injected)
const style = document.createElement('style');
style.textContent = '.nav-links a.active { color: var(--amber) !important; }';
document.head.appendChild(style);
