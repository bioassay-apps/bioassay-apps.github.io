// ---------- Textos em inglês (o português está no próprio HTML) ----------
const EN = {
  'skip': 'Skip to content',
  'nav.apps': 'Apps', 'nav.services': 'Services', 'nav.about': 'About', 'nav.contact': 'Contact',
  'hero.title': 'From the bioassay tray to the report, with no spreadsheet in between',
  'hero.sub': 'I build apps that check your lab data, fit dose-response models and deliver LC50, resistance ratios and report-ready charts.',
  'hero.cta1': 'Talk about a project', 'hero.cta2': 'See the apps',
  'hero.fig': 'Simulated data. The gap between the two curves at 50% mortality is the resistance ratio.',
  'apps.title': 'Apps already in use',
  'apps.intro': 'Each one grew out of a real lab protocol. They run in the browser, export a report and work with the spreadsheet your team already fills in. Screens show example data.',
  'apps.demo': 'Request a demo',
  'tc.line': 'Dose-response for toxicity bioassays and resistance monitoring.',
  'tc.l1': 'Probit, Logit and CLogLog, with model choice by AIC',
  'tc.l2': "Abbott's correction, LC50 and LC90 with confidence intervals",
  'tc.l3': 'Resistance ratios against the reference population',
  'tc.l4': 'Half-normal plot (HNP) diagnostics and outlier detection',
  'tc.l5': 'HTML report with tables and figures',
  'ep.line': 'Toxicity profiling for new products, with repeated readings over several days.',
  'ep.l1': 'LC by reading time and LT by dose',
  'ep.l2': 'Preisler and Robertson dose × time model',
  'ep.l3': 'Equality test across replicates before pooling',
  'ep.l4': 'Relative potency, additivity and synergism of mixtures',
  'ep.l5': 'Results checked against EPA Probit 1.5 and Throne PROBIT',
  'ls.line': 'Caterpillar bioassays on artificial diet and leaf discs.',
  'ls.l1': 'Merges several sheets and flags impossible or suspicious values',
  'ls.l2': 'Edit the data on screen and re-run the checks',
  'ls.l3': 'Mortality and effective mortality by replicate, defoliation and instar',
  'ls.l4': 'Chart builder and PDF and Excel reports',
  'ih.line': 'Inheritance of resistance to insecticides and Bt proteins.',
  'ih.l1': 'Susceptible and resistant strains, reciprocal F1s, backcrosses and F2',
  'ih.l2': "Dominance by Stone's and Bourguet's methods",
  'ih.l3': 'Segregation tests, number of genes (Lande) and sex linkage',
  'ih.l4': 'Protein and plant-tissue assays',
  'ih.l5': 'Scenario simulator to plan the experiment',
  'pt.name': 'Preço de Terras SC',
  'pt.line': 'Estimates the value of rural properties in Santa Catarina, Brazil, for extension agents.',
  'pt.l1': 'Draw the area on a map, with a suggested position by slope and access',
  'pt.l2': 'Land value by use class, plus improvements',
  'pt.l3': 'Scenarios by price quartiles and the regional price history',
  'pt.l4': 'Built on public land price data',
  'sv.title': 'What I do for your lab',
  'sv.a.t': 'Custom app',
  'sv.a.p': 'I start from your protocol and the spreadsheet your team already fills in. The app checks the data, runs the analyses the way you run them today and produces the report in the format you need. Hosted in the cloud or on your own server.',
  'sv.b.t': 'Bioassay analysis',
  'sv.b.p': 'You send the data and get the analyses back: dose-response, LC and LT with intervals, resistance ratios, inheritance of resistance, mixed models for assays with repeated readings. With the R script, so the analysis can be rerun.',
  'sv.c.t': 'R and Shiny training',
  'sv.c.p': 'Short courses for teams and graduate programs: bioassay analysis in R, publication-ready charts, and turning a script into an app.',
  'st.title': 'How a project runs',
  'st.1.t': 'Conversation', 'st.1.p': 'You show me the protocol, the spreadsheet and the report you use today.',
  'st.2.t': 'Proposal', 'st.2.p': 'Scope, timeline and price in writing, with what is in and what is out.',
  'st.3.t': 'Delivery', 'st.3.p': 'Short releases your team tests on real data, up to the final version.',
  'st.4.t': 'Support', 'st.4.p': 'Adjustments, new analyses and maintenance when the protocol changes.',
  'ab.title': 'About',
  'ab.p1': 'I am Leonardo Thiesen, an entomologist and data scientist. Since my undergraduate studies I have worked on insect resistance to insecticides and Bt proteins, and the statistics that come with it.',
  'ab.p2': 'During my PhD at ESALQ/USP I went deep into R and wrote the analyses that now sit behind these apps, to make lab data analysis faster and more reliable. Along the way I started the MBA in Data Science and Analytics at USP/ESALQ, which opened the door to more robust solutions and to turning those analyses into complete apps.',
  'ct.title': "Let's talk",
  'ct.p': 'Tell me what your lab does and where the analysis gets stuck today. I reply within two business days.',
  'f.name': 'Name', 'f.email': 'Email', 'f.org': 'Institution or company', 'f.topic': 'Subject', 'f.msg': 'Message',
  'f.o1': 'Custom app', 'f.o2': 'Bioassay analysis', 'f.o3': 'Training',
  'f.send': 'Send message',
  'svg.sus': 'Susceptible', 'svg.res': 'Field population', 'svg.x': 'Dose (log scale)', 'svg.y': 'Mortality (%)',
  'demo': 'Demo',
  'vid.toxicurve': 'Short ToxiCurve video: load the assay, compare models, see curves and diagnostics',
  'vid.epatoxic': 'Short EPAToxic video: load readings, test replicates, LC over time and relative potency',
  'vid.larvalstatus': 'Short LaRval Status video: join sheets, check larvae, mortality and leaf damage',
  'vid.inherit': 'Short InheRiT video: load the assay, LC50, dominance and segregation',
  'vid.precoterras': 'Short Preço de Terras SC video: pick the municipality and area and see the scenarios',
  'msg.ok': 'Message sent. I will reply by email.',
  'msg.mail': 'Your email app will open with the message filled in.',
  'msg.err': 'Fill in name, a valid email and the message.',
  'msg.fail': 'The message did not go through. Write to thiesenleo@gmail.com.',
};
const PT_EXTRA = {
  'vid.toxicurve': 'Vídeo curto do ToxiCurve: carregar o ensaio, comparar modelos, ver curvas e diagnóstico',
  'vid.epatoxic': 'Vídeo curto do EPAToxic: carregar leituras, testar réplicas, CL por tempo e potência relativa',
  'vid.larvalstatus': 'Vídeo curto do LaRval Status: juntar planilhas, conferir lagartas, mortalidade e desfolha',
  'vid.inherit': 'Vídeo curto do InheRiT: carregar o ensaio, CL50, dominância e segregação',
  'vid.precoterras': 'Vídeo curto do Preço de Terras SC: escolher município e área e ver os cenários',
  'svg.sus': 'Suscetível', 'svg.res': 'População de campo', 'svg.x': 'Dose (escala log)', 'svg.y': 'Mortalidade (%)',
  'demo': 'Demonstração',
  'msg.ok': 'Mensagem enviada. Respondo por e-mail.',
  'msg.mail': 'O seu aplicativo de e-mail vai abrir com a mensagem preenchida.',
  'msg.err': 'Preencha nome, um e-mail válido e a mensagem.',
  'msg.fail': 'A mensagem não foi enviada. Escreva para thiesenleo@gmail.com.',
};

