// Headless e2e for kinship of household members and their auto-inclusion in family composition.
// Usage: node tools/e2e-rudenie.mjs [baseUrl]   (server must be running)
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
    const tab=n=>[...document.querySelectorAll('.tabs button')].find(b=>b.textContent===n).click();
    const fam=()=>[...document.querySelectorAll('.card')].find(c=>c.querySelector('h2')?.textContent==='III. Componența familiei');
    const famRows=()=>[...fam().querySelectorAll('.panelmembru > .card__head')].map(e=>e.innerText.replace(/\\n/g,' | '));
    const gospRows=()=>[...document.querySelectorAll('.gospsec .membrurand')].map(e=>e.innerText.replace(/\\n/g,' | '));`;

  let r = await evaluate(`(async()=>{${H}
    location.hash='#/caz/SCENEVAL00001'; await w(500); tab('Evaluare inițială'); await w(300);
    return {gosp:gospRows(), fam:famRows()}; })()`);
  check('Household: members show kinship from the call, beneficiary has none',
    r.gosp.join() === '1 · BEJAN TUDOR,2 · BEJAN ALIONA | Soț/Soție,3 · BEJAN MIHAI | Fiu/Fiică', r);
  check('Family: household members are included automatically, then manual ones',
    r.fam.join() === 'Membru 1 | Bejan Aliona · Soț/Soție,Membru 2 | Bejan Mihai · Fiu/Fiică,Membru 3 | Bejan Ion · Tată', r);

  r = await evaluate(`(async()=>{${H}
    const p=[...fam().querySelectorAll('.panelmembru')];
    const del=p.map(x=>x.querySelectorAll('.membrurand__del').length);
    p[0].querySelector('.card__head').click(); await w(300);
    const open=fam().querySelector('.panelmembru.is-open');
    const camp=t=>[...open.querySelectorAll('.field')].find(f=>(f.querySelector('label')?.innerText||'').startsWith(t)).querySelector('select,input,textarea');
    const rud=camp('Rudenie'); const res=camp('Reședința'); const com=camp('Comentariu');
    return {del, rud:rud.value, rudRo:rud.disabled, numeRo:camp('Nume').disabled, res:res.value, resRo:res.disabled, comRo:com.disabled}; })()`);
  check('Family: auto-included members cannot be deleted there, manual ones can', r.del.join() === '0,0,1', r);
  check('Family: kinship and card data are read-only', r.rud === 'Soț/Soție' && r.rudRo && r.numeRo, r);
  check('Family: residence defaults to the household address and stays editable with the comment',
    /Ismail 84/.test(r.res) && !r.resRo && !r.comRo, r);

  r = await evaluate(`(async()=>{${H}
    const open=fam().querySelector('.panelmembru.is-open');
    const ta=[...open.querySelectorAll('.field')].find(f=>(f.querySelector('label')?.innerText||'').startsWith('Comentariu')).querySelector('textarea');
    ta.value='Fără probleme de sănătate'; ta.dispatchEvent(new Event('change')); await w(100);
    tab('Inițiere caz'); await w(200); tab('Evaluare inițială'); await w(300);
    const kept=DB.caz('SCENEVAL00001').evalInit.familieGosp['2999000000102'].comentariu;
    const g=DB.gospodarie('G-000601'); const mb=g.membri.find(m=>m.idnp==='2999000000103');
    g.membri.splice(g.membri.indexOf(mb),1); tab('Inițiere caz'); await w(200); tab('Evaluare inițială'); await w(300);
    const fam1=famRows(); g.membri.push(mb);
    return {kept, fam1}; })()`);
  check('Family: comment on an auto-included member is kept on the case', r.kept === 'Fără probleme de sănătate', r);
  check('Family: a member who leaves the household leaves the family composition',
    r.fam1.length === 2 && !r.fam1.join().includes('Mihai') && r.fam1[1] === 'Membru 2 | Bejan Ion · Tată', r);
} catch (e) {
  check('run', false, String(e));
} finally {
  ws?.close(); chrome.kill();
}
const failed = results.filter(x => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
