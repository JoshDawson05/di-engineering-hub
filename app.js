'use strict';

/* ==================== Helpers ==================== */
const $ = id => document.getElementById(id);
const num = id => { const v = parseFloat($(id).value); return Number.isFinite(v) ? v : NaN; };
const fmt = (n, dp = 2) => {
  const s = n.toFixed(dp);
  return Number(s) === 0 ? s.replace('-', '') : s;            // no "-0.000"
};
const trim = (n, dp = 3) => String(Number(n.toFixed(dp)));    // drops trailing zeros
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rad = d => d * Math.PI / 180;
const deg = r => r * 180 / Math.PI;
const positive = (...v) => v.every(n => n > 0);
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const dms = d => {
  const s = Math.round(d * 3600);
  return `${Math.floor(s / 3600)}° ${Math.floor(s % 3600 / 60)}′ ${s % 60}″`;
};

const options = (id, list) => {
  $(id).innerHTML = list.map(([v, label]) => `<option value="${esc(v)}">${esc(label)}</option>`).join('');
};

// First column is the row header. Cells may be values or {v, c} where c is a class name.
const table = (heads, rows, isOn = () => false) =>
  `<table><thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${
    rows.map((r, i) => `<tr${isOn(r, i) ? ' class="on"' : ''}>${r.map((c, j) =>
      j === 0 ? `<th scope="row">${c}</th>` : `<td${c.c ? ` class="${c.c}"` : ''}>${c.v ?? c}</td>`).join('')}</tr>`).join('')
  }</tbody></table>`;
const hot = v => ({ v, c: 'hot' });
const text = v => ({ v, c: 'text' });

// rows: [label, value, isKeyResult]
const results = (rows, warn) =>
  `<dl>${rows.map(([k, v, key]) => `<div${key ? ' class="key"' : ''}><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${
    warn ? `<p class="warn">${warn}</p>` : ''}`;
const message = m => `<p class="msg">${m}</p>`;

// Re-run fn whenever any control inside the section changes, and once now.
const live = (section, fn) => { $(section).addEventListener('input', fn); fn(); };

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, v) { try { localStorage.setItem(key, v); return true; } catch { return false; } }
};

/* ==================== Navigation: #tab/tool ==================== */
const tabs = [...document.querySelectorAll('.tab')];
const lastTool = {};

for (const tab of tabs) {
  const tools = [...tab.querySelectorAll('.tool')];
  lastTool[tab.id] = tools[0].id;
  if (tools.length < 2) continue;
  const nav = document.createElement('nav');
  nav.className = 'subnav';
  nav.setAttribute('aria-label', 'Tools');
  nav.innerHTML = tools.map(t => `<a href="#${tab.id}/${t.id}">${esc(t.dataset.short)}</a>`).join('');
  tab.prepend(nav);
}

function route() {
  const [t, s] = (location.hash || store.get('di-hub-last') || '').slice(1).split('/');
  const tab = tabs.find(x => x.id === t) || tabs[0];
  if (s && tab.querySelector(`.tool[id="${CSS.escape(s)}"]`)) lastTool[tab.id] = s;
  const tool = lastTool[tab.id];

  for (const x of tabs) x.hidden = x !== tab;
  for (const x of tab.querySelectorAll('.tool')) x.hidden = x.id !== tool;
  const mark = (a, on) => on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  for (const a of $('nav').children) mark(a, a.hash === `#${tab.id}`);
  for (const a of tab.querySelectorAll('.subnav a')) {
    const on = a.hash === `#${tab.id}/${tool}`;
    mark(a, on);
    if (on) a.parentNode.scrollLeft = a.offsetLeft - (a.parentNode.clientWidth - a.offsetWidth) / 2;
  }
  store.set('di-hub-last', `#${tab.id}/${tool}`);
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