// Quando houver um formulário no Formspree, coloque o ID aqui (ex.: 'xyzabcd').
// Sem ID, o envio abre o e-mail do visitante com a mensagem preenchida.
const FORMSPREE_ID = 'xoedbynb';

let lang = localStorage.getItem('lang') || (navigator.language.startsWith('pt') ? 'pt' : 'en');
const PT = {};
document.querySelectorAll('[data-i18n]').forEach(el => { PT[el.dataset.i18n] = el.innerHTML; });
Object.assign(PT, PT_EXTRA);
const t = k => (lang === 'en' ? EN : PT)[k] ?? PT[k] ?? k;

function aplicarIdioma() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll('#f-app option:not([data-i18n])').forEach(o => {
    o.textContent = `${t('demo')}: ${o.value === 'Preço de Terras SC' ? t('pt.name') : o.value}`;
  });
  const b = document.getElementById('idioma');
  b.textContent = lang === 'en' ? 'PT' : 'EN';
  b.setAttribute('aria-label', lang === 'en' ? 'Mudar para português' : 'Switch to English');
  // vídeos com legenda no idioma escolhido
  document.querySelectorAll('video[data-video]').forEach(v => {
    const src = `video/${v.dataset.video}_16x9_${lang === 'en' ? 'en' : 'pt'}.mp4`;
    const s = v.querySelector('source');
    if (!s.getAttribute('src').endsWith(src)) { s.setAttribute('src', src); if (v.paused) v.load(); }
    v.setAttribute('aria-label', t(`vid.${v.dataset.video}`));
  });
  desenharCurva(false);
}
document.getElementById('idioma').addEventListener('click', () => {
  lang = lang === 'en' ? 'pt' : 'en';
  localStorage.setItem('lang', lang);
  aplicarIdioma();
});

