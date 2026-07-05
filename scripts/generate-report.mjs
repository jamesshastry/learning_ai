#!/usr/bin/env node
/**
 * generate-report.mjs — Learning Library completion report generator.
 *
 * Audits every course in courses/ against what's actually on disk (not the
 * possibly-stale `status` field), then writes a self-contained HTML report.
 *
 * Usage:
 *   node scripts/generate-report.mjs [--open] [--out <path>]
 *   npm run report            # writes to exports/completion-report.html
 *   npm run report -- --open  # also opens it in the browser
 *
 * A lecture counts as COMPLETE when its directory has both notes.md and
 * concepts.yaml and the notes contain no LLM-error text. Gaps are listed
 * with a reason when one is known (see GAP_REASONS below).
 */
import { readFileSync, existsSync, readdirSync, writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import yaml from 'js-yaml';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// ---- args -----------------------------------------------------------------
const args = process.argv.slice(2);
const OPEN = args.includes('--open');
const outIdx = args.indexOf('--out');
const OUT = outIdx !== -1 && args[outIdx + 1]
  ? resolve(process.cwd(), args[outIdx + 1])
  : resolve(ROOT, 'exports', 'completion-report.html');

// Known reasons for lectures that can't be completed (no available source).
// Keyed by "<course>/<lectureId>". Anything else missing is treated as "pending".
const GAP_REASONS = {
  'cs4756/05': { tag: 'Auth-gated', reason: 'Slide PDF is auth-gated on Google Drive; download returns a login page. Recoverable if made public or downloaded while signed in.' },
  'cs4756/21': { tag: 'No source', reason: 'In-class prelim exam — no slides or lecture content exist to summarize.' },
  'cs4756/27': { tag: 'No source', reason: 'No slides were posted for this final lecture. Nothing to ingest unless materials are published later.' },
};

// ---- audit ----------------------------------------------------------------
const ERR_RE = /prepayment credits|API key not valid|"error":\s*\{|"code":\s*429/;

function findLectureFile(courseName, id, fname) {
  const dir = resolve(ROOT, 'courses', courseName, 'lectures');
  if (!existsSync(dir)) return null;
  const pid = String(id).padStart(2, '0');
  for (const d of readdirSync(dir)) {
    if (d.split('-')[0] === pid) {
      const p = resolve(dir, d, fname);
      if (existsSync(p)) return p;
    }
  }
  return null;
}

function auditCourse(name) {
  const cfg = yaml.load(readFileSync(resolve(ROOT, 'courses', name, 'course.yaml'), 'utf-8'));
  const lectures = cfg.lectures || [];
  const isSlides = lectures.some(l => l.slide_url) && !lectures.some(l => l.video_id);
  let done = 0, concepts = 0;
  const gaps = [];
  for (const l of lectures) {
    const notes = findLectureFile(name, l.id, 'notes.md');
    const cpts = findLectureFile(name, l.id, 'concepts.yaml');
    const complete = notes && cpts && !ERR_RE.test(readFileSync(notes, 'utf-8'));
    if (complete) {
      done++;
      try { concepts += (yaml.load(readFileSync(cpts, 'utf-8')).concepts || []).length; } catch {}
    } else {
      const info = GAP_REASONS[`${name}/${l.id}`] || { tag: 'Pending', reason: 'Not yet transcribed/summarized.' };
      gaps.push({ id: l.id, title: l.title, ...info });
    }
  }
  return {
    name,
    title: cfg.title || name,
    uni: cfg.university || '',
    instructor: cfg.instructor || '',
    n: lectures.length,
    done,
    concepts,
    gaps,
    tags: (cfg.tags || []).slice(0, 6),
    format: isSlides ? 'slides' : 'video',
  };
}

const courseDirs = readdirSync(resolve(ROOT, 'courses'))
  .filter(d => existsSync(resolve(ROOT, 'courses', d, 'course.yaml')));
const rows = courseDirs.map(auditCourse)
  .sort((a, b) => b.n - a.n); // biggest courses first

const totals = rows.reduce((t, r) => {
  t.lectures += r.n; t.done += r.done; t.concepts += r.concepts;
  t.gaps += r.gaps.length;
  return t;
}, { courses: rows.length, lectures: 0, done: 0, concepts: 0, gaps: 0 });
const pctOverall = Math.round(totals.done / totals.lectures * 100);

let owner = 'Learner';
try { owner = execSync('git config user.name', { cwd: ROOT }).toString().trim() || owner; } catch {}
const today = new Date().toISOString().split('T')[0];

// Flatten gaps for the gaps section
const allGaps = rows.flatMap(r => r.gaps.map(g => ({ course: r.title, courseName: r.name, ...g })));

// ---- html -----------------------------------------------------------------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const DATA_JSON = JSON.stringify(rows);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<base target="_blank">
<title>Learning Library — Completion Report</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,400;0,600;0,800;1,600&family=Karla:wght@400;500;700&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#f6efe2;--bg-tint:#efe4cf;--surface:#fffdf8;--surface-hover:#f9f2e4;
  --ink:#2b2115;--text-primary:#2b2115;--text-secondary:#7a6a52;
  --border:#e4d6bd;--border-strong:#cdb98f;--amber:#c8791b;--amber-deep:#9c5a10;
  --teal:#1f7a6d;--teal-deep:#155e53;--rose:#b5462f;--gold:#d9a441;
}
body.dark-mode{
  --bg:#171310;--bg-tint:#1f1a14;--surface:#221c15;--surface-hover:#2b241b;
  --ink:#f0e7d6;--text-primary:#f0e7d6;--text-secondary:#b0a189;
  --border:#3a3025;--border-strong:#544636;--amber:#e8a24a;--amber-deep:#c8791b;
  --teal:#4bbfab;--teal-deep:#2f9585;--rose:#e0745a;--gold:#e8bd63;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Karla',sans-serif;background:var(--bg);color:var(--text-primary);line-height:1.6;transition:background .4s,color .4s;background-image:radial-gradient(circle at 12% 8%, rgba(200,121,27,.08), transparent 42%),radial-gradient(circle at 88% 92%, rgba(31,122,109,.07), transparent 45%);background-attachment:fixed;}
.wrap{max-width:1180px;margin:0 auto;padding:0 1.5rem}
.hero{padding:4.5rem 0 2.5rem;position:relative}
.eyebrow{font-family:'Karla';font-weight:700;letter-spacing:.28em;text-transform:uppercase;font-size:.72rem;color:var(--amber-deep);margin-bottom:1rem;}
.hero h1{font-family:'Spectral';font-weight:800;font-size:clamp(2.6rem,6vw,4.6rem);line-height:1.02;letter-spacing:-.02em;color:var(--ink);max-width:16ch;}
.hero h1 em{font-style:italic;color:var(--amber);}
.hero .sub{margin-top:1.2rem;font-size:1.15rem;color:var(--text-secondary);max-width:60ch;}
.hero .sub code{font-family:'Spectral';background:var(--bg-tint);padding:.05rem .3rem;border-radius:4px}
.stamp{position:absolute;top:3.5rem;right:0;font-family:'Spectral';font-style:italic;font-weight:600;border:2px solid var(--teal);color:var(--teal);border-radius:50%;width:130px;height:130px;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-11deg);text-align:center;line-height:1.1;box-shadow:0 4px 16px rgba(31,122,109,.16);}
.stamp .big{font-size:2.1rem;font-weight:800;}
.stamp .sm{font-size:.62rem;letter-spacing:.15em;text-transform:uppercase;font-style:normal;font-family:'Karla';font-weight:700;margin-top:.15rem}
@media(max-width:680px){.stamp{display:none}}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin:2.5rem 0 1rem;}
@media(max-width:820px){.kpis{grid-template-columns:repeat(2,1fr)}}
.kpi{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:1.5rem 1.4rem;position:relative;overflow:hidden;transition:transform .25s,box-shadow .25s,border-color .25s;}
.kpi:hover{transform:translateY(-4px);box-shadow:0 12px 30px rgba(43,33,21,.10);border-color:var(--border-strong)}
.kpi .num{font-family:'Spectral';font-weight:800;font-size:2.9rem;line-height:1;color:var(--amber);}
.kpi .num.teal{color:var(--teal)}
.kpi .lbl{margin-top:.4rem;font-size:.82rem;color:var(--text-secondary);font-weight:500;letter-spacing:.02em}
.kpi .tick{position:absolute;top:1.2rem;right:1.3rem;font-size:1.1rem;opacity:.5}
.sec-head{display:flex;align-items:baseline;gap:1rem;margin:3.5rem 0 1.4rem}
.sec-head h2{font-family:'Spectral';font-weight:600;font-size:1.9rem;color:var(--ink);letter-spacing:-.01em}
.sec-head .rule{flex:1;height:1px;background:linear-gradient(90deg,var(--border-strong),transparent)}
.sec-head .count{font-size:.8rem;color:var(--text-secondary);font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.shelf{display:flex;flex-direction:column;gap:.9rem}
.course{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:1.25rem 1.5rem;display:grid;grid-template-columns:1fr auto;gap:.4rem 1.5rem;align-items:center;transition:border-color .25s,box-shadow .25s,transform .2s;}
.course:hover{border-color:var(--border-strong);box-shadow:0 8px 24px rgba(43,33,21,.08);transform:translateX(3px)}
.course.partial{background:linear-gradient(180deg,rgba(217,164,65,.05),transparent 60%)}
.course.full{background:linear-gradient(180deg,rgba(31,122,109,.04),transparent 60%)}
.c-main{min-width:0}
.c-title-row{display:flex;align-items:center;gap:.7rem;flex-wrap:wrap}
.c-title{font-family:'Spectral';font-weight:600;font-size:1.25rem;color:var(--ink)}
.c-meta{font-size:.8rem;color:var(--text-secondary);margin-top:.15rem}
.c-meta code{font-family:'Spectral'}
.badge{font-size:.62rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:.2rem .55rem;border-radius:20px;white-space:nowrap}
.badge.video{background:rgba(200,121,27,.13);color:var(--amber-deep)}
.badge.slides{background:rgba(31,122,109,.13);color:var(--teal-deep)}
.tags{display:flex;gap:.35rem;flex-wrap:wrap;margin-top:.55rem}
.tag{font-size:.68rem;color:var(--text-secondary);background:var(--bg-tint);border:1px solid var(--border);padding:.12rem .5rem;border-radius:6px}
.c-prog{min-width:230px}
@media(max-width:720px){.course{grid-template-columns:1fr}.c-prog{min-width:0}}
.prog-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.35rem}
.prog-frac{font-family:'Spectral';font-weight:800;font-size:1.15rem;color:var(--ink)}
.prog-frac small{font-size:.72rem;color:var(--text-secondary);font-weight:400;font-family:'Karla'}
.prog-pct{font-size:.78rem;font-weight:700;color:var(--teal)}
.prog-pct.warn{color:var(--amber-deep)}
.bar{height:9px;background:var(--bg-tint);border-radius:6px;overflow:hidden;border:1px solid var(--border)}
.bar span{display:block;height:100%;border-radius:6px;width:0;transition:width 1.1s cubic-bezier(.22,1,.36,1)}
.bar span.full{background:linear-gradient(90deg,var(--teal),var(--teal-deep))}
.bar span.partial{background:linear-gradient(90deg,var(--gold),var(--amber))}
.c-concepts{font-size:.74rem;color:var(--text-secondary);margin-top:.4rem;text-align:right}
.c-concepts b{color:var(--amber-deep);font-weight:700}
.gaps{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:1.8rem 2rem;margin-top:.5rem}
.gaps h3{font-family:'Spectral';font-weight:600;font-size:1.35rem;color:var(--ink);margin-bottom:.3rem}
.gaps .intro{font-size:.92rem;color:var(--text-secondary);margin-bottom:1.3rem;max-width:70ch}
.gap-row{display:flex;align-items:flex-start;gap:1rem;padding:.85rem 0;border-top:1px dashed var(--border)}
.gap-row:first-of-type{border-top:none}
.gap-icon{color:var(--rose);font-size:1.1rem;flex-shrink:0;margin-top:.1rem}
.gap-body{flex:1}
.gap-name{font-weight:700;color:var(--ink);font-size:.95rem}
.gap-name span{font-weight:400;color:var(--text-secondary);font-size:.82rem}
.gap-reason{font-size:.85rem;color:var(--text-secondary);margin-top:.1rem}
.gap-tag{font-size:.62rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:.15rem .5rem;border-radius:6px;background:rgba(181,70,47,.12);color:var(--rose);white-space:nowrap}
.alldone{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:2rem;text-align:center;color:var(--teal-deep);font-family:'Spectral';font-size:1.2rem;font-weight:600}
footer{margin:4rem 0 2rem;padding-top:1.2rem;border-top:1px solid var(--border);text-align:center;font-size:.72rem;color:var(--text-secondary)}
footer a{color:var(--amber-deep)}
</style>
</head>
<body>
<nav class="viz-menu" id="vizMenu" aria-label="Visualization controls">
    <button class="viz-menu-toggle" onclick="toggleMenu()" aria-label="Toggle menu" aria-expanded="false">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="3" y1="5" x2="15" y2="5"/><line x1="3" y1="9" x2="15" y2="9"/><line x1="3" y1="13" x2="15" y2="13"/>
        </svg>
    </button>
    <div class="viz-menu-panel" id="vizMenuPanel">
        <button onclick="toggleTheme()" class="viz-menu-item"><span class="viz-menu-icon" id="themeIcon">◐</span><span id="themeLabel">Toggle dark mode</span></button>
        <button onclick="window.print()" class="viz-menu-item"><span class="viz-menu-icon">⎙</span><span>Print / Save as PDF</span></button>
        <button onclick="toggleFullscreen()" class="viz-menu-item"><span class="viz-menu-icon" id="fsIcon">⛶</span><span id="fsLabel">Fullscreen</span></button>
    </div>
