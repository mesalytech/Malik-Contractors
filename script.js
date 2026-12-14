(() => {
const D = document, $ = (s, c = D) => c.querySelector(s), $$ = (s, c = D) => [...c.querySelectorAll(s)];
const M = window.MC, R = D.documentElement;
const st = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };
let lang = st.get('mc_lang') || 'ur';
const t = (u, e) => lang === 'en' ? e : u;
R.classList.add('js');

/* ---------- language ---------- */
function applyLang() {
  R.lang = lang; R.dir = lang === 'ur' ? 'rtl' : 'ltr';
  $$('[data-en]').forEach(el => { if (el.dataset.ur === undefined) el.dataset.ur = el.innerHTML; el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.ur; });
  $$('[data-en-ph]').forEach(el => { if (el.dataset.urPh === undefined) el.dataset.urPh = el.placeholder; el.placeholder = lang === 'en' ? el.dataset.enPh : el.dataset.urPh; });
  const b = $('#langBtn'); if (b) b.textContent = lang === 'ur' ? 'EN' : 'اردو';
  renderWorks(); calc();
}
$('#langBtn')?.addEventListener('click', () => { lang = lang === 'ur' ? 'en' : 'ur'; st.set('mc_lang', lang); applyLang(); });

/* ---------- theme ---------- */
const themeBtn = $('#themeBtn');
function applyTheme(m) { R.dataset.theme = m; if (themeBtn) themeBtn.innerHTML = m === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>'; }
applyTheme(st.get('mc_theme') || 'dark');
themeBtn?.addEventListener('click', () => { const m = R.dataset.theme === 'dark' ? 'light' : 'dark'; st.set('mc_theme', m); applyTheme(m); });

/* ---------- menu / scroll ---------- */
const nav = $('#nav');
$('#burger')?.addEventListener('click', () => nav.classList.toggle('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
const hd = $('header'), prog = $('#prog'), top = $('#top');
function onScroll() {
  const y = scrollY, h = D.documentElement.scrollHeight - innerHeight;
  hd.classList.toggle('scrolled', y > 30);
  if (prog) prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  top?.classList.toggle('show', y > 400);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
top?.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });
addEventListener('load', () => $('#loader')?.classList.add('off'));
setTimeout(() => $('#loader')?.classList.add('off'), 2500);

/* ---------- reveal, counters, bars ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
  if (el.classList.contains('rv')) el.classList.add('in');
  if (el.dataset.w) el.style.width = el.dataset.w;
  if (el.dataset.target) count(el);
}), { threshold: .15 });
function watch() { $$('.rv:not(.in),[data-w],[data-target]').forEach(el => io.observe(el)); }
function count(el) {
  const end = +el.dataset.target, suf = el.dataset.suf || '', t0 = performance.now(), dur = 1600;
  (function f(n) { const p = Math.min((n - t0) / dur, 1); el.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en') + (p === 1 ? suf : ''); if (p < 1) requestAnimationFrame(f); })(t0);
}

/* ---------- images: fallbacks ---------- */
const PH = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2300"/><stop offset="1" stop-color="#0b0b0c"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><g fill="none" stroke="#f7c600" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M250 400V270h300v130M225 275l175-110 175 110M360 400v-70h80v70"/></g></svg>');
function fixImg(img) {
  const go = () => {
    if (!img.dataset.t) { img.dataset.t = 1; const s = img.getAttribute('src'); if (!/^(https?:|data:)/.test(s)) { img.src = 'https://malikcontractors.workers.dev/' + s; return; } }
    img.onerror = null; img.src = PH;
  };
  img.addEventListener('error', go);
  if (img.complete && img.naturalWidth === 0) go();
}
const fixAll = (c = D) => $$('img:not([data-fx])', c).forEach(i => { i.dataset.fx = 1; fixImg(i); });

/* ---------- currently working ---------- */
const STG = [['بنیاد', 'Foundation'], ['اسٹرکچر', 'Structure'], ['فنشنگ', 'Finishing'], ['حوالگی', 'Handover']];
const TYP = { house: ['رہائشی', 'Residential'], commercial: ['کمرشل', 'Commercial'], shop: ['دکانیں', 'Shops'], reno: ['تزئین', 'Renovation'] };
function renderWorks() {
  $$('[data-works]').forEach(box => {
    const lim = +box.dataset.works || 99, f = box.dataset.filter || 'all';
    const list = M.works.filter(w => f === 'all' || w.type === f).slice(0, lim);
    box.innerHTML = list.map(w => {
      const d = new Date(w.eta + '-01'), eta = d.toLocaleDateString(lang === 'ur' ? 'ur-PK' : 'en-GB', { month: 'long', year: 'numeric' });
      return `<article class="card work rv in"><div class="im"><img src="${w.img}" alt="${w.en}" loading="lazy"><span class="tag"><i class="dot"></i>${t('جاری', 'In Progress')} • ${t(...TYP[w.type])}</span></div>
      <div class="bd"><h3>${t(w.ur, w.en)}</h3>
      <div class="meta"><span><i class="fa-solid fa-location-dot"></i> ${t(w.cityUr, w.cityEn)}</span><span><i class="fa-regular fa-calendar"></i> ${eta}</span></div>
      <div class="pl"><span>${t('تکمیل کی شرح', 'Completion')}</span><b>${w.progress}%</b></div><div class="bar"><i style="width:${w.progress}%"></i></div>
      <div class="steps">${STG.map((s, i) => `<s class="${i + 1 < w.stage ? 'on' : ''} ${i + 1 === w.stage ? 'now' : ''}">${t(...s)}</s>`).join('')}</div></div></article>`;
    }).join('') || `<p class="empty">${t('فی الحال کوئی منصوبہ نہیں', 'No projects right now')}</p>`;
    fixAll(box);
  });
}

$$('.chip[data-wf]').forEach(c => c.addEventListener('click', () => {
  $$('.chip[data-wf]').forEach(x => x.classList.toggle('on', x === c));
  $$('[data-works]').forEach(b => b.dataset.filter = c.dataset.wf); renderWorks();
}));

/* ---------- takhmeena (estimator) ---------- */
const STAGES = {
  grey: [['بنیاد اور کھدائی', 'Foundation & excavation', 25], ['اسٹرکچر (کالم، بیم، دیواریں)', 'Structure (columns, beams, walls)', 55], ['چھت اور پلستر', 'Roof & plaster', 20]],
  complete: [['بنیاد', 'Foundation', 12], ['گرے اسٹرکچر', 'Grey structure', 33], ['پلستر، بجلی، پلمبنگ', 'Plaster, electrical, plumbing', 20], ['ٹائل، ماربل، فنشنگ', 'Tiles, marble & finishing', 27], ['رنگ، لکڑی کا کام، حوالگی', 'Paint, woodwork & handover', 8]],
  reno: [['مرمت اور توڑ پھوڑ', 'Repair & demolition', 25], ['اندرونی کام', 'Interior works', 50], ['فنشنگ', 'Finishing', 25]]
};
const est = $('#est');
const pkr = n => n >= 1e7 ? (n / 1e7).toFixed(2) + ' ' + t('کروڑ', 'Crore') : n >= 1e5 ? (n / 1e5).toFixed(2) + ' ' + t('لاکھ', 'Lakh') : Math.round(n).toLocaleString('en');
function calc() {
  if (!est) return;
  const g = n => est.elements[n].value, out = $('#estOut');
  const a = parseFloat(g('area'));
  const scopeBox = $('#scopeBox'); scopeBox.style.display = g('type') === 'reno' ? 'none' : '';
  if (!a || a <= 0) { out.innerHTML = `<p class="empty">${t('اپنے پلاٹ کا سائز لکھیں، تخمینہ یہاں نظر آئے گا۔', 'Enter your plot size and the estimate will appear here.')}</p>`; return; }
  const sq = a * ({ marla: 272.25, kanal: 5445, sqft: 1 }[g('unit')]), fl = +g('floors'), cov = sq * fl;
  const type = g('type'), q = est.querySelector('[name=q]:checked').value;
  const key = type === 'reno' ? 'reno' : est.querySelector('[name=scope]:checked').value;
  const rate = M.rates[key][q] * (type === 'commercial' ? M.commercialFactor : 1);
  const tot = cov * rate, lo = tot * (1 - M.range), hi = tot * (1 + M.range);
  const rows = STAGES[key].map(s => `<div><p><span>${t(s[0], s[1])} (${s[2]}%)</span><b>Rs ${pkr(tot * s[2] / 100)}</b></p><div class="bar"><i style="width:${s[2]}%"></i></div></div>`).join('');
  const msg = t(`السلام علیکم، ملک کنٹریکٹرز۔ میں تخمینہ لگوانا چاہتا ہوں:\nکل کورڈ ایریا: ${Math.round(cov)} sq.ft\nتقریبی لاگت: Rs ${pkr(lo)} سے Rs ${pkr(hi)}`, `Assalam o Alaikum, Malik Contractors. I'd like a quote:\nCovered area: ${Math.round(cov)} sq.ft\nApprox. cost: Rs ${pkr(lo)} to Rs ${pkr(hi)}`);
  out.innerHTML = `<p class="sub">${t('تقریبی لاگت', 'Approximate cost')}</p><div class="total">Rs ${pkr(lo)} – ${pkr(hi)}</div>
  <p class="sub">${t('کل کورڈ ایریا', 'Covered area')}: <b>${Math.round(cov).toLocaleString('en')} sq.ft</b> • ${t('ریٹ', 'Rate')}: <b>Rs ${Math.round(rate).toLocaleString('en')}/sq.ft</b></p>
  <div class="brk">${rows}</div>
  <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${M.whatsapp}?text=${encodeURIComponent(msg)}"><i class="fa-brands fa-whatsapp"></i> ${t('واٹس ایپ پر تصدیق کروائیں', 'Confirm on WhatsApp')}</a>
  <p class="note">${t('یہ صرف تقریبی اندازہ ہے۔ حتمی لاگت سائٹ کے معائنے، نقشے اور مواد کے انتخاب کے بعد طے ہوتی ہے۔ ۱ مرلہ = 272.25 sq.ft', 'This is only a rough estimate. Final cost depends on site inspection, drawings and material choice. 1 Marla = 272.25 sq.ft')}</p>`;
}
est?.addEventListener('input', calc); est?.addEventListener('submit', e => e.preventDefault());

/* ---------- gallery ---------- */
$$('.chip[data-f]').forEach(c => c.addEventListener('click', () => {
  const grp = c.parentElement; $$('.chip', grp).forEach(x => x.classList.toggle('on', x === c));
  $$('.gi').forEach(g => g.classList.toggle('hide', c.dataset.f !== 'all' && g.dataset.c !== c.dataset.f));
}));
const lb = $('#lb'); let cur = 0, vis = [];
function show(i) { vis = $$('.gi:not(.hide)'); cur = (i + vis.length) % vis.length; $('img', lb).src = $('img', vis[cur]).src; }
$$('.gi').forEach(g => g.addEventListener('click', () => { vis = $$('.gi:not(.hide)'); lb.classList.add('open'); show(vis.indexOf(g)); }));
lb?.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('x')) lb.classList.remove('open'); });
$('.pv', lb || D)?.addEventListener('click', () => show(cur - 1)); $('.nx', lb || D)?.addEventListener('click', () => show(cur + 1));
addEventListener('keydown', e => { if (!lb?.classList.contains('open')) return; if (e.key === 'Escape') lb.classList.remove('open'); if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });

/* ---------- toast after form ---------- */
if (/sent=1/.test(location.search)) { const x = D.createElement('div'); x.className = 'toast'; x.dataset.en = 'Thank you! Your message has been sent.'; x.textContent = 'شکریہ! آپ کا پیغام بھیج دیا گیا ہے۔'; D.body.append(x); setTimeout(() => x.remove(), 6000); }

applyLang(); fixAll(); watch();
})();
