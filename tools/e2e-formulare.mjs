// Headless e2e for the "Formulare" section on case steps.
// Usage: node tools/e2e-formulare.mjs [baseUrl]   (server must be running)
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = process.argv[2] || 'http://localhost:4310';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', '--no-first-run', '--remote-debugging-port=' + PORT,
  '--user-data-dir=' + mkdtempSync(join(tmpdir(), 'e2e-')), '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let ws, id = 0; const pending = new Map();
for (let i = 0; i < 50 && !ws; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
    const page = list.find(t => t.type === 'page');
    ws = new WebSocket(page.webSocketDebuggerUrl);
  } catch { await sleep(200); }
}
await new Promise(r => ws.addEventListener('open', r));
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async expr => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'eval error');
  return r.result.result.value;
};

const results = [];
const check = (name, ok, info) => { results.push({ name, ok }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  → ' + JSON.stringify(info))); };

try {
  await send('Page.enable');
  await send('Page.navigate', { url: BASE + '/' });
  await sleep(1500);
  const H = `const w=ms=>new Promise(r=>setTimeout(r,ms));
    const list=()=>[...document.querySelectorAll('[data-formular]')].map(e=>e.dataset.formular);
    const tab=n=>[...document.querySelectorAll('.tabs button')].find(b=>b.textContent===n).click();
    const head=id=>document.querySelector('[data-formular="'+id+'"] .card__head').innerText.replace(/\\n/g,' | ');
    const sec=(id,t)=>[...document.querySelectorAll('[data-formular="'+id+'"] .fbr__section')].find(s=>s.querySelector('.fbr__sectionhead h3').textContent.startsWith(t));
    const rows=(id,t)=>sec(id,t).querySelectorAll('.fbr__q');
    const pickAll=async(id,t,fn)=>{const n=rows(id,t).length;for(let i=0;i<n;i++){rows(id,t)[i].querySelectorAll('input[type=radio]')[fn(i)].click();await w(10);}};`;

  // Initial Evaluation: no risk -> no section; VF risk -> Annex 4 + 20
  let r = await evaluate(`(async()=>{${H}
    location.hash='#/caz/SCENEVAL00001'; await w(500); tab('Evaluare inițială'); await w(300);
    const fara=[...document.querySelectorAll('.card__head h2')].some(h=>h.textContent==='Formulare');
    DB.caz('SCENEVAL00001').evalInit.risks=['Violență în familie']; tab('Inițiere caz'); await w(200); tab('Evaluare inițială'); await w(300);
    return {fara, cu:list()}; })()`);
  check('IE: no forms section without a triggering risk', r.fara === false, r);
  check('IE: VF risk shows one form (situations, Annex 4, Annex 20)', r.cu.join() === 'risc-vf', r);

  // Annex 4 rendered like the prod form builder
  r = await evaluate(`(async()=>{${H}
    document.querySelector('[data-formular="risc-vf"] .card__head').click(); await w(300);
    const f=document.querySelector('[data-formular="risc-vf"]');
    const titluri=[...f.querySelectorAll('.fbr__sectionhead h3')].map(h=>h.textContent);
    const sel=f.querySelector('.fbr__section select'); sel.value=sel.options[1].value; sel.dispatchEvent(new Event('change')); await w(200);
    const pastrat=document.querySelector('[data-formular="risc-vf"] .fbr__section select').value;
    const panou=!!document.querySelector('[data-formular="risc-vf"] .fbr__panel') || document.querySelector('[data-formular="risc-vf"]').innerText.includes('Scor total');
    const risc=document.body.innerText.includes('Nivel risc') || document.body.innerText.includes('Nivel de risc');
    const c0=DB.caz('SCENEVAL00001'); const txt=f.querySelector('.fbr__form').innerText;
    const dateCaz=!!f.querySelector('.benegrid') || txt.includes(c0.idnp) || txt.includes('Caz nr.');
    [...document.querySelectorAll('[data-formular="risc-vf"] button')].find(b=>b.textContent==='Salvează').click(); await w(100);
    const err=[...document.querySelectorAll('[data-formular="risc-vf"] .fbr__q.is-err')].map(e=>e.querySelector('.fbr__label').textContent);
    const avertizare=document.body.innerText.includes('Completați toate câmpurile obligatorii');
    const parti=[...f.querySelectorAll('.fbr__part')].map(h=>h.textContent); const qe=sec('risc-vf','X. Riscul evaluat').querySelector('select');
    const riscEv=qe?'select:'+[...qe.options].map(o=>o.value).filter(Boolean).join():'';
    const date=f.querySelectorAll('input[type=date]').length;
    return {date, parti, titluri, riscEv, n:titluri.length, vb:titluri.some(t=>t.startsWith('V.B')), vc:titluri.some(t=>t.startsWith('V.C')), pastrat, panou, risc, dateCaz, err, avertizare}; })()`);
  check('VF form: situations, the 11 Annex 4 sections plus "X. Riscul evaluat", then the information', r.n === 14 && r.vb && r.vc &&
    r.titluri[0] === 'Situații care indică la riscul de vulnerabilitate' && r.titluri[12] === 'X. Riscul evaluat' &&
    r.titluri[13] === 'Informarea victimei violenței în familie despre drepturile sale', r);
  check('VF form: Annex 4 sections are grouped under their part title', r.parti.join() === 'Evaluarea riscului pentru cazurile de violență în familie', r);
  check('A4: assessed risk is a single choice of high / medium / low', r.riscEv === 'select:Risc înalt,Risc mediu,Risc scăzut', r);
  check('A4: a choice answer is kept after re-render', !!r.pastrat, r);
  check('A4: no score panel and no computed risk level', !r.panou && !r.risc, r);
  check('A4: form holds only questions, no case or beneficiary data', r.dateCaz === false, r);
  check('VF form: Salvează saves without checking mandatory questions', r.err.length === 0 && !r.avertizare, r);
  check('VF form: no date questions', r.date === 0, r);

  r = await evaluate(`(async()=>{${H}
    DB.caz('SCENEVAL00001').evalInit.risks=[]; tab('Inițiere caz'); await w(200); tab('Evaluare inițială'); await w(300);
    return {lista:list(), pastrat:!!DB.caz('SCENEVAL00001').formulare['risc-vf']}; })()`);
  check('IE: removing the risk hides the forms and keeps the answers', r.lista.length === 0 && r.pastrat, r);

  // Initial Evaluation: every risk in the structure has its situations checklist
  r = await evaluate(`(async()=>{${H}
    const ev=DB.caz('SCENEVAL00001').evalInit; const out={};
    for (const risc of ['Venituri Mici','Dizabilitate și etate','Copil cu dizabilități','Copil în situație defavorizată','Victima infracțiunilor','Refugiat']) {
      ev.risks=[risc]; tab('Inițiere caz'); await w(150); tab('Evaluare inițială'); await w(250); out[risc]=list().join(); }
    ev.risks=['Victima infracțiunilor']; tab('Inițiere caz'); await w(150); tab('Evaluare inițială'); await w(250);
    document.querySelector('[data-formular="risc-vi"] .card__head').click(); await w(300);
    const opt=[...document.querySelector('[data-formular="risc-vi"] .fbr__section .fbr__checks').children].map(l=>l.textContent.trim());
    const titlu=document.querySelector('[data-formular="risc-vi"] .panelmembru__t').textContent;
    const sectiuni=[...document.querySelectorAll('[data-formular="risc-vi"] .fbr__sectionhead h3')].map(h=>h.textContent);
    const vi=()=>document.querySelector('[data-formular="risc-vi"] .fbr__section');
    const sub0=vi().querySelectorAll('.fbr__sub').length;
    [...vi().querySelectorAll('label.check')].find(l=>l.textContent.trim()==='Victima violului').querySelector('input').click(); await w(300);
    const subs=[...vi().querySelectorAll('.fbr__sub')];
    const subViol=subs.map(x=>[...x.querySelectorAll('label.check')].map(l=>l.textContent.trim()).join('|'));
    const subSub=subs[0] && subs[0].parentElement.querySelector(':scope > label.check').textContent.trim();
    [...vi().querySelectorAll('label.check')].find(l=>l.textContent.trim()==='Victima violului').querySelector('input').click(); await w(300);
    const subDupa=vi().querySelectorAll('.fbr__sub').length;
    ev.risks=[]; return {out, opt, titlu, sectiuni, sub0, subViol, subSub, subDupa}; })()`);
  check('IE: crime victim sub-situations are hidden until their situation is checked', r.sub0 === 0, r);
  check('IE: checking "Victima violului" shows its 2 sub-situations (Test 1, Test 2) under it', r.subViol.length === 1 && r.subViol[0] === 'Test 1|Test 2' && r.subSub === 'Victima violului', r);
  check('IE: unchecking it hides the sub-situations again', r.subDupa === 0, r);
  check('IE: low income, disability, child with disability, disadvantaged child each show their situations',
    r.out['Venituri Mici'] === 'risc-vm' && r.out['Dizabilitate și etate'] === 'risc-de' &&
    r.out['Copil cu dizabilități'] === 'risc-cd' && r.out['Copil în situație defavorizată'] === 'risc-cdef', r);
  check('IE: crime victim shows one form', r.out['Victima infracțiunilor'] === 'risc-vi', r);
  check('IE: crime victim situations are rape, torture, trafficking', r.opt.join('|') === 'Victima violului|Victima torturii|Victima trafic ființe umane' && r.titlu === 'Victima infracțiunii', r);
  check('IE: crime victim form has situations then the rights information', r.sectiuni.join('|') === 'Situații care indică la riscul de vulnerabilitate|Informarea victimei infracțiunii despre drepturile sale|Riscul evaluat', r);
  check('IE: refugee shows its form', r.out['Refugiat'] === 'risc-ref', r);

  // Crime victim: the TFU evaluation (as on DEV) appears in the situations section only for trafficking
  r = await evaluate(`(async()=>{${H}
    const ev=DB.caz('SCENEVAL00001').evalInit;
    ev.risks=['Victima infracțiunilor']; tab('Inițiere caz'); await w(150); tab('Evaluare inițială'); await w(250);
    const f=()=>document.querySelector('[data-formular="risc-vi"]');
    if (!f().classList.contains('is-open')) { f().querySelector('.card__head').click(); await w(300); }
    const vi=()=>f().querySelector('.fbr__section');
    const etichete=()=>[...vi().querySelectorAll('.fbr__sectionbody > .fbr__q .fbr__label > span:first-child')].map(s=>s.textContent);
    const bifa=t=>[...vi().querySelectorAll('label.check')].find(l=>l.textContent.trim()===t).querySelector('input').click();
    const inainte=etichete();
    bifa('Victima torturii'); await w(300);
    const tortura=etichete();
    bifa('Victima torturii'); await w(200);
    bifa('Victima trafic ființe umane'); await w(300);
    const trafic=etichete();
    const subTrafic=[...vi().querySelectorAll('.fbr__sub')].map(x=>[...x.querySelectorAll('label.check')].map(l=>l.textContent.trim()).join('|'));
    const decizia=[...vi().querySelectorAll('.fbr__q')].find(q=>q.querySelector('.fbr__label span').textContent==='Decizia').querySelector('select');
    decizia.value='Este necesară intervenția imediată.'; decizia.dispatchEvent(new Event('change')); await w(300);
    const cuActiuni=etichete();
    const datele=vi().querySelectorAll('input[type=date]').length;
    const butoane=[...f().querySelectorAll('.formactions button')].map(b=>b.textContent);
    [...f().querySelectorAll('.formactions button')].find(b=>b.textContent==='Salvează').click(); await w(200);
    const toast=document.body.innerText.includes('Formular salvat');
    ev.risks=[]; delete DB.caz('SCENEVAL00001').formulare; return {inainte, tortura, trafic, subTrafic, cuActiuni, datele, butoane, toast}; })()`);
  check('IE: no TFU questions until trafficking is checked (torture shows none)', r.inainte.join('|') === 'Situații identificate' && r.tortura.join('|') === 'Situații identificate', r);
  check('IE: trafficking shows the TFU questions in the situations section, with their labels', r.trafic.length === 54 && r.trafic[1].startsWith('Persoana care a exercitat') && r.trafic.includes('Aprecierea siguranței') && r.trafic[53] === 'Data revizuirii planului', r);
  check('IE: trafficking keeps its sub-situations (Test 1, Test 2) under the checkbox', r.subTrafic.join() === 'Test 1|Test 2', r);
  check('IE: "Acțiuni întreprinse" appears only on immediate intervention', !r.trafic.includes('Acțiuni întreprinse') && r.cuActiuni.includes('Acțiuni întreprinse') && r.cuActiuni.length === 55, r);
  check('IE: TFU safety plan has its two dates, as on DEV', r.datele === 2, r);
  check('Forms: each form has one button, Salvează', r.butoane.join('|') === 'Salvează' && r.toast, r);

  // Initial Evaluation forms (DEV) and the Complex Evaluation forms; PIA and Monitoring show no forms
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('SCENPOST00001'); c.evalComplexa={risks:[{den:'Venituri Mici',confirmed:true,interventionMeasures:[]}],emd:[]};
    location.hash='#/caz/SCENPOST00001'; await w(500); tab('Evaluare complexă'); await w(300); const ec=list();
    location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500);
    tab('Elaborare PIA'); await w(300); const pia=list();
    DB.caz('7HQ2M4XKPVDNL').pia.risks[0].interventionMeasures.push({type:'Referire la alte servicii',locationName:'ANOFM',statut:'Nou'});
    tab('Monitorizare și revizuire PIA'); await w(300); const mon=list();
    return {ec, pia, mon, ids:DB.formulareOrdin.map(t=>t.id)}; })()`);
  check('Forms: Initial Evaluation forms (6 from DEV + refugee), 6 Complex Evaluation forms, Annex 15 and the 2 monitoring risk evaluations', r.ids.join() === 'risc-vf,risc-vm,risc-de,risc-cd,risc-cdef,risc-ref,risc-vi,ec-cd,ec-csd,ec-de,ec-vf,ec-vm,ec-ref,anexa-15,mon-risc-vf,mon-risc-vi', r);
  check('Complex Evaluation with low income shows only its form', r.ec.join() === 'ec-vm', r);
  check('PIA without a new risk and the Monitoring view show no forms', !r.pia.length && !r.mon.length, r);

  // Complex Evaluation: one form per risk, questions, needs and measures from the MMPS documents
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('SCENPOST00001'); const out={};
    location.hash='#/caz/SCENPOST00001'; await w(500);
    for (const risc of ['Copil cu dizabilități','Copil în situație defavorizată','Copil în situație de risc','Dizabilitate și etate','Violență în familie','Venituri Mici','Refugiat']) {
      c.evalComplexa={risks:[{den:risc,confirmed:true,interventionMeasures:[]}],emd:[]}; tab('Inițiere caz'); await w(150); tab('Evaluare complexă'); await w(250); out[risc]=list().join(); }
    c.evalComplexa={risks:[{den:'Venituri Mici',confirmed:true,interventionMeasures:[]}],emd:[]}; tab('Inițiere caz'); await w(150); tab('Evaluare complexă'); await w(250);
    document.querySelector('[data-formular="ec-vm"] .card__head').click(); await w(250);
    const f=()=>document.querySelector('[data-formular="ec-vm"]');
    const titluri=[...f().querySelectorAll('.fbr__sectionhead h3')].map(h=>h.textContent);
    const prima=[...f().querySelector('.fbr__section').querySelectorAll('.fbr__q')].map(q=>q.querySelector('.fbr__label').textContent+':'+[...q.querySelectorAll('option')].map(o=>o.textContent).filter(Boolean).join('/'));
    const checks0=f().querySelectorAll('.fbr__checks').length;
    const da=[...f().querySelectorAll('select')].find(s=>s.getAttribute('aria-label').startsWith('Au fost identificate')); da.value='Da'; da.dispatchEvent(new Event('change')); await w(250);
    const alte=[...f().querySelectorAll('.fbr__q')].find(x=>x.querySelector('.fbr__label').textContent.startsWith('Bifați vulnerabilitatea')).querySelector('.fbr__checks').innerText.split('\\n').filter(Boolean);
    return {out, titluri, prima, checks0, checks1:f().querySelectorAll('.fbr__checks').length, alte}; })()`);
  check('EC: each risk shows its form (CSD for disadvantaged/at-risk child), refugee included',
    r.out['Copil cu dizabilități']==='ec-cd' && r.out['Copil în situație defavorizată']==='ec-csd' && r.out['Copil în situație de risc']==='ec-csd'
    && r.out['Dizabilitate și etate']==='ec-de' && r.out['Violență în familie']==='ec-vf' && r.out['Venituri Mici']==='ec-vm' && r.out['Refugiat']==='ec-ref', r);
  check('EC VM: declared income, 5 evaluation sections, measures, other risks, conclusions',
    r.titluri.join('|') === 'Familia și veniturile declarate|1. Familia, veniturile și cheltuielile|2. Ocuparea și integrarea în muncă a beneficiarului|3. Sănătatea (se consemnează limitările observabile, fără diagnostic)|4. Locuința și gospodăria|5. Alimentația|Măsuri de asistență recomandate|Alte riscuri de vulnerabilitate|Concluziile managerului de caz și ale membrilor EMD', r);
  check('EC: other vulnerabilities list appears only after Da', r.checks1 === r.checks0 + 1 && r.alte.join('|') === 'Dizabilitate și/sau etate|Copil cu dizabilități|Copil în situație defavorizată|Refugiat|Copil în situație de risc|Violență în familie|Victima infracțiunilor', r);

  // Complex Evaluation: no placeholders, every risk of the lists exists in the nomenclature
  r = await evaluate(`(()=>{ const ec=DB.formulareOrdin.filter(t=>t.document==='EC'); const q=t=>t.sections.flatMap(s=>s.questions);
    return { test: ec.flatMap(t=>q(t).flatMap(x=>[x.text,...x.options.map(o=>o.text)])).filter(x=>/^Test \\d/.test(x)), gol: ec.filter(t=>q(t).some(x=>/^Alegere|^Da/.test(x.type)&&x.options.length<1)).length,
      dna: ec.map(t=>t.id+':'+q(t).filter(x=>x.options.map(o=>o.text).join()==='Da,Nu,Nu este aplicabil').length).join(), masuri: ec.map(t=>q(t).find(x=>x.text==='Se propune').options.length).join(),
      riscuri:[...new Set(ec.flatMap(t=>q(t).filter(x=>x.effect).flatMap(x=>x.options.map(o=>o.risc||'fără risc: '+t.id+' '+o.text))))].filter(x=>!ScreenCasesProd.NOM.vulnerabilitate.includes(x)) }; })()`);
  check('EC: no "Test 1/Test 2" left, question and measure counts of the documents', !r.test.length && !r.gol && r.dna === 'ec-cd:28,ec-csd:35,ec-de:24,ec-vf:51,ec-vm:32,ec-ref:33' && r.masuri === '23,22,25,15,16,13', r);
  // form 12 names the victim of human trafficking, which is not a risk of the platform: the tick adds nothing
  check('EC: every other vulnerability can be added as a risk, except the one the platform does not have', r.riscuri.join() === 'fără risc: ec-ref Victimă a traficului de ființe umane', r);

  // Complex Evaluation: fields that depend on an answer, two levels deep
  r = await evaluate(`(async()=>{${H}
    const f=()=>document.querySelector('[data-formular="ec-vm"]'); const q=t=>[...f().querySelectorAll('.fbr__q')].filter(x=>x.querySelector('.fbr__label span').textContent===t);
    const set=async(t,v)=>{const s=q(t)[0].querySelector('select'); s.value=v; s.dispatchEvent(new Event('change')); await w(200);}; const o={};
    const P='Familia primește prestații sociale la data evaluării?';
    o.nimic=q('Se bifează').length+q('Alte prestații').length; await set(P,'Da'); o.da=q('Se bifează').length;
    [...q('Se bifează')[0].querySelectorAll('label.check')].find(l=>l.textContent.trim()==='Alte prestații').querySelector('input').click(); await w(200); o.alte=q('Alte prestații').length;
    await set(P,'Nu'); o.nu=q('Se bifează').length+q('Alte prestații').length;
    o.nr0=q('Număr').length; await set('În familie sunt adulți apți de muncă care nu au niciun venit?','Da'); o.nr1=q('Număr').length; o.tip=q('Număr')[0].querySelector('input').type;
    const c=DB.caz('SCENPOST00001'); c.evalComplexa={risks:[{den:'Dizabilitate și etate',confirmed:true,interventionMeasures:[]}],emd:[]}; tab('Inițiere caz'); await w(150); tab('Evaluare complexă'); await w(250);
    document.querySelector('[data-formular="ec-de"] .card__head').click(); await w(250); const g=()=>[...document.querySelectorAll('[data-formular="ec-de"] .fbr__q')]; const gq=t=>g().find(x=>x.querySelector('.fbr__label span').textContent===t);
    o.singura0=!!gq('Persoana locuiește singură?'); const s=gq('Persoana locuiește cu membrii familiei?').querySelector('select'); s.value='Nu'; s.dispatchEvent(new Event('change')); await w(200); o.singura1=!!gq('Persoana locuiește singură?');
    const h=g().find(x=>x.querySelector('.fbr__label span').textContent.startsWith('Există riscul ca persoana')); o.sugestie=h.querySelector('.fbr__tip').textContent; return o; })()`);
  check('EC: a list and its "other" field show on Da and both hide on Nu', r.nimic === 0 && r.da === 1 && r.alte === 1 && r.nu === 0, r);
  check('EC: a count is asked only on Da', r.nr0 === 0 && r.nr1 === 1 && r.tip === 'number', r);
  check('EC: "lives alone" only when not living with the family; the instruction is a tooltip', !r.singura0 && r.singura1 && r.sugestie.startsWith('Dacă DA, se evaluează riscul'), r);

  // Every form except VF (which has "X. Riscul evaluat") ends with the assessed risk level, single choice
  const rn = await evaluate(`(async()=>{${H}
    const ev=DB.caz('SCENEVAL00001').evalInit; const out={};
    const riscuri={'risc-vm':'Venituri Mici','risc-de':'Dizabilitate și etate','risc-cd':'Copil cu dizabilități','risc-cdef':'Copil în situație defavorizată','risc-ref':'Refugiat','risc-vi':'Victima infracțiunilor'};
    location.hash='#/caz/SCENEVAL00001'; await w(500);
    for (const [id,risc] of Object.entries(riscuri)) {
      ev.risks=[risc]; tab('Inițiere caz'); await w(150); tab('Evaluare inițială'); await w(250);
      const f=()=>document.querySelector('[data-formular="'+id+'"]');
      if (!f().classList.contains('is-open')) { f().querySelector('.card__head').click(); await w(250); }
      const s=[...f().querySelectorAll('.fbr__section')].pop();
      const q=s.querySelectorAll('.fbr__q');
      const sel=q[0] && q[0].querySelector('select');
      out[id]=[s.querySelector('.fbr__sectionhead h3').textContent, q.length, q[0].querySelector('.fbr__label span').textContent,
        sel ? [...sel.options].map(o=>o.text).filter(Boolean).join('/') : 'no-select', !!q[0].querySelector('.fbr__req')].join('|');
    }
    const vf=DB.formulareOrdin.find(t=>t.id==='risc-vf').sections.map(x=>x.title).filter(t=>/Riscul evaluat/.test(t));
    ev.risks=[]; return {out, vf}; })()`);
  const asteptat = 'Riscul evaluat|1|Care este nivelul riscului evaluat?|Risc înalt/Risc mediu/Risc scăzut|false';
  check('Forms: VI ends with the single-choice risk level', rn.out['risc-vi'] === asteptat, rn);
  check('Forms: VM, DE, CD, CDEF, Refugee have no risk level section', ['risc-vm','risc-de','risc-cd','risc-cdef','risc-ref'].every(id => !rn.out[id].startsWith('Riscul evaluat')), rn);
  check('Forms: VF keeps only its own "X. Riscul evaluat"', rn.vf.join() === 'X. Riscul evaluat', rn);
  r = await evaluate(`(async()=>{${H}
    const out={};
    for(const id of ['ZNDA7TESTCAZ13','ZNDA7TESTCAZ14','ZNDA7TESTCAZ15']){ location.hash='#/caz/'+id; await w(400);
      [...document.querySelectorAll('.tab')].find(b=>b.textContent.trim()==='Evaluare complexă').click(); await w(300);
      out[id]=[...document.querySelector('main').innerText.matchAll(/Evaluare complexă pentru vulnerabilitatea [^\\n]*/g)].map(m=>m[0].slice(42)).join('|'); }
    return out; })()`);
  check('Seeded test cases show the VM, VF and CD complex evaluation forms',
    r.ZNDA7TESTCAZ13 === 'venituri mici' && r.ZNDA7TESTCAZ14 === 'violență în familie' && r.ZNDA7TESTCAZ15 === 'copil cu dizabilitate', r);
} catch (e) {
  check('run', false, String(e));
} finally {
  ws?.close(); chrome.kill();
}
const failed = results.filter(x => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
