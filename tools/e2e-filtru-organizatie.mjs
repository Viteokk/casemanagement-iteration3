// Headless e2e for the Organization filter on the Level 2 case list (UC-CASE3-27 AC2, UC-CASE3-10).
// Usage: node tools/e2e-filtru-organizatie.mjs [baseUrl]   (server must be running)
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
    const rol=async id=>{App.state.rolId=id; location.hash='#/x'; await w(100); location.hash='#/casepis'; await w(400);};`;

  // 1. Organization filter: options ATAS, STAS, ASC; multiple selection.
  let r = await evaluate(`(async()=>{${H}
    await rol('sef_stas');
    const toate=coduri().length;
    await deschide('Organizație');
    const optiuni=[...document.querySelectorAll('.es-pop__opt')].map(o=>o.textContent.trim());
    await opt('STAS Chișinău');
    const chi=coduri().length;
    const orgChi=DB.cazuriPis.filter(c=>c.org==='STAS-CHI').length;
    await opt('STAS Bălți');
    const ambele=coduri().length;
    const chips=[...ms('Organizație').querySelectorAll('.es-chip__t')].map(c=>c.textContent);
    const manager=!!camp('Manager de caz în serviciu');
    return {toate, optiuni, chi, orgChi, ambele, chips, manager};})()`);
  check('Organization options in order ATAS, STAS, ASC',
    JSON.stringify(r.optiuni) === JSON.stringify(['ATAS Chișinău', 'STAS Chișinău', 'STAS Bălți', 'ASC Botanica', 'ASC Râșcani', 'ASC Bălți nr.1']), r.optiuni);
  check('One organization filters the list', r.chi === Math.min(r.orgChi, 10) && r.chi < r.toate, r);
  check('Two organizations are applied together', r.ambele === r.toate && r.chips.length === 2, r);
  check('Șef STAS has no manager filter, so no exclusion', r.manager === false, r);

  // 2. Mutual exclusion with „Manager de caz în serviciu" (Șef Serviciu only).
  r = await evaluate(`(async()=>{${H}
    await rol('sef_srv');
    ms('Organizație').querySelector('.es-ms__clear')?.click(); await w(150);
    const start={org:ms('Organizație').getAttribute('aria-disabled'), man:ms('Manager de caz în serviciu').getAttribute('aria-disabled')};
    await deschide('Organizație'); await opt('STAS Bălți'); await inchide();
    const dupaOrg=ms('Manager de caz în serviciu').getAttribute('aria-disabled');
    ms('Manager de caz în serviciu').click(); await w(150);
    const meniuMan=!!document.querySelector('.es-pop__opt');
    ms('Organizație').querySelector('.es-ms__clear').click(); await w(150);
    const dupaStergere=ms('Manager de caz în serviciu').getAttribute('aria-disabled');
    await deschide('Manager de caz în serviciu'); await opt('Dumitru Andrieș'); await inchide();
    const orgDupaMan=ms('Organizație').getAttribute('aria-disabled');
    ms('Organizație').click(); await w(150);
    const meniuOrg=!!document.querySelector('.es-pop__opt');
    return {start, dupaOrg, meniuMan, dupaStergere, orgDupaMan, meniuOrg};})()`);
  check('Both filters active at start', r.start.org === null && r.start.man === null, r);
  check('Organization selected → Manager inactive and not selectable', r.dupaOrg === 'true' && r.meniuMan === false, r);
  check('Organization cleared → Manager active again', r.dupaStergere === null, r);
  check('Manager selected → Organization inactive and not selectable', r.orgDupaMan === 'true' && r.meniuOrg === false, r);

} catch (e) {
  check('run', false, String(e));
} finally {
  const failed = results.filter(x => !x.ok).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  ws.close(); chrome.kill();
  process.exit(failed ? 1 : 0);
}