/* ==================== 1. Machining ==================== */
live('tapping', () => {
  const norm = s => s.toLowerCase().replace(/×/g, 'x').replace(/\s+/g, '');
  const q = norm($('th-q').value), type = $('th-type').value;
  const rows = DATA.threads
    .filter(([name, kind, , pitch, drill]) =>
      (!type || kind === type) && (!q || [name, pitch, drill].some(v => norm(String(v)).includes(q))))
    .map(([name, kind, d, pitch, drill]) => {
      // Double thread depth: 1.299P for 60° metric, 1.281P for 55° Whitworth form
      const depth = (kind === 'bsp' ? 1.2807 : 1.299) * pitch;
      return [name, pitch, hot(drill), `${Math.round((d - drill) / depth * 100)}%`, ...DATA.clearance[d]];
    });
  $('th-table').innerHTML = rows.length
    ? table(['Thread', 'Pitch', 'Tapping drill', 'Thread %', 'Close', 'Medium', 'Free'], rows)
    : '<p class="msg" style="padding:16px">No thread matches. Try a size such as M8 or 1/4.</p>';
});

options('hd-type', Object.entries(DATA.heads).map(([k, h]) => [k, h.label]));
live('heads', () => {
  const h = DATA.heads[$('hd-type').value];
  $('hd-table').innerHTML = table(
    ['Size', 'Head Ø', 'Head height', 'Hex key', `${h.recess} Ø`, `${h.recess} depth`, 'Clearance'],
    h.rows.map(r => r.map((v, i) => i === 4 || i === 5 ? hot(v) : v)));
  $('hd-note').textContent = h.note +
    (h.rows.some(r => r[0].endsWith('*')) ? ' * Size outside the standard: check the supplier\'s drawing.' : '');
});

options('rp-mat', Object.entries(DATA.cutting).map(([k, m]) => [k, m.name]));
live('rpm', () => {
  const m = DATA.cutting[$('rp-mat').value], op = $('rp-op').value;
  $('rp-dlabel').textContent = op === 'turn' ? 'Work diameter (mm)' : 'Tool diameter (mm)';
  $('rp-zwrap').hidden = op !== 'mill';
  const d = num('rp-d'), max = num('rp-max'), z = num('rp-z'), out = $('rp-out');
  if (!positive(d) || (op === 'mill' && !positive(z))) {
    out.innerHTML = message(`Enter a diameter${op === 'mill' ? ' and flute count' : ''} above zero.`);
    return;
  }
  const target = m[$('rp-tool').value][op];
  const ideal = target * 1000 / (Math.PI * d);
  const capped = max > 0 && ideal > max;
  const rpm = Math.round(capped ? max : ideal);
  const rows = [
    ['Spindle speed', `${rpm} rpm`, true],
    ['Cutting speed Vc', `${fmt(rpm * Math.PI * d / 1000, 1)} m/min`]
  ];
  if (op === 'turn') {
    m.turn.forEach((f, i) => rows.push([i ? 'Finishing feed' : 'Roughing feed', `${f} mm/rev<br>${fmt(f * rpm, 0)} mm/min`]));
  } else if (op === 'drill') {
    const f = clamp(d * m.drill, 0.02, 0.4);
    rows.push(['Feed per rev', `${fmt(f, 3)} mm`], ['Feed rate', `${fmt(f * rpm, 0)} mm/min`]);
  } else {
    const f = clamp(d * m.mill, 0.01, 0.15);
    rows.push(['Feed per tooth', `${fmt(f, 3)} mm`], ['Table feed', `${fmt(f * z * rpm, 0)} mm/min`]);
  }
  out.innerHTML = results(rows, capped
    ? `Limited by the machine. Ideal is ${Math.round(ideal)} rpm at ${target} m/min.` : '') + `<p class="note">${m.note}</p>`;
});

live('finish', () => {
  const r = num('sf-r'), f = num('sf-f');
  if (!positive(r, f)) { $('sf-out').innerHTML = message('Enter a nose radius and feed above zero.'); return; }
  const rz = f * f / (8 * r) * 1000;
  const ra = f * f / (18 * Math.sqrt(3) * r) * 1000;
  $('sf-out').innerHTML = results([
    ['Theoretical Ra', `${fmt(ra)} µm`, true],
    ['Theoretical Rz', `${fmt(rz)} µm`],
    ['Ra in microinches', `${fmt(ra * 39.37, 1)} µin`],
    ['Max feed for Ra 1.6', `${fmt(Math.sqrt(1.6 / 1000 * 18 * Math.sqrt(3) * r), 3)} mm/rev`],
    ['Max feed for Ra 0.8', `${fmt(Math.sqrt(0.8 / 1000 * 18 * Math.sqrt(3) * r), 3)} mm/rev`]
  ], f > r ? 'Feed is too coarse for this nose radius, so the formula no longer holds.' : '');
});