// ---------- Curva de dose-resposta (probit) ----------
function phi(z) { // CDF normal (Abramowitz-Stegun)
  const s = z < 0 ? -1 : 1; z = Math.abs(z) / Math.SQRT2;
  const tt = 1 / (1 + 0.3275911 * z);
  const y = 1 - (((((1.061405429 * tt - 1.453152027) * tt) + 1.421413741) * tt - 0.284496736) * tt + 0.254829592) * tt * Math.exp(-z * z);
  return 0.5 * (1 + s * y);
}
const DOSES = [3.2, 5.6, 10, 18, 32, 56, 100, 180, 320, 560, 1000];
const POPS = [
  { cl: 'sus', lc50: 28, slope: 2.3, ruido: [0.02, -0.03, 0.04, -0.05, 0.03, -0.02, 0.04, 0.01, 0, 0, 0] },
  { cl: 'res', lc50: 110, slope: 2.5, ruido: [0, 0.01, -0.01, 0.03, -0.04, 0.05, -0.03, 0.04, -0.03, 0.02, 0] },
];
const W = 560, H = 380, M = { l: 52, r: 16, t: 24, b: 46 };
const lx0 = Math.log10(2), lx1 = Math.log10(1400);
const X = d => M.l + (Math.log10(d) - lx0) / (lx1 - lx0) * (W - M.l - M.r);
const Y = p => H - M.b - p * (H - M.t - M.b);
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs, txt) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (txt != null) e.textContent = txt;
  return e;
};

