// Headless e2e for the ATAS and STAS filters on the Level 2 case list (UC-CASE3-27 AC2, UC-CASE3-10).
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

  // 1. ATAS and STAS filters: options per level, multiple selection, union across the two.
  let r = await evaluate(`(async()=>{${H}
    await rol('sef_stas');
    const toate=coduri().length;
    const nrOrg=id=>Math.min(DB.cazuriPis.filter(c=>c.org===id).length,10);
    await deschide('ATAS');
    const optAtas=[...document.querySelectorAll('.es-pop__opt')].map(o=>o.textContent.trim());
    await opt('ATAS Chișinău'); await inchide();
    const doarAtas=coduri().length;
    await deschide('STAS');
    const optStas=[...document.querySelectorAll('.es-pop__opt')].map(o=>o.textContent.trim());
    await opt('STAS Bălți'); await inchide();
    const atasSiStas=coduri().length;
    ms('ATAS').querySelector('.es-ms__clear').click(); await w(150);
    const stasBal=coduri().length;
    await deschide('STAS'); await opt('STAS Chișinău'); await inchide();
    const douaStas=coduri().length;
    const chips=[...ms('STAS').querySelectorAll('.es-chip__t')].map(c=>c.textContent);
    ms('STAS').querySelector('.es-ms__clear').click(); await w(150);
    return {toate, optAtas, optStas, doarAtas, atasSiStas, stasBal, douaStas, chips,
      atasChi:nrOrg('ATAS-CHI'), bal:nrOrg('STAS-BAL'), organizatie:!!camp('Organizație'), manager:!!camp('Manager de caz în serviciu')};})()`);
  check('ATAS filter lists only ATAS organizations', JSON.stringify(r.optAtas) === JSON.stringify(['ATAS Chișinău']), r.optAtas);
  check('STAS filter lists only STAS organizations', JSON.stringify(r.optStas) === JSON.stringify(['STAS Chișinău', 'STAS Bălți']), r.optStas);
  check('No single Organizație filter any more', r.organizatie === false, r);
  check('ATAS filters the list', r.doarAtas === r.atasChi, r);
  check('ATAS and STAS together show the union', r.atasSiStas === Math.min(r.atasChi + r.bal, 10), r);
  check('One STAS filters the list', r.stasBal === r.bal && r.stasBal < r.toate, r);
  check('Two STAS organizations are applied together', r.douaStas === r.toate && r.chips.length === 2, r);
  check('Șef STAS has no manager filter, so no exclusion', r.manager === false, r);

  // 2. Mutual exclusion with „Manager de caz în serviciu" (Șef Serviciu only).
  r = await evaluate(`(async()=>{${H}
    await rol('sef_srv');
    const dis=e=>ms(e).getAttribute('aria-disabled');
    const start={atas:dis('ATAS'), stas:dis('STAS'), man:dis('Manager de caz în serviciu')};
    await deschide('ATAS'); await opt('ATAS Chișinău'); await inchide();
    const dupaAtas=dis('Manager de caz în serviciu');
    ms('ATAS').querySelector('.es-ms__clear').click(); await w(150);
    await deschide('STAS'); await opt('STAS Bălți'); await inchide();
    const dupaStas=dis('Manager de caz în serviciu');
    ms('Manager de caz în serviciu').click(); await w(150);
    const meniuMan=!!document.querySelector('.es-pop__opt');
    ms('STAS').querySelector('.es-ms__clear').click(); await w(150);
    const dupaStergere=dis('Manager de caz în serviciu');
    await deschide('Manager de caz în serviciu'); await opt('Dumitru Andrieș'); await inchide();
    const orgDupaMan={atas:dis('ATAS'), stas:dis('STAS')};
    ms('ATAS').click(); await w(150);
    const meniuAtas=!!document.querySelector('.es-pop__opt');
    ms('STAS').click(); await w(150);
    const meniuStas=!!document.querySelector('.es-pop__opt');
    return {start, dupaAtas, dupaStas, meniuMan, dupaStergere, orgDupaMan, meniuAtas, meniuStas};})()`);
  check('All three filters active at start', r.start.atas === null && r.start.stas === null && r.start.man === null, r);
  check('ATAS selected → Manager inactive', r.dupaAtas === 'true', r);
  check('STAS selected → Manager inactive and not selectable', r.dupaStas === 'true' && r.meniuMan === false, r);
  check('ATAS and STAS cleared → Manager active again', r.dupaStergere === null, r);
  check('Manager selected → ATAS and STAS inactive and not selectable',
    r.orgDupaMan.atas === 'true' && r.orgDupaMan.stas === 'true' && !r.meniuAtas && !r.meniuStas, r);

  // 3. Filter order on the second row: ATAS, STAS, Stări, Etape, then the rest.
  r = await evaluate(`(async()=>{${H}
    const ordine=()=>[...document.querySelectorAll('.es-filters--2 .es-label > span')].map(x=>x.textContent);
    await rol('sef_srv'); const srv=ordine();
    await rol('sef_stas'); const stas=ordine();
    return {srv, stas};})()`);
  check('Filter order (Șef Serviciu): ATAS, STAS, Stări, Etape, Manager, Serviciu Social, Statut',
    JSON.stringify(r.srv) === JSON.stringify(['ATAS', 'STAS', 'Stări', 'Etape', 'Manager de caz în serviciu', 'Serviciu Social', 'Statut']), r.srv);
  check('Filter order (Șef STAS): ATAS, STAS, Stări, Etape, Serviciu Social, Statut',
    JSON.stringify(r.stas) === JSON.stringify(['ATAS', 'STAS', 'Stări', 'Etape', 'Serviciu Social', 'Statut']), r.stas);
} catch (e) {
  check('run', false, String(e));
} finally {
  const failed = results.filter(x => !x.ok).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  ws.close(); chrome.kill();
  process.exit(failed ? 1 : 0);
}