const fitName = ([h, s, g]) => `H${h}/${s}${g}`;
options('ft-fit', DATA.iso.fits.map((f, i) => [i, fitName(f)]));
$('ft-fit').value = DATA.iso.fits.findIndex(f => fitName(f) === 'H7/g6');
live('fits', () => {
  const { bands, it, upper, lower, fits } = DATA.iso;
  const d = num('ft-d'), b = bands.findIndex(x => d <= x);
  if (!(d > 0) || b < 0) {
    $('ft-out').innerHTML = message('Enter a nominal size above 0 and up to 120 mm.');
    $('ft-table').innerHTML = '';
    return;
  }
  const all = fits.map(f => {
    const [h, s, g, use] = f;
    const hole = it[h][b], tol = it[g][b];
    const es = s in upper ? upper[s][b] : lower[s][b] + tol, ei = es - tol;
    const min = -es, max = hole - ei; // clearance in µm; negative = interference
    return { name: fitName(f), h, s, g, use, hole, es, ei, min, max,
      kind: min >= 0 ? 'Clearance' : max <= 0 ? 'Interference' : 'Transition' };
  });
  const sign = n => n > 0 ? `+${n}` : `${n}`;
  const gap = n => n < 0 ? `${-n} µm interference` : `${n} µm clearance`;
  const at = um => fmt(d + um / 1000, 3);
  const i = Number($('ft-fit').value), f = all[i];
  $('ft-out').innerHTML = results([
    [`Hole H${f.h}`, `${at(0)} to ${at(f.hole)}`, true],
    [`Shaft ${f.s}${f.g}`, `${at(f.ei)} to ${at(f.es)}`, true],
    ['Fit type', f.kind], ['Loosest', gap(f.max)], ['Tightest', gap(f.min)]
  ]) + `<p class="note">${f.use}</p>`;
  $('ft-table').innerHTML = table(
    ['Fit', 'Hole (µm)', 'Shaft (µm)', 'Type', 'Typical use'],
    all.map(x => [x.name, `0 / +${x.hole}`, `${sign(x.ei)} / ${sign(x.es)}`, x.kind, text(x.use)]),
    (r, j) => j === i);
});

/* ==================== 2. CAD & solvers ==================== */
// Takes NaN for unknowns. Returns {a, o, j, h} (degrees, mm) or an error string.
function solveTriangle(a, o, j, h) {
  const has = [a, o, j, h].map(n => !Number.isNaN(n));
  const count = has.filter(Boolean).length;
  if (count < 2) return 'Enter two values to solve the triangle.';
  if (count > 2) return 'Too many values. Clear one so that only two are filled in.';
  if ([a, o, j, h].some(n => n <= 0)) return 'Values must be above zero.';
  if (has[0]) {
    if (a >= 90) return 'Angle A must be less than 90°.';
    const r = rad(a);
    if (has[1]) { h = o / Math.sin(r); j = o / Math.tan(r); }
    else if (has[2]) { h = j / Math.cos(r); o = j * Math.tan(r); }
    else { o = h * Math.sin(r); j = h * Math.cos(r); }
  } else {
    if (has[3] && h <= (has[1] ? o : j)) return 'The hypotenuse must be the longest side.';
    if (!has[3]) h = Math.hypot(o, j);
    else if (has[1]) j = Math.sqrt(h * h - o * o);
    else o = Math.sqrt(h * h - j * j);
    a = deg(Math.atan2(o, j));
  }
  return { a, o, j, h };
}
const triangle = () => {
  const t = solveTriangle(num('tr-a'), num('tr-o'), num('tr-j'), num('tr-h'));
  if (typeof t === 'string') { $('tr-out').innerHTML = message(t); return; }
  const slope = t.o / t.j;
  $('tr-out').innerHTML = results([
    ['Angle A', `${fmt(t.a, 4)}°`, true],
    ['Angle A (DMS)', dms(t.a)], ['Angle B', `${fmt(90 - t.a, 4)}°`],
    ['Opposite', `${fmt(t.o, 3)} mm`], ['Adjacent', `${fmt(t.j, 3)} mm`], ['Hypotenuse', `${fmt(t.h, 3)} mm`],
    ['Taper per metre, on diameter', `${fmt(2000 * slope)} mm/m`],
    ['Taper per metre, one side', `${fmt(1000 * slope)} mm/m`],
    ['Taper ratio, on diameter', `1 : ${fmt(1 / (2 * slope), 3)}`],
    ['Included angle', `${fmt(2 * t.a, 4)}°`]
  ]);
};
live('triangle', triangle);
$('tr-clear').addEventListener('click', () => {
  for (const i of $('tr-in').querySelectorAll('input')) i.value = '';
  triangle();
  $('tr-a').focus();
});

