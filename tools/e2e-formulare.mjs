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
  check('IE: VF risk shows Annex 4 and Annex 20', r.cu.join() === 'anexa-4,anexa-20', r);

  // Annex 4 rendered like the prod form builder
  r = await evaluate(`(async()=>{${H}
    document.querySelector('[data-formular="anexa-4"] .card__head').click(); await w(300);
    const f=document.querySelector('[data-formular="anexa-4"]');
    const titluri=[...f.querySelectorAll('.fbr__sectionhead h3')].map(h=>h.textContent);
    const sel=f.querySelector('.fbr__section select'); sel.value=sel.options[1].value; sel.dispatchEvent(new Event('change')); await w(200);
    const pastrat=document.querySelector('[data-formular="anexa-4"] .fbr__section select').value;
    const panou=!!document.querySelector('[data-formular="anexa-4"] .fbr__panel') || document.querySelector('[data-formular="anexa-4"]').innerText.includes('Scor total');
    const risc=document.body.innerText.includes('Nivel risc') || document.body.innerText.includes('Nivel de risc');
    const c0=DB.caz('SCENEVAL00001'); const txt=f.querySelector('.fbr__form').innerText;
    const dateCaz=!!f.querySelector('.benegrid') || txt.includes(c0.idnp) || txt.includes('Caz nr.');
    [...document.querySelectorAll('[data-formular="anexa-4"] button')].find(b=>b.textContent==='Finalizează').click(); await w(100);
    const err=[...document.querySelectorAll('[data-formular="anexa-4"] .fbr__q.is-err')].map(e=>e.querySelector('.fbr__label').textContent);
    return {n:titluri.length, vb:titluri.some(t=>t.startsWith('V.B')), vc:titluri.some(t=>t.startsWith('V.C')), pastrat, panou, risc, dateCaz, err}; })()`);
  check('A4: all 11 sections of the Order are shown', r.n === 11 && r.vb && r.vc, r);
  check('A4: a choice answer is kept after re-render', !!r.pastrat, r);
  check('A4: no score panel and no risk level', !r.panou && !r.risc, r);
  check('A4: form holds only questions, no case or beneficiary data', r.dateCaz === false, r);
  check('A4: Finalizează flags unanswered mandatory questions', r.err.some(x => /Data evaluării/.test(x)), r);

  r = await evaluate(`(async()=>{${H}
    DB.caz('SCENEVAL00001').evalInit.risks=[]; tab('Inițiere caz'); await w(200); tab('Evaluare inițială'); await w(300);
    return {lista:list(), pastrat:!!DB.caz('SCENEVAL00001').formulare['anexa-4']}; })()`);
  check('IE: removing the risk hides the forms and keeps the answers', r.lista.length === 0 && r.pastrat, r);

  // Complex Evaluation: one form per confirmed risk; "other risks" adds a form
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('SCENPOST00001'); c.evalComplexa={risks:[{den:'Venituri Mici',confirmed:true,interventionMeasures:[]},{den:'Refugiat',confirmed:false,interventionMeasures:[]}],emd:[]};
    location.hash='#/caz/SCENPOST00001'; await w(500); tab('Evaluare complexă'); await w(300); const l1=list();
    document.querySelector('[data-formular="anexa-9"] .card__head').click(); await w(300);
    const da=sec('anexa-9','Alte riscuri').querySelector('select'); da.value='Da'; da.dispatchEvent(new Event('change')); await w(200);
    [...sec('anexa-9','Alte riscuri').querySelectorAll('label.check')].find(l=>l.textContent.trim()==='Violență în familie').querySelector('input').click(); await w(300);
    return {l1, l2:list()}; })()`);
  check('EC: confirmed risk shows its form, rejected risk does not', r.l1.join() === 'anexa-9', r);
  check('EC: "other risk" in a form adds the form of that risk', r.l2.join() === 'anexa-9,anexa-10', r);

  // PIA and Monitoring
  r = await evaluate(`(async()=>{${H}
    location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500);
    tab('Elaborare PIA'); await w(300); const pia=list();
    tab('Monitorizare și revizuire PIA'); await w(300); const m1=list();
    DB.caz('7HQ2M4XKPVDNL').pia.risks[0].interventionMeasures.push({type:'Referire la alte servicii',locationName:'ANOFM',statut:'Nou'});
    tab('Elaborare PIA'); await w(200); tab('Monitorizare și revizuire PIA'); await w(300); const m2=list();
    return {pia,m1,m2}; })()`);
  check('PIA: cooperation agreement (Annex 1) is shown', r.pia.join() === 'anexa-1', r);
  check('Monitoring: no section without an external referral', r.m1.length === 0, r);
  check('Monitoring: external referral measure shows Annex 14', r.m2.join() === 'anexa-14', r);
} catch (e) {
  check('run', false, String(e));
} finally {
  ws?.close(); chrome.kill();
}
const failed = results.filter(x => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
