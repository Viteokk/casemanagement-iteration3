// Headless e2e: EMD members sign the evaluation on the signature pad (optional); finalization needs the beneficiary side.
// Usage: node tools/e2e-semnatura-emd.mjs [baseUrl]   (server must be running)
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


const draw = async () => {
  const b = await evaluate(`(()=>{const r=document.querySelector('#modal-root canvas').getBoundingClientRect(); return {x:r.left,y:r.top,w:r.width,h:r.height};})()`);
  const pts = [[0.2,0.5],[0.35,0.3],[0.5,0.6],[0.7,0.4]].map(([a,c]) => ({ x: b.x + b.w*a, y: b.y + b.h*c }));
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pts[0].x, y: pts[0].y, button: 'left', clickCount: 1 });
  for (const p of pts.slice(1)) await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x, y: p.y, button: 'left', buttons: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pts[3].x, y: pts[3].y, button: 'left', clickCount: 1 });
  await sleep(200);
};
const H = `const w=ms=>new Promise(r=>setTimeout(r,ms));
  const tab=n=>[...document.querySelectorAll('.tab')].find(b=>b.textContent.trim()===n).click();
  const card=t=>[...document.querySelectorAll('main .card')].find(c=>c.querySelector('.card__head h2')?.textContent.trim()===t);
  const mbtn=t=>[...document.querySelectorAll('#modal-root button')].find(b=>b.textContent.trim()===t);
  const fin=()=>[...document.querySelectorAll('main button')].find(b=>b.textContent.trim()==='Finalizează formularul');`;
const signEmd = async (cardTitle, nume) => {
  const m = await evaluate(`(async()=>{${H}
    const li=[...card('${cardTitle}').querySelectorAll('li')].find(l=>l.textContent.includes('${nume}'));
    [...li.querySelectorAll('button')].find(b=>b.textContent.trim()==='Semnează').click(); await w(300);
    const v=[...document.querySelectorAll('#modal-root input')].filter(i=>i.type!=='checkbox').map(i=>i.value);
    return {v, confirmDisabled: mbtn('Confirmă semnătura').disabled};})()`);
  await draw();
  const r = await evaluate(`(async()=>{${H}
    document.querySelector('#modal-root input[type=checkbox]').click(); await w(150);
    const en=!mbtn('Confirmă semnătura').disabled; mbtn('Confirmă semnătura').click(); await w(400); return en;})()`);
  return { ...m, confirmEnabled: r };
};

try {
  await send('Page.enable');
  await send('Page.navigate', { url: BASE + '/' });
  await sleep(1500);

  // Initial Evaluation: EMD member signs, finalization still needs the beneficiary
  let r = await evaluate(`(async()=>{${H}
    const c=DB.caz('S01-NESEMNAT'); c.evalInit.emd=[{nume:'Membru Unu'},{nume:'Membru Doi'}];
    location.hash='#/caz/S01-NESEMNAT'; await w(500); tab('Evaluare inițială'); await w(400);
    const rows=[...card('Componența EMD evaluare inițială').querySelectorAll('li')].map(l=>[l.textContent.includes('Membru'), !!l.querySelector('button')]);
    return {rows, finDisabled: fin().disabled};})()`);
  check('IE: each EMD member has a Semnează button', r.rows.length === 2 && r.rows.every(x => x[0] && x[1]), r);
  check('IE: no signature → finalization disabled', r.finDisabled === true, r);

  let s = await signEmd('Componența EMD evaluare inițială', 'Membru Unu');
  check('IE: EMD sign modal shows Membru EMD + name, no IDNP', s.v.join('|') === 'Membru EMD|Membru Unu' && s.confirmDisabled && s.confirmEnabled, s);
  r = await evaluate(`(async()=>{${H}
    const ev=DB.caz('S01-NESEMNAT').evalInit; const lis=[...card('Componența EMD evaluare inițială').querySelectorAll('li')];
    const tbl=[...card('Semnătura formularului').querySelectorAll('tbody tr')].map(t=>t.children[1].textContent.trim());
    return {sem: ev.semnare.semnaturi.map(x=>x.calitate+':'+x.nume), unu: lis[0].textContent, doiBtn: !!lis[1].querySelector('button')?.textContent.includes('Semnează'),
      tbl, finDisabled: fin().disabled, badge: card('Semnătura formularului').querySelector('.badge').textContent};})()`);
  check('IE: EMD signature saved on the evaluation', r.sem.join() === 'Membru EMD:Membru Unu', r);
  check('IE: signed member shows Semnat; the other can still sign', /Semnat/.test(r.unu) && /Vezi/.test(r.unu) && r.doiBtn, r);
  check('IE: EMD signature listed under Semnătura formularului', r.tbl.join() === 'Membru EMD', r);
  check('IE: EMD signature alone does not allow finalization', r.finDisabled === true, r);

  // beneficiary signs → finalization possible with only one of two EMD members signed
  await evaluate(`(async()=>{${H} [...document.querySelectorAll('main button')].find(b=>b.textContent.trim()==='Semnează formularul').click(); await w(300);})()`);
  await draw();
  r = await evaluate(`(async()=>{${H}
    document.querySelector('#modal-root input[type=checkbox]').click(); await w(150); mbtn('Confirmă semnătura').click(); await w(400);
    const en=!fin().disabled; fin().click(); await w(300); mbtn('Finalizează').click(); await w(400);
    const ev=DB.caz('S01-NESEMNAT').evalInit; const li2=[...card('Componența EMD evaluare inițială').querySelectorAll('li')][1];
    return {en, fin: ev.semnare.finalizat, doiDisabled: li2.querySelector('button').disabled || !!li2.closest('fieldset[disabled]')};})()`);
  check('IE: beneficiary signature enables finalization (EMD optional)', r.en && r.fin, r);
  check('IE: after finalization the unsigned EMD member cannot sign', r.doiDisabled === true, r);

  // Complex Evaluation
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('S04-COMPLEXA'); c.evalComplexa=c.evalComplexa||{risks:[],emd:[]}; c.evalComplexa.emd=[{nume:'Membru Trei'}];
    location.hash='#/caz/S01-NESEMNAT'; await w(200); location.hash='#/caz/S04-COMPLEXA'; await w(500); tab('Evaluare complexă'); await w(400);
    return {btn: !!card('Componența EMD evaluare complexă').querySelector('li button')};})()`);
  check('EC: EMD member has a Semnează button', r.btn, r);
  s = await signEmd('Componența EMD evaluare complexă', 'Membru Trei');
  r = await evaluate(`(async()=>{${H}
    const ev=DB.caz('S04-COMPLEXA').evalComplexa;
    return {sem: ev.semnare.semnaturi.map(x=>x.calitate+':'+x.nume), finDisabled: fin().disabled,
      jurnal: JSON.stringify(DB.caz('S04-COMPLEXA')).includes('Membru Trei (Membru EMD)')};})()`);
  check('EC: EMD signature saved, finalization still needs the beneficiary', r.sem.join() === 'Membru EMD:Membru Trei' && r.finDisabled, r);
  check('EC: signing is logged in the case history', r.jurnal, r);
} catch (e) { check('run', false, String(e)); }
finally {
  const failed = results.filter(x => !x.ok).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  ws.close(); chrome.kill(); process.exit(failed ? 1 : 0);
}