// 88-piece set: 1.0005 | 1.001-1.009 | 1.01-1.49 | 0.5-9.5 x 0.5 | 10-100 x 10.
// Works in units of 0.0005 mm so everything stays an integer. Returns null if it can't be built.
function slipStack(mm) {
  let n = Math.round(mm * 2000);
  const blocks = [];
  const take = u => { blocks.push(u / 2000); n -= u; };
  if (n % 2) take(2001);
  if (n % 20) take(2000 + (n % 20 + 20) % 20);
  if (n % 1000) take(2000 + (n % 1000 + 1000) % 1000);
  if (n < 0) return null;
  if (n % 20000) take(n % 20000);
  for (let b = 100; b >= 10 && n > 0; b -= 10) if (n >= b * 2000) take(b * 2000);
  return n === 0 ? blocks : null;
}
live('sine', () => {
  const L = Number($('sb-l').value);
  const a = (num('sb-d') || 0) + (num('sb-m') || 0) / 60 + (num('sb-s') || 0) / 3600;
  if (!(a > 0 && a < 90)) { $('sb-out').innerHTML = message('Enter an angle between 0° and 90°.'); return; }
  const h = L * Math.sin(rad(a));
  const blocks = slipStack(h), made = Math.round(h * 2000) / 2000;
  const err = (deg(Math.asin(Math.min(1, made / L))) - a) * 3600;
  $('sb-out').innerHTML = results([
    ['Stack height', `${fmt(h, 4)} mm`, true],
    ['Stack height (inch)', `${fmt(h / 25.4, 5)} in`],
    ['Angle', dms(a)],
    ['Slip gauges', blocks ? blocks.map(b => trim(b, 4)).join('<br>+ ') : 'No simple stack'],
    ...(blocks ? [['Stack total', `${fmt(made, 4)} mm`], ['Angle error', `${fmt(err, 1)}″`]] : [])
  ], !blocks ? 'Too small to build directly. Raise both rollers on blocks and use the difference.'
    : a > 45 ? 'Above 45° small height errors have a large effect. Set the complementary angle instead if you can.' : '');
});

