// Headless e2e for the Activitate tab split on the platform user card.
// Usage: node tools/e2e-activitate.mjs [baseUrl]   (server must be running)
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
    const btn=t=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===t);
    const items=()=>[...document.querySelectorAll('.actitem')];
    const heads=()=>items().map(i=>i.querySelector('.actitem__head b').textContent);
    const open=async id=>{location.hash='#/platforma/'+id; for(let i=0;i<30&&!btn('Activitate');i++) await w(100); if(!btn('Activitate')) throw new Error('no tab: '+location.hash+' '+location.href+' '+document.title+' '+document.body.innerHTML.slice(0,200)); btn('Activitate').click(); await w(200);};`;

  let r = await evaluate(`(async()=>{${H}
    await open('p1');
    btn('Acțiunile utilizatorului').click(); await w(200);
    const sw=[...document.querySelectorAll('.tabs--sub .tab')].map(b=>b.textContent);
    const activ=document.querySelector('.tabs--sub .tab.is-active').textContent;
    const filtre=[...document.querySelectorAll('.activitypanel__filters label')].map(l=>l.textContent.replace('*','').trim());
    const own=heads();
    btn('Modificări asupra contului').click(); await w(200);
    return {sw:sw.join('|'), activ, filtre:filtre.join('|'), own:own.length, ownAll:own.every(n=>n==='Silvia Mămăligă'),
      contGol:items().length, gol:(document.querySelector('.card__body p')||{}).textContent,
      filtre2:[...document.querySelectorAll('.activitypanel__filters label')].length}; })()`);
  check('Switch has exactly the two options, default "Acțiunile utilizatorului"', r.sw === 'Acțiunile utilizatorului|Modificări asupra contului' && r.activ === 'Acțiunile utilizatorului', r);
  check('Filters Modul / De la / Până la stay above the list', r.filtre.startsWith('Modul|De la|Până la') && r.filtre2 === 3, r);
  check('"Acțiunile utilizatorului" is the existing list of the user (9 entries, all by Silvia)', r.own === 9 && r.ownAll, r);
  check('"Modificări asupra contului" is empty for Silvia in the seed data', r.contGol === 0 && r.gol === 'Nicio acțiune înregistrată.', r);

  r = await evaluate(`(async()=>{${H}
    await open('p6');
    btn('Modificări asupra contului').click(); await w(200);
    const it=items()[0];
    return {n:items().length, autor:heads()[0], obj:it.querySelector('.actitem__obj').textContent,
      chips:[...it.querySelectorAll('.pill')].map(p=>p.textContent).join('>')}; })()`);
  check('Dumitru Andranovici: the block by Petru Bumbac shows with author and Activ → Blocat chips', r.n === 1 && r.autor === 'Petru Bumbac' && r.obj === 'Utilizator Dumitru Andranovici' && r.chips === 'Activ>Blocat', r);

  r = await evaluate(`(async()=>{${H}
    await open('p1');
    btn('Dezactivare').click(); await w(300);
    btn('Activitate').click(); await w(200);
    btn('Acțiunile utilizatorului').click(); await w(200);
    const ownAfter=heads().length;
    btn('Modificări asupra contului').click(); await w(200);
    const it=items()[0];
    const res={ownAfter, n:items().length, autor:heads()[0], chips:[...it.querySelectorAll('.pill')].map(p=>p.textContent).join('>')};
    const sel=document.querySelector('.activitypanel__filters select'); sel.value='CM'; sel.dispatchEvent(new Event('change')); await w(200);
    res.filtrat=items().length;
    btn('Activare').click(); await w(300);
    return res; })()`);
  check('Blocking Silvia from the card logs the change on her account, by the administrator', r.ownAfter === 9 && r.n === 1 && r.autor === 'Petru Bumbac' && r.chips === 'Activ>Blocat', r);
  check('Modul filter applies to "Modificări asupra contului"', r.filtrat === 0, r);
} catch (e) {
  check('run', false, String(e));
} finally {
  ws?.close(); chrome.kill();
}
const failed = results.filter(x => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
