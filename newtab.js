'use strict';
/* INVICTUS new-tab newspaper. All content comes from live public feeds/APIs, nothing is generated. */

const DEF_INTERESTS = ['semiconductor','chip','5G','6G','AI hardware','GPU','TPU','HBM','DRAM','photonic','VLSI','wireless','embedded','startup','funding','research','engineering'];
const QUOTES = [
  'Invictus means unconquered. Earn it quietly, one focused hour at a time.',
  'Depth beats speed. Understand one hard thing properly today.',
  'Ship something small today. Momentum is a skill you can train.',
  'You become what you repeat, not what you intend.',
  'Curiosity compounds. Read one real paper, not ten headlines.',
  'Discipline is just a promise to your future self, kept.',
  'Hard problems are rented by the hour. Pay the rent daily.',
  'Do the unglamorous work now; the opportunities will find a prepared person.',
  'A good engineer is a patient debugger of their own habits.',
  'Progress rarely feels dramatic. It feels like Tuesday, done well.',
  'Apply before you feel ready. Readiness arrives mid-attempt.',
  'The goal is not to know everything, but to learn faster than the field changes.',
  'Small proofs of work beat large promises.',
  'Protect your deep-work hours like a meeting with someone important.',
  'Stay hungry for hard questions.',
  'Consistency makes the ordinary extraordinary.',
  'Your next opportunity is hidden inside today\'s effort.',
  'Build, break, learn, repeat.',
  'Be the person who reads the datasheet.',
  'Rise early on purpose, finish a thing, then look at the world.'
];
/* Curated hackathons verified by Claude on 15 Nov 2026. Hidden automatically after their deadline. */
const CURATED_HACKS = [
  { id: 'cur:wed2027', title: 'World Engineering Day Hackathon 2027', url: 'https://www.contest360.in/2026/10/world-engineering-day-hackathon-2027.html', deadline: '2026-12-12', meta: 'Free · online · under 30 · sustainable transport · challenges out 20 Nov', source: 'Curated' },
  { id: 'cur:spectov', title: 'SpectoV National Hackathon (SNH \u201926)', url: 'https://internshala.com/competitions/spectov-national-hackathon-2026/', deadline: '2026-11-30', meta: 'India · online · paid entry · 250 seats · may close early', source: 'Curated' }
];
const FEEDS = [
  { id: 'se', name: 'Semiconductor Engineering', url: 'https://semiengineering.com/feed/', section: 'silicon', w: 3 },
  { id: 'ieee', name: 'IEEE Spectrum', url: 'https://spectrum.ieee.org/feeds/feed.rss', section: 'silicon', w: 2 },
  { id: 'eet', name: 'EE Times', url: 'https://www.eetimes.com/feed/', section: 'silicon', w: 2 },
  { id: 'toms', name: "Tom's Hardware", url: 'https://www.tomshardware.com/feeds/all', section: 'silicon', w: 1 },
  { id: 'tc', name: 'TechCrunch Startups', url: 'https://techcrunch.com/category/startups/feed/', section: 'startups', w: 2 },
  { id: 'hn', name: 'Hacker News (150+ pts)', url: 'https://hnrss.org/frontpage?points=150', section: 'startups', w: 1 },
  { id: 'bbcw', name: 'BBC World', url: 'https://feeds.bbci.co.uk/news/world/rss.xml', section: 'world', w: 2 },
  { id: 'bbcb', name: 'BBC Business', url: 'https://feeds.bbci.co.uk/news/business/rss.xml', section: 'world', w: 2 },
  { id: 'hnjobs', name: 'HN Jobs (startups hiring)', url: 'https://hnrss.org/jobs', section: 'jobs', w: 2 },
  { id: 'hnemp', name: 'HN: layoffs & hiring talk', url: 'https://hnrss.org/newest?q=layoffs&points=20', section: 'jobs', w: 2 },
  { id: 'tcl', name: 'TechCrunch layoffs', url: 'https://techcrunch.com/tag/layoffs/feed/', section: 'jobs', w: 2 },
  { id: 'hack', name: 'Hackaday', url: 'https://hackaday.com/blog/feed/', section: 'fun', w: 2 },
  { id: 'ars', name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/index', section: 'fun', w: 1 },
  { id: 'verge', name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml', section: 'fun', w: 1 },
  { id: 'xkcd', name: 'xkcd', url: 'https://xkcd.com/rss.xml', section: 'fun', w: 1 },
  { id: 'hpc', name: 'HPCwire', url: 'https://www.hpcwire.com/feed/', section: 'silicon', w: 2 },
  { id: 'semiwiki', name: 'SemiWiki', url: 'https://semiwiki.com/feed/', section: 'silicon', w: 2 },
  { id: 'nextp', name: 'The Next Platform', url: 'https://www.nextplatform.com/feed/', section: 'silicon', w: 2 },
  { id: 'ew', name: 'Electronics Weekly', url: 'https://www.electronicsweekly.com/feed/', section: 'silicon', w: 2 },
  { id: 'lr', name: 'Light Reading (telecom, 5G)', url: 'https://www.lightreading.com/rss.xml', section: 'silicon', w: 2 },
  { id: 'rcr', name: 'RCR Wireless (5G)', url: 'https://www.rcrwireless.com/feed', section: 'silicon', w: 2 },
  { id: 'ys', name: 'YourStory (India startups)', url: 'https://yourstory.com/feed', section: 'startups', w: 2 },
  { id: 'inc42', name: 'Inc42 (India startups)', url: 'https://inc42.com/feed/', section: 'startups', w: 2 },
  { id: 'ettech', name: 'Economic Times Tech', url: 'https://economictimes.indiatimes.com/tech/rssfeeds/13357270.cms', section: 'startups', w: 2 },
  { id: 'hindutech', name: 'The Hindu Technology', url: 'https://www.thehindu.com/sci-tech/technology/feeder/default.rss', section: 'startups', w: 1 },
  { id: 'aj', name: 'Al Jazeera', url: 'https://www.aljazeera.com/xml/rss/all.xml', section: 'world', w: 2 },
  { id: 'npr', name: 'NPR World', url: 'https://feeds.npr.org/1004/rss.xml', section: 'world', w: 1 },
  { id: 'hindunat', name: 'The Hindu National', url: 'https://www.thehindu.com/news/national/feeder/default.rss', section: 'world', w: 1 },
  { id: 'mint', name: 'Mint Companies', url: 'https://www.livemint.com/rss/companies', section: 'world', w: 1 },
  { id: 'gnn', name: 'Good News Network', url: 'https://www.goodnewsnetwork.org/feed/', section: 'fun', w: 1 },
  { id: 'sca', name: 'ScienceAlert', url: 'https://www.sciencealert.com/feed', section: 'fun', w: 1 },
  { id: 'eng', name: 'Engadget', url: 'https://www.engadget.com/rss.xml', section: 'fun', w: 1 },
  { id: 'reg', name: 'The Register', url: 'https://www.theregister.com/headlines.atom', section: 'fun', w: 1 },
  { id: 'sd', name: 'ScienceDaily (computer science)', url: 'https://www.sciencedaily.com/rss/computers_math/computer_science.xml', section: 'research', w: 1 },
  { id: 'arx2', name: 'arXiv (AI and machine learning)', url: 'https://export.arxiv.org/api/query?search_query=cat:cs.LG+OR+cat:cs.AI&sortBy=submittedDate&sortOrder=descending&max_results=25', section: 'research', w: 1 },
  { id: 'arx', name: 'arXiv (hardware, wireless, networks)', url: 'https://export.arxiv.org/api/query?search_query=cat:cs.AR+OR+cat:cs.ET+OR+cat:eess.SP+OR+cat:cs.NI&sortBy=submittedDate&sortOrder=descending&max_results=30', section: 'research', w: 2 }
];

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const h = (t, a = {}, ...c) => {
  const e = document.createElement(t);
  for (const k in a) { if (k === 'class') e.className = a[k]; else if (k.startsWith('on')) e.addEventListener(k.slice(2), a[k]); else if (a[k] != null) e.setAttribute(k, a[k]); }
  for (const x of c.flat()) if (x != null && x !== false) e.append(x.nodeType ? x : document.createTextNode(x));
  return e;
};
const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '#';
const strip = s => (new DOMParser().parseFromString(s || '', 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim();
const tx = (e, n) => { const x = e.getElementsByTagName(n)[0]; return x ? x.textContent : ''; };
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ago = ts => { if (!ts) return 'date n/a'; const m = (Date.now() - ts) / 6e4; if (m < 60) return Math.max(1, Math.round(m)) + ' min ago'; if (m < 1440) return Math.round(m / 60) + ' h ago'; return Math.round(m / 1440) + ' d ago'; };
const dayDiff = iso => Math.round((new Date(iso + 'T23:59:59') - Date.now()) / 864e5);
async function getText(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.text();
}

/* ---------- state ---------- */
let S, BM = [];
async function load() {
  const r = await chrome.storage.local.get(['invictus', 'invictus_bm']);
  S = Object.assign({ name: '', field: 'electronics engineering', interests: DEF_INTERESTS.slice(), lastVisit: 0, prevVisit: 0, firstSeen: {}, data: {}, off: {}, custom: [], filterMode: false, extraSkills: [], reminders: [], tab: 'today', look: { tone: 'newsprint', mode: 'auto', size: 100 }, myQuotes: [], quoteOnly: false, perSection: 4, tabOrder: ['today', 'opps', 'learn', 'saved'], openFirst: false, widgets: { word: true, hist: true }, hist: null, wotd: null, qpool: [] }, r.invictus || {});
  S.widgets = Object.assign({ word: true, hist: true }, S.widgets);
  S.look = Object.assign({ tone: 'newsprint', mode: 'auto', size: 100 }, S.look);
  if (!Array.isArray(S.tabOrder) || S.tabOrder.length !== 4 || !['today', 'opps', 'learn', 'saved'].every(t => S.tabOrder.includes(t))) S.tabOrder = ['today', 'opps', 'learn', 'saved'];
  BM = r.invictus_bm || [];
  const now = Date.now();
  if (now - S.lastVisit > 4 * 36e5) S.prevVisit = S.lastVisit; /* a new "visit" after 4h idle */
  S.lastVisit = now;
  save();
}
const save = () => chrome.storage.local.set({ invictus: S });
const saveBM = () => chrome.storage.local.set({ invictus_bm: BM });
chrome.storage.onChanged.addListener(c => { if (c.invictus_bm) { BM = c.invictus_bm.newValue || []; render(); } });
const isNew = it => S.prevVisit > 0 && (S.firstSeen[it.id] || 0) > S.prevVisit;
const isSaved = id => BM.some(b => b.id === id);
function toggleSave(it, deadline) {
  if (isSaved(it.id)) BM = BM.filter(b => b.id !== it.id); else BM.unshift({ id: it.id, title: it.title, url: it.url, added: Date.now(), deadline: deadline || null });
  saveBM(); render();
}

/* ---------- sources ---------- */
function parseFeed(txt, f) {
  const d = new DOMParser().parseFromString(txt, 'text/xml');
  if (d.querySelector('parsererror')) throw new Error('Unreadable feed');
  return [...d.querySelectorAll('item,entry')].map(e => {
    let link = tx(e, 'link').trim();
    const l = e.querySelector('link[href]'); if (l) link = l.getAttribute('href');
    const ts = Date.parse(tx(e, 'pubDate') || tx(e, 'published') || tx(e, 'updated') || tx(e, 'dc:date')) || 0;
    return { id: link, url: link, title: strip(tx(e, 'title')), summary: strip(tx(e, 'description') || tx(e, 'summary') || tx(e, 'content:encoded') || tx(e, 'content')).slice(0, 240), ts, source: f.name, section: f.section, w: f.w };
  }).filter(i => i.url && i.title);
}
const INTERN_RE = /intern|trainee|graduate|apprentice|werkstudent|working student|praktik/i;
const SOURCES = [
  ...FEEDS.map(f => ({ id: f.id, name: f.name, section: f.section, run: async () => parseFeed(await getText(f.url), f) })),
  { id: 'remotive', name: 'Remotive (remote jobs)', section: 'interns', run: async () => {
      const j = JSON.parse(await getText('https://remotive.com/api/remote-jobs?search=intern&limit=60'));
      return (j.jobs || []).filter(x => INTERN_RE.test(x.title)).map(x => ({ id: x.url, url: x.url, title: x.title, summary: x.company_name + ' · ' + (x.candidate_required_location || 'Remote') + (x.salary ? ' · ' + x.salary : ''), ts: Date.parse(x.publication_date) || 0, source: 'Remotive', section: 'interns', w: 2 }));
  } },
  { id: 'remoteok', name: 'RemoteOK', section: 'interns', run: async () => {
      const j = JSON.parse(await getText('https://remoteok.com/api'));
      return j.filter(x => x && x.position && INTERN_RE.test(x.position)).map(x => ({ id: x.url, url: x.url, title: x.position, summary: x.company + ' · ' + (x.location || 'Remote') + ((x.tags || []).length ? ' · ' + x.tags.slice(0, 4).join(', ') : ''), ts: Date.parse(x.date) || 0, source: 'RemoteOK', section: 'interns', w: 1 }));
  } },
  { id: 'jobicy', name: 'Jobicy (remote jobs)', section: 'interns', run: async () => {
      const j = JSON.parse(await getText('https://jobicy.com/api/v2/remote-jobs?count=50&tag=intern'));
      return (j.jobs || []).filter(x => INTERN_RE.test(x.jobTitle || '')).map(x => ({ id: x.url, url: x.url, title: x.jobTitle, summary: (x.companyName || '') + ' \u00b7 ' + (x.jobGeo || 'Remote'), ts: Date.parse(x.pubDate) || 0, source: 'Jobicy', section: 'interns', w: 2 }));
  } },
  { id: 'arbeitnow', name: 'Arbeitnow (Europe, Werkstudent)', section: 'interns', run: async () => {
      const j = JSON.parse(await getText('https://www.arbeitnow.com/api/job-board-api'));
      return (j.data || []).filter(x => INTERN_RE.test(x.title || '')).map(x => ({ id: x.url, url: x.url, title: x.title, summary: (x.company_name || '') + ' \u00b7 ' + (x.remote ? 'Remote' : (x.location || 'Europe')), ts: (x.created_at || 0) * 1000, source: 'Arbeitnow', section: 'interns', w: 1 }));
  } },
  { id: 'devpost', name: 'Devpost hackathons', section: 'hacks', run: async () => {
      const j = JSON.parse(await getText('https://devpost.com/api/hackathons?status%5B%5D=open&status%5B%5D=upcoming&order_by=deadline&per_page=30'));
      return (j.hackathons || []).map(x => ({ id: x.url, url: x.url, title: x.title, summary: [x.displayed_location && x.displayed_location.location, x.submission_period_dates, x.prize_amount ? 'Prizes ' + strip(x.prize_amount) : '', (x.themes || []).map(t => t.name).slice(0, 3).join(', ')].filter(Boolean).join(' · '), ts: 0, source: 'Devpost', section: 'hacks', w: 2 }));
  } }
];

const customSources = () => (S.custom || []).map(c => ({ id: c.id, name: c.name + ' (custom)', section: c.section, run: async () => parseFeed(await getText(c.url), { name: c.name, section: c.section, w: 2 }) }));
const activeSources = () => SOURCES.concat(customSources()).filter(s => !(S.off || {})[s.id]);
const sec = name => activeSources().filter(s => s.section === name).map(s => s.id);

let renderTimer;
const queueRender = () => { clearTimeout(renderTimer); renderTimer = setTimeout(render, 120); };
async function refresh(force) {
  const due = activeSources().filter(s => force || !S.data[s.id] || Date.now() - S.data[s.id].at > 30 * 6e4);
  if (!due.length) return;
  $('#status').textContent = 'Updating\u2026';
  await Promise.allSettled(due.map(async s => {
    try {
      const items = await s.run();
      const t = Date.now();
      items.forEach(i => { if (!S.firstSeen[i.id]) S.firstSeen[i.id] = t; });
      S.data[s.id] = { at: t, items, error: null };
    } catch (e) {
      S.data[s.id] = Object.assign({ at: 0, items: [] }, S.data[s.id], { error: String(e.message || e) });
    }
    queueRender();
  }));
  const keys = Object.keys(S.firstSeen);
  if (keys.length > 4000) keys.sort((a, b) => S.firstSeen[a] - S.firstSeen[b]).slice(0, keys.length - 3000).forEach(k => delete S.firstSeen[k]);
  save(); render();
}

/* ---------- ranking ---------- */
function ranker() {
  const res = S.interests.filter(Boolean).map(k => new RegExp((k.length <= 3 ? '\\b' : '') + esc(k) + (k.length <= 3 ? '\\b' : ''), 'i'));
  return it => {
    const text = it.title + ' ' + it.summary;
    const m = res.reduce((n, r) => n + (r.test(text) ? 1 : 0), 0);
    const age = it.ts ? (Date.now() - it.ts) / 864e5 : (Date.now() - (S.firstSeen[it.id] || Date.now())) / 864e5;
    return { s: m * 3 + it.w + Math.max(0, 4 - age), m };
  };
}
function pool(ids, maxDays, strict) {
  const sc = ranker(), seen = new Set(), out = [];
  ids.forEach(id => ((S.data[id] || {}).items || []).forEach(i => {
    const k = i.title.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 60);
    const age = i.ts ? (Date.now() - i.ts) / 864e5 : 0;
    if (seen.has(k) || age > maxDays) return;
    seen.add(k); const r = sc(i); out.push(Object.assign({ score: r.s, m: r.m }, i));
  }));
  out.sort((a, b) => b.score - a.score);
  if (strict && S.filterMode) { const f = out.filter(i => i.m > 0); if (f.length >= 2) return f; }
  return out;
}

/* ---------- look ---------- */
const TAB_NAMES = { today: 'Today', opps: 'Opportunities', learn: 'Learn', saved: 'Saved' };
function applyLook(l) {
  const r = document.documentElement;
  r.dataset.mode = l.mode === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : l.mode;
  r.dataset.tone = l.tone;
  r.style.setProperty('--zoom', l.size / 100);
  try { localStorage.setItem('inv_look', JSON.stringify(l)); } catch (e) {}
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (S && S.look.mode === 'auto') applyLook(S.look); });
/* Random quotes: a pool of real attributed quotes from ZenQuotes is kept locally, with the built-in lines as backup. */
async function refillQuotes() {
  if ((S.qpool || []).length >= 5) return;
  try {
    const j = JSON.parse(await getText('https://zenquotes.io/api/quotes'));
    const add = j.filter(x => x && x.q && x.a && x.a !== 'zenquotes.io').map(x => ({ q: String(x.q).trim(), a: String(x.a).trim() }));
    if (add.length) { S.qpool = (S.qpool || []).concat(add).slice(0, 100); save(); }
  } catch (e) {}
}
function pickQuote() {
  const mine = (S.myQuotes || []).filter(Boolean), pool = S.qpool || [];
  if (pool.length && !(S.quoteOnly && mine.length) && (!mine.length || Math.random() < .7)) { const x = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; save(); return x; }
  const list = mine.length ? (S.quoteOnly ? mine : mine.concat(QUOTES)) : QUOTES;
  return { q: list[Math.floor(Math.random() * list.length)], a: '' };
}
function showQuote() {
  const x = pickQuote();
  $('#quote').replaceChildren(x.q, x.a && h('span', { class: 'qa' }, '\u2014 ' + x.a));
  $('#qsrc').replaceChildren(...(x.a ? ['Quotes by ', h('a', { href: 'https://zenquotes.io/', target: '_blank', rel: 'noopener noreferrer' }, 'ZenQuotes')] : []));
  refillQuotes();
}
function buildTabs() {
  $('#tabs').replaceChildren(...S.tabOrder.map(t => h('button', { class: 'tab', 'data-t': t, onclick: () => setTab(t) }, TAB_NAMES[t])));
}

/* ---------- rendering ---------- */
const SKILLS = [
  ['Python', /\bpython\b/i], ['C / C++', /\bc\+\+|\bembedded c\b/i], ['Verilog / SystemVerilog', /verilog/i], ['VLSI & chip design', /vlsi|chip design|\basic\b|\beda\b/i],
  ['FPGA', /\bfpga/i], ['RISC-V', /risc-v|riscv/i], ['Embedded systems', /embedded|firmware|microcontroller/i], ['CUDA & GPU programming', /cuda|\bgpu/i],
  ['PyTorch & ML', /pytorch|machine learning|deep learning/i], ['LLMs & GenAI', /\bllm|generative|large language|agentic/i], ['Edge AI / TinyML', /edge ai|tinyml|on-device/i],
  ['5G / 6G / RAN', /\b5g\b|\b6g\b|open ran|\bran\b/i], ['Signal processing', /signal processing|dsp\b/i], ['Chiplets & packaging', /chiplet|packaging|\bhbm/i],
  ['Photonics', /photonic|optical/i], ['Rust', /\brust\b/i], ['Linux', /\blinux\b/i], ['Cybersecurity', /security|cyber/i], ['Robotics', /robot/i], ['Cloud & DevOps', /\baws\b|kubernetes|devops|cloud/i]
];
const link = (it, cls) => h('a', { href: safeUrl(it.url), target: '_blank', rel: 'noopener noreferrer', class: cls }, it.title);
const saveBtn = (it, deadline) => h('button', { class: 'save', title: 'Save to your links', onclick: () => toggleSave(it, deadline) }, isSaved(it.id) ? '\u2605 Saved' : '\u2606 Save');
const meta = (it, extra) => h('div', { class: 'meta' }, isNew(it) && h('span', { class: 'new' }, 'NEW'), h('span', {}, it.source), h('span', {}, ago(it.ts || S.firstSeen[it.id])), extra, saveBtn(it));
const story = it => h('div', { class: 'item' }, meta(it), h('h4', {}, link(it)), it.summary && h('p', {}, it.summary));
const fill = (sel, nodes, empty) => $(sel).replaceChildren(...(nodes.length ? nodes : [h('div', { class: 'empty' }, empty || 'Nothing yet. If this stays empty, open Source status at the bottom.')]));
const G = (q, week) => 'https://www.google.com/search?q=' + encodeURIComponent(q) + (week ? '&tbs=qdr:w' : '');

function renderFind() {
  const q = S.field || 'engineering', y = new Date().getFullYear();
  const grp = (t, arr) => h('div', { class: 'grp' }, h('b', {}, t), h('div', { class: 'links' }, arr.map(x => h('a', { href: x[1], target: '_blank', rel: 'noopener noreferrer' }, x[0] + ' \u2197'))));
  $('#find').replaceChildren(
    grp('Internships', [['Google, past week', G(q + ' internship ' + y, 1)], ['Internshala', G('site:internshala.com ' + q + ' internship', 1)], ['Unstop', G('site:unstop.com ' + q + ' internship', 1)], ['Naukri', G('site:naukri.com ' + q + ' intern', 1)], ['LinkedIn', 'https://www.linkedin.com/jobs/search/?keywords=' + encodeURIComponent(q + ' intern') + '&f_TPR=r604800']]),
    grp('Hackathons & competitions', [['Google, past week', G(q + ' hackathon students India', 1)], ['Unstop', G('site:unstop.com ' + q + ' hackathon', 1)], ['Devfolio', G('site:devfolio.co hackathon', 1)], ['MLH', 'https://mlh.io/seasons/' + (y + 1) + '/events'], ['Smart India Hackathon', 'https://www.sih.gov.in/']]),
    grp('Your interests, this week', S.interests.slice(0, 3).flatMap(i => [[i + ' news', G(i + ' news', 1)], [i + ' internships', G(i + ' internship', 1)]])),
    grp('Scholarships & programmes', [['Google, past week', G(q + ' scholarship OR fellowship students ' + y, 1)], ['Buddy4Study', G('site:buddy4study.com ' + q + ' scholarship', 1)], ['Internshala trainings', 'https://trainings.internshala.com/']])
  );
}
function renderSkills() {
  const all = activeSources().flatMap(s => (S.data[s.id] || {}).items || []).map(i => i.title + ' ' + i.summary);
  const extra = (S.extraSkills || []).map(n => [n, new RegExp('(?<![a-z0-9])' + esc(n) + '(?![a-z0-9])', 'i')]);
  const rows = SKILLS.concat(extra).map(([n, re]) => ({ n, c: all.filter(t => re.test(t)).length }));
  const have = rows.some(r => r.c > 0);
  const top = (have ? rows.sort((a, b) => b.c - a.c) : rows).slice(0, 8), max = Math.max(1, ...top.map(r => r.c));
  fill('#skills', top.map(r => h('div', { class: 'skill' }, h('b', {}, r.n), h('div', { class: 'bar' }, h('i', { style: 'width:' + Math.round(r.c / max * 100) + '%' })), h('a', { href: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(r.n + ' tutorial for beginners'), target: '_blank', rel: 'noopener noreferrer' }, r.c + ' mentions \u00b7 Learn \u2197'))), 'Skills appear once feeds have loaded.');
}
function renderSaved() {
  fill('#bm-list', BM.map(b => { let host = ''; try { host = new URL(b.url).hostname.replace(/^www\./, ''); } catch (e) {}
    return h('div', { class: 'item' }, h('div', {}, h('h4', {}, link(b)), h('div', { class: 'meta' }, h('span', {}, host), h('span', {}, 'saved ' + ago(b.added)), b.deadline && h('span', { class: dayDiff(b.deadline) <= 7 ? 'hot' : '' }, 'deadline ' + b.deadline))),
      h('button', { class: 'save', onclick: () => { BM = BM.filter(x => x.id !== b.id); saveBM(); render(); } }, '\u2715')); }), 'No saved links yet. Star any story, or paste a link above.');
}
const isoToday = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const daysTo = iso => Math.round((new Date(iso + 'T00:00:00') - new Date(isoToday() + 'T00:00:00')) / 864e5);
const whenLabel = iso => { const n = daysTo(iso); return n < 0 ? 'overdue ' + (-n) + ' d' : n === 0 ? 'today' : n === 1 ? 'tomorrow' : n + ' d left'; };
function renderReminders() {
  const notes = (S.reminders || []).map(r => Object.assign({ kind: 'note' }, r));
  const saved = BM.filter(b => b.deadline && daysTo(b.deadline) >= 0).map(b => ({ kind: 'saved', id: 'bm:' + b.id, text: b.title, url: b.url, date: b.deadline }));
  const rank = r => r.done ? 2 : r.date ? 0 : 1;
  const all = notes.concat(saved).sort((x, y) => rank(x) - rank(y) || String(x.date || '').localeCompare(String(y.date || ''))).slice(0, 10);
  $('#remlist').replaceChildren(...(all.length ? all.map(r => {
    const urgent = r.date && !r.done && daysTo(r.date) <= 1;
    const label = h('span', { class: 't' }, r.url ? link({ url: r.url, title: r.text }) : r.text);
    return h('li', { class: r.done ? 'done' : '' },
      r.kind === 'note' ? h('label', {}, h('input', { type: 'checkbox', checked: r.done ? '' : null, onchange: () => { const t = S.reminders.find(x => x.id === r.id); if (t) { t.done = !t.done; save(); render(); } } }), label) : h('label', {}, '\u2605', label),
      h('span', { class: 'when' + (urgent ? ' hot' : '') }, r.date ? whenLabel(r.date) : ''),
      r.kind === 'note' ? h('button', { class: 'save', title: 'Delete', onclick: () => { S.reminders = S.reminders.filter(x => x.id !== r.id); save(); render(); } }, '\u2715') : null);
  }) : [h('li', {}, h('span', { class: 'empty' }, 'No reminders yet. Add one below, or save an opportunity that has a deadline.'))]));
}
function render() {
  const N = S.perSection || 4, used = new Set();
  const take = (arr, n) => arr.filter(i => !used.has(i.id)).slice(0, n).map(i => (used.add(i.id), i));
  const front = take(pool(sec('silicon').concat(sec('startups'), sec('world')), 5), 5);
  if (front[0]) { const l = front[0]; $('#lead').replaceChildren(h('div', { class: 'lead item' }, meta(l), h('h3', {}, link(l)), l.summary && h('p', {}, l.summary))); } else $('#lead').replaceChildren(h('div', { class: 'empty' }, 'Fetching today\u2019s edition\u2026'));
  fill('#side', front.slice(1).map(story));
  fill('#silicon-l', take(pool(sec('silicon'), 10, true), N).map(story));
  fill('#startups-l', take(pool(sec('startups'), 10, true), N).map(story));
  fill('#world-l', take(pool(sec('world'), 5), N).map(story));
  fill('#jobs-l', take(pool(sec('jobs'), 14), N).map(story));
  fill('#fun-l', take(pool(sec('fun'), 7), N).map(story));
  fill('#research-l', pool(sec('research'), 21, true).slice(0, Math.ceil(N * 2 / 3) * 3).map(i => h('div', { class: 'item' }, meta(i, h('span', {}, 'preprint')), h('h4', {}, link(i)), h('p', {}, i.summary))));
  fill('#interns-l', pool(sec('interns'), 45).slice(0, N * 2).map(i => h('div', { class: 'item' }, meta(i), h('h4', {}, link(i)), h('p', {}, i.summary), h('div', { class: 'meta' }, h('span', { class: 'warn' }, 'Deadline and eligibility: see listing')))), 'No new internships right now. Use the search links below.');
  const cur = CURATED_HACKS.filter(c => dayDiff(c.deadline) >= 0).sort((a, b) => a.deadline > b.deadline ? 1 : -1).map(c => {
    const n = dayDiff(c.deadline), it = { id: c.id, title: c.title, url: c.url, source: 'Curated', ts: 0, summary: c.meta };
    return h('div', { class: 'item' }, h('div', { class: 'meta' }, h('span', {}, 'Curated \u00b7 verified 15 Nov 2026'), h('span', { class: n <= 7 ? 'hot' : '' }, 'Deadline ' + c.deadline + ' (' + n + ' d left)'), saveBtn(it, c.deadline)), h('h4', {}, link(it)), h('p', {}, c.meta));
  });
  fill('#hacks-l', cur.concat(pool(sec('hacks'), 9999).slice(0, Math.max(2, N * 2 - cur.length)).map(i => h('div', { class: 'item' }, meta(i), h('h4', {}, link(i)), h('p', {}, i.summary)))), 'No hackathons found right now. Use the search links below.');
  renderReminders();
  renderSkills(); renderSaved(); renderFind();
  const newCount = activeSources().reduce((n, s) => n + ((S.data[s.id] || {}).items || []).filter(isNew).length, 0);
  $('#status').textContent = newCount ? newCount + ' new since your last visit' : (S.prevVisit ? 'Nothing new since your last visit' : 'First edition');
  $('#sources').replaceChildren(...activeSources().map(s => { const d = S.data[s.id]; return h('span', { class: d && d.error ? 'warn' : '' }, s.name + ': ' + (d ? (d.error ? 'failed (' + d.error + ')' + (d.at ? ', last good ' + ago(d.at) : '') : 'verified ' + ago(d.at)) : 'pending')); }));
}
function setTab(t) {
  S.tab = t; save();
  document.querySelectorAll('.pane').forEach(p => { p.hidden = p.id !== 'pane-' + t; });
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b.dataset.t === t));
}