live('pcd', () => {
  const D = num('pc-d'), n = num('pc-n'), a0 = num('pc-a') || 0, hole = num('pc-h') || 0;
  if (!positive(D) || !Number.isInteger(n) || n < 1 || n > 100) {
    $('pc-svg').innerHTML = message('Enter a PCD above zero and a whole number of holes from 1 to 100.');
    $('pc-out').innerHTML = '';
    return;
  }
  const pts = Array.from({ length: n }, (_, i) => {
    const ang = a0 + i * 360 / n;
    return { ang: ((ang % 360) + 360) % 360, x: D / 2 * Math.cos(rad(ang)), y: D / 2 * Math.sin(rad(ang)) };
  });
  const s = 100 / (D / 2), R = clamp(hole / 2 * s, 1.5, 60);
  const lim = 100 + Math.max(R, 12) + 18, p = v => v.toFixed(2);
  $('pc-svg').innerHTML = `<svg class="figure" viewBox="${-lim} ${-lim} ${2 * lim} ${2 * lim}" role="img" aria-label="${n} holes on a ${D} mm bolt circle">
    <path d="M${-lim} 0H${lim}M0 ${-lim}V${lim}" stroke="#2c3833"/>
    <circle r="100" fill="none" stroke="#9aaaa2" stroke-dasharray="8 3 2 3"/>
    ${pts.map((q, i) => {
      const x = q.x * s, y = -q.y * s, k = R > 11 ? 1 : 1 + (R + 10) / 100;
      return `<circle cx="${p(x)}" cy="${p(y)}" r="${p(R)}" fill="#1f3a2e" stroke="#c5a059" stroke-width="1.5"/>${
        n <= 36 ? `<text x="${p(x * k)}" y="${p(y * k)}" text-anchor="middle" dominant-baseline="central" style="font-size:10px;fill:#e7ece9">${i + 1}</text>` : ''}`;
    }).join('')}</svg>`;
  const chord = D * Math.sin(Math.PI / n);
  $('pc-out').innerHTML =
    (n > 1 ? `<p class="note" style="margin:0 0 12px">Centre distance between neighbouring holes: ${fmt(chord, 3)} mm.${
      hole >= chord ? ' <span class="warn">Holes overlap at this size.</span>' : ''}</p>` : '') +
    `<div class="scroll">${table(['Hole', 'Angle (°)', 'X (mm)', 'Y (mm)'],
      pts.map((q, i) => [i + 1, fmt(q.ang, 3), hot(fmt(q.x, 3)), hot(fmt(q.y, 3))]))}</div>`;
});

options('bd-mat', DATA.kFactors.map(([name, k], i) => [i, `${name} (K ${k})`]));
$('bd-k').value = DATA.kFactors[0][1];
$('bd-mat').addEventListener('input', () => { $('bd-k').value = DATA.kFactors[$('bd-mat').value][1]; });
live('bend', () => {
  const [k, t, r, l1, l2, a] = ['bd-k', 'bd-t', 'bd-r', 'bd-l1', 'bd-l2', 'bd-a'].map(num);
  const out = $('bd-out');
  if (!positive(k, t, l1, l2, a) || !(r >= 0)) { out.innerHTML = message('Fill in every value. Inside radius can be zero.'); return; }
  if (a >= 180) { out.innerHTML = message('Bend angle must be less than 180°.'); return; }
  const ba = rad(a) * (r + k * t);
  const setback = Math.tan(rad(a) / 2) * (r + t);
  const flat = l1 + l2 - 2 * setback + ba;
  const warn = setback > Math.min(l1, l2) ? 'A flange is shorter than the bend setback, so this part cannot be formed as entered.'
    : k > 0.5 ? 'K-factor is normally between 0.3 and 0.5.' : '';
  out.innerHTML = results([
    ['Flat length', `${fmt(flat)} mm`, true],
    ['Bend allowance', `${fmt(ba, 3)} mm`],
    ['Bend deduction', `${fmt(2 * setback - ba, 3)} mm`],
    ['Outside setback', `${fmt(setback, 3)} mm`],
    ['Bend line from edge 1', `${fmt(l1 - setback + ba / 2)} mm`]
  ], warn) + `<p class="note">${DATA.kFactors[$('bd-mat').value][2]}</p>`;
});

$('gd-cards').innerHTML = DATA.gdt.map(([name, cat, path, means, check]) => `
  <article class="panel card">
    <div class="head">
      <svg class="sym" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${path}"/></svg>
      <div><h3>${name}</h3><span class="muted">${cat}</span></div>
    </div>
    <p>${means}</p>
    <p class="muted"><b>Check:</b> ${check}</p>
  </article>`).join('');