</nav>
<style>
.viz-menu{position:fixed;top:1rem;right:1rem;z-index:10000;font-family:inherit;}
.viz-menu-toggle{width:36px;height:36px;border-radius:8px;border:1px solid var(--border,#e2e8f0);background:var(--surface,#fff);color:var(--text-secondary,#64748b);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .15s,border-color .15s,transform .15s;box-shadow:0 2px 8px rgba(0,0,0,.1);}
.viz-menu-toggle:hover{background:var(--surface-hover,#f8fafc);border-color:var(--border-strong,#cbd5e1);transform:scale(1.05);}
.viz-menu-panel{position:absolute;top:calc(100% + 6px);right:0;min-width:200px;background:var(--surface,#fff);border:1px solid var(--border,#e2e8f0);border-radius:10px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.15);opacity:0;transform:translateY(-4px) scale(.97);pointer-events:none;transition:opacity .15s,transform .15s;}
.viz-menu.open .viz-menu-panel{opacity:1;transform:translateY(0) scale(1);pointer-events:auto;}
.viz-menu-item{display:flex;align-items:center;gap:10px;width:100%;padding:8px 12px;border:none;border-radius:7px;background:transparent;color:var(--text-primary,#0f172a);font-size:.85rem;cursor:pointer;text-align:left;transition:background .1s;font-family:inherit;}
.viz-menu-item:hover{background:var(--surface-hover,#f1f5f9);}
.viz-menu-icon{width:20px;text-align:center;font-size:1rem;flex-shrink:0;}
[data-animate]{opacity:0;transition-property:opacity,transform,filter;transition-duration:.6s;transition-timing-function:cubic-bezier(.22,1,.36,1);}
[data-animate="fade-up"]{transform:translateY(20px);}
[data-animate].is-visible{opacity:1;transform:none;filter:none;}
@media print{.viz-menu{display:none!important;}body{background:#fff!important;color:#000!important;}[data-animate]{opacity:1!important;transform:none!important;}@page{margin:1.5cm;}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;}[data-animate]{opacity:1!important;transform:none!important;}}
</style>
<div class="wrap">
  <header class="hero">
    <div class="stamp"><span class="big">${pctOverall}%</span><span class="sm">Complete</span></div>
    <div class="eyebrow">Personal Learning Library · Status Report</div>
    <h1>The <em>knowledge archive</em>, shelf by shelf.</h1>
    <p class="sub">A live audit of every course in the <code>learning_ai</code> repository — transcripts secured, notes written, concepts mapped. Generated ${today}.</p>
  </header>
  <section class="kpis">
    <div class="kpi" data-animate="fade-up" data-delay="0"><div class="tick">📚</div><div class="num">${totals.courses}</div><div class="lbl">Courses in the library</div></div>
    <div class="kpi" data-animate="fade-up" data-delay="80"><div class="tick">✓</div><div class="num teal" data-count="${totals.done}">0</div><div class="lbl">Lectures fully summarized</div></div>
    <div class="kpi" data-animate="fade-up" data-delay="160"><div class="tick">🕸️</div><div class="num" data-count="${totals.concepts}">0</div><div class="lbl">Concepts in the graph</div></div>
    <div class="kpi" data-animate="fade-up" data-delay="240"><div class="tick">⚑</div><div class="num" style="color:var(--rose)">${totals.gaps}</div><div class="lbl">Lectures outstanding</div></div>
  </section>
  <div class="sec-head"><h2>Courses</h2><div class="rule"></div><div class="count">${totals.done} / ${totals.lectures} lectures</div></div>
  <div class="shelf" id="shelf"></div>
  <div class="sec-head"><h2>Outstanding Gaps</h2><div class="rule"></div><div class="count">${allGaps.length} lecture${allGaps.length === 1 ? '' : 's'}</div></div>
  ${allGaps.length === 0
    ? `<div class="alldone" data-animate="fade-up">Nothing outstanding — every lecture across the library is complete.</div>`
    : `<div class="gaps" data-animate="fade-up">
    <h3>${allGaps.length} lecture${allGaps.length === 1 ? '' : 's'} remaining</h3>
    <p class="intro">These lectures are not yet complete. Where a lecture is blocked at the source (no usable material exists), the reason is noted so it's documented rather than silently skipped.</p>
    ${allGaps.map(g => `<div class="gap-row">
      <div class="gap-icon">▸</div>
      <div class="gap-body">
        <div class="gap-name">${esc(g.course)} · Lecture ${esc(g.id)} <span>— ${esc(g.title)}</span></div>
        <div class="gap-reason">${esc(g.reason)}</div>
      </div>
      <div class="gap-tag">${esc(g.tag)}</div>
    </div>`).join('\\n    ')}
  </div>`}
  <footer>
    ${esc(owner)} · ${today}<br>
    Generated by <code style="font-family:Spectral">scripts/generate-report.mjs</code> · run <code style="font-family:Spectral">npm run report</code> to refresh
  </footer>
</div>
<script>
const DATA = ${DATA_JSON};
const shelf = document.getElementById('shelf');
DATA.forEach((c, i) => {
  const pct = c.n ? Math.round(c.done / c.n * 100) : 0;
  const full = c.done === c.n;
  const el = document.createElement('div');
  el.className = 'course ' + (full ? 'full' : 'partial');
  el.setAttribute('data-animate','fade-up');
  el.setAttribute('data-delay', String(Math.min(i*50, 400)));
  const inst = c.instructor ? ' · ' + c.instructor : '';
  el.innerHTML = \`
    <div class="c-main">
      <div class="c-title-row">
        <span class="c-title">\${c.title}</span>
        <span class="badge \${c.format}">\${c.format === 'slides' ? '◫ Slides' : '▷ Video'}</span>
      </div>
      <div class="c-meta">\${c.uni}\${inst} · <code>\${c.name}</code></div>
      <div class="tags">\${c.tags.map(t=>\`<span class="tag">\${t}</span>\`).join('')}</div>
    </div>
    <div class="c-prog">
      <div class="prog-top">
        <span class="prog-frac">\${c.done}<small> / \${c.n} lectures</small></span>
        <span class="prog-pct \${full?'':'warn'}">\${pct}%</span>
      </div>
      <div class="bar"><span class="\${full?'full':'partial'}" data-w="\${pct}"></span></div>
      <div class="c-concepts"><b>\${c.concepts}</b> concepts mapped</div>
    </div>\`;
  shelf.appendChild(el);
});
const io = new IntersectionObserver((entries)=>{entries.forEach(e=>{if(!e.isIntersecting)return;const s=e.target.querySelector('span');s.style.width=s.getAttribute('data-w')+'%';io.unobserve(e.target);});},{threshold:.4});
document.querySelectorAll('.bar').forEach(b=>io.observe(b));
function countUp(el){const target=parseInt(el.getAttribute('data-count'),10);const dur=1400;const start=performance.now();function step(now){const p=Math.min((now-start)/dur,1);el.textContent=Math.round((1-Math.pow(1-p,3))*target).toLocaleString();if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);}
const cio=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target);}});},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
</script>
<script>
function toggleMenu(){const m=document.getElementById('vizMenu');const t=m.querySelector('.viz-menu-toggle');t.setAttribute('aria-expanded',m.classList.toggle('open'));}
document.addEventListener('click',e=>{const m=document.getElementById('vizMenu');if(m&&!m.contains(e.target))m.classList.remove('open');});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=document.getElementById('vizMenu');if(m)m.classList.remove('open');}});
function toggleTheme(){const d=document.body.classList.toggle('dark-mode');try{localStorage.setItem('ll-report-dark',d);}catch(e){}updateThemeLabel();}
function updateThemeLabel(){const d=document.body.classList.contains('dark-mode');const i=document.getElementById('themeIcon'),l=document.getElementById('themeLabel');if(i)i.textContent=d?'☀':'◐';if(l)l.textContent=d?'Light mode':'Dark mode';}
let saved=null;try{saved=localStorage.getItem('ll-report-dark');}catch(e){}
if(saved==='true'||(!saved&&window.matchMedia('(prefers-color-scheme: dark)').matches))document.body.classList.add('dark-mode');
updateThemeLabel();
function toggleFullscreen(){if(!document.fullscreenElement){document.documentElement.requestFullscreen().catch(()=>{});}else{document.exitFullscreen();}}
(function(){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('[data-animate]').forEach(el=>el.classList.add('is-visible'));return;}
const o=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const el=e.target;const d=parseInt(el.getAttribute('data-delay')||'0',10);if(d>0)setTimeout(()=>el.classList.add('is-visible'),d);else el.classList.add('is-visible');o.unobserve(el);}});},{threshold:.15});
document.querySelectorAll('[data-animate]').forEach(el=>o.observe(el));})();
</script>
</body>
</html>`;

// ---- write ----------------------------------------------------------------
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, html);

console.log(`Report written: ${OUT}`);
console.log(`  ${totals.courses} courses · ${totals.done}/${totals.lectures} lectures complete (${pctOverall}%) · ${totals.concepts} concepts`);
for (const r of rows) {
  const flag = r.done === r.n ? '' : `  (${r.gaps.length} outstanding)`;
  console.log(`  - ${r.name}: ${r.done}/${r.n}${flag}`);
}

if (OPEN) {
  try {
    const opener = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start' : 'xdg-open';
    execSync(`${opener} "${OUT}"`);
  } catch {}
}
