// Headless e2e for the reason asked when a new member is added to the household from a case.
// Usage: node tools/e2e-motiv-adaugare.mjs [baseUrl]   (server must be running)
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
    const btnT=t=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===t);
    const deschide=async()=>{ location.hash='#/caz/SCENEVAL00001'; await w(500); tab('Evaluare inițială'); await w(300); };`;

  let r = await evaluate(`(async()=>{${H}
    await deschide();
    const g=DB.gospodarie(DB.caz('SCENEVAL00001').gospodarie); if(!g) return {err:'case has no household'};
    const b=DB.beneficiari.find(x=>x.idnp&&!Household.gospodariaLui(x.idnp)&&!Household.verificaEligibilitate(x));
    const n0=g.membri.length;
    const orig=ScreenUsers.alege; ScreenUsers.alege=(o,dupa)=>dupa(b);
    btnT('Adaugă membru').click(); await w(300); ScreenUsers.alege=orig;
    const modal=document.querySelector('.modal');
    const camp=[...modal.querySelectorAll('.field')].find(f=>/Motivul adăugării/.test(f.textContent));
    const opt=camp?[...camp.querySelectorAll('option')].map(o=>o.value).filter(Boolean):[];
    const dezactivat=btnT('Adaugă membrul').disabled;
    btnT('Anulează').click(); await w(200);
    const dupaAnulare=g.membri.length;
    return {titlu:modal.querySelector('h2,h3')?.textContent, are:!!camp, opt, dezactivat, n0, dupaAnulare,
      motive:DB.nom.motivAdaugare, b:b.idnp}; })()`);
  check('Adding a member opens a popup with a mandatory "Motivul adăugării"', r.are, r);
  check('Reasons are the adding reasons nomenclator', JSON.stringify(r.opt) === JSON.stringify(r.motive), r);
  check('"Adaugă membrul" is disabled until a reason is chosen', r.dezactivat === true, r);
  check('Cancel adds nothing', r.dupaAnulare === r.n0, r);

  r = await evaluate(`(async()=>{${H}
    await deschide();
    const g=DB.gospodarie(DB.caz('SCENEVAL00001').gospodarie);
    const b=DB.beneficiari.find(x=>x.idnp&&!Household.gospodariaLui(x.idnp)&&!Household.verificaEligibilitate(x));
    const orig=ScreenUsers.alege; ScreenUsers.alege=(o,dupa)=>dupa(b);
    btnT('Adaugă membru').click(); await w(300); ScreenUsers.alege=orig;
    const s=[...document.querySelectorAll('.modal .field')].find(f=>/Motivul adăugării/.test(f.textContent)).querySelector('select');
    s.value='Nou în gospodărie – stabilit prin Ancheta socială'; s.dispatchEvent(new Event('change')); await w(100);
    btnT('Adaugă membrul').click(); await w(300);
    const mb=g.membri.find(m=>m.idnp===b.idnp); const ist=g.istoric[g.istoric.length-1];
    return {adaugat:!!mb, motiv:mb&&mb.motivIntrare, ist:ist&&ist.detaliu, actiune:ist&&ist.actiune}; })()`);
  check('With a reason, the member is added to the household', r.adaugat, r);
  check('The reason is saved on the member and in the household history', r.motiv === 'Nou în gospodărie – stabilit prin Ancheta socială' && r.actiune === 'Membru adăugat' && /Nou în gospodărie – stabilit prin Ancheta socială/.test(r.ist), r);
} catch (e) {
  check('run', false, String(e));
} finally {
  ws?.close(); chrome.kill();
}
const failed = results.filter(x => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