/* ==================== 3. Materials & 3D printing ==================== */
const picked = new Set();
let comparing = false;
function materials() {
  const q = $('mt-q').value.trim().toLowerCase(), type = $('mt-type').value;
  const fields = DATA.materialFields;
  $('mt-toggle').textContent = comparing ? 'Back to list' : `Compare ticked (${picked.size})`;
  $('mt-toggle').setAttribute('aria-pressed', comparing);
  $('mt-toggle').disabled = !comparing && picked.size < 2;
  $('mt-clear').hidden = !picked.size;
  $('mt-q').disabled = $('mt-type').disabled = comparing;

  if (comparing) {
    const list = DATA.materials.filter(m => picked.has(m.name));
    $('mt-out').innerHTML = `<div class="scroll compare">${table(['Property', ...list.map(m => m.name)],
      fields.filter(([k]) => list.some(m => m[k])).map(([k, label]) => [label, ...list.map(m => m[k] || '-')]))}</div>`;
    return;
  }
  const list = DATA.materials.filter(m =>
    (!type || m.type === type) && (!q || `${m.name} ${m.uses}`.toLowerCase().includes(q)));
  $('mt-out').innerHTML = !list.length ? message('No material matches. Clear the search or change the group.')
    : `<div class="cards">${list.map(m => `
      <article class="panel card">
        <h3>${m.name}</h3>
        <div class="out">${results(fields.filter(([k]) => m[k] && k !== 'uses').map(([k, label]) => [label, m[k]]))}</div>
        <p class="muted">${m.uses}</p>
        <label class="pick"><input type="checkbox" data-pick="${m.name}"${picked.has(m.name) ? ' checked' : ''}> Compare</label>
      </article>`).join('')}</div>`;
}
$('database').addEventListener('input', e => {
  const name = e.target.dataset.pick;
  if (!name) { materials(); return; }
  e.target.checked ? picked.add(name) : picked.delete(name);
  // Update only the buttons so the ticked box keeps keyboard focus
  $('mt-toggle').textContent = `Compare ticked (${picked.size})`;
  $('mt-toggle').disabled = picked.size < 2;
  $('mt-clear').hidden = !picked.size;
});
$('mt-toggle').addEventListener('click', () => { comparing = !comparing; materials(); });
$('mt-clear').addEventListener('click', () => { picked.clear(); comparing = false; materials(); });
materials();

$('in-table').innerHTML = table(['Thread', 'CAD hole Ø', 'Insert Ø', 'Insert length', 'Min hole depth', 'Min wall'],
  DATA.inserts.map(([t, od, len, hole, depth, wall]) => [t, hot(fmt(hole, 1)), od, len, depth, wall]));
$('dw-table').innerHTML = table(['Pin Ø', 'Press-fit CAD hole', 'Slip-fit CAD hole', 'Min engagement'],
  DATA.dowels.map(([d, press, slip, eng]) => [d, hot(fmt(press)), hot(fmt(slip)), eng]));

live('cost', () => {
  const [g, p, h] = ['co-g', 'co-p', 'co-h'].map(num);
  const [w, e, m] = ['co-w', 'co-e', 'co-m'].map(id => num(id) || 0);
  if (![g, p, h].every(n => n >= 0) || Math.min(w, e, m) < 0) {
    $('co-out').innerHTML = message('Enter weight, spool price and print time. Values cannot be negative.');
    return;
  }
  const mat = g / 1000 * p, elec = w / 1000 * h * e, wear = h * m, gbp = n => `£${fmt(n)}`;
  $('co-out').innerHTML = results([
    ['Total cost', gbp(mat + elec + wear), true],
    ['Filament', gbp(mat)], ['Electricity', gbp(elec)], ['Machine wear', gbp(wear)]
  ]);
});

