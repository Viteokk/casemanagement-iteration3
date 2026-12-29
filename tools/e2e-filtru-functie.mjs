// Headless e2e: the Funcția filter on the Level 1 case list (function of the current case manager, from the user card).
// Usage: node tools/e2e-filtru-functie.mjs [baseUrl]   (server must be running)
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
    const camp=e=>[...document.querySelectorAll('.es-label')].find(l=>l.querySelector('span')?.textContent===e);
    const ms=e=>camp(e)?.querySelector('.es-ms');
    const deschide=async e=>{ms(e).click(); await w(150);};
    const opt=async t=>{[...document.querySelectorAll('.es-pop__opt')].find(o=>o.textContent.trim()===t).click(); await w(150);};
    const inchide=async()=>{document.body.click(); await w(150);};
    const coduri=()=>[...document.querySelectorAll('.es-table tbody tr a')].map(a=>a.textContent);
    const rol=async id=>{App.state.rolId=id; location.hash='#/x'; await w(100); location.hash='#/cazuri'; await w(400);};`;

  const FN = `const fnCaz=c=>{const u=DBPlatforma.utilizatori.find(x=>x.utilizator===c.manager&&x.roluri.some(r=>r.rol==='Manager de Caz')); return u?u.titlu:'';};
    const total=()=>+document.querySelector('.es-pager, .es-page').innerText.match(/Total: (\\d+)/)[1];
    const optiuni=()=>[...document.querySelectorAll('.es-pop__opt[role="option"]')].map(o=>o.textContent.trim());
    const asteptat=f=>DB.cazuri.filter(c=>c.status==='Activ'&&f.includes(fnCaz(c))).length;`;
  const AS = 'Asistent social', SP = 'Specialist protecția drepturilor copilului';

  let r = await evaluate(`(async()=>{${H}${FN}
    await rol('sef_stas'); const o={};
    o.ordine=[...document.querySelectorAll('.es-filters--2 .es-label > span')].map(x=>x.textContent);
    o.toate=total(); await deschide('Funcția'); o.opt=optiuni();
    await opt('${AS}'); o.as=[total(),asteptat(['${AS}'])]; await opt('${SP}'); o.ambele=[total(),asteptat(['${AS}','${SP}'])]; await opt('${AS}'); o.sp=[total(),asteptat(['${SP}'])]; await inchide();
    o.chip=[...ms('Funcția').querySelectorAll('.es-chip__t')].map(c=>c.textContent);
    o.faraFunctie=DB.cazuri.filter(c=>c.status==='Activ'&&!fnCaz(c)).length;
    ms('Funcția').querySelector('.es-ms__clear').click(); await w(150); o.dupa=total();
    o.functiiManageri=[...new Set(DBPlatforma.utilizatori.filter(u=>u.roluri.some(x=>x.rol==='Manager de Caz')).map(u=>u.titlu))].length; return o; })()`);
  check('Funcția sits after Manager de Caz', r.ordine.join() === 'Localitate (ASC),Manager de Caz,Funcția,Riscuri de vulnerabilitate', r);
  check('Only the functions of case managers who have cases are listed', r.opt.join() === [AS, SP].join() && r.functiiManageri > r.opt.length, r);
  check('One function filters the list', r.as[0] === r.as[1] && r.as[0] > 0 && r.as[0] < r.toate && r.sp[0] === r.sp[1] && r.sp[0] > 0, r);
  check('Two functions show the union', r.ambele[0] === r.ambele[1] && r.ambele[0] === r.as[0] + r.sp[0], r);
  check('A case held by another role is left out', r.faraFunctie > 0 && r.ambele[0] === r.toate - r.faraFunctie, r);
  check('Clearing the filter shows all the cases again', r.chip.join() === SP && r.dupa === r.toate, r);

  // Cases moved to another manager: the function follows the current manager.
  r = await evaluate(`(async()=>{${H}${FN}
    const o={}, ale=u=>DB.cazuri.filter(x=>x.manager===u);
    const muta=async(cazuri,catre)=>{ cazuri.forEach(x=>{x.manager=catre;}); await rol('sef_stas'); };
    await deschide('Funcția'); await opt('${AS}'); await inchide(); o.inainte=total();
    await muta([ale('u1').find(x=>x.status==='Activ')],'u3'); o.dupaUnul=total();
    await deschide('Manager de Caz'); await opt('Vadim Ciobanu'); await inchide(); o.combinat=[total(),ale('u4').filter(x=>x.status==='Activ').length];
    ms('Manager de Caz').querySelector('.es-ms__clear').click(); await w(150);
    await muta(ale('u1').concat(ale('u4')),'u3'); o.chip=!!ms('Funcția').querySelector('.es-chip'); o.total=[total(),DB.cazuri.filter(x=>x.status==='Activ').length];
    await deschide('Funcția'); o.opt=optiuni(); await inchide();
    await muta([ale('u3')[0]],'u4'); await deschide('Funcția'); o.revine=optiuni(); await inchide();
    DBPlatforma.utilizatori.find(u=>u.utilizator==='u4').titlu='Manager de caz'; await rol('sef_stas'); await deschide('Funcția'); o.optNou=optiuni(); await inchide(); return o; })()`);
  check('After a transfer the case moves to the function of the new manager', r.dupaUnul === r.inainte - 1, r);
  check('Funcția and Manager de Caz apply together', r.combinat[0] === r.combinat[1] && r.combinat[0] > 0, r);
  check('A function left without cases disappears, also when it was selected', r.opt.join() === SP && !r.chip && r.total[0] === r.total[1], r);
  check('The function comes back when its manager receives a case', r.revine.join() === [AS, SP].join(), r);
  check('A function changed on the user card is offered by the filter', r.optNou.join() === ['Manager de caz', SP].join(), r.optNou);

  // The approval in „Flux de aprobări" moves the case at once: the new manager accepts nothing.
  r = await evaluate(`(async()=>{${H}${FN}
    const o={}, s=DB.solicitariTransfer.find(x=>x.status==='În așteptare aprobare'), c=DB.caz(s.cazuri[0]); s.catre='u2'; c.manager='u3'; c.status='Activ';
    DBPlatforma.utilizatori.find(u=>u.utilizator==='u2').titlu='Psiholog'; DB.cazuri.filter(x=>x.manager==='u2').forEach(x=>{x.manager='u3';});
    await rol('sef_stas'); await deschide('Funcția'); o.inainte=optiuni(); await inchide();
    location.hash='#/aprobari'; await w(400); [...document.querySelectorAll('tr')].find(t=>t.textContent.includes(c.id)&&t.textContent.includes('Aprobă')).querySelector('.es-acts button').click(); await w(300);
    o.manager=c.manager; o.inTransfer=c.inTransfer; location.hash='#/cazuri'; await w(400); await deschide('Funcția'); o.dupa=optiuni(); await opt('Psiholog'); await inchide(); o.coduri=coduri(); o.cod=c.id; return o; })()`);
  check('An approved transfer puts the case under the function of the new manager at once',
    r.manager === 'u2' && !r.inTransfer && !r.inainte.includes('Psiholog') && r.dupa.includes('Psiholog') && r.coduri.join() === r.cod, r);
} catch (e) {
  check('run', false, String(e));
} finally {
  const failed = results.filter(x => !x.ok).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  ws.close(); chrome.kill();
  process.exit(failed ? 1 : 0);
}
