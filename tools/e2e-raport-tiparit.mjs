// Headless e2e: the printed report of the case (Level 1) and of the PIS dossier.
// Stage print: every field of the stage, "—" when empty. Full print: empty fields left out.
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
  const norm=s=>s.replace(/\\s+/g,' ').replace(/\\s*\\*$/,'').trim();
  const act=async t=>{[...document.querySelectorAll('main button')].find(b=>/^Acțiuni/.test(b.textContent.trim())).click(); await w(150);
    [...document.querySelectorAll('.acmenu__list button,.rowmenu__list button')].find(b=>b.textContent.replace(/[^\\p{L} ]/gu,'').trim()===t).click(); await w(400);};
  // labels, headings and table heads visible (or folded) on the stage screen
  const labels=()=>{const m=document.querySelector('main'); const out=new Set();
    m.querySelectorAll('.field > label, .dl__k, .benegrid__k, .benegrid__h, .masura__k > b, .card h2, .card h3, .subcard h3, .vulncard__head > b, .masura__head > b').forEach(n=>{
      if(n.closest('.panelmembru:not([data-formular])')&&!n.closest('.emdpanel')) return;
      const s=(n.classList.contains('fbr__label')?n.firstChild.textContent:n.textContent); out.add(norm(s).replace(/:$/,''));}); return [...out].filter(Boolean);};
  // where the household members table is printed, it carries the code, the address and the members of the "Gospodăria" block
  const covered=(l,t)=>l==='Gospodăria'&&t.includes('Membrii familiei în gospodărie');
  // the report exactly as the print dialog would get it
  const report=async t=>{window.__p=0; window.print=()=>{window.__p++;}; const onScreen=labels(); await act(t); for(let i=0;i<30&&!window.__p;i++) await w(100);
    const r=document.getElementById('raport-tiparit'); const pairs=[...r.querySelectorAll('.raport__rand')].map(x=>[x.children[0].textContent,x.children[1].textContent||'']);
    return {prints:window.__p, modal:!document.getElementById('modal-root').hidden, h1:[...r.querySelectorAll('h1')].map(x=>x.textContent), h2:[...r.querySelectorAll('h2')].map(x=>x.textContent),
      h3:[...r.querySelectorAll('h3')].map(x=>x.firstChild.textContent), band:[...r.querySelectorAll('.raport__banda > div')].map(x=>x.children[0].textContent+'='+x.children[1].textContent),
      head:r.querySelector('.raport__sus').textContent, pairs, text:norm(r.textContent), dash:[...r.querySelectorAll('.raport__v,.raport__text,td')].filter(x=>x.textContent.trim()==='—').length,
      emptyCells:[...r.querySelectorAll('.raport__v,.raport__text')].filter(x=>!x.textContent.trim()&&!x.querySelector('img')).length,
      rows:[...r.querySelectorAll('tbody tr')].map(x=>[...x.children].map(y=>y.textContent)), controls:r.querySelectorAll('input,select,textarea,button,svg,.badge,details').length, imgs:r.querySelectorAll('img').length,
      missing:onScreen.filter(l=>!norm(r.textContent).toLowerCase().includes(l.toLowerCase())&&!covered(l,r.textContent))};};
  const val=(o,k)=>(o.pairs.find(p=>p[0]===k)||[])[1];`;
const val = (o, k) => (o.pairs.find(p => p[0] === k) || [])[1];

const pdf = async name => {
  // displayHeaderFooter: as in the dialog with "Headers and footers" on
  const r = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true });
  const file = join(DIR, name + '.pdf');
  writeFileSync(file, Buffer.from(r.result.data, 'base64'));
  if (!havePdfText) return null;
  const pages = execFileSync('pdftotext', ['-layout', file, '-']).toString().split('\f').slice(0, -1);
  return { pages, sizes: execFileSync('pdfinfo', [file]).toString().match(/Page size:\s+(.*)/)[1] };
};
const footerOk = (p, bits) => !p || p.pages.every((t, i) => bits.every(b => t.includes(b)) && t.includes(`Pagina ${i + 1} din ${p.pages.length}`) && !t.includes('Machete'));
const common = (n, r, p, bits) => {
  check(n + ': browser dialog opens once, no modal', r.prints === 1 && !r.modal, [r.prints, r.modal]);
  check(n + ': text only, no form controls', r.controls === 0, r.controls);
  check(n + ': A4 with footer (case, person, stage, page) on every page', footerOk(p, bits) && (!p || /A4/.test(p.sizes)), p && [p.sizes, p.pages.map(t => t.trim().split('\n').pop())]);
};

const STAGES = ['Inițiere caz', 'Evaluare inițială', 'Evaluare complexă', 'Elaborare PIA', 'Monitorizare și revizuire PIA', 'Închiderea cazului'];
const slug = s => s.normalize('NFD').replace(/[^\w ]/g, '').toLowerCase().replace(/ /g, '-');
const SIGN = `const cv=document.createElement('canvas'); cv.width=400; cv.height=120; const x=cv.getContext('2d'); x.lineWidth=4; x.beginPath(); x.moveTo(20,80); x.bezierCurveTo(90,-20,130,150,200,60); x.bezierCurveTo(240,10,300,120,380,40); x.stroke(); const png=cv.toDataURL();
  const sem=(cheie,calitate,nume)=>({cheie,calitate,nume,semnatura:png,data:'2026-07-29 10:00'});`;
const FILL_FORMS = `const fill=(pas)=>FormularePas.aplicabile(c,pas).forEach(t=>{const R={}; t.sections.forEach(s=>s.questions.forEach(q=>{ if(q.conditional) return;
    R[q.id]=q.type==='Alegere multipla'?[q.options[0].text]:q.options&&q.options.length?q.options[0].text:q.type==='Numeric'?'3':q.type==='Data'?'2026-07-20':'Text de test';}));
    c.formulare=c.formulare||{}; c.formulare[t.cheieRasp||t.id]={raspunsuri:R};});`;

try {
  await send('Page.enable');
  await send('Page.navigate', { url: BASE + '/' });
  await sleep(1500);

  // ------------------------------------------------------------ Level 1, empty data
  await evaluate(`location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500);
    const c=DB.caz('7HQ2M4XKPVDNL'); window.__orig=JSON.stringify(c);
    c.etapa='Execution'; c.initiere={}; c.persoanaContact=null; c.localitateASC=''; c.formulare={}; c.interventieCriza=false; c.faraAcordDate=true;
    c.evalInit={risks:['Violență în familie']}; c.evalComplexa={risks:[{den:'Violență în familie',confirmed:true,interventionMeasures:[]}],emd:[]};
    c.pia={risks:[{den:'Sărăcie extremă',interventionMeasures:[]}]}; c.monitorizare={versiuni:[],risks:[{den:'Sărăcie extremă',interventionMeasures:[]}]};
    c.inchidere={data:'',motiv:'',concluzii:''};
    location.hash='#/'; await w(300); location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500);`);
  for (const s of STAGES) {
    const r = await evaluate(`await tab(${JSON.stringify(s)}); return await report('Tipărire etapă');`);
    const p = await pdf('nivel1-gol-' + slug(s));
    const n = 'L1 stage empty, ' + s;
    common(n, r, p, ['Caz ID 7HQ2M4XKPVDNL', 'CEBAN MARIA', s]);
    check(n + ': title and header strip', r.h1.join() === s && r.h2.length === 0 && /^eSocial · Raport de cazGenerat la \d\d\.\d\d\.\d{4} \d\d:\d\d$/.test(r.head) &&
      r.band.map(b => b.split('=')[0]).join() === 'Caz ID,Persoană,IDNP/BP/EC,Manager de caz', r);
    check(n + ': every label on the screen is printed', r.missing.length === 0, r.missing);
    check(n + ': empty fields show "—"', r.dash > 0 && r.emptyCells === 0, [r.dash, r.emptyCells]);
    if (s === 'Inițiere caz') check(n + ': values', ['Ora completării', 'Comentarii', 'Telefon', 'Email', 'Localitate'].every(k => val(r, k) === '—') && val(r, 'Acordul de prelucrare a datelor cu caracter personal') === 'Nesemnat', r.pairs);
    if (s === 'Evaluare inițială') {
      check(n + ': comments, opinion, EMD and crisis', /Comentarii—Opinia beneficiarului—/.test(r.text) && /Componența EMD evaluare inițialăCategoriaFuncțiaPrenumeNumeTelefonEmail—/.test(r.text) && val(r, 'Intervenție de criză') === 'Nu', r.text);
      const f = r.pairs.filter(q => q[1] === '—').length;
      check(n + ': unfilled form printed with its questions and "—"', /Formular: Violență în familie/.test(r.text) && f > 30, f);
      check(n + ': hidden conditional question is not printed', !r.pairs.some(q => q[0] === 'Motivul'), r.pairs.filter(q => q[0] === 'Motivul'));
      check(n + ': signers with "—"', r.rows.some(x => x[1] === 'Beneficiar' && x[2] === '—') && r.rows.some(x => x[1] === 'Manager de caz' && x[2] === '—'), r.rows);
    }
    if (s === 'Evaluare complexă') check(n + ': no measures shows "—"', val(r, 'Măsuri de intervenție') === '—', r.pairs);
    if (s === 'Monitorizare și revizuire PIA') check(n + ': empty monitoring table has one "—" row', r.rows[0].join() === '—', r.rows);
  }
  let r = await evaluate(`return await report('Tipărire');`);
  let p = await pdf('nivel1-gol-complet');
  common('L1 full empty', r, p, ['Caz ID 7HQ2M4XKPVDNL', 'CEBAN MARIA', 'Raport de caz']);
  check('L1 full empty: no "—" and omitted fields absent', r.dash === 0 && r.emptyCells === 0 && !/—/.test(r.text) && !['Ora completării', 'Telefon', 'Concluzii', 'Motivul închiderii'].some(k => val(r, k) !== undefined) && !/Formular:/.test(r.text) && !/Opinia beneficiarului/.test(r.text) && !/Semnătura formularului/.test(r.text), r.text);
  check('L1 full empty: beneficiary card printed once', r.h3.filter(x => x === 'Cartela beneficiarului').length === 1, r.h3);

  // ------------------------------------------------------------ Level 1, filled data
  await evaluate(`${SIGN} const c=DB.caz('7HQ2M4XKPVDNL'); const o=JSON.parse(window.__orig); Object.keys(c).forEach(k=>delete c[k]); Object.assign(c,o);
    c.etapa='Execution'; c.interventieCriza=true; c.faraAcordDate=false; c.initiere={ora:'09:30',tip:'Autosesizare',comentarii:'Sesizare la telefon.'}; c.persoanaContact={nume:'Ceban',prenume:'Andrei',telefon:'069123456',email:'andrei.ceban@example.com'}; c.localitateASC='ASC Botanica';
    const emd=[{id:'e1',categoria:'Asistență socială',functia:'Asistent social',prenume:'Elena',nume:'Rusu',telefon:'068000111',email:'elena.rusu@example.com'}];
    const m=()=>({type:'Prestatii sociale',locationName:'ASC Botanica',statut:'Nou',tipManagement:'Familial',deLa:'2026-07-01',panaLa:'2026-12-31',comentarii:'Vizită lunară.',responsabilManager:false,responsabil:'Beneficiar',istoricComentarii:[{data:'2026-07-02 10:00',text:'Primul contact.'}]});
    const risc=['Violență în familie','Sărăcie extremă'];
    c.evalInit={data:'2026-07-20',risks:risc.slice(),emd,comentarii:'Prima linie.\\nA doua linie.',opinie:{text:'De acord cu evaluarea.'},masuriIntreprinse:'Plasament de urgență.',
      semnare:{versiune:1,finalizat:true,finalizatLa:'2026-07-29 10:00',finalizatDe:'u1',istoric:[],semnaturi:[sem('beneficiar','Beneficiar','Ceban Maria'),{cheie:'manager',confirmare:true,calitate:'Manager de caz ASC',nume:'Ana Cebotari',utilizator:'u1',data:'2026-07-29 10:00'},sem('emd:e1','Membru EMD','Elena Rusu')]}};
    c.evalComplexa={data:'2026-07-22',comentarii:'Complexă.',masuriIntreprinse:'Criză.',emd,risks:[{den:risc[0],confirmed:true,interventionMeasures:[m()]},{den:risc[1],confirmed:false,interventionMeasures:[m()]}],
      semnare:{versiune:1,finalizat:false,istoric:[],semnaturi:[sem('beneficiar','Beneficiar','Ceban Maria')]}};
    c.pia={data:'2026-07-24',masuriIntreprinse:'Criză.',risks:risc.map(d=>({den:d,interventionMeasures:[m()]})),semnare:{versiune:1,finalizat:false,istoric:[],semnaturi:[sem('beneficiar','Beneficiar','Ceban Maria'),sem('manager','Manager de caz','Ana Cebotari')]}};
    c.monitorizare={masuriIntreprinse:'Criză.',risks:risc.map(d=>({den:d,interventionMeasures:[m()]})),versiuni:[{versiune:0,data:'2026-08-20',canal:'Vizită la domiciliu',gospodarie:{id:'G-000412',membri:3}}]};
    c.inchidere={data:'2026-08-25',motiv:'Obiective PIA realizare',concluzii:'Caz soluționat.',semnare:{versiune:1,finalizat:false,istoric:[],semnaturi:[sem('beneficiar','Beneficiar','Ceban Maria')]}};
    ${FILL_FORMS} fill('InitialEvaluation'); fill('ComplexEvaluation');
    location.hash='#/'; await w(300); location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500);`);
  const expected = {
    'Inițiere caz': ['09:30', '069123456', 'Sesizare la telefon.', 'Semnat'],
    'Evaluare inițială': ['20.07.2026', 'Prima linie.', 'De acord cu evaluarea.', 'Elena', '+373 068000111', 'Plasament de urgență.', 'Confirmat electronic: Ana Cebotari, manager de caz ASC, 29.07.2026, 10:00', 'Finalizat'],
    'Evaluare complexă': ['22.07.2026', 'Vizită lunară.', 'Infirmat', '01.07.2026 - 31.12.2026', '02.07.2026 10:00 — Primul contact.'],
    'Elaborare PIA': ['24.07.2026', 'Perioada nedeterminată', '31.12.2026'],
    'Monitorizare și revizuire PIA': ['20.08.2026', 'Vizită la domiciliu', 'G-000412, 3 membri'],
    'Închiderea cazului': ['25.08.2026', 'Obiective PIA realizare', 'Caz soluționat.']
  };
  for (const s of STAGES) {
    r = await evaluate(`await tab(${JSON.stringify(s)}); return await report('Tipărire etapă');`);
    p = await pdf('nivel1-completat-' + slug(s));
    const n = 'L1 stage filled, ' + s;
    common(n, r, p, ['Caz ID 7HQ2M4XKPVDNL', 'CEBAN MARIA', s]);
    check(n + ': every label on the screen is printed', r.missing.length === 0, r.missing);
    check(n + ': entered values are printed', expected[s].every(v => r.text.includes(v)), expected[s].filter(v => !r.text.includes(v)));
    if (s === 'Evaluare inițială') check(n + ': signatures as images, manager as text', r.imgs === 2, r.imgs);
    if (s === 'Evaluare complexă') check(n + ': form only for the confirmed risk', (r.text.match(/Formular:/g) || []).length === 1, r.text.match(/Formular: .{40}/g));
  }
  r = await evaluate(`return await report('Tipărire');`);
  p = await pdf('nivel1-completat-complet');
  common('L1 full filled', r, p, ['Caz ID 7HQ2M4XKPVDNL', 'CEBAN MARIA', 'Raport de caz']);
  check('L1 full filled: all stages in order, no "—" field', r.h2.join() === STAGES.join() && r.dash === 0, [r.h2, r.dash]);

  // ------------------------------------------------------------ Level 1, a new monitoring being filled in
  await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); await act('Monitorizare și Revizuire'); await w(300);`);
  r = await evaluate(`return await report('Tipărire etapă');`);
  await pdf('nivel1-monitorizare-noua-goala');
  check('L1 new monitoring, empty: labels printed, "—" for date, channel and form', r.missing.length === 0 && val(r, 'Data completării') === '—' && val(r, 'Canal de monitorizare') === '—' && /Formular:/.test(r.text), [r.missing, r.pairs.slice(0, 14)]);
  r = await evaluate(`${SIGN} const c=DB.caz('7HQ2M4XKPVDNL'); ${FILL_FORMS}
    const set=async(l,v)=>{const f=[...document.querySelectorAll('main .field')].find(x=>norm(x.querySelector('label').textContent)===l); const i=f.querySelector('input,select'); i.value=v; i.dispatchEvent(new Event('input',{bubbles:true})); i.dispatchEvent(new Event('change',{bubbles:true})); await w(100);};
    await set('Data completării','2026-08-20'); await set('Canal de monitorizare','La domiciliu');
    fill('PiaExecution'); c.monitorizare.nou.emd=[{id:'e2',categoria:'Asistență socială',functia:'Asistent social',prenume:'Elena',nume:'Rusu',telefon:'068000111',email:'elena.rusu@example.com'}];
    c.monitorizare.nou.semnare={versiune:1,finalizat:false,istoric:[],semnaturi:[sem('beneficiar','Beneficiar','Ceban Maria')]};
    return await report('Tipărire etapă');`);
  p = await pdf('nivel1-monitorizare-noua-completata');
  common('L1 new monitoring, filled', r, p, ['Caz ID 7HQ2M4XKPVDNL', 'Monitorizare și revizuire PIA']);
  check('L1 new monitoring, filled: typed date and channel, form, EMD and signature', val(r, 'Data completării') === '20.08.2026' && val(r, 'Canal de monitorizare') === 'La domiciliu' && /Formular:/.test(r.text) && r.imgs === 1 && /Elena/.test(r.text) && r.missing.length === 0, [r.pairs.slice(0, 14), r.imgs, r.missing]);

  // ------------------------------------------------------------ Level 1, relatives, long tables, history, suspended case
  // leave the new monitoring on its own case first: it holds that case's household
  r = await evaluate(`await tab('Evaluare inițială'); const c=DB.cazuri.find(x=>x.idnp&&Household.rudeApel(x.idnp).length>1&&DB.etapaKey(x)!=='Initiation');
    const rude=Household.rudeApel(c.idnp); c.evalInit=c.evalInit||{risks:[]}; c.evalInit.rudeApel={[rude[0].idnp]:{etnie:'Română',comentariu:'Sprijin zilnic.'}};
    location.hash='#/caz/'+c.id; await w(500); await tab('Evaluare inițială'); const o=await report('Tipărire etapă'); o.n=rude.length; o.g=c.gospodarie; o.cap=[...document.querySelectorAll('#raport-tiparit thead')].map(t=>[...t.querySelectorAll('th')].map(x=>x.textContent).join()); return o;`);
  p = await pdf('nivel1-rude');
  check('L1 household: the one of the printed case', !!r.g && (val(r, 'Cod') || '').startsWith(r.g) && r.g !== 'G-000412', [r.g, val(r, 'Cod')]);
  check('L1 relatives: one table row each, narrative comment under it, "—" when empty', r.cap.some(x => /Rudenie față de beneficiar/.test(x)) && r.rows.filter(x => /^Comentariu narativ: /.test(x[0])).length === r.n && /Comentariu narativ: Sprijin zilnic\./.test(r.text) && /Comentariu narativ: —/.test(r.text) && r.missing.length === 0, [r.n, r.rows, r.missing]);
  r = await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); c.evalInit.emd=Array.from({length:60},(_,i)=>({id:'x'+i,categoria:'Sănătate',functia:'Medic de familie',prenume:'Prenume'+i,nume:'Nume'+i,telefon:'',email:''}));
    c.evalInit.semnare=null; location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500); await tab('Evaluare inițială'); return await report('Tipărire etapă');`);
  p = await pdf('nivel1-tabel-lung');
  if (p) { const pg = p.pages.filter(t => /Prenume\d+\s+Nume\d+/.test(t)); check('Long table: header repeated on every page', pg.length > 1 && pg.every(t => /Categoria\s+Funcția\s+Prenume|Semnatar\s+Calitatea\s+Semnătura/.test(t)), pg.length); }
  r = await evaluate(`${SIGN} const c=DB.caz('7HQ2M4XKPVDNL'); c.monitorizare.versiuni=[{versiune:0,data:'2026-08-20',canal:'La domiciliu',semnare:{versiune:1,finalizat:false,istoric:[],semnaturi:[sem('beneficiar','Beneficiar','Ceban Maria')]},
      formulare:FormularePas.instantaneu(c,'PiaExecution')}]; delete c.monitorizare.nou;
    c.status='Suspendat'; c.suspendare={motiv:'Imposibilitate de contact',comentariu:'Trei încercări.',data:'2026-07-28 09:00',user:'u1',pis:[]};
    location.hash='#/'; await w(300); location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500); await tab('Monitorizare și revizuire PIA'); return await report('Tipărire etapă');`);
  check('L1 suspended case: reason printed, folded history left out', val(r, 'Motiv') === 'Imposibilitate de contact' && val(r, 'Comentarii') === 'Trei încercări.' && !r.h3.some(x => /^Istoric semnături/.test(x)), [r.h3, r.pairs.slice(0, 5)]);
  r = await evaluate(`const c=DB.caz('7HQ2M4XKPVDNL'); c.status='Activ'; delete c.suspendare; location.hash='#/'; await w(300); location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500); await tab('Monitorizare și revizuire PIA');
    await act('Afișează istoricul semnăturilor'); return await report('Tipărire etapă');`);
  await pdf('nivel1-istoric-semnaturi');
  check('L1 signature history shown on screen is printed with its forms', r.h3.includes('Istoric semnături: Versiunea 0') && /Formular:/.test(r.text) && r.imgs === 1, [r.h3, r.imgs]);

  // ------------------------------------------------------------ PIS
  const PIS = ['Referire', 'Evaluare în serviciu', 'Elaborare PIS', 'Monitorizare și revizuire PIS', 'Închiderea cazului'];
  const pisStage = async (name, dossier, stages, extra) => {
    for (const s of stages) {
      r = await evaluate(`await tab(${JSON.stringify(s)}); return await report('Imprimare etapă');`);
      p = await pdf(`pis-${name}-${slug(s)}`);
      const n = `PIS stage ${name}, ${s}`;
      common(n, r, p, ['Caz ID ' + dossier, s]);
      check(n + ': title, strip and every label on the screen', r.h1.join() === s && /^eSocial · Raport dosar PIS/.test(r.head) && r.band.slice(0, 4).map(b => b.split('=')[0]).join() === 'Caz ID,Persoană,IDNP/BP/EC,Manager de caz' && r.missing.length === 0, [r.h1, r.band, r.missing]);
      extra(s, r, n);
    }
  };
  await evaluate(`const p=DB.cazPis('REF-2026-0064'); p.etapa='Execution'; location.hash='#/casepis/REF-2026-0064'; await w(500);`);
  await pisStage('completat', 'REF-2026-0064', PIS, (s, r, n) => {
    if (s === 'Referire') check(n + ': values', val(r, 'Decizie') === 'Admis' && /Decizie: Admis · tip plată/.test(r.text) && r.pairs.filter(q => q[1] === '✓').length === 5, r.pairs);
    if (s === 'Elaborare PIS') check(n + ': values', val(r, 'Persoana responsabilă') === 'Ana Popescu' && val(r, 'Cantitate frecvență') === '3' && r.dash === 0, r.pairs);
    if (s === 'Monitorizare și revizuire PIS') check(n + ': "—" while there is no review', r.dash === 1, r.text);
  });
  r = await evaluate(`return await report('Imprimare');`);
  p = await pdf('pis-completat-complet');
  common('PIS full filled', r, p, ['Caz ID REF-2026-0064', 'Raport dosar PIS']);
  check('PIS full filled: only stages with content, no "—" field', r.h2.join() === PIS.filter(x => !/^Monitorizare/.test(x)).join() && r.dash === 0, [r.h2, r.dash]);
  await evaluate(`const p=DB.cazPis('REF-2026-0064'); p.requirements=[]; p.dataCreare=''; p.statutGeneral=''; p.referire={pas:'AssignServiceBoss',finalizata:false,sefServiciu:null,managerServiciu:null,examinare:null,recomandare:null,decizie:null,istoric:[]};
    location.hash='#/'; await w(300); location.hash='#/casepis/REF-2026-0064'; await w(500);`);
  await pisStage('gol', 'REF-2026-0064', PIS, (s, r, n) => check(n + ': empty fields show "—"', r.dash > 0 && r.emptyCells === 0, [r.dash, r.emptyCells]));
  r = await evaluate(`return await report('Imprimare');`);
  await pdf('pis-gol-complet');
  check('PIS full empty: no "—" and omitted fields absent', r.dash === 0 && !/—/.test(r.text) && val(r, 'Decizie') === undefined && val(r, 'Necesități') === undefined, r.text);

  // the referral step in progress keeps its values only on screen until it is confirmed
  r = await evaluate(`const x=document.getElementById('ctx-rol'); x.value='mc_srv'; x.dispatchEvent(new Event('change',{bubbles:true})); await w(400);
    location.hash='#/casepis/REF-2026-0088'; await w(500); return await report('Imprimare etapă');`);
  p = await pdf('pis-referire-in-lucru');
  check('PIS referral in progress: the open step is printed', r.missing.length === 0 && val(r, 'Data completării') === '03.08.2026' && val(r, 'Decizie') === '—' && val(r, '3. Examinare dosar') === 'Pasul curent' && r.pairs.filter(q => q[0] === 'Statut verificare dosar').length === 2, [r.missing, r.pairs]);

  // ------------------------------------------------------------ after printing
  r = await evaluate(`window.dispatchEvent(new Event('afterprint')); return [!!document.getElementById('raport-tiparit'), !!document.getElementById('raport-pagina'), document.body.className];`);
  check('The report is removed after printing', !r[0] && !r[1] && !/is-raport/.test(r[2]), r);
} catch (e) { check('Script completed', false, e.message); }
finally { chrome.kill(); }

if (!havePdfText) console.log('SKIP  pdftotext not found: footers and page size were not checked');
const failed = results.filter(r => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