/* ==================== 4. Fasteners & converters ==================== */
options('tq-g', Object.keys(DATA.grades).map(g => [g, DATA.grades[g].stainless ? `${g} stainless` : `Grade ${g}`]));
options('tq-s', DATA.bolts.map(([s], i) => [i, s]));
$('tq-s').value = DATA.bolts.findIndex(b => b[0] === 'M10');
live('torque', () => {
  const [kd, kl, pc] = ['tq-kd', 'tq-kl', 'tq-p'].map(num);
  const grade = DATA.grades[$('tq-g').value], sel = Number($('tq-s').value);
  if (!positive(kd, kl, pc) || pc > 100) {
    $('tq-out').innerHTML = message('K values must be above zero, and preload between 1 and 100%.');
    $('tq-table').innerHTML = '';
    return;
  }
  const calc = DATA.bolts.map(([size, d, area]) => {
    const g = d > 16 && grade.big ? grade.big : grade;
    const proof = g.proof * area / 1000, preload = proof * pc / 100; // kN; kN x mm = Nm
    return { size, area, proof, preload, shear: 0.6 * g.tensile * area / 1000, dry: kd * d * preload, lub: kl * d * preload };
  });
  const nm = n => fmt(n, n < 100 ? 1 : 0), b = calc[sel], ft = DATA.converters[0][2];
  $('tq-out').innerHTML = results([
    ['Dry torque', `${nm(b.dry)} Nm`, true], ['Lubricated torque', `${nm(b.lub)} Nm`, true],
    ['In ft-lb, dry / lubricated', `${nm(b.dry * ft)} / ${nm(b.lub * ft)}`],
    [grade.stainless ? 'Yield load (0.2%)' : 'Proof load', `${fmt(b.proof, 1)} kN`],
    ['Preload', `${fmt(b.preload, 1)} kN`], ['Shear strength', `${fmt(b.shear, 1)} kN`],
    ['Stress area', `${b.area} mm²`]
  ], grade.stainless ? 'Stainless threads can gall and seize. Use anti-seize and the lubricated torque.' : '');
  $('tq-table').innerHTML = table(
    ['Size', grade.stainless ? 'Yield load (kN)' : 'Proof load (kN)', 'Shear (kN)', 'Dry (Nm)', 'Lubricated (Nm)'],
    calc.map(c => [c.size, fmt(c.proof, 1), fmt(c.shear, 1), hot(nm(c.dry)), hot(nm(c.lub))]), (r, i) => i === sel);
});

$('cv-cards').innerHTML = DATA.converters.map(([a, b, , title], i) => `
  <div class="panel card"><h3>${title}</h3><div class="fields">
    <label>${a}<input type="number" inputmode="decimal" step="any" data-cv="${i}" data-side="0"></label>
    <label>${b}<input type="number" inputmode="decimal" step="any" data-cv="${i}" data-side="1"></label>
  </div></div>`).join('');
const convert = from => {
  const { cv, side } = from.dataset, factor = DATA.converters[cv][2], v = parseFloat(from.value);
  const to = $('cv-cards').querySelector(`[data-cv="${cv}"][data-side="${1 - side}"]`);
  to.value = Number.isFinite(v) ? Number((side === '0' ? v * factor : v / factor).toPrecision(7)) : '';
};
$('cv-cards').addEventListener('input', e => convert(e.target));
for (const i of $('cv-cards').querySelectorAll('[data-side="0"]')) { i.value = 25; convert(i); }

/* ==================== 5. Projects ==================== */
const KEY = 'di-hub-projects';

// Accepts parsed JSON from storage or a backup file; returns clean projects or null.
function cleanProjects(data) {
  const list = Array.isArray(data) ? data : data && data.projects;
  if (!Array.isArray(list) || !list.every(p => p && typeof p.name === 'string')) return null;
  return list.map(p => ({
    name: p.name,
    status: DATA.statuses.includes(p.status) ? p.status : DATA.statuses[0],
    items: (Array.isArray(p.items) ? p.items : [])
      .filter(i => i && typeof i.text === 'string')
      .map(i => ({ text: i.text, done: i.done === true }))
  }));
}
const parseProjects = s => { try { return cleanProjects(JSON.parse(s)); } catch { return null; } };

let projects = parseProjects(store.get(KEY)) || structuredClone(DATA.seedProjects);
const say = m => { $('pj-msg').textContent = m; };
const save = () => {
  if (!store.set(KEY, JSON.stringify(projects))) say('Could not save in this browser. Export JSON now to keep your changes.');
};