/* ---------- front-page boxes: word of the day, on this day ---------- */
const pad2 = n => String(n).padStart(2, '0');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const HIST_RE = /invent|comput|radio|telephone|telegraph|satellite|transistor|laser|spacecraft|space station|launch|patent|electric|signal|wireless|internet|network|software|robot|nobel|scien|physic|engineer|discover|telescope|microprocessor/i;
let histMsg = 'Loading\u2026';
const histYear = y => y < 0 ? (-y) + ' BC' : String(y);
function drawHistory() {
  const box = $('#hist-l'); if (!box) return;
  const d = new Date(), key = pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  const items = S.hist && S.hist.key === key ? S.hist.items : [];
  $('#hist-h').textContent = 'On this day \u00b7 ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
  box.replaceChildren(
    ...(items.length ? items.map(i => h('div', { class: 'hist' }, h('b', {}, histYear(i.year)), h('span', {}, i.text, i.url && h('a', { class: 'more', href: safeUrl(i.url), target: '_blank', rel: 'noopener noreferrer' }, 'Read \u2197')))) : [h('div', { class: 'empty' }, histMsg)]),
    h('div', { class: 'src' }, 'Source: ', h('a', { href: 'https://en.wikipedia.org/wiki/' + MONTHS[d.getMonth()] + '_' + d.getDate(), target: '_blank', rel: 'noopener noreferrer' }, 'Wikipedia'), ', picked for science and technology first.'));
}
async function loadHistory() {
  const d = new Date(), mm = pad2(d.getMonth() + 1), dd = pad2(d.getDate()), key = mm + '-' + dd;
  if (S.hist && S.hist.key === key && S.hist.items.length) { drawHistory(); return; }
  histMsg = 'Loading\u2026'; drawHistory();
  try {
    const j = JSON.parse(await getText('https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/' + mm + '/' + dd));
    const all = (j.selected || []).filter(x => x.text && typeof x.year === 'number').map(x => {
      const p = (x.pages || [])[0], u = p && p.content_urls && p.content_urls.desktop && p.content_urls.desktop.page;
      return { year: x.year, text: x.text, url: u || '', tech: HIST_RE.test(x.text) };
    });
    if (!all.length) throw new Error('no entries');
    const pick = all.filter(i => i.tech).concat(all.filter(i => !i.tech)).slice(0, 4).sort((a, b) => a.year - b.year).map(i => ({ year: i.year, text: i.text, url: i.url }));
    S.hist = { key, items: pick }; save();
  } catch (e) { histMsg = 'Could not load today\u2019s entries (' + (e.message || e) + '). Press Refresh to retry.'; }
  drawHistory();
}

