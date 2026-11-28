// ---------- Textos em inglês (o português está no próprio HTML) ----------
const EN = {
  'skip': 'Skip to content',
  'nav.apps': 'Apps', 'nav.custom': 'Custom work', 'nav.services': 'Services', 'nav.about': 'About', 'nav.contact': 'Contact',
  'hero.title': 'Bioassays analysed in minutes, the same way every time',
  'hero.sub': 'Apps for monitoring and managing resistance to Bt proteins and insecticides: from lab data to LC50, resistance ratios and inheritance, with the report ready.',
  'hero.cta1': 'Talk about a project', 'hero.cta2': 'See the apps',
  'hero.slider': 'Drag to change the resistance of the field population',
  'hero.sus': 'Susceptible LC50', 'hero.field': 'Field LC50', 'hero.rr': 'Resistance ratio',
  'hero.fig': 'Probit curves on simulated data. The resistance ratio is the LC50 of the field population divided by the LC50 of the susceptible one.',
  'apps.title': 'Apps for entomology',
  'apps.intro': 'For people who monitor and manage resistance: protein and insecticide assays, Bt plants, and the inheritance and fitness cost of resistance. Each app grew out of a real lab protocol, runs in the browser and works with the spreadsheet your team already uses. Screens and videos show example data.',
  'apps.demo': 'Request a demo',
  'g1.title': 'Proteins and insecticides',
  'g1.p': 'Susceptibility baselines, monitoring of field populations and toxicity profiles of new products.',
  'g2.title': 'Inheritance of resistance',
  'g2.p': 'From crosses between strains to the degree of dominance and the number of genes, for insecticides, Bt proteins and Bt plants. The results feed resistance evolution models and refuge strategies. Leaf-disc assays with Bt plants also run in LaRval Status.',
  'tc.line': 'Dose-response for toxicity bioassays and resistance monitoring.',
  'tc.l1': 'Probit, Logit and CLogLog, with model choice by AIC',
  'tc.l2': "Abbott's correction, LC50 and LC90 with confidence intervals",
  'tc.l3': 'Resistance ratios against the reference population',
  'tc.l4': 'Half-normal plot (HNP) diagnostics and outlier detection',
  'tc.l5': 'HTML report with tables and figures',
  'tc.ref': 'The same dose-response and resistance ratio analyses were used in <a href="https://doi.org/10.1002/ps.8827" rel="noopener" target="_blank">Thiesen et al. (2025)</a> and <a href="https://doi.org/10.1002/ps.8848" rel="noopener" target="_blank">Dias et al. (2025)</a>, in <i>Pest Management Science</i>.',
  'tc.m': 'With the example data, 3 populations fitted with 3 models in about 1 second.',
  'ep.line': 'Toxicity profiling for new products, with repeated readings over several days.',
  'ep.l1': 'LC by reading time and LT by dose',
  'ep.l2': 'Preisler and Robertson dose × time model',
  'ep.l3': 'Equality test across replicates before pooling',
  'ep.l4': 'Relative potency, additivity and synergism of mixtures',
  'ep.l5': 'Results checked against EPA Probit 1.5 and Throne PROBIT',
  'ep.m': 'With the example data, the full analysis of 2 products over 5 readings takes about 2 seconds.',
  'ls.line': 'Caterpillar bioassays on artificial diet with protein and on Bt plant leaf discs.',
  'ls.l1': 'Merges several sheets and flags impossible or suspicious values',
  'ls.l2': 'Edit the data on screen and re-run the checks',
  'ls.l3': 'Mortality and effective mortality by replicate, defoliation and instar',
  'ls.l4': 'Builds the assay workbook from targets and materials',
  'ls.l5': 'Chart builder and PDF and Excel reports',
  'ls.m': 'With the example data, 1,856 larvae from 3 sheets merged and checked in just over 1 second.',
  'ih.line': 'Inheritance of resistance to insecticides and Bt proteins.',
  'ih.l1': 'Susceptible and resistant strains, reciprocal F1s, backcrosses and F2',
  'ih.l2': "Dominance by Stone's and Bourguet's methods",
  'ih.l3': 'Segregation tests, number of genes (Lande) and sex linkage',
  'ih.l4': 'Insecticide assays (with the label rate), Bt protein or Bt plant tissue',
  'ih.ref': 'The inheritance methods (dominance, segregation and number of genes) are the ones used in <a href="https://doi.org/10.1002/ps.8827" rel="noopener" target="_blank">Thiesen et al. (2025)</a> and <a href="https://doi.org/10.1002/ps.8848" rel="noopener" target="_blank">Dias et al. (2025)</a>, in <i>Pest Management Science</i>.',
  'ih.l5': 'Scenario simulator to plan the experiment',
  'g3.title': 'Fitness costs and sublethal effects',
  'g3.p': 'Life tables to find out whether resistance costs something when the insecticide or Bt protein is absent, what a sublethal dose does to the survivors and their offspring, and whether a product is safe for predators and parasitoids.',
  'lt.line': 'Life tables for insects and mites, from the daily records of a cohort to the parameters of the paper.',
  'lt.l1': 'Age-stage, two-sex life table (Chi) with bootstrap and paired tests between groups',
  'lt.l2': 'r, λ, R₀ and T with intervals, and how much each part of the life cycle explains of the difference in r',
  'lt.l3': 'Survival curves with the log-rank test; stage durations, fecundity and longevity side by side',
  'lt.l4': 'Fitness costs, sublethal effects (F0 and F1), biology on hosts and selectivity, with predation rates',
  'lt.l5': 'Cohort size planning and a PDF report, Excel tables and 300 dpi figures',
  'lt.m': 'With the example data, 300 larvae from 3 strains analysed with 20,000 resamples in under 30 seconds.',
  'vl.title': 'Results checked against the literature',
  'vl.p': 'Before a method goes into an app, it is tested against published examples. These tests are part of each app’s automated test suite: 55 in ToxiCurve, 69 in EPAToxic and 176 in InheRiT.',
  'vl.cap': 'App methods compared with published results',
  'vl.h1': 'App', 'vl.h2': 'Reference', 'vl.h3': 'What is compared', 'vl.h4': 'Agreement',
  'vl.r5b': 'EPA Probit 1.5: outputs published by Hossain et al. (2013), 4 reading times',
  'vl.r5c': 'Intercept, slope and their standard errors, chi-square and LC1 to LC99',
  'vl.r5d': 'Largest difference 0.2%',
  'vl.r6b': 'Bliss (1935), fits published by Agresti (2002) and Dobson and Barnett (2008)',
  'vl.r6c': 'Coefficients, standard errors and deviance of logit, probit and cloglog models',
  'vl.r6d': 'Same to the published decimals',
  'vl.r1b': 'EPA Probit 1.5: outputs published by Hossain et al. (2013), 4 reading times',
  'vl.r1c': 'Probit parameters, chi-square and LC1 to LC99 with fiducial limits',
  'vl.r1d': 'Largest difference 0.2%',
  'vl.r2b': 'Throne PROBIT: manual example (Appendix II)',
  'vl.r2c': 'Coefficients, chi-square and LT with Fieller limits',
  'vl.r2d': 'Difference below 0.0001',
  'vl.r3b': 'Tabashnik (1992), Table 1',
  'vl.r3c': 'Expected LC50 of mixtures and synergism factor',
  'vl.r3d': 'Same to the published decimals',
  'vl.r4b': 'Stone (1968), examples in the paper',
  'vl.r4c': 'Degree of dominance D of reciprocal crosses',
  'vl.r4d': 'Same to the published decimals',
  'sm.title': 'I also build to order',
  'sm.intro': 'The same way of working fits other problems in the lab and on the farm. A few examples of what can be built from the spreadsheets you already have. Illustrations use made-up data.',
  'sm.c1.t': 'Lab dashboards',
  'sm.c1.p': 'Production or assay indicators, trends over time and an alert when something goes out of bounds. Reads straight from the spreadsheet or database the team already fills in.',
  'sm.c2.t': 'Supplies and purchase forecasting',
  'sm.c2.p': 'Monthly use of diet, materials and reagents, a forecast of what will run out and a shopping list before stock reaches the minimum.',
  'sm.c3.t': 'Workbooks and schedules',
  'sm.c3.p': 'The app builds the experiment workbook from treatments and materials and spreads the team’s tasks across the weeks, with nothing set up by hand.',
  'sm.c4.t': 'Map apps',
  'sm.c4.p': 'Collection points, greenhouses or fields on a map, each one coloured by its status and with its history one click away.',
  'oa.title': 'Beyond entomology',
  'pt.name': 'Preço de Terras SC',
  'pt.line': 'Estimates the value of rural properties in Santa Catarina, Brazil, for extension agents: area drawn on a map, value by land class plus improvements, scenarios by price quartiles and the regional history, from public data.',
  'sv.title': 'What I do for your lab',
  'sv.a.t': 'Custom app',
  'sv.a.p': 'I start from your protocol and the spreadsheet your team already fills in. The app checks the data, runs the analyses the way you run them today and produces the report in the format you need. Hosted in the cloud or on your own server.',
  'sv.b.t': 'Bioassay analysis',
  'sv.b.p': 'You send the data and get the analyses back: dose-response, LC and LT with intervals, resistance ratios, inheritance of resistance, mixed models for assays with repeated readings. With the R script, so the analysis can be rerun.',
  'sv.c.t': 'R training',
  'sv.c.p': 'Short courses for teams and graduate programs: bioassay analysis in R and publication-ready charts.',
  'st.title': 'How a project runs',
  'st.1.t': 'Conversation', 'st.1.p': 'You show me the protocol, the spreadsheet and the report you use today.',
  'st.2.t': 'Proposal', 'st.2.p': 'Scope, timeline and price in writing, with what is in and what is out.',
  'st.3.t': 'Delivery', 'st.3.p': 'Short releases your team tests on real data, up to the final version.',
  'st.4.t': 'Support', 'st.4.p': 'Adjustments, new analyses and maintenance when the protocol changes.',
  'ab.title': 'About',
  'ab.p1': 'I am Leonardo Thiesen, an entomologist and data scientist. Since my undergraduate studies I have worked on insect resistance to insecticides and Bt proteins, and the statistics that come with it.',
  'ab.p2': 'During my PhD at ESALQ/USP I went deep into R and wrote the analyses that now sit behind these apps, to make lab data analysis faster and more reliable. Along the way I started the MBA in Data Science and Analytics at USP/ESALQ, which opened the door to more robust solutions and to turning those analyses into complete apps.',
  'pb.title': 'Publications and talks',
  'pb.2': 'Thiesen LV (2025). Characterization of <i>Spodoptera frugiperda</i> (Lepidoptera: Noctuidae) resistance to cyantraniliprole. PhD thesis in Entomology, ESALQ/USP (in Portuguese).',
  'pb.3': 'Thiesen LV (2026). ToxiCurve and LaRval Status: apps for bioassay analysis. Poster, 30th Brazilian Congress of Entomology.',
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
  'vid.lifetrade': 'Short LifeTRade video: open the example, why r changed, stages side by side, survival curves and the report',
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
  'vid.lifetrade': 'Vídeo curto do LifeTRade: abrir o exemplo, por que r mudou, fases lado a lado, curvas de sobrevivência e o relatório',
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

// ---------- Curva de dose-resposta (probit), controlada pelo visitante ----------
function phi(z) { // CDF normal (Abramowitz-Stegun)
  const s = z < 0 ? -1 : 1; z = Math.abs(z) / Math.SQRT2;
  const tt = 1 / (1 + 0.3275911 * z);
  const y = 1 - (((((1.061405429 * tt - 1.453152027) * tt) + 1.421413741) * tt - 0.284496736) * tt + 0.254829592) * tt * Math.exp(-z * z);
  return 0.5 * (1 + s * y);
}
const LC_SUS = 28, SLOPE_SUS = 2.3, SLOPE_RES = 2.5;
const RUIDO = [0.02, -0.03, 0.04, -0.05, 0.03, -0.02, 0.04, 0.01, -0.02, 0.03, 0];
const W = 560, H = 360, M = { l: 44, r: 14, t: 26, b: 44 };
const lx0 = 0, lx1 = Math.log10(30000);
const X = d => M.l + (Math.log10(d) - lx0) / (lx1 - lx0) * (W - M.l - M.r);
const Y = p => H - M.b - p * (H - M.t - M.b);
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs, txt) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (txt != null) e.textContent = txt;
  return e;
};
const slider = document.getElementById('rr');
const fmt = (v, dig) => v.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR', { maximumFractionDigits: dig, minimumFractionDigits: dig });