function drawProjects() {
  $('pj-cards').innerHTML = projects.map((p, i) => {
    const done = p.items.filter(x => x.done).length;
    const pct = p.items.length ? Math.round(done / p.items.length * 100) : 0;
    return `<article class="panel card" data-p="${i}">
      <input class="title" data-act="name" value="${esc(p.name)}" aria-label="Project name">
      <div class="between">
        <select data-act="status" class="s${DATA.statuses.indexOf(p.status)}" aria-label="Status">${
          DATA.statuses.map(s => `<option${s === p.status ? ' selected' : ''}>${s}</option>`).join('')}</select>
        <span class="muted">${done} of ${p.items.length} <b>${pct}%</b></span>
      </div>
      <div class="track" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      <ul class="items">${p.items.map((x, j) => `<li>
        <label><input type="checkbox" data-act="tick" data-i="${j}"${x.done ? ' checked' : ''}><span>${esc(x.text)}</span></label>
        <button type="button" class="del" data-act="drop" data-i="${j}" aria-label="Remove ${esc(x.text)}">✕</button></li>`).join('')}</ul>
      <form class="add"><input placeholder="Add a task" aria-label="Add a task" autocomplete="off"><button>Add</button></form>
      <button type="button" class="del" data-act="delete" style="align-self:start;margin-top:auto">Delete project</button>
    </article>`;
  }).join('') || message('No projects yet. Choose New project to add one.');
}
// Save, redraw, then return focus to the control that was being used.
const commit = focus => { save(); drawProjects(); if (focus) $('pj-cards').querySelector(focus)?.focus(); };
const owner = el => Number(el.closest('[data-p]').dataset.p);

$('pj-cards').addEventListener('change', e => {
  const { act, i } = e.target.dataset;
  if (!act) return;
  const n = owner(e.target), p = projects[n];
  if (act === 'name') { p.name = e.target.value.trim() || p.name; e.target.value = p.name; save(); }
  if (act === 'status') { p.status = e.target.value; commit(`[data-p="${n}"] [data-act=status]`); }
  if (act === 'tick') { p.items[i].done = e.target.checked; commit(`[data-p="${n}"] [data-act=tick][data-i="${i}"]`); }
});
$('pj-cards').addEventListener('click', e => {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const n = owner(btn);
  if (btn.dataset.act === 'drop') { projects[n].items.splice(btn.dataset.i, 1); commit(`[data-p="${n}"] .add input`); }
  if (btn.dataset.act === 'delete' && confirm(`Delete "${projects[n].name}" and its checklist?`)) { projects.splice(n, 1); commit(); }
});
$('pj-cards').addEventListener('submit', e => {
  e.preventDefault();
  const n = owner(e.target), value = e.target.querySelector('input').value.trim();
  if (!value) return;
  projects[n].items.push({ text: value, done: false });
  commit(`[data-p="${n}"] .add input`);
});
$('pj-new').addEventListener('click', () => {
  projects.unshift({ name: 'New project', status: DATA.statuses[0], items: [] });
  commit();
  $('pj-cards').querySelector('.title').select();
});

$('pj-export').addEventListener('click', () => {
  const json = JSON.stringify({ app: 'di-engineering-hub', version: 1, exported: new Date().toISOString(), projects }, null, 2);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  a.download = `di-hub-projects-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  say(`Exported ${projects.length} projects to ${a.download}.`);
});
$('pj-import').addEventListener('click', () => $('pj-file').click());
$('pj-file').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (!file) return;
  const list = parseProjects(await file.text());
  e.target.value = '';
  if (!list) { say('That file is not a DI Hub backup, so nothing was changed.'); return; }
  if (!confirm(`Replace your ${projects.length} current projects with the ${list.length} in this file?`)) return;
  projects = list;
  say(`Imported ${list.length} projects.`);
  commit();
});
// Keep two open windows in step
addEventListener('storage', e => {
  const list = e.key === KEY && parseProjects(e.newValue);
  if (list) { projects = list; drawProjects(); }
});
drawProjects();

/* ==================== Start ==================== */
route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(err => console.warn('Offline mode unavailable:', err));
}
