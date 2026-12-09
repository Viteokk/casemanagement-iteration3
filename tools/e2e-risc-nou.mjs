// Headless e2e: a risk added in Complex Evaluation, PIA or Monitoring brings up its form; Annex 15 at Monitoring.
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
  check('EC: adding a risk on the step shows its form', r.inainte.join() === 'ec-vm' && r.dupaAdauga.join() === 'ec-cd,ec-vm', r);
  check('EC: ticking a vulnerability in a form adds the risk and shows its form', r.dupaBifa.join() === 'ec-cd,ec-vf,ec-vm' && r.riscuri.join() === 'Venituri Mici,Copil cu dizabilități,Violență în familie', r);

  // PIA: a new risk brings up its Complex Evaluation form, with its own answers
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('7HQ2M4XKPVDNL'); location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500); tab('Elaborare PIA'); await w(300);
    const inainte=list(); await addRisk('Violență în familie'); const dupa=list();
    const card=[...document.querySelectorAll('main h2')].some(h=>h.textContent==='Violență în familie');
    await tickOther('ec-vf','Venituri mici'); const dupaBifa=list();
    return {inainte, dupa, card, dupaBifa, chei:Object.keys(c.formulare||{}), pia:c.pia.risks.map(x=>x.den+(x.nou?'*':''))}; })()`);
  check('PIA: no forms until a new risk is added', r.inainte.length === 0, r);
  check('PIA: a new risk gets its card and its Complex Evaluation form', r.card && r.dupa.join() === 'ec-vf', r);
  check('PIA: ticking a vulnerability in that form adds it to the PIA and shows its form', r.dupaBifa.join() === 'ec-vf,ec-vm' && r.pia.includes('Venituri Mici*'), r);
  check('PIA: answers are kept apart from the Complex Evaluation step', r.chei.includes('ec-vf@PiaPreparation') && !r.chei.includes('ec-vf'), r);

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
    await startMon(); const R15=(((c.formulare||{})['anexa-15'])||{}).raspunsuri||{}; const curat=Object.values(R15).every(v=>Array.isArray(v)?!v.length:v===undefined||v===''); await addRisk('Venituri Mici'); btn('Adaugă').click(); await w(400);
    const pastrat=c.monitorizare.risks.filter(x=>x.den==='Venituri Mici').map(x=>!!x.inLucru);
    return {view, nou, titluri, faraSol, cuSol, cuRisc, dupaAnulare, riscAnulat, curat, pastrat, dupaSalvare:list()}; })()`);
  check('Monitoring view: no forms section', r.view.length === 0, r);
  check('New monitoring: shows Annex 15 "Monitorizare și revizuire PIA"', r.nou.join() === 'anexa-15', r);
  check('Annex 15: sections from the form document', r.titluri.join('|') === 'Monitorizare și revizuire PIA|Evaluarea progresului de implementare a măsurilor de intervenție planificate în PIA la data monitorizării|Vulnerabilități și măsuri de intervenție noi, stabilite în rezultatul monitorizării', r);
  check('Annex 15: questions (type, modality, conclusion, comment, crisis, next date)', r.faraSol.join('|') === 'Tipul de monitorizare|Modalitatea de monitorizare|Concluzie generală|Comentariu|Menționați dacă au fost sau nu intervenții de criză|Data propusă a următoarei monitorizări', r);
  check('Annex 15: "La solicitarea" text appears only when ticked', r.cuSol.length === r.faraSol.length + 1 && r.cuSol[1] === 'La solicitarea', r);
  check('New monitoring: a new risk brings up its Complex Evaluation form', r.cuRisc.join() === 'anexa-15,ec-vm', r);
  check('New monitoring: Anulare drops the risks added in it', !r.riscAnulat && r.dupaAnulare.length === 0, r);
  check('New monitoring: each monitoring starts with an empty Annex 15', r.curat, r);
  check('New monitoring: Adaugă keeps the new risk', r.pastrat.join() === 'false' && r.dupaSalvare.length === 0, r);
} catch (e) {
  check('run', false, String(e));
} finally {
  ws?.close(); chrome.kill();
}
const failed = results.filter(x => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
