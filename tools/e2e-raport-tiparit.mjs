// Headless e2e: the printed report of the case (Level 1) and of the PIS dossier.
// Content and order as on the platform (case-management-print, case-pis-print).
// Empty fields have blank writing lines (3 for long text), empty table cells are blank, no "—".
// The full print is the stages reached, one after another, each as on its own print.
// Usage: node tools/e2e-raport-tiparit.mjs [baseUrl] [pdfDir]   (server must be running; pdfDir keeps the PDFs)
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = process.argv[2] || 'http://localhost:4310';
const DIR = process.argv[3] || mkdtempSync(join(tmpdir(), 'raport-'));
mkdirSync(DIR, { recursive: true });
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', '--no-first-run', '--remote-debugging-port=' + PORT,
  '--user-data-dir=' + mkdtempSync(join(tmpdir(), 'e2e-')), '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let ws, id = 0; const pending = new Map();
for (let i = 0; i < 50 && !ws; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
    ws = new WebSocket(list.find(t => t.type === 'page').webSocketDebuggerUrl);
  } catch { await sleep(200); }
}
await new Promise(r => ws.addEventListener('open', r));
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async expr => {
  const r = await send('Runtime.evaluate', { expression: `(async()=>{${H}${expr}})()`, awaitPromise: true, returnByValue: true });
  if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'eval error');
  return r.result.result.value;
};
const results = [];
const check = (name, ok, info) => { results.push({ name, ok }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  → ' + JSON.stringify(info)?.slice(0, 900))); };
let havePdfText = true; try { execFileSync('pdftotext', ['-v'], { stdio: 'ignore' }); } catch { havePdfText = false; }

const H = `const w=ms=>new Promise(r=>setTimeout(r,ms));
  const tab=async n=>{[...document.querySelectorAll('.tab')].find(b=>b.textContent.trim()===n).click(); await w(250);};
  const norm=s=>s.replace(/\\s+/g,' ').trim();
  const open=async h=>{location.hash='#/'; await w(300); location.hash=h; await w(500);};
  const act=async t=>{[...document.querySelectorAll('main button')].find(b=>/^Acțiuni/.test(b.textContent.trim())).click(); await w(150);
    [...document.querySelectorAll('.acmenu__list button,.rowmenu__list button')].find(b=>b.textContent.replace(/[^\\p{L} ]/gu,'').trim()===t).click(); await w(400);};
  // the report exactly as the print dialog would get it
  const report=async t=>{window.__p=0; window.print=()=>{window.__p++;}; await act(t); for(let i=0;i<30&&!window.__p;i++) await w(100);
    const r=document.getElementById('raport-tiparit'); const all=s=>[...r.querySelectorAll(s)].map(x=>norm(x.textContent));
    return {prints:window.__p, modal:!document.getElementById('modal-root').hidden, h1:all('h1'), h2:all('h2'), h3:all('h3'), h4:all('h4'), h5:all('h5'), p:all('p'), th:[...r.querySelectorAll('thead')].map(x=>[...x.querySelectorAll('th')].map(y=>y.textContent).join('|')),
      pairs:[...r.querySelectorAll('.raport__rand')].map(x=>[x.children[0].textContent,x.children[1].textContent,x.children[1].querySelectorAll('.raport__linie').length,!!x.closest('.raport__intrebari')]), rows:[...r.querySelectorAll('tbody tr')].map(x=>[...x.children].map(y=>y.textContent)), text:norm(r.textContent),
      blank:[...r.querySelectorAll('.raport__v')].filter(x=>!x.textContent.trim()&&!x.querySelector('.raport__linie')).length+[...r.querySelectorAll('td')].filter(x=>/^$|:\\s*$/.test(x.textContent)&&!x.closest('.raport__rand--loc')).length,
      dash:[...r.querySelectorAll('*')].filter(x=>!x.children.length&&/(^|\\s)—\\s*$/.test(x.textContent)).length, extra:r.querySelectorAll('input,select,textarea,button,svg,img,.badge,details,header,footer').length};};`;
const val = (o, k) => (o.pairs.find(p => p[0] === k) || [])[1];
const keys = o => o.pairs.map(p => p[0]).join('|');
const plain = o => o.pairs.filter(p => !p[3]).map(p => p[0]).join('|');
// fields that are text areas on screen; the open questions of the forms are added below
const LONG = ['Comentarii', 'Opinia beneficiarului', 'Intervenție de criză', 'Concluzii', 'Detalii', 'Comentariu'];
let OPEN = [];
// empty = blank lines, filled = none (a started value has one line after it)
const wrongLines = o => o.pairs.filter(([k, v, n, form]) => v.trim() ? n && !/(: | - )$/.test(v) : n !== ((form ? OPEN : LONG).includes(k) ? 3 : 1));
const line = (o, k) => { const x = o.pairs.find(p => p[0] === k); return !!x && x[1] === '' && x[2] > 0; };

const pdf = async name => {
  const r = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
  const file = join(DIR, name + '.pdf');
  writeFileSync(file, Buffer.from(r.result.data, 'base64'));
  if (!havePdfText) return null;
  const pages = execFileSync('pdftotext', ['-layout', file, '-']).toString().split('\f').slice(0, -1);
  return { pages, size: execFileSync('pdfinfo', [file]).toString().match(/Page size:\s+(.*)/)[1] };
};
// what the simplified report must not have
const REMOVED = /Generat la|Pagina \d|eSocial|Cartela beneficiarului|Componența EMD|Acordul de prelucrare|Semnătura|Semnatar|Istoric semnături|Istoric suspendări|Caz suspendat|Istoric comentarii|Responsabil de activitatea PIA|Formularul nu a fost completat|Nu a fost specificat/;
const HEADINGS = ['Inițiere caz', 'Evaluare inițială', 'Evaluare complexă', 'Elaborare PIA', 'Monitorizare și revizuire PIA', 'Închiderea cazului', 'Referire', 'Evaluare în serviciu', 'Elaborare PIS',
  'Monitorizare și revizuire PIS', 'Antetul Cazului', 'Informație generală'];
const common = (n, r, p, title, h2) => {
  check(n + ': browser dialog opens once, no modal', r.prints === 1 && !r.modal, [r.prints, r.modal]);
  check(n + ': title, header block and stage headings', r.h1.join() === title && r.h2.join() === h2.join(), [r.h1, r.h2]);
  check(n + ': nothing beyond the platform print', !REMOVED.test(r.text) && r.extra === 0 && r.blank === 0, [r.text.match(REMOVED), r.extra, r.blank]);
  check(n + ': empty fields have writing lines, no "—"', r.dash === 0 && !wrongLines(r).length, [r.dash, wrongLines(r)]);
  if (p) check(n + ': A4, no footer, no page ends with a stage heading', /A4/.test(p.size) && p.pages.every(t => !/Pagina \d+/.test(t) && !HEADINGS.includes(t.trim().split('\n').pop().trim()) && !/^G-\d+ · /.test(t.trim().split('\n').pop().trim())), [p.size, p.pages.map(t => t.trim().split('\n').pop())]);
};

// the PIA stage print is the "Plan individualizat de asistență (PIA)" form: boxed fields, tick boxes, portrait
const PIA_VULN = ['Venituri mici', 'Dizabilitate și/sau etate', 'Copil cu dizabilități', 'Copil în situație defavorizată', 'Violență în familie', 'Victima infracțiunilor', 'Refugiat'];
const PIA_TYPES = ['Referire la servicii sociale', 'Prestații sociale', 'Consiliere', 'Coordonare între instituții și servicii', 'Referire la alte servicii'];
const pia = () => evaluate(`await tab('Elaborare PIA'); const o=await report('Tipărire etapă'); const r=document.getElementById('raport-tiparit'); const T=x=>norm(x.textContent);
  const F=x=>[...x.querySelectorAll('.pia__camp')].map(y=>[T(y.children[0]),T(y.children[1])]); const B=x=>[...x.querySelectorAll('.pia__bifa')].map(y=>[T(y.children[1]),y.classList.contains('is-da')&&T(y.children[0])==='×']);
  o.head=T(r.querySelector('.pia__antet')); o.fields=F(r);
  o.boxes=[...r.querySelectorAll('.pia__caseta')].map(s=>({t:T(s.querySelector('h2')),ticks:B(s),goals:s.querySelectorAll('.pia__obiective > div').length,rows:s.querySelectorAll('tbody tr').length,
    m:[...s.querySelectorAll('.pia__masura')].map(x=>({cap:T(x.querySelector('.pia__cap')),f:F(x),b:B(x)}))})); return o;`);
const field = (o, k) => (o.fields.find(f => f[0] === k) || [])[1];
const mField = (m, k) => (m.f.find(f => f[0] === k) || [])[1];
const ticked = b => b.filter(x => x[1]).map(x => x[0]).join('|');
const piaCommon = (n, r, p, id, risks) => {
  check(n + ': browser dialog opens once, no modal, no controls', r.prints === 1 && !r.modal && r.extra === 0 && r.dash === 0, [r.prints, r.modal, r.extra, r.dash]);
  check(n + ': case id, stage and title in the header', r.head === `Caz ID ${id}Elaborare PIAPlan individualizat de asistență (PIA)`, r.head);
  check(n + ': sections of the model, in its order', r.boxes.map(b => b.t).join('|') === ['Detalii despre beneficiar', 'Detalii planului individualizat de asistență', ...Array.from({ length: risks }, (_, i) => 'Vulnerabilitatea ' + (i + 1)), 'Monitorizarea și revizuirea', 'Echipa multidisciplinară (după caz)', 'Concluzia managerului de caz', 'Opinia beneficiarului și semnături'].join('|'), r.boxes.map(b => b.t));
  const v = r.boxes.filter(b => /^Vuln/.test(b.t));
  check(n + ': vulnerability options, three goals, measure options', v.every(b => PIA_VULN.every((x, i) => b.ticks[i][0] === x) && b.goals === 3 && b.m.every(m => ['O1', 'O2', 'O3', ...PIA_TYPES, 'Personal', 'Familial', 'Pe durata vieții'].every(x => m.b.some(y => y[0] === x)))), v);
  const end = r.boxes.slice(-4);
  check(n + ': what the stage does not capture is blank', ['Data următoarei monitorizări', 'Rezultatul final urmărit, care permite evaluarea finală și, după caz, închiderea cazului', 'Semnătura', 'Data'].every(k => field(r, k) === '') && end[1].rows === 3 && end.every(b => !ticked(b.ticks)), [r.fields, end]);
  if (p) check(n + ': A4 portrait, case id and page number on every page', /^59[45][.\d]* x 84[12]/.test(p.size) && p.pages.every((t, i) => t.includes('Caz ID ' + id) && t.includes(`Pagina ${i + 1} din ${p.pages.length}`)), [p.size, p.pages.map(t => t.trim().split('\n').pop())]);
};

// the Complex Evaluation stage print is the form of each vulnerability (forms 6–10 and 12): common parts once, one block per form
const EC = { 'ec-de': [6, 'Dizabilitate și etate', 'DIZABILITATE ȘI/SAU ETATE', '14.'], 'ec-cd': [7, 'Copil cu dizabilități', 'COPIL CU DIZABILITĂȚI', '14. Capacitățile se evaluează în raport cu vârsta și dezvoltarea copilului.'],
  'ec-csd': [8, 'Copil în situație defavorizată', 'COPILULUI ÎN SITUAȚIE DEFAVORIZATĂ', '14.'], 'ec-vm': [9, 'Venituri Mici', 'VENITURI MICI', '14.'],
  'ec-vf': [10, 'Violență în familie', 'VIOLENȚĂ ÎN FAMILIE', '14, 86.1 și 87.1.'], 'ec-ref': [12, 'Refugiat', 'REFUGIAT', '14 și 86.3.'] };
const ec = async () => { const o = await evaluate(`await tab('Evaluare complexă'); const o=await report('Tipărire etapă'); const r=document.getElementById('raport-tiparit'); const T=x=>norm(x.textContent);
  const F=x=>[...x.querySelectorAll('.pia__camp')].map(y=>[T(y.children[0]),T(y.children[1])]); const B=x=>[...x.querySelectorAll('.pia__bifa')].map(y=>[T(y.children[1]),y.classList.contains('is-da')&&T(y.children[0])==='×']);
  const S=x=>[...x.querySelectorAll('.pia__caseta')].map(s=>({t:T(s.querySelector('h2')),b:B(s),f:F(s),q:[...s.querySelectorAll('.ec__q')].map(y=>T(y)),rows:[...s.querySelectorAll('tbody tr')].map(y=>[...y.children].map(T))}));
  o.head=T(r.querySelector('.pia__antet')); o.fields=F(r); o.boxes=S(r); o.titles=[...r.children].filter(x=>x.matches('.ec__titlu')).map(T); o.imgs=r.querySelectorAll('img').length;
  o.blocks=[...r.querySelectorAll('.ec__bloc')].map(x=>({title:x.querySelector('.ec__titlu')?T(x.querySelector('.ec__titlu')):'',part:T(x.querySelector('.ec__parte')),boxes:S(x)}));
  return o;`);
  // the page rules exist only in the print styles
  await send('Emulation.setEmulatedMedia', { media: 'print' });
  o.split = await evaluate(`const r=document.getElementById('raport-tiparit'); const keep=x=>{for(;x&&x!==r;x=x.parentElement) if(getComputedStyle(x).breakInside==='avoid') return true; return false;};
    return [...r.querySelectorAll('.ec__q,.pia__camp,.pia__bifa,tbody tr,.ec__parte,.ec__titlu,.ec__nota')].filter(x=>!keep(x)).map(x=>x.className+': '+norm(x.textContent).slice(0,40))
      .concat([...r.querySelectorAll('h2,h3,.ec__parte,.ec__titlu')].filter(x=>getComputedStyle(x).breakAfter!=='avoid'&&!x.closest('.ec__parte,.ec__titlu')).map(x=>'after '+norm(x.textContent)));`);
  await send('Emulation.setEmulatedMedia', { media: '' });
  return o;
};
const LISTS = ['Necesități', 'Se bifează', 'Se propune'];
const ecCommon = async (n, p, r, id, ids) => {
  check(n + ': browser dialog opens once, no modal, no controls, no "—"', r.prints === 1 && !r.modal && r.extra === r.imgs && !/—/.test(r.text), [r.prints, r.modal, r.extra, r.imgs]);
  check(n + ': case id, stage, number and title of the forms', r.head === `Caz ID ${id}Evaluare complexă` && r.titles.join('|').toUpperCase() === ids.map(x => `FORMULAR NR. ${EC[x][0]}EVALUARE COMPLEXĂ A VULNERABILITĂȚII ${EC[x][2]}`).join('|') && r.blocks.map(b => b.title).join('|') === (ids.length > 1 ? r.titles.join('|') : ''), [r.head, r.titles, r.blocks.map(b => b.title)]);
  // sections, questions and options come from the template of each form, in its order
  const want = await evaluate(`return ${JSON.stringify(ids)}.map(id=>{const t=DB.formulareOrdin.find(x=>x.id===id); return t.sections.slice(0,-2).filter(s=>s.title!=='Detalii evaluare complexă').map(s=>({t:s.title,q:s.questions.map(q=>({x:q.text,o:q.options.map(o=>o.text)}))}))})`);
  const letters = s => s.replace(/[^\p{L}\d]/gu, '').toLowerCase();
  const miss = [];
  want.forEach((secs, i) => {
    const B = r.blocks[i].boxes;
    if (B.length !== secs.length + 1 || B[B.length - 1].t !== 'Alte vulnerabilități identificate (pct. 69 și 92)') miss.push(B.map(b => b.t));
    secs.forEach((s, k) => {
      const b = B[k] || { t: '', b: [], f: [], q: [] }, all = letters(b.t + b.q.join(' ') + b.f.flat().join(' ') + b.b.map(x => x[0]).join(' '));
      if (!b.t.startsWith(s.t)) miss.push([s.t, b.t]);
      s.q.forEach(q => {
        if (!LISTS.includes(q.x) && q.o.length && !all.includes(letters(q.x))) miss.push(q.x);
        q.o.forEach(o => { if (!all.includes(letters(o))) miss.push(o); });
      });
    });
  });
  check(n + ': every section, question and option of the form, in its order', !miss.length, miss);
  check(n + ': rule note of each form', r.blocks.every((b, i) => b.part === 'Evaluarea situațieiSe completează potrivit regulilor de la pct. ' + EC[ids[i]][3]), r.blocks.map(b => b.part));
  const t = r.boxes.map(b => b.t), once = ['Detalii despre beneficiar', 'Detalii evaluare complexă', ids.includes('ec-vf') ? 'Echipa multidisciplinară teritorială (după caz)' : 'Echipa multidisciplinară (după caz)', 'Concluziile evaluării complexe', 'Semnături'];
  check(n + ': beneficiary, details, team, conclusions and signatures once, around the forms', once.every(x => t.filter(y => y === x).length === 1) && t.slice(0, 2).join() === once.slice(0, 2).join() && t.slice(-3).join() === once.slice(2).join(), t);
  check(n + ': rows, boxes and headings do not split', !r.split.length, r.split);
  if (p) {
    check(n + ': A4 portrait, case id and page number on every page', /^59[45][.\d]* x 84[12]/.test(p.size) && p.pages.every((x, i) => x.includes('Caz ID ' + id) && x.includes(`Pagina ${i + 1} din ${p.pages.length}`)), [p.size, p.pages.map(x => x.trim().split('\n').pop())]);
    const last = p.pages.map(x => norm(x.trim().split('\n').slice(0, -1).join('\n').trim().split('\n').pop())), heads = [...t, 'Necesități:', 'Concluzia managerului de caz'];
    check(n + ': no heading alone at the bottom of a page', !last.some(x => heads.includes(x) || /^Evaluarea situației|^FORMULAR NR/.test(x)), last);
    const end = p.pages.filter(x => /Concluziile evaluării complexe|Refuzul sau imposibilitatea semnării/.test(x)).length;
    check(n + ': conclusions and signatures on one page', end === 1, end);
  }
};
const norm = s => s.replace(/\s+/g, ' ').trim();
const box = (o, t) => o.boxes.find(b => b.t.startsWith(t));
const EC_CASE = (risks, more = '') => `const c=DB.caz('7HQ2M4XKPVDNL'); c.formulare={}; c.evalComplexa={risks:${JSON.stringify(risks)}.map(d=>({den:d,confirmed:true,interventionMeasures:[]}))}; ${more} await open('#/caz/7HQ2M4XKPVDNL');`;

const L1 = ['Inițiere caz', 'Evaluare inițială', 'Evaluare complexă', 'Elaborare PIA', 'Monitorizare și revizuire PIA', 'Închiderea cazului'];
const HEAD1 = 'Caz ID|Creat|Manager de Caz|Persoană|IDNP/BP/EC';
const slug = s => s.normalize('NFD').replace(/[^\w ]/g, '').toLowerCase().replace(/ /g, '-');
const FILL_FORMS = `const fill=(pas)=>FormularePas.aplicabile(c,pas).forEach(t=>{const R={}; t.sections.forEach(s=>s.questions.forEach(q=>{ if(q.conditional) return;
    R[q.id]=q.type==='Alegere multipla'?[q.options[0].text]:q.options&&q.options.length?q.options[0].text:q.type==='Numeric'?'3':q.type==='Data'?'2026-07-20':'Text de test';}));
    c.formulare=c.formulare||{}; c.formulare[t.cheieRasp||t.id]={raspunsuri:R};});`;

try {
  await send('Page.enable');
  await send('Page.navigate', { url: BASE + '/' });
  await sleep(1500);

  OPEN = await evaluate(`return DB.formulareOrdin.flatMap(t=>t.sections.flatMap(s=>s.questions)).filter(q=>q.type==='Text deschis').map(q=>q.text)`);

  // ------------------------------------------------------------ Level 1, empty data
  await evaluate(`await open('#/caz/7HQ2M4XKPVDNL'); const c=DB.caz('7HQ2M4XKPVDNL'); window.__orig=JSON.stringify(c);
    c.etapa='Execution'; c.initiere={}; c.persoanaContact=null; c.formulare={}; c.interventieCriza=true;
    c.evalInit={risks:['Violență în familie']}; c.evalComplexa={risks:[{den:'Violență în familie',confirmed:true,interventionMeasures:[]}]};
    c.pia={risks:[{den:'Sărăcie extremă',interventionMeasures:[{type:'Referire la servicii sociale',locationName:'ASC Botanica'}]}]};
    c.monitorizare={versiuni:[],risks:[{den:'Sărăcie extremă',interventionMeasures:[{name:'Îngrijire la domiciliu',type:'Referire la servicii sociale',locationName:''}]}]}; c.inchidere={};
    await open('#/caz/7HQ2M4XKPVDNL');`);
  // headings and field labels of each stage, in the platform order
  const PERSON = 'Nume, Prenume|IDNP/BP/EC|Data nașterii|Sex|Telefon|Telefonul persoanei de contact|Email|Cetățenie|Stare civilă|Statut ocupațional|Gradul de dizabilitate|Tipul dizabilității|Cauza dizabilității|Data stabilirii gradului de dizabilitate|Data expirării gradului de dizabilitate|Studii|Persoana readmisă|Adresa';
  const EMPTY = {
    'Inițiere caz': ['Detalii inițiere,Detalii despre beneficiar,Persoana de contact în caz de urgență', 'Data inițierii cazului|Ora completării|Tip inițiere caz|Comentarii|' + PERSON + '|Nume, Prenume|Telefon|Email'],
    'Evaluare inițială': ['Rudele de gradul I ale beneficiarului,Membrii gospodăriei,Formulare', 'Data completării|Riscuri de vulnerabilitate|Comentarii|Opinia beneficiarului'],
    'Evaluare complexă': ['Detaliile evaluării complexe,Vulnerabilități', 'Data completării|Comentarii'],
    'Elaborare PIA': ['Detalii planului individualizat de asistență,Sărăcie extremă', 'Data completării|Intervenție de criză|Tip măsură|Prestator|Tip Management de caz|Perioada|Comentarii'],
    'Monitorizare și revizuire PIA': ['Detalii Monitorizare și Revizuire,Sărăcie extremă,Membrii gospodăriei', 'Tip măsură|Prestator|Tip Management de caz|Perioada|Comentarii'],
    'Închiderea cazului': ['', 'Data închiderii|Motivul închiderii|Concluzii']
  };
  let r, p, stages = '';
  for (const s of L1) {
    if (s === 'Elaborare PIA' || s === 'Evaluare complexă') { stages += '|' + EMPTY[s][1]; continue; }
    r = await evaluate(`await tab(${JSON.stringify(s)}); return await report('Tipărire etapă');`);
    p = await pdf('nivel1-gol-' + slug(s));
    const n = 'L1 stage empty, ' + s;
    common(n, r, p, 'Raport de caz', ['Antetul Cazului', s]);
    check(n + ': sections and fields of the platform print, in its order', r.h3.join() === EMPTY[s][0] && plain(r) === HEAD1 + '|' + EMPTY[s][1], [r.h3, plain(r)]);
    if (s !== 'Închiderea cazului') stages += '|' + r.pairs.slice(5).map(q => q[0]).join('|');
    if (s === 'Evaluare inițială') {
      const f = await evaluate(`return FormularePas.aplicabile(DB.caz('7HQ2M4XKPVDNL'),'InitialEvaluation').map(t=>[t.name,t.sections.flatMap(s=>s.questions).filter(q=>!q.conditional).map(q=>q.text)])`);
      check(n + ': unfilled form prints all its visible questions, blank', f.length > 0 && r.h4.join() === f.map(x => x[0]).join() && r.pairs.filter(q => q[3]).map(q => q[0]).join('|') === f.flatMap(x => x[1]).join('|') && r.pairs.filter(q => q[3]).every(q => q[1] === ''), [f, r.h4]);
    }
    if (/^Monitorizare/.test(s)) check(n + ': no revision yet, line for the missing provider', r.p.includes('Nu s-a efectuat nicio monitorizare și revizuire') && line(r, 'Prestator'), [r.p, r.pairs]);
  }
  r = await pia();
  p = await pdf('nivel1-gol-elaborare-pia');
  piaCommon('PIA form empty', r, p, '7HQ2M4XKPVDNL', 1);
  check('PIA form empty: beneficiary from the register', field(r, 'Beneficiarul: nume, prenume') === 'Ceban Maria' && field(r, 'Strada') === 'Sarmizegetusa' && field(r, 'Gospodăria: cod') === 'G-000412' && ticked(r.boxes[0].ticks) === 'Accentuat', [r.fields, r.boxes[0].ticks]);
  check('PIA form empty: a vulnerability outside the list is added ticked, provider printed, period blank', ticked(r.boxes[2].ticks).startsWith('Sărăcie extremă|') && r.boxes[2].m.length === 1 && mField(r.boxes[2].m[0], 'Prestator') === 'ASC Botanica' && mField(r.boxes[2].m[0], 'Perioada de la') === '', r.boxes[2]);
  check('PIA form empty: crisis intervention has its field', field(r, 'Intervenție de criză') === '', r.fields);
  r = await evaluate(`DB.caz('7HQ2M4XKPVDNL').pia.__r=DB.caz('7HQ2M4XKPVDNL').pia.risks; DB.caz('7HQ2M4XKPVDNL').pia.risks=[]; DB.caz('7HQ2M4XKPVDNL').interventieCriza=false; await tab('Elaborare PIA'); return 1;`);
  r = await pia();
  piaCommon('PIA form with no risk', r, null, '7HQ2M4XKPVDNL', 1);
  check('PIA form with no risk: one blank vulnerability with three blank measures, no crisis field', ticked(r.boxes[2].ticks) === '' && r.boxes[2].m.length === 3 && r.boxes[2].m.every(m => m.f.every(f => f[1] === '')) && field(r, 'Intervenție de criză') === undefined, r.boxes[2]);
  r = await evaluate(`const x=DB.caz('7HQ2M4XKPVDNL'); x.pia.risks=x.pia.__r; delete x.pia.__r; await tab('Elaborare PIA'); return await report('Tipărire');`);
  check('L1 full: a field hidden by its condition is not printed', val(r, 'Intervenție de criză') === undefined, r.pairs);
  r = await evaluate(`DB.caz('7HQ2M4XKPVDNL').interventieCriza=true; return await report('Tipărire');`);
  p = await pdf('nivel1-gol-complet');
  common('L1 full empty', r, p, 'Raport de caz', ['Antetul Cazului', ...L1.slice(0, 5)]);
  check('L1 full empty: the Complex Evaluation part is unchanged', r.h3.includes('Detaliile evaluării complexe') && r.h3.includes('Vulnerabilități') && r.h4.includes('Violență în familieConfirmat') && !/FORMULAR NR/i.test(r.text), [r.h3, r.h4]);
  check('L1 full empty: the stages reached, each with the fields of its own print, header once', keys(r) === HEAD1 + stages, [keys(r), stages]);
  stages = '';

  // ------------------------------------------------------------ Level 1, filled data
  await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); const o=JSON.parse(window.__orig); Object.keys(c).forEach(k=>delete c[k]); Object.assign(c,o);
    c.etapa='Execution'; c.interventieCriza=true; c.faraAcordDate=false; c.initiere={ora:'09:30',tip:'Autosesizare',comentarii:'Sesizare la telefon.'}; c.persoanaContact={nume:'Ceban',prenume:'Andrei',telefon:'069123456',email:'andrei.ceban@example.com'};
    const emd=[{id:'e1',categoria:'Asistență socială',functia:'Asistent social',prenume:'Elena',nume:'Rusu',telefon:'068000111',email:'elena.rusu@example.com'}];
    const m=()=>({type:'Prestatii sociale',locationName:'ASC Botanica',statut:'Nou',tipManagement:'Familial',deLa:'2026-07-01',panaLa:'2026-12-31',comentarii:'Vizită lunară.',responsabilManager:false,responsabil:'Beneficiar',istoricComentarii:[{data:'2026-07-02 10:00',text:'Primul contact.'}]});
    const m2=()=>Object.assign(m(),{type:'Referire la servicii sociale',locationName:'STAS Chișinău',panaLa:'',nedeterminata:true}); const risc=['Violență în familie','Sărăcie extremă'];
    c.evalInit={data:'2026-07-20',risks:risc.slice(),emd,comentarii:'Prima linie.\\nA doua linie.',opinie:{text:'De acord cu evaluarea.'},masuriIntreprinse:'Plasament de urgență.'};
    c.evalComplexa={data:'2026-07-22',comentarii:'Complexă.',emd,risks:[{den:risc[0],confirmed:true,interventionMeasures:[m(),m2()]},{den:risc[1],confirmed:false,interventionMeasures:[m()]}]};
    c.pia={data:'2026-07-24',masuriIntreprinse:'Cazare temporară.',risks:risc.map((d,i)=>({den:d,interventionMeasures:[m(),Object.assign(m2(),{confirmed:!i})]}))};
    c.monitorizare={risks:risc.map(d=>({den:d,interventionMeasures:[m(),m2()]})),versiuni:[{versiune:0,data:'2026-08-20',canal:'Prin telefon'},{versiune:1,data:'2026-09-20',canal:'La domiciliu'}]};
    c.inchidere={data:'2026-09-25',motiv:'Obiective PIA realizare',concluzii:'Caz soluționat.'};
    ${FILL_FORMS} fill('InitialEvaluation'); fill('ComplexEvaluation');
    await open('#/caz/7HQ2M4XKPVDNL');`);
  const expected = {
    'Inițiere caz': ['09:30', '069123456', 'Sesizare la telefon.', '+373 69 112 233', 'Medii generale', '01.03.2027'],
    'Evaluare inițială': ['20.07.2026', 'Violență în familie, Sărăcie extremă', 'Prima linie. A doua linie.', 'De acord cu evaluarea.', 'G-000412 · ', '1. Ceban Maria', 'Text de test'],
    'Evaluare complexă': ['22.07.2026', 'Complexă.', 'Violență în familieConfirmat', 'Sărăcie extremăInfirmat', 'Referire la servicii socialeSTAS Chișinău', 'Prestatii socialeASC Botanica'],
    'Elaborare PIA': ['24.07.2026', 'Cazare temporară.', '01.07.2026 - 31.12.2026', '01.07.2026 - pe durata vieții', 'PrestatorSTAS Chișinău', 'STAS ChișinăuInfirmat'],
    'Monitorizare și revizuire PIA': ['Versiunea1', '20.09.2026', 'La domiciliu', 'ASC BotanicaNou', 'Vizită lunară.', 'G-000412 · '],
    'Închiderea cazului': ['25.09.2026', 'Obiective PIA realizare', 'Caz soluționat.']
  };
  for (const s of L1) {
    if (s === 'Elaborare PIA') {
      const M = 'Tip măsură|Tip Management de caz|Perioada|Comentarii', M2 = 'Tip măsură|Prestator|Tip Management de caz|Perioada|Comentarii';
      stages += '|' + ['Data completării|Intervenție de criză', M, M2, M, 'Tip măsură|Prestator'].join('|');
      r = await pia();
      p = await pdf('nivel1-completat-elaborare-pia');
      piaCommon('PIA form filled', r, p, '7HQ2M4XKPVDNL', 2);
      const [a, b] = r.boxes.slice(2, 4), [m1, m2] = a.m;
      check('PIA form filled: plan date and crisis measures', field(r, 'Data completării') === '24.07.2026' && field(r, 'Intervenție de criză') === 'Cazare temporară.', r.fields);
      check('PIA form filled: each vulnerability ticked', ticked(a.ticks).startsWith('Violență în familie|') && ticked(b.ticks).startsWith('Sărăcie extremă|'), [a.ticks, b.ticks]);
      check('PIA form filled: measure values and ticks', ticked(m1.b) === 'Prestații sociale|Familial' && mField(m1, 'Prestator') === '' && mField(m1, 'Perioada de la') === '01.07.2026' && mField(m1, 'Perioada până la') === '31.12.2026' && mField(m1, 'Comentarii') === 'Vizită lunară.' && mField(m1, 'Responsabil de activitatea PIA') === 'Beneficiar', m1);
      check('PIA form filled: provider and lifelong measure', ticked(m2.b) === 'Referire la servicii sociale|Familial|Pe durata vieții' && mField(m2, 'Prestator') === 'STAS Chișinău' && mField(m2, 'Perioada până la') === '', m2);
      check('PIA form filled: a rejected measure is marked and short', /Infirmat/.test(b.m[1].cap) && ticked(b.m[1].b) === 'Referire la servicii sociale' && mField(b.m[1], 'Perioada de la') === '', b.m[1]);
      check('PIA form filled: the case manager is named', !!field(r, 'Managerul de caz'), r.fields);
      continue;
    }
    if (s === 'Evaluare complexă') {
      stages += '|Data completării|Comentarii|Referire la servicii sociale|Prestatii sociale';
      r = await ec();
      p = await pdf('nivel1-completat-evaluare-complexa');
      const n = 'EC form, measures and a risk with no form';
      await ecCommon(n, p, r, '7HQ2M4XKPVDNL', ['ec-vf']);
      check(n + ': stage values', field(r, 'Data evaluării complexe') === '22.07.2026' && field(r, 'Sinteza evaluării (necesitățile identificate și prioritare, factorii de risc și de protecție, resursele disponibile)').startsWith('Complexă.'), r.fields);
      check(n + ': the measures of the stage are on the line of the form', ticked(box(r, 'Măsuri de asistență').b).includes('Alte măsuri: Prestatii sociale – ASC Botanica; Referire la servicii sociale – STAS Chișinău'), box(r, 'Măsuri de asistență').b);
      check(n + ': the risk with no form keeps its block and state', r.h3.includes('Vulnerabilități') && r.h4.join() === 'Sărăcie extremăInfirmat', [r.h3, r.h4]);
      check(n + ': team member in the table, three rows', box(r, 'Echipa').rows.length === 3 && box(r, 'Echipa').rows[0].join('|') === '1.|Rusu Elena|Asistent social||068000111, elena.rusu@example.com|', box(r, 'Echipa').rows);
      continue;
    }
    r = await evaluate(`await tab(${JSON.stringify(s)}); return await report('Tipărire etapă');`);
    p = await pdf('nivel1-completat-' + slug(s));
    const n = 'L1 stage filled, ' + s;
    common(n, r, p, 'Raport de caz', ['Antetul Cazului', s]);
    if (s !== 'Închiderea cazului') stages += '|' + r.pairs.slice(5).map(q => q[0]).join('|');
    check(n + ': entered values are printed', expected[s].every(v => r.text.includes(v)), [expected[s].filter(v => !r.text.includes(v)), r.text]);
    if (s === 'Evaluare inițială') check(n + ': household is one table, no crisis row', r.th.includes('Nume, prenume|IDNP/BP/EC|Data nașterii|Sex|Statut ocupațional|În gospodărie din') && val(r, 'Intervenție de criză') === undefined, r.th);
    if (/^Monitorizare/.test(s)) check(n + ': only the last revision', !/20\.08\.2026|Prin telefon/.test(r.text), r.text);
  }
  r = await evaluate(`return await report('Tipărire');`);
  p = await pdf('nivel1-completat-complet');
  common('L1 full filled', r, p, 'Raport de caz', ['Antetul Cazului', ...L1.slice(0, 5)]);
  check('L1 full filled: values of every stage, same fields as the stage prints', L1.slice(0, 5).every(s => expected[s].every(v => r.text.includes(v))) && keys(r) === HEAD1 + stages, [keys(r), stages]);

  // ------------------------------------------------------------ Level 1, Complex Evaluation: the six forms, empty and filled
  await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); window.__ec=JSON.stringify([c.evalComplexa,c.formulare]);`);
  const ALL = `FormularePas.aplicabile(c,'ComplexEvaluation').forEach(t=>{const R={}; t.sections.forEach(s=>s.questions.forEach(q=>{const o=q.options.map(x=>x.text);
      R[q.id]=q.type==='Alegere multipla'?[...new Set([o[0],o[o.length-1]])]:o.length?o[0]:q.type==='Numeric'?'7':'Text de test';})); c.formulare[t.id]={raspunsuri:R};});`;
  for (const [f, [nr, risk]] of Object.entries(EC)) {
    await evaluate(EC_CASE([risk]));
    r = await ec(); p = await pdf(`formular-${nr}-gol`);
    let n = `EC form ${nr} empty`;
    await ecCommon(n, p, r, '7HQ2M4XKPVDNL', [f]);
    check(n + ': nothing ticked outside the beneficiary card, fields blank for the pen', r.boxes.slice(1).every(b => !ticked(b.b)) && r.boxes.slice(1).every(b => b.f.every(x => x[1] === '' || x[0] === 'Managerul de caz')) && box(r, 'Echipa').rows.every(x => x.slice(1).join('') === ''), r.boxes.slice(1).map(b => [b.t, ticked(b.b), b.f.filter(x => x[1])]));
    const child = nr === 7 || nr === 8;
    check(n + ': beneficiary from the register, child label on the child forms', field(r, (child ? 'Copilul' : 'Beneficiarul') + ': nume, prenume') === 'Ceban Maria' && field(r, child ? 'Părintele/reprezentantul legal' : 'Beneficiarul/reprezentantul legal') === '', r.fields);
    check(n + ': notes of its own only', /Adresa locului sigur nu se consemnează/.test(r.text) === (nr === 10) && /Notă: Indicatorii bifați/.test(r.text) === (nr === 8) && /Progresul de la evaluarea inițială/.test(r.text) === (nr === 10) && r.boxes.some(b => b.t === 'Riscul') === (nr === 10), r.boxes.map(b => b.t));
    await evaluate(EC_CASE([risk], `c.evalComplexa.data='2026-07-22'; ${ALL}`));
    r = await ec(); p = await pdf(`formular-${nr}-completat`);
    n = `EC form ${nr} filled`;
    await ecCommon(n, p, r, '7HQ2M4XKPVDNL', [f]);
    // each answer seen on screen is ticked, and nothing else
    const a = await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); const t=DB.formulareOrdin.find(x=>x.id==='${f}'); const R=c.formulare[t.id].raspunsuri; return t.sections.slice(0,-1).filter(s=>s.title!=='Detalii evaluare complexă').map(s=>s.questions.filter(q=>q.options.length&&FormularePas.vizibila(t,q,R)).reduce((n,q)=>n+[].concat(R[q.id]).length,0))`);
    const got = r.blocks[0].boxes.map(b => b.b.filter(x => x[1]).length);
    check(n + ': every answer is ticked in its section, nothing else', a.join() === got.join(), [a, got]);
    check(n + ': confirmed, text and numbers in place', ticked(box(r, 'Concluziile').b).startsWith('Se confirmă') && /Text de test/.test(box(r, 'Concluziile').f.flat().join()), box(r, 'Concluziile'));
    if ([9, 10, 12].includes(nr)) check(n + ': the number asked inside a question is on its line', r.blocks[0].boxes.some(b => b.q.some(x => /\(număr: 7\)\?/.test(x))), r.blocks[0].boxes.map(b => b.q));
  }

  // two vulnerabilities, one of them rejected
  await evaluate(EC_CASE(['Violență în familie', 'Venituri Mici'], `c.evalComplexa.data='2026-07-22'; ${ALL} c.evalComplexa.risks[1].confirmed=false;`));
  r = await ec(); p = await pdf('formular-10-si-9-completat');
  await ecCommon('EC two vulnerabilities', p, r, '7HQ2M4XKPVDNL', ['ec-vf', 'ec-vm']);
  const states = box(r, 'Concluziile').b.filter(x => /^(Se|Nu se) confirmă$/.test(x[0])).map(x => x[1] ? 1 : 0).join('');
  check('EC two vulnerabilities: one state row each, the rejected one keeps its form and answers', states === '101001' && ticked(r.blocks[1].boxes[1].b) !== '', [states, r.blocks[1].boxes[1]]);
  if (p) check('EC two vulnerabilities: the second form starts on a new page', p.pages.some((x, i) => i > 0 && /^FORMULAR NR\. 9/i.test(x.trim())), p.pages.map(x => x.trim().split('\n')[0]));

  // signatures given on screen
  await evaluate(EC_CASE(['Violență în familie'], `const px='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    c.evalComplexa.semnare={versiune:1,finalizat:true,istoric:[],semnaturi:[{cheie:'beneficiar',calitate:'Beneficiar',nume:'Ceban Maria',semnatura:px,data:'2026-07-29 10:00'},{cheie:'manager',confirmare:true,calitate:'Manager de caz ASC',nume:'Ana Cebotari',data:'2026-07-29 10:00'}]};`));
  r = await ec(); const sg = box(r, 'Semnături').f;
  check('EC signatures: the drawn one as an image, the manager as electronic confirmation with its date', r.imgs === 1 && sg.some(x => x[0] === 'Semnătura' && x[1] === 'Confirmat electronic') && sg.some(x => x[0] === 'Data' && x[1] === '29.07.2026') && sg.some(x => x[0] === 'Beneficiarul/reprezentantul legal' && x[1] === 'Ceban Maria'), [r.imgs, sg]);

  // only risks with no model: the print of the stage stays as it was
  await evaluate(EC_CASE(['Sărăcie extremă', 'Victima infracțiunilor']));
  r = await evaluate(`await tab('Evaluare complexă'); return await report('Tipărire etapă');`);
  common('EC risks with no form', r, null, 'Raport de caz', ['Antetul Cazului', 'Evaluare complexă']);
  check('EC risks with no form: the block of today', r.h3.join() === EMPTY['Evaluare complexă'][0] && r.h4.join() === 'Sărăcie extremăConfirmat,Victima infracțiunilorConfirmat', [r.h3, r.h4]);
  await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); [c.evalComplexa,c.formulare]=JSON.parse(window.__ec); await open('#/caz/7HQ2M4XKPVDNL');`);

  // ------------------------------------------------------------ Level 1, partly filled form
  r = await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); const t=FormularePas.aplicabile(c,'InitialEvaluation')[0]; const q=t.sections[0].questions.find(x=>!x.conditional&&x.options&&x.options.length)||t.sections[0].questions[0];
    const v=q.options&&q.options.length?q.options[0].text:'Răspuns'; c.formulare={[t.cheieRasp||t.id]:{raspunsuri:{[q.id]:q.type==='Alegere multipla'?[v]:v}}}; await tab('Evaluare inițială'); const o=await report('Tipărire etapă'); o.q=q.text; o.v=v;
    o.hidden=t.sections.flatMap(s=>s.questions).filter(x=>x.conditional&&x.dependsOn!==q.id).map(x=>x.text).filter(x=>!t.sections.some(s=>s.questions.some(y=>!y.conditional&&y.text===x))); return o;`);
  await pdf('nivel1-formular-partial');
  common('Partly filled form', r, null, 'Raport de caz', ['Antetul Cazului', 'Evaluare inițială']);
  check('Partly filled form: the answer, lines for the rest, hidden questions left out', val(r, r.q) === r.v && r.pairs.filter(q => q[3] && q[1] === '').length > 5 && !r.pairs.some(q => r.hidden.includes(q[0])), [r.q, r.v, r.pairs.slice(9)]);
  r = await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); c.evalInit.risks=['Victima infracțiunilor']; const t=FormularePas.aplicabile(c,'InitialEvaluation')[0]; const all=t.sections.flatMap(s=>s.questions);
    const q=all.find(x=>x.type==='Alegere multipla'&&all.some(y=>y.conditional&&y.dependsOn===x.id)); const sub=all.find(y=>y.conditional&&y.dependsOn===q.id); const opt=q.options.find(o=>o.text===sub.dependsValue||o.id===sub.dependsValue)||{text:sub.dependsValue};
    c.formulare={[t.cheieRasp||t.id]:{raspunsuri:{[q.id]:[opt.text]}}}; await tab('Evaluare inițială'); const o=await report('Tipărire etapă'); o.q=q.text; o.v=opt.text; return o;`);
  await pdf('nivel1-sub-alegere-goala');
  check('Partly filled form: a ticked option with no sub-choice has a line after it', r.pairs.some(q => q[0] === r.q && q[1] === r.v + ': ' && q[2] === 1), [r.q, r.v, r.pairs.filter(q => q[0] === r.q)]);
  r = await evaluate(`const m=DB.caz('7HQ2M4XKPVDNL').pia.risks[0].interventionMeasures[0]; m.panaLa=''; await tab('Elaborare PIA'); return await report('Tipărire');`);
  check('Period without an end: a line after the start date', r.pairs.some(q => q[0] === 'Perioada' && q[1] === '01.07.2026 - ' && q[2] === 1), r.pairs);
  await send('Emulation.setEmulatedMedia', { media: 'print' });
  r = await evaluate(`await tab('Evaluare inițială'); await report('Tipărire etapă'); const css=(s,k)=>[...new Set([...document.querySelectorAll('#raport-tiparit '+s)].map(x=>getComputedStyle(x)[k]))].join();
    return {h:Math.min(...[...document.querySelectorAll('#raport-tiparit .raport__linie')].map(x=>x.getBoundingClientRect().height)), border:css('.raport__linie','borderBottomStyle'), bg:css('.raport__linie','backgroundImage'), br:css('.raport__rand','breakInside')};`);
  await send('Emulation.setEmulatedMedia', { media: '' });
  check('Writing lines: 8 mm, solid border, no background, a field stays on one page', r.h >= 30 && r.h < 33 && r.border === 'solid' && r.bg === 'none' && r.br === 'avoid', r);

  // ------------------------------------------------------------ Level 1, a new monitoring being filled in
  await evaluate(`await tab('Monitorizare și revizuire PIA'); await act('Monitorizare și Revizuire'); await w(300);`);
  r = await evaluate(`return await report('Tipărire etapă');`);
  check('L1 new monitoring, empty: lines for date and channel', val(r, 'Versiunea') === '2' && line(r, 'Data completării') && line(r, 'Canal de monitorizare'), r.pairs);
  r = await evaluate(`const set=async(l,v)=>{const f=[...document.querySelectorAll('main .field')].find(x=>norm(x.querySelector('label').textContent).replace(/\\s*\\*$/,'')===l); const i=f.querySelector('input,select'); i.value=v; i.dispatchEvent(new Event('input',{bubbles:true})); i.dispatchEvent(new Event('change',{bubbles:true})); await w(100);};
    await set('Data completării','2026-10-20'); await set('Canal de monitorizare','La domiciliu'); return await report('Tipărire etapă');`);
  p = await pdf('nivel1-monitorizare-noua-completata');
  common('L1 new monitoring, filled', r, p, 'Raport de caz', ['Antetul Cazului', 'Monitorizare și revizuire PIA']);
  check('L1 new monitoring, filled: typed date and channel, no form', val(r, 'Data completării') === '20.10.2026' && val(r, 'Canal de monitorizare') === 'La domiciliu' && !/Formular/.test(r.text), r.pairs);

  // ------------------------------------------------------------ Level 1, relatives, long table, suspended case
  // leave the new monitoring on its own case first: it holds that case's household
  r = await evaluate(`await tab('Evaluare inițială'); const c=DB.cazuri.find(x=>x.idnp&&Household.rudeApel(x.idnp).length>1&&DB.etapaKey(x)!=='Initiation');
    const rude=Household.rudeApel(c.idnp); c.evalInit=c.evalInit||{risks:[]}; c.evalInit.rudeApel={[rude[0].idnp]:{etnie:'Română',comentariu:'Sprijin zilnic.'}};
    location.hash='#/caz/'+c.id; await w(500); await tab('Evaluare inițială'); const o=await report('Tipărire etapă'); o.n=rude.length; o.g=c.gospodarie; return o;`);
  p = await pdf('nivel1-rude');
  check('L1 household: the one of the printed case', !!r.g && r.p.some(x => x.startsWith(r.g + ' · ')) && r.g !== 'G-000412', [r.g, r.p]);
  check('L1 relatives: one table, narrative comment under each, blank when empty', r.th[0] === 'Nume, prenume|IDNP|Rudenie față de beneficiar|Data nașterii|Sex|Etnia|Gradul de dizabilitate|Statut ocupațional|Reședința' && r.rows.filter(x => /^Comentariu narativ: /.test(x[0])).length === r.n && /Comentariu narativ: Sprijin zilnic\./.test(r.text) && r.rows.some(x => x[0] === 'Comentariu narativ: ') && r.blank === 0 && r.dash === 0, [r.n, r.th, r.rows]);
  r = await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); const g=DB.gospodarii.find(x=>x.id==='G-000412'); const mb=g.membri; g.membri=Array.from({length:70},(_,i)=>({nume:'Nume'+i,prenume:'Prenume'+i,dataIntrare:'2026-01-01'}));
    await open('#/caz/7HQ2M4XKPVDNL'); await tab('Evaluare inițială'); const o=await report('Tipărire etapă'); window.__mb=()=>{g.membri=mb;}; return o;`);
  p = await pdf('nivel1-tabel-lung');
  if (p) { const pg = p.pages.filter(t => /Nume\d+ Prenume\d+/.test(t)); check('Long table: header repeated on every page', pg.length > 1 && pg.every(t => /Nume, prenume\s+IDNP\/BP\/EC/.test(t)), pg.length); }
  r = await evaluate(`window.__mb(); const c=DB.caz('7HQ2M4XKPVDNL'); c.status='Suspendat'; c.suspendare={motiv:'Imposibilitate de contact',comentariu:'',data:'2026-07-28 09:00',user:'u1',pis:[]};
    await open('#/caz/7HQ2M4XKPVDNL'); await tab('Închiderea cazului'); return await report('Tipărire etapă');`);
  check('L1 suspended case: the suspension is not printed', !/Suspenda|Imposibilitate/.test(r.text), r.text);

  r = await evaluate(`const c=DB.caz('Z9KPLW6QYBFDC'); c.etapa='InitialEvaluation'; await open('#/caz/Z9KPLW6QYBFDC'); await tab('Evaluare inițială'); const o=await report('Tipărire etapă'); o.lines=[...document.querySelectorAll('#raport-tiparit section')].find(x=>x.firstChild.textContent==='Membrii gospodăriei').querySelectorAll('.raport__linie').length; const f=await report('Tipărire'); o.f=f.h3; return o;`);
  await pdf('nivel1-fara-idnp');
  check('L1 person without IDNP and household: register message, a line for the household, also on the full print', r.p.join('|') === 'Registrul nu a fost interogat: beneficiarul nu are IDNP.' && r.h3.includes('Membrii gospodăriei') && r.f.includes('Membrii gospodăriei') && r.lines === 1 && /TMP-000031/.test(r.text) && r.dash === 0, [r.p, r.h3, r.f, r.lines]);

  // ------------------------------------------------------------ PIS
  const PIS = ['Referire', 'Evaluare în serviciu', 'Elaborare PIS', 'Monitorizare și revizuire PIS', 'Închiderea cazului'];
  const HEAD2 = 'ID caz|Data creării|Beneficiar|IDNP/BP/EC|Nume|Prenume|IDNP/BP/EC|Data nașterii|Cetățenie';
  const REQ = 'Îngrijire personală zilnică';
  const PIS_FIELDS = {
    'Referire': ['Istoric referire', /^Pasul referirii\|Data completării\|Statut verificare dosar\|Statut recomandat\|Tipul de plată\|Detalii(\|\d\d\.\d\d\.\d{4}){5}$/],
    'Evaluare în serviciu': ['', /^Data completării\|Detalii\|Necesități$/],
    'Elaborare PIS': [REQ, /^Data completării\|Data începerii\|Data finalizării\|Frecvența\|Periodicitatea\|Nume prenume executor\|Funcția\|Comentariu$/],
    'Monitorizare și revizuire PIS': ['Detalii Monitorizare și Revizuire,' + REQ, /^Versiune\|Data completării\|Canal de comunicare\|Status\|Perioada de la\|Perioada până la\|Frecvența\|Periodicitatea\|Persoana responsabilă\|Comentarii$/],
    'Închiderea cazului': ['', /^Data execuției\|Motivul execuției\|Detalii$/]
  };
  await evaluate(`const p=DB.cazPis('REF-2026-0064'); p.etapa='Execution'; p.statutGeneral='Închis planificat'; await open('#/casepis/REF-2026-0064');`);
  stages = '';
  for (const s of PIS) {
    r = await evaluate(`await tab(${JSON.stringify(s)}); return await report('Imprimare etapă');`);
    p = await pdf('pis-completat-' + slug(s));
    const n = 'PIS stage, ' + s;
    common(n, r, p, 'Raport dosar PIS', ['Informație generală', s]);
    check(n + ': sections and fields of the platform print, in its order', r.h3.join() === ['Detalii despre beneficiar', PIS_FIELDS[s][0]].filter(Boolean).join() && keys(r).startsWith(HEAD2 + '|') && PIS_FIELDS[s][1].test(keys(r).slice(HEAD2.length + 1)), [r.h3, keys(r)]);
    if (s !== 'Referire') stages += '|' + r.pairs.slice(9).map(q => q[0]).join('|');
    if (s === 'Evaluare în serviciu') check(n + ': values', val(r, 'Data completării') === '03.03.2026' && val(r, 'Necesități') === REQ && /igiena personală/.test(val(r, 'Detalii')), r.pairs);
    if (/^Monitorizare/.test(s)) check(n + ': the last revision', val(r, 'Versiune') === '1' && val(r, 'Canal de comunicare') === 'La domiciliu' && val(r, 'Comentarii') === 'Vizitele se fac conform planului.', r.pairs);
    if (/^Închiderea/.test(s)) check(n + ': the fields not completed have lines', line(r, 'Data execuției') && line(r, 'Motivul execuției') && line(r, 'Detalii'), r.pairs);
    if (s === 'Elaborare PIS') check(n + ': values', val(r, 'Nume prenume executor') === 'Ana Popescu' && val(r, 'Data începerii') === '05.03.2026' && val(r, 'Frecvența') === '3', r.pairs);
  }
  r = await evaluate(`return await report('Imprimare');`);
  p = await pdf('pis-completat-complet');
  common('PIS full', r, p, 'Raport dosar PIS', ['Informație generală', ...PIS.slice(1)]);
  check('PIS full: the stages reached, each with the fields of its own print, header once', keys(r) === HEAD2 + stages, [keys(r), stages]);
  r = await evaluate(`await open('#/casepis/REF-2026-0088'); return await report('Imprimare etapă');`);
  p = await pdf('pis-referire-in-lucru');
  common('PIS referral in progress', r, p, 'Raport dosar PIS', ['Informație generală', 'Referire']);
  check('PIS referral in progress: current step, lines for the undecided ones', val(r, 'Pasul referirii') === 'Examinare dosar' && line(r, 'Statut verificare dosar') && line(r, 'Statut recomandat') && !r.h3.includes('Detalii despre beneficiar'), r.pairs);

  // ------------------------------------------------------------ after printing
  r = await evaluate(`window.dispatchEvent(new Event('afterprint')); return [!!document.getElementById('raport-tiparit'), document.body.className];`);
  check('The report is removed after printing', !r[0] && !/is-raport/.test(r[1]), r);
} catch (e) { check('Script completed', false, e.message); }
finally { chrome.kill(); }

if (!havePdfText) console.log('SKIP  pdftotext not found: page breaks and page size were not checked');
const failed = results.filter(r => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
