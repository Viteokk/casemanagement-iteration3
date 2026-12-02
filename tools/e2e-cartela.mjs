// Headless e2e for the "Aflat peste hotare" field on the beneficiary card.
// Usage: node tools/e2e-cartela.mjs [baseUrl]   (server must be running)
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
    const idnp=DB.caz('SCENEVAL00001').idnp;
    const item=()=>[...document.querySelectorAll('.dl__item')].find(i=>i.querySelector('.dl__k').textContent==='Aflat peste hotare');
    const bifa=t=>[...document.querySelectorAll('label.check')].find(l=>l.textContent.trim()===t);`;

  let r = await evaluate(`(async()=>{${H}
    location.hash='#/utilizator/'+idnp; await w(500);
    const i=item(); const cb=i&&i.querySelector('input[type=checkbox]');
    const ordine=[...document.querySelectorAll('.dl__k')].map(k=>k.textContent);
    return {are:!!i, bifat:cb&&cb.checked, blocat:cb&&cb.disabled,
      dupa:ordine.indexOf('Aflat peste hotare')===ordine.indexOf('Persoana readmisă')+1}; })()`);
  check('Card shows "Aflat peste hotare" after "Persoana readmisă"', r.are && r.dupa, r);
  check('Card: field is a read-only checkbox, unchecked by default', r.bifat === false && r.blocat === true, r);

  r = await evaluate(`(async()=>{${H}
    location.hash='#/utilizator-editare/'+idnp; await w(500);
    const l=bifa('Aflat peste hotare'); l.querySelector('input').click(); await w(100);
    [...document.querySelectorAll('button')].find(b=>b.textContent==='Salvare').click(); await w(300);
    const salvat=DB.beneficiar(idnp).pesteHotare;
    location.hash='#/utilizator/'+idnp; await w(500);
    return {are:!!l, salvat, afisat:item().querySelector('input').checked}; })()`);
  check('Edit form: checking "Aflat peste hotare" is saved on the card', r.are && r.salvat === true && r.afisat === true, r);

  r = await evaluate(`(async()=>{${H}
    location.hash='#/utilizator-editare/'+idnp; await w(500);
    const precompletat=bifa('Aflat peste hotare').querySelector('input').checked;
    bifa('Aflat peste hotare').querySelector('input').click(); await w(100);
    [...document.querySelectorAll('button')].find(b=>b.textContent==='Salvare').click(); await w(300);
    return {precompletat, salvat:DB.beneficiar(idnp).pesteHotare}; })()`);
  check('Edit form is prefilled and the field can be unchecked', r.precompletat === true && r.salvat === false, r);
} catch (e) {
  check('run', false, String(e));
} finally {
  ws?.close(); chrome.kill();
}
const failed = results.filter(x => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