function desenharCurva(animar) {
  const svg = document.getElementById('curva-svg');
  [...svg.querySelectorAll(':not(title)')].forEach(n => n.remove());
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  [0, .25, .5, .75, 1].forEach(p => {
    svg.append(el('line', { class: 'grade', x1: M.l, x2: W - M.r, y1: Y(p), y2: Y(p) }));
    svg.append(el('text', { class: 'rot', x: M.l - 10, y: Y(p) + 4, 'text-anchor': 'end' }, `${p * 100}`));
  });
  svg.append(el('line', { class: 'eixo', x1: M.l, x2: W - M.r, y1: Y(0), y2: Y(0) }));
  [3.2, 10, 32, 100, 320, 1000].forEach(d => {
    svg.append(el('text', { class: 'rot', x: X(d), y: Y(0) + 18, 'text-anchor': 'middle' }, String(d).replace('.', lang === 'en' ? '.' : ',')));
  });
  svg.append(el('text', { class: 'rot-eixo', x: W - M.r, y: H - 6, 'text-anchor': 'end' }, t('svg.x')));
  svg.append(el('text', { class: 'rot-eixo', x: 0, y: M.t - 10 }, t('svg.y')));

  // linhas de CL50
  POPS.forEach(p => {
    svg.append(el('line', { class: 'cl50', x1: X(p.lc50), x2: X(p.lc50), y1: Y(0.5), y2: Y(0) }));
  });
  svg.append(el('line', { class: 'cl50', x1: M.l, x2: X(POPS[1].lc50), y1: Y(0.5), y2: Y(0.5) }));

  const linhas = [];
  POPS.forEach(p => {
    let d = '';
    for (let i = 0; i <= 120; i++) {
      const lx = lx0 + (lx1 - lx0) * i / 120;
      const pr = phi(p.slope * (lx - Math.log10(p.lc50)));
      d += `${i ? 'L' : 'M'}${(M.l + i / 120 * (W - M.l - M.r)).toFixed(1)},${Y(pr).toFixed(1)}`;
    }
    const path = el('path', { class: `linha ${p.cl}`, d });
    svg.append(path); linhas.push(path);
    DOSES.forEach((dz, i) => {
      const pr = Math.min(1, Math.max(0, phi(p.slope * (Math.log10(dz) - Math.log10(p.lc50))) + p.ruido[i]));
      svg.append(el('circle', { class: `ponto-${p.cl} ponto`, cx: X(dz), cy: Y(pr), r: 4.2 }));
    });
  });

  // razão de resistência
  const ya = Y(0.5) - 16, xa = X(POPS[0].lc50), xb = X(POPS[1].lc50);
  svg.append(el('line', { class: 'rr-seta', x1: xa, x2: xb - 2, y1: ya, y2: ya }));
  svg.append(el('path', { d: `M${xb - 8},${ya - 4} L${xb},${ya} L${xb - 8},${ya + 4}`, fill: 'none', class: 'rr-seta' }));
  const rr = (POPS[1].lc50 / POPS[0].lc50).toFixed(1).replace('.', lang === 'en' ? '.' : ',');
  svg.append(el('text', { class: 'rr', x: (xa + xb) / 2, y: ya - 9, 'text-anchor': 'middle' }, `RR = ${rr}×`));

  // legenda direta, junto das curvas
  svg.append(el('text', { class: 'leg', x: X(4.5), y: Y(0.62), fill: '#9cc0ff' }, t('svg.sus')));
  svg.append(el('text', { class: 'leg', x: X(260), y: Y(0.42), fill: '#6FD534' }, t('svg.res')));

  if (animar && !reduz) {
    linhas.forEach((path, i) => {
      const L = path.getTotalLength();
      path.style.strokeDasharray = L; path.style.strokeDashoffset = L;
      path.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }],
        { duration: 1400, delay: 200 + i * 350, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
    });
    svg.querySelectorAll('.ponto').forEach((c, i) => {
      c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 150 + i * 40, fill: 'backwards' });
    });
  }
}

// ---------- Links "Pedir uma demonstração" preenchem o assunto ----------
document.querySelectorAll('.link-demo').forEach(a => {
  a.addEventListener('click', () => { document.getElementById('f-app').value = a.dataset.app; });
});

// ---------- Formulário ----------
const form = document.getElementById('form');
const status = document.getElementById('form-status');
form.addEventListener('submit', async ev => {
  ev.preventDefault();
  const campos = ['f-nome', 'f-email', 'f-msg'].map(id => document.getElementById(id));
  let ok = true;
  campos.forEach(c => { const v = c.checkValidity() && c.value.trim(); c.setAttribute('aria-invalid', v ? 'false' : 'true'); if (!v) ok = false; });
  status.classList.toggle('erro', !ok);
  if (!ok) { status.textContent = t('msg.err'); campos.find(c => c.getAttribute('aria-invalid') === 'true').focus(); return; }

  const dados = Object.fromEntries(new FormData(form));
  if (!FORMSPREE_ID) {
    const corpo = `${dados.mensagem}\n\n${dados.nome}\n${dados.instituicao || ''}\n${dados.email}`;
    location.href = `mailto:thiesenleo@gmail.com?subject=${encodeURIComponent('[Site] ' + dados.assunto)}&body=${encodeURIComponent(corpo)}`;
    status.textContent = t('msg.mail');
    return;
  }
  try {
    const r = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST', headers: { Accept: 'application/json' },
      body: (() => { const fd = new FormData(form); fd.append('_subject', `[Site] ${dados.assunto} · ${dados.nome}`); fd.append('_replyto', dados.email); return fd; })(),
    });
    if (!r.ok) throw new Error(r.status);
    form.reset(); status.textContent = t('msg.ok');
  } catch {
    status.classList.add('erro'); status.textContent = t('msg.fail');
  }
});

aplicarIdioma();
desenharCurva(true);