/* Built-in list, one word per day. Definitions are written for this list, not fetched. */
const WORDS = [
  ['perspicacious', 'adjective', 'Having a ready insight into things; quick to see through a problem.'],
  ['ephemeral', 'adjective', 'Lasting for a very short time.'],
  ['sanguine', 'adjective', 'Optimistic, especially when things look difficult.'],
  ['laconic', 'adjective', 'Using very few words.'],
  ['ubiquitous', 'adjective', 'Present or found everywhere.'],
  ['equanimity', 'noun', 'Calmness and even temper, especially under stress.'],
  ['pragmatic', 'adjective', 'Dealing with things sensibly and realistically rather than ideally.'],
  ['obfuscate', 'verb', 'To make something unclear or harder to understand.'],
  ['tenacious', 'adjective', 'Holding firmly to a goal; persistent.'],
  ['ameliorate', 'verb', 'To make something bad or unsatisfactory better.'],
  ['cogent', 'adjective', 'Clear, logical and convincing.'],
  ['meticulous', 'adjective', 'Showing great attention to detail; very careful.'],
  ['paradigm', 'noun', 'A typical model of something, or a framework of ideas within which a field works.'],
  ['ineffable', 'adjective', 'Too great or extreme to be put into words.'],
  ['resilient', 'adjective', 'Able to recover quickly from difficulties.'],
  ['nascent', 'adjective', 'Just coming into existence and beginning to develop.'],
  ['salient', 'adjective', 'Most noticeable or most important.'],
  ['heuristic', 'noun', 'A practical rule of thumb that usually gets a good-enough answer without guaranteeing the best one.'],
  ['idempotent', 'adjective', 'Giving the same result no matter how many times it is applied.'],
  ['orthogonal', 'adjective', 'At right angles; in a wider sense, independent of one another.'],
  ['stochastic', 'adjective', 'Randomly determined; following a probability pattern that can be analysed but not predicted exactly.'],
  ['serendipity', 'noun', 'Finding something valuable by happy accident.'],
  ['quixotic', 'adjective', 'Extremely idealistic and not practical.'],
  ['egregious', 'adjective', 'Outstandingly bad; shocking.'],
  ['magnanimous', 'adjective', 'Generous or forgiving, especially towards a rival.'],
  ['perfunctory', 'adjective', 'Done with minimum effort, as a matter of routine.'],
  ['alacrity', 'noun', 'Brisk and cheerful readiness.'],
  ['lucid', 'adjective', 'Clearly expressed and easy to understand.'],
  ['vicissitude', 'noun', 'A change of circumstances, usually an unwelcome one.'],
  ['zenith', 'noun', 'The highest point reached.'],
  ['cacophony', 'noun', 'A harsh, jarring mixture of sounds.'],
  ['eloquent', 'adjective', 'Fluent and persuasive in speech or writing.'],
  ['axiom', 'noun', 'A statement accepted as true and used as the starting point for reasoning.'],
  ['latent', 'adjective', 'Existing, but not yet developed or visible.'],
  ['entropy', 'noun', 'A measure of disorder; in information theory, a measure of uncertainty.'],
  ['convolution', 'noun', 'In mathematics, an operation that combines two functions into a third; more loosely, something intricately twisted.'],
  ['attenuate', 'verb', 'To reduce the force, amplitude or effect of something, such as a signal.'],
  ['transient', 'adjective', 'Lasting only briefly; in electronics, a short-lived burst before a system settles.'],
  ['dichotomy', 'noun', 'A division into two sharply different or opposed parts.'],
  ['rigorous', 'adjective', 'Extremely thorough and careful; strictly precise.'],
  ['conundrum', 'noun', 'A confusing problem or question with no easy answer.'],
  ['gregarious', 'adjective', 'Fond of company; sociable.'],
  ['inexorable', 'adjective', 'Impossible to stop or prevent.']
];
function drawWord(x) {
  $('#word-b').replaceChildren(h('div', { class: 'wotd' },
    h('div', { class: 'l' },
      h('div', { class: 'w' }, x.url ? h('a', { href: safeUrl(x.url), target: '_blank', rel: 'noopener noreferrer', title: 'Open the full entry' }, x.word) : x.word),
      x.phon && h('div', { class: 'ph' }, x.phon),
      x.pos && h('span', { class: 'pos' }, x.pos)),
    h('div', { class: 'r' },
      h('p', { class: 'def' }, x.def || 'Open the entry for the meaning.'),
      x.ex && h('p', { class: 'ex' }, '\u201c' + x.ex.replace(/^[\u201c"]|[\u201d"]$/g, '') + '\u201d'))),
    h('div', { class: 'src' }, 'Source: ' + x.src, x.url && [' \u00b7 ', h('a', { href: safeUrl(x.url), target: '_blank', rel: 'noopener noreferrer' }, 'Full entry \u2197')]));
}
/* Today's word comes from Dictionary.com. The meaning is looked up in a free dictionary API. */
async function dictionaryComWord() {
  try {
    const html = await getText('https://www.dictionary.com/word-of-the-day');
    const m = html.match(/href=["'](?:https?:\/\/www\.dictionary\.com)?\/browse\/([^"'?#\/]+)/i);
    if (m) return decodeURIComponent(m[1]);
  } catch (e) {}
  const it = parseFeed(await getText('https://www.dictionary.com/e/word-of-the-day/?feed=wotd-podcasts'), { name: 'Dictionary.com', section: 'fun', w: 1 })[0];
  const w = it && it.title.replace(/^word of the day\s*[:\-\u2013|]\s*/i, '').split(/\s*[|\u2013\u2014]\s*/)[0].trim();
  if (!w || w.split(/\s+/).length > 3) throw new Error('no word found');
  return w;
}
async function wordDetails(w) {
  try {
    const e = JSON.parse(await getText('https://api.dictionaryapi.dev/v2/entries/en/' + encodeURIComponent(w.replace(/-/g, ' '))))[0];
    const mean = (e.meanings || [])[0] || {}, d = (mean.definitions || [])[0] || {};
    return { phon: e.phonetic || ((e.phonetics || []).find(p => p.text) || {}).text || '', pos: mean.partOfSpeech || '', def: d.definition || '', ex: d.example || '' };
  } catch (e) { return { phon: '', pos: '', def: '', ex: '' }; }
}
async function loadWord(doy, force) {
  if (!force && S.wotd && S.wotd.v === 3 && S.wotd.key === isoToday()) { drawWord(S.wotd); return; }
  try {
    const word = await dictionaryComWord(), det = await wordDetails(word);
    const x = Object.assign({ v: 3, key: isoToday(), word, src: 'Dictionary.com', url: 'https://www.dictionary.com/browse/' + encodeURIComponent(word) }, det);
    S.wotd = x; save(); drawWord(x); return;
  } catch (e) {}
  try {
    const txt = await getText('https://www.merriam-webster.com/wotd/feed/rss2');
    const it = parseFeed(txt, { name: 'Merriam-Webster', section: 'fun', w: 1 })[0];
    const d = new DOMParser().parseFromString(txt, 'text/xml').querySelector('item,entry');
    const x = { v: 3, key: isoToday(), word: it.title.replace(/^word of the day:\s*/i, ''), phon: '', pos: '', def: (strip(tx(d, 'merriam:shortdef')) || it.summary || '').slice(0, 220), ex: '', src: 'Merriam-Webster (Dictionary.com unavailable)', url: it.url };
    S.wotd = x; save(); drawWord(x); return;
  } catch (e) {}
  const [w, pos, def] = WORDS[doy % WORDS.length];
  drawWord({ word: w, phon: '', pos, def, ex: '', src: 'built-in INVICTUS word list (live sources unavailable)', url: 'https://en.wiktionary.org/wiki/' + encodeURIComponent(w) });
}
function applyWidgets() {
  const w = S.widgets;
  $('#w-word').hidden = !w.word; $('#w-hist').hidden = !w.hist;
  $('#widgets').hidden = !(w.word || w.hist);
}

/* ---------- init ---------- */
(async function init() {
  await load();
  const d = new Date(), doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), hr = d.getHours();
  const greet = () => (hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening') + (S.name ? ', ' + S.name : '');
  $('#date').textContent = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('#edition').textContent = 'Edition No. ' + doy + ' \u00b7 ' + d.getFullYear();
  $('#greet').textContent = greet();
  applyLook(S.look);
  try { $('#ver').textContent = 'INVICTUS v' + chrome.runtime.getManifest().version; } catch (e) {}
  showQuote();
  $('#qnew').addEventListener('click', showQuote);
  buildTabs();
  applyWidgets(); loadWord(doy); loadHistory();
  $('#refresh').addEventListener('click', () => { refresh(true); loadHistory(); loadWord(doy, true); });
  $('#remform').addEventListener('submit', e => { e.preventDefault(); const t = $('#rem-text').value.trim(); if (!t) return; S.reminders.push({ id: 'r' + Date.now(), text: t.slice(0, 120), date: $('#rem-date').value || null, done: false }); $('#rem-text').value = ''; $('#rem-date').value = ''; save(); render(); });
  $('#bmform').addEventListener('submit', e => { e.preventDefault(); let u = $('#bm-url').value.trim(); if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { const host = new URL(u).hostname; BM.unshift({ id: u, title: $('#bm-title').value.trim() || host, url: u, added: Date.now(), deadline: null }); } catch (err) { return; } $('#bm-url').value = ''; $('#bm-title').value = ''; saveBM(); render(); });
  const dlg = $('#dlg');
  let D = null;
  const drawOrder = () => { $('#s-order').replaceChildren(...D.tabOrder.map((t, i) => h('li', {}, h('span', {}, (i + 1) + '. ' + TAB_NAMES[t]), h('span', {},
    h('button', { type: 'button', onclick: () => { if (i > 0) { [D.tabOrder[i - 1], D.tabOrder[i]] = [D.tabOrder[i], D.tabOrder[i - 1]]; drawOrder(); } } }, '\u25b2'),
    h('button', { type: 'button', onclick: () => { if (i < 3) { [D.tabOrder[i + 1], D.tabOrder[i]] = [D.tabOrder[i], D.tabOrder[i + 1]]; drawOrder(); } } }, '\u25bc'))))); };
  const drawSources = () => {
    const rows = SOURCES.map(s => ({ id: s.id, name: s.name })).concat(D.custom.map(c => ({ id: c.id, name: c.name + ' (custom)', custom: true })));
    $('#s-sources').replaceChildren(...rows.map(s => h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: D.off[s.id] ? null : '', onchange: e => { if (e.target.checked) delete D.off[s.id]; else D.off[s.id] = 1; } }), s.name, s.custom ? h('button', { type: 'button', class: 'save', onclick: () => { D.custom = D.custom.filter(c => c.id !== s.id); drawSources(); } }, 'remove') : null)));
  };
  $('#c-add').addEventListener('click', async () => {
    const name = $('#c-name').value.trim(), url = $('#c-url').value.trim(), msg = $('#c-msg');
    if (!name || !/^https?:\/\//i.test(url)) { msg.textContent = 'Enter a name and a full https:// feed address.'; return; }
    try { const ok = await chrome.permissions.request({ origins: [new URL(url).origin + '/*'] }); if (!ok) { msg.textContent = 'Permission declined, so that site cannot be read.'; return; } } catch (e) { msg.textContent = 'Could not request permission for that site.'; return; }
    D.custom.push({ id: 'c' + Date.now(), name, url, section: $('#c-sec').value });
    $('#c-name').value = ''; $('#c-url').value = ''; msg.textContent = 'Added. Press Save to start fetching it.'; drawSources();
  });
  $('#s-export').addEventListener('click', () => {
    const { data, firstSeen, hist, wotd, qpool, ...rest } = S;
    const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify({ settings: rest, bookmarks: BM }, null, 2)], { type: 'application/json' })), download: 'invictus-backup.json' });
    document.body.append(a); a.click(); a.remove();
  });
  $('#s-import-btn').addEventListener('click', () => $('#s-import').click());
  $('#s-import').addEventListener('change', async e => {
    try {
      const j = JSON.parse(await e.target.files[0].text());
      if (!j.settings || typeof j.settings !== 'object') throw new Error('bad file');
      const { data, firstSeen, hist, wotd, qpool, ...rest } = j.settings;
      Object.assign(S, rest); S.widgets = Object.assign({ word: true, hist: true }, S.widgets); if (Array.isArray(j.bookmarks)) BM = j.bookmarks;
      save(); saveBM(); applyLook(S.look); buildTabs(); setTab(S.tab || 'today'); render(); refresh(false); applyWidgets(); $('#c-msg').textContent = 'Backup imported.';
    } catch (err) { $('#c-msg').textContent = 'That file is not a valid INVICTUS backup.'; }
    e.target.value = '';
  });
  const preview = () => { D.look = { tone: $('#s-tone').value, mode: $('#s-mode').value, size: +$('#s-size').value }; $('#s-size-v').textContent = D.look.size + '%'; applyLook(D.look); };
  ['#s-tone', '#s-mode', '#s-size'].forEach(s => { $(s).addEventListener('input', preview); $(s).addEventListener('change', preview); });
  $('#settings').addEventListener('click', () => {
    D = { tabOrder: S.tabOrder.slice(), look: Object.assign({}, S.look), off: Object.assign({}, S.off), custom: (S.custom || []).map(c => Object.assign({}, c)) };
    $('#s-filter').checked = !!S.filterMode; $('#s-skills').value = (S.extraSkills || []).join(', '); $('#c-msg').textContent = '';
    drawSources();
    $('#s-name').value = S.name; $('#s-field').value = S.field; $('#s-int').value = S.interests.join(', ');
    $('#s-tone').value = S.look.tone; $('#s-mode').value = S.look.mode; $('#s-size').value = S.look.size; $('#s-size-v').textContent = S.look.size + '%';
    $('#s-n').value = String(S.perSection); $('#s-first').checked = !!S.openFirst;
    $('#s-quotes').value = (S.myQuotes || []).join('\n'); $('#s-qonly').checked = !!S.quoteOnly;
    $('#s-wword').checked = !!S.widgets.word; $('#s-whist').checked = !!S.widgets.hist;
    drawOrder(); dlg.showModal();
  });
  $('#s-reset').addEventListener('click', () => { $('#s-int').value = DEF_INTERESTS.join(', '); });
  dlg.addEventListener('close', () => {
    if (dlg.returnValue === 'save') {
      S.name = $('#s-name').value.trim(); S.field = $('#s-field').value.trim() || 'engineering';
      S.interests = $('#s-int').value.split(',').map(x => x.trim()).filter(Boolean);
      S.look = D.look; S.perSection = +$('#s-n').value || 4; S.tabOrder = D.tabOrder; S.openFirst = $('#s-first').checked;
      S.myQuotes = $('#s-quotes').value.split('\n').map(x => x.trim().slice(0, 300)).filter(Boolean); S.quoteOnly = $('#s-qonly').checked;
      S.off = D.off; S.custom = D.custom; S.filterMode = $('#s-filter').checked; S.extraSkills = $('#s-skills').value.split(',').map(x => x.trim()).filter(Boolean);
      S.widgets = { word: $('#s-wword').checked, hist: $('#s-whist').checked };
      save(); applyLook(S.look); $('#greet').textContent = greet(); showQuote();
      applyWidgets();
      buildTabs(); setTab(S.tab); render(); refresh(false);
    } else applyLook(S.look); /* Close: undo the live preview */
    dlg.returnValue = '';
  });
  setTab(S.openFirst ? S.tabOrder[0] : (S.tab || 'today'));
  render();
  refresh(false);
  setInterval(() => refresh(false), 10 * 6e4);
})();