function curvaPath(lc50, slope) {
  let d = '';
  for (let i = 0; i <= 160; i++) {
    const lx = lx0 + (lx1 - lx0) * i / 160;
    d += `${i ? 'L' : 'M'}${(M.l + i / 160 * (W - M.l - M.r)).toFixed(1)},${Y(phi(slope * (lx - Math.log10(lc50)))).toFixed(1)}`;
  }
  return d;
}

function desenharCurva(animar) {
  const svg = document.getElementById('curva-svg');
  [...svg.querySelectorAll(':not(title)')].forEach(n => n.remove());
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rr = 10 ** parseFloat(slider.value);
  const lcRes = LC_SUS * rr;
  const dRR = rr < 10 ? 1 : 0;

  [0, .25, .5, .75, 1].forEach(p => {
    svg.append(el('line', { class: 'grade', x1: M.l, x2: W - M.r, y1: Y(p), y2: Y(p) }));
    svg.append(el('text', { class: 'rot', x: M.l - 8, y: Y(p) + 4, 'text-anchor': 'end' }, `${p * 100}`));
  });
  svg.append(el('line', { class: 'eixo', x1: M.l, x2: W - M.r, y1: Y(0), y2: Y(0) }));
  [1, 10, 100, 1000, 10000].forEach(d => {
    svg.append(el('text', { class: 'rot', x: X(d), y: Y(0) + 18, 'text-anchor': 'middle' }, d.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR')));
  });
  svg.append(el('text', { class: 'rot-eixo', x: W - M.r, y: H - 6, 'text-anchor': 'end' }, t('svg.x')));
  svg.append(el('text', { class: 'rot-eixo', x: 0, y: M.t - 12 }, t('svg.y')));

  [LC_SUS, lcRes].forEach(lc => svg.append(el('line', { class: 'cl50', x1: X(lc), x2: X(lc), y1: Y(0.5), y2: Y(0) })));
  svg.append(el('line', { class: 'cl50', x1: M.l, x2: X(lcRes), y1: Y(0.5), y2: Y(0.5) }));

  const linhas = [];
  [[LC_SUS, SLOPE_SUS, 'sus'], [lcRes, SLOPE_RES, 'res']].forEach(([lc, sl, cl], k) => {
    const path = el('path', { class: `linha ${cl}`, d: curvaPath(lc, sl) });
    svg.append(path); linhas.push(path);
    for (let i = 0; i < 9; i++) { // doses do ensaio em torno da CL50, como num bioensaio real
      const dz = lc * 10 ** (-0.8 + i * 0.2);
      if (dz > 30000 || dz < 1) continue;
      const pr = Math.min(1, Math.max(0, phi(sl * Math.log10(dz / lc)) + RUIDO[(i + k * 4) % RUIDO.length]));
      svg.append(el('circle', { class: `ponto-${cl} ponto`, cx: X(dz), cy: Y(pr), r: 4.2 }));
    }
  });

  const ya = Y(0.5) - 16, xa = X(LC_SUS), xb = X(lcRes);
  if (xb - xa > 14) {
    svg.append(el('line', { class: 'rr-seta', x1: xa, x2: xb - 2, y1: ya, y2: ya }));
    svg.append(el('path', { d: `M${xb - 8},${ya - 4} L${xb},${ya} L${xb - 8},${ya + 4}`, fill: 'none', class: 'rr-seta' }));
  }
  svg.append(el('text', { class: 'rr', x: Math.max(xa + 30, (xa + xb) / 2), y: ya - 9, 'text-anchor': 'middle' }, `RR = ${fmt(rr, dRR)}×`));

  svg.append(el('text', { class: 'leg', x: X(LC_SUS / 3.2), y: Y(0.72), fill: '#9cc0ff', 'text-anchor': 'end' }, t('svg.sus')));
  const xr = X(lcRes * 1.9), fim = xr > W - 130;
  svg.append(el('text', { class: 'leg', x: fim ? X(lcRes / 2.2) : xr, y: Y(fim ? 0.82 : 0.3), fill: '#6FD534', 'text-anchor': fim ? 'end' : 'start' }, t('svg.res')));

  document.getElementById('lc-sus').textContent = fmt(LC_SUS, 0);
  document.getElementById('lc-res').textContent = fmt(lcRes, lcRes < 100 ? 1 : 0);
  document.getElementById('rr-val').textContent = `${fmt(rr, dRR)}×`;
  slider.setAttribute('aria-valuetext', `${t('hero.rr')} ${fmt(rr, dRR)}×`);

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
    // garantia: se o navegador pausar a animação (aba em segundo plano), a curva aparece mesmo assim
    setTimeout(() => svg.getAnimations({ subtree: true }).forEach(a => a.finish()), 2600);
  }
}
slider.addEventListener('input', () => desenharCurva(false));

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
