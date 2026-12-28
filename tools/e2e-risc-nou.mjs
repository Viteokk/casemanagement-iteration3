// Headless e2e: a risk added in Complex Evaluation or Monitoring brings up its form; Annex 15 at Monitoring until a new risk is added; VF / crime victim risk evaluation at each monitoring; none in PIA.
// Usage: node tools/e2e-risc-nou.mjs [baseUrl]   (server must be running)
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
    const tab=n=>[...document.querySelectorAll('.tab')].find(b=>b.textContent.trim()===n).click();
    const btn=t=>[...document.querySelectorAll('main button')].find(b=>b.textContent.trim()===t);
    const addRisk=async den=>{btn('Adaugă vulnerabilitate').click(); await w(250);
      const s=document.querySelector('#modal-root select'); s.value=den; s.dispatchEvent(new Event('change'));
      [...document.querySelectorAll('#modal-root button')].find(b=>b.textContent==='Adaugă').click(); await w(350);};
    const open=async id=>{const f=document.querySelector('[data-formular="'+id+'"]'); if(!f.classList.contains('is-open')){f.querySelector('.card__head').click(); await w(300);}
      return ()=>document.querySelector('[data-formular="'+id+'"]');};
    const tickOther=async (id,den)=>{const f=await open(id);
      const da=[...f().querySelectorAll('select')].find(s=>s.getAttribute('aria-label').startsWith('Au fost identificate')); da.value='Da'; da.dispatchEvent(new Event('change')); await w(300);
      [...f().querySelectorAll('label.check')].find(l=>l.textContent.trim()===den).querySelector('input').click(); await w(400);};`;

  // Complex Evaluation: a risk added on the step or ticked in a form brings up its form
  let r = await evaluate(`(async()=>{${H}
    const c=DB.caz('SCENPOST00001'); c.evalComplexa={risks:[{den:'Venituri Mici',confirmed:true,interventionMeasures:[]}],emd:[]};
    location.hash='#/caz/SCENPOST00001'; await w(500); tab('Evaluare complexă'); await w(300); const inainte=list();
    await addRisk('Copil cu dizabilități'); const dupaAdauga=list();
    await tickOther('ec-vm','Violență în familie'); const dupaBifa=list();
    return {inainte, dupaAdauga, dupaBifa, riscuri:c.evalComplexa.risks.map(x=>x.den)}; })()`);
  check('EC: adding a risk on the step shows its form', r.inainte.join() === 'ec-vm' && r.dupaAdauga.join() === 'ec-vm,ec-cd', r);
  check('EC: ticking a vulnerability in a form adds the risk and shows its form', r.dupaBifa.join() === 'ec-vm,ec-cd,ec-vf' && r.riscuri.join() === 'Venituri Mici,Copil cu dizabilități,Violență în familie', r);

  // PIA: risks cannot be added there, so no forms
  r = await evaluate(`(async()=>{${H}
    location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500); tab('Elaborare PIA'); await w(300);
    return {forms:list(), buton:!!btn('Adaugă vulnerabilitate')}; })()`);
  check('PIA: no "Adaugă vulnerabilitate" and no forms', !r.buton && r.forms.length === 0, r);

  // Monitoring: forms appear only when the monitoring is done (Acțiuni → Monitorizare și Revizuire)
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('7HQ2M4XKPVDNL'); location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500); tab('Monitorizare și revizuire PIA'); await w(300);
    const view=list();
    const startMon=async()=>{btn('Acțiuni').click(); await w(250); [...document.querySelectorAll('button, [role=menuitem], a')].find(b=>b.textContent.includes('Monitorizare și Revizuire')).click(); await w(500);};
    await startMon(); const nou=list();
    const f=await open('anexa-15');
    const titluri=[...f().querySelectorAll('.fbr__sectionhead h3')].map(h=>h.textContent);
    const et=()=>[...f().querySelectorAll('.fbr__label > span:first-child')].map(s=>s.textContent);
    const faraSol=et();
    [...f().querySelectorAll('label.check')].find(l=>l.textContent.trim()==='La solicitarea').querySelector('input').click(); await w(300);
    const cuSol=et();
    await addRisk('Venituri Mici'); const cuRisc=list();
    btn('Anulare').click(); await w(400); const dupaAnulare=list(); const riscAnulat=c.monitorizare.risks.some(x=>x.den==='Venituri Mici');
    await startMon(); const R15=(((c.formulare||{})['anexa-15'])||{}).raspunsuri||{}; const curat=Object.values(R15).every(v=>Array.isArray(v)?!v.length:v===undefined||v==='');
    /* the monitoring is added only signed by the beneficiary; the manager confirms through Adaugă */
    c.monitorizare.nou.semnare={versiune:1,finalizat:false,istoric:[],semnaturi:Semnatura.semnatari(c,c.monitorizare.nou,{doarBeneficiar:true}).map(x=>({cheie:x.cheie,calitate:x.calitate,nume:x.nume,semnatura:'',data:'2026-12-15 10:00',facilitatDe:'u1'}))};
    await addRisk('Venituri Mici'); btn('Adaugă').click(); await w(400);
    const pastrat=c.monitorizare.risks.filter(x=>x.den==='Venituri Mici').map(x=>!!x.inLucru);
    return {view, nou, titluri, faraSol, cuSol, cuRisc, dupaAnulare, riscAnulat, curat, pastrat, dupaSalvare:list()}; })()`);
  check('Monitoring view: no forms section', r.view.length === 0, r);
  check('New monitoring: shows Annex 15 "Monitorizare și revizuire PIA"', r.nou.join() === 'anexa-15', r);
  check('Annex 15: sections from the form document', r.titluri.join('|') === 'Monitorizare și revizuire PIA|Evaluarea progresului de implementare a măsurilor de intervenție planificate în PIA la data monitorizării|Vulnerabilități și măsuri de intervenție noi, stabilite în rezultatul monitorizării', r);
  check('Annex 15: questions (type, modality, conclusion, comment, crisis, next date)', r.faraSol.join('|') === 'Tipul de monitorizare|Modalitatea de monitorizare|Concluzie generală|Comentariu|Menționați dacă au fost sau nu intervenții de criză|Data propusă a următoarei monitorizări', r);
  check('Annex 15: "La solicitarea" text appears only when ticked', r.cuSol.length === r.faraSol.length + 1 && r.cuSol[1] === 'La solicitarea', r);
  check('New monitoring: a new risk brings up its Complex Evaluation form and removes Annex 15', r.cuRisc.join() === 'ec-vm', r);
  check('New monitoring: Anulare drops the risks added in it', !r.riscAnulat && r.dupaAnulare.length === 0, r);
  check('New monitoring: each monitoring starts with an empty Annex 15', r.curat, r);
  check('New monitoring: Adaugă keeps the new risk', r.pastrat.join() === 'false' && r.dupaSalvare.length === 0, r);
  // Risk evaluation at each monitoring for domestic violence and crime victim (MMPS, 10.12.2026)
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('7HQ2M4XKPVDNL'); const mon=c.monitorizare; const orig=mon.risks.filter(x=>!x.nou); mon.risks=orig.slice();
    const startMon=async()=>{location.hash='#/caz/7HQ2M4XKPVDNL'; await w(400); tab('Monitorizare și revizuire PIA'); await w(300);
      btn('Acțiuni').click(); await w(250); [...document.querySelectorAll('button, [role=menuitem], a')].find(b=>b.textContent.includes('Monitorizare și Revizuire')).click(); await w(500);};
    const out={};
    await startMon(); out.fara=list(); btn('Anulare').click(); await w(300);
    mon.risks=orig.concat([{den:'Violență în familie',interventionMeasures:[]},{den:'Victima infracțiunilor',interventionMeasures:[]}]);
    tab('Inițiere caz'); await w(200); tab('Monitorizare și revizuire PIA'); await w(300); out.view=list();
    await startMon(); out.cu=list();
    let f=await open('mon-risc-vf'); out.vf=[...f().querySelectorAll('.fbr__sectionhead h3')].map(h=>h.textContent);
    f=await open('mon-risc-vi'); out.vi=[...f().querySelectorAll('.fbr__q')].map(q=>q.querySelector('.fbr__label span').textContent+':'+[...q.querySelectorAll('option')].map(o=>o.textContent).filter(Boolean).join('/'));
    const sel=f().querySelector('select'); sel.value='Risc înalt'; sel.dispatchEvent(new Event('change')); await w(200);
    await addRisk('Venituri Mici'); out.cuRiscNou=list();
    btn('Adaugă').click(); await w(400);
    await startMon(); f=await open('mon-risc-vi'); out.golNou=f().querySelector('select').value; btn('Anulare').click(); await w(300);
    mon.risks=orig; delete c.formulare; return out; })()`);
  check('Monitoring without VF / crime victim: no risk evaluation', !r.fara.some(x => x.startsWith('mon-risc')), r);
  check('Monitoring view: no risk evaluation outside a new monitoring', r.view.length === 0, r);
  check('New monitoring with VF and crime victim: both risk evaluations, then Annex 15', r.cu.join() === 'mon-risc-vf,mon-risc-vi,anexa-15', r);
  check('VF risk evaluation: Annex 4 sections I to X', r.vf.length === 12 && r.vf[0] === 'I. Date administrative' && r.vf[11] === 'X. Riscul evaluat', r);
  check('Crime victim risk evaluation: risk level, single choice', r.vi.join() === 'Care este nivelul riscului evaluat?:Risc înalt/Risc mediu/Risc scăzut', r);
  check('A new risk in the monitoring keeps the risk evaluations, without Annex 15', r.cuRiscNou.join() === 'mon-risc-vf,mon-risc-vi,ec-vm', r);
  check('Each monitoring starts with an empty risk evaluation', r.golNou === '', r);
  // Delete icon on a vulnerability added in the new monitoring, like on DEV
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('7HQ2M4XKPVDNL'); const mon=c.monitorizare; const orig=mon.risks.slice();
    location.hash='#/caz/7HQ2M4XKPVDNL'; await w(400); tab('Monitorizare și revizuire PIA'); await w(300);
    const del=den=>{const h=[...document.querySelectorAll('main .card__head')].find(x=>x.querySelector('h2')?.textContent===den); return h&&h.querySelector('[aria-label="Șterge '+den+'"]');};
    const vechi=orig.map(x=>x.den);
    const inVizualizare=vechi.some(d=>!!del(d));
    btn('Acțiuni').click(); await w(250); [...document.querySelectorAll('button, [role=menuitem], a')].find(b=>b.textContent.includes('Monitorizare și Revizuire')).click(); await w(500);
    const peVechi=vechi.some(d=>!!del(d));
    await addRisk('Victima infracțiunilor');
    const peNou=!!del('Victima infracțiunilor'); const formeCu=list();
    del('Victima infracțiunilor').click(); await w(300);
    const ramas=mon.risks.map(x=>x.den); const formeDupa=list();
    btn('Anulare').click(); await w(300); mon.risks=orig; delete c.formulare;
    return {inVizualizare, peVechi, peNou, formeCu, ramas, vechi, formeDupa}; })()`);
  check('Monitoring: no delete icon outside a new monitoring', r.inVizualizare === false, r);
  check('New monitoring: no delete icon on vulnerabilities from the PIA', r.peVechi === false, r);
  check('New monitoring: an added vulnerability has a delete icon', r.peNou === true && r.formeCu.includes('mon-risc-vi'), r);
  check('Delete removes the added vulnerability and its form', r.ramas.join() === r.vechi.join() && !r.formeDupa.includes('mon-risc-vi'), r);

  // Each form sits under its risk; there is no separate section holding all the forms
  r = await evaluate(`(async()=>{${H}
    const sectiune=()=>[...document.querySelectorAll('main .card__head h2')].some(h=>h.textContent==='Formulare');
    const subCard=()=>Object.fromEntries([...document.querySelectorAll('main .vulncard')].map(v=>[v.querySelector('.vulncard__head b').textContent,[...v.querySelectorAll('[data-formular]')].map(f=>f.dataset.formular).join()]));
    const cardRisc=den=>[...document.querySelectorAll('main .card')].find(x=>x.querySelector(':scope > .card__head > h2')?.textContent===den);
    const inCard=den=>[...cardRisc(den).querySelectorAll('[data-formular]')].map(f=>f.dataset.formular).join();
    const pesteMasuri=caseta=>{const b=[...caseta.querySelectorAll('button')].find(x=>x.textContent.trim()==='Adaugă măsuri de intervenție'); const f=caseta.querySelector('[data-formular]'); return !!b&&!!f&&!!(f.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING);};
    const out={};
    const ci=DB.caz('SCENEVAL00001'); ci.evalInit.risks=['Refugiat','Violență în familie'];
    location.hash='#/caz/SCENEVAL00001'; await w(500); tab('Evaluare inițială'); await w(300);
    out.ei=inCard('Riscuri de vulnerabilitate'); out.eiSec=sectiune(); ci.evalInit.risks=[]; delete ci.formulare;
    const c=DB.caz('SCENPOST00001'); c.evalComplexa={risks:['Copil în situație defavorizată','Copil în situație de risc','Venituri Mici'].map(d=>({den:d,confirmed:true,interventionMeasures:[]})),emd:[]};
    location.hash='#/caz/SCENPOST00001'; await w(500); tab('Evaluare complexă'); await w(300);
    out.ec=subCard(); out.ecSec=sectiune(); const bc=document.querySelector('main .vulncard [data-formular] button'); out.buton=[bc.textContent.trim(),!!bc.querySelector('svg')].join(); bc.click(); await w(250); const fd=document.querySelector('main .vulncard [data-formular]'); out.butonDeschide=fd.classList.contains('is-open'); fd.querySelector('.card__head').click(); await w(250); out.ecSub=pesteMasuri(document.querySelector('main .vulncard'));
    [...document.querySelectorAll('main .vulncard')][2].querySelectorAll('input[type=radio]')[1].click(); await w(300); out.infirmat=subCard()['Venituri Mici'];
    const cm=DB.caz('7HQ2M4XKPVDNL'); const mon=cm.monitorizare; const orig=mon.risks.slice();
    mon.risks=orig.concat([{den:'Violență în familie',interventionMeasures:[]}]);
    location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500); tab('Monitorizare și revizuire PIA'); await w(300);
    btn('Acțiuni').click(); await w(250); [...document.querySelectorAll('button, [role=menuitem], a')].find(b=>b.textContent.includes('Monitorizare și Revizuire')).click(); await w(500);
    out.monVf=inCard('Violență în familie'); out.monSub=pesteMasuri(cardRisc('Violență în familie')); out.a15=!document.querySelector('[data-formular="anexa-15"]').parentElement.closest('.card'); out.monSec=sectiune();
    await addRisk('Venituri Mici'); out.monNou=inCard('Venituri Mici');
    btn('Anulare').click(); await w(300); mon.risks=orig; delete cm.formulare; return out; })()`);
  check('IE: forms sit in the risk card, in the order of the selected risks', r.ei === 'risc-ref,risc-vf', r);
  check('EC: each form sits under its risk; a form shared by two risks appears once',
    r.ec['Copil în situație defavorizată'] === 'ec-csd' && r.ec['Copil în situație de risc'] === '' && r.ec['Venituri Mici'] === 'ec-vm', r);
  check('EC and new monitoring: the form sits above the intervention measures, in the same risk box', r.ecSub && r.monSub, r);
  check('EC: the form row has the "Completează" button with an icon, which opens the form', r.buton === 'Completează,true' && r.butonDeschide, r);
  check('EC: an infirmed risk has no form under it', r.infirmat === '', r);
  check('New monitoring: risk evaluation and the new risk form sit under their risk', r.monVf === 'mon-risc-vf' && r.monNou === 'ec-vm', r);
  check('New monitoring: Annex 15, not tied to a risk, stands on its own', r.a15 === true, r);
  check('No separate "Formulare" section on any step', !r.eiSec && !r.ecSec && !r.monSec, r);
} catch (e) {
  check('run', false, String(e));
} finally {
  ws?.close(); chrome.kill();
}
const failed = results.filter(x => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
