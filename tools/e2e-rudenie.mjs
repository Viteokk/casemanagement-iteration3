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
    const fam=()=>[...document.querySelectorAll('.card')].find(c=>c.querySelector('h2')?.textContent==='III. Rudele de gradul I ale beneficiarului');
    const famRows=()=>[...fam().querySelectorAll('.panelmembru > .card__head')].map(e=>e.innerText.replace(/\\n/g,' | '));
    const gospRows=()=>[...document.querySelectorAll('.gospsec .membrurand')].map(e=>e.innerText.replace(/\\n/g,' | '));`;

  let r = await evaluate(`(async()=>{${H}
    location.hash='#/caz/SCENEVAL00001'; await w(500); tab('Evaluare inițială'); await w(300);
    const titluri=[...document.querySelectorAll('.card__head h2')].map(h=>h.childNodes[0].textContent);
    const adauga=[...fam().querySelectorAll('button')].some(b=>/Adaugă/.test(b.textContent));
    const etichete=[...document.querySelectorAll('.field label')].map(l=>l.textContent.replace('*','').trim());
    return {gosp:gospRows(), fam:famRows(), titluri, adauga, etichete}; })()`);
  check('IE date field is "Data efectuării evaluării inițiale"', r.etichete.includes('Data efectuării evaluării inițiale') && !r.etichete.includes('Data completării'), r.etichete.slice(0,5));
  check('Section titles: "Membrii familiei în gospodărie" and "III. Rudele de gradul I ale beneficiarului"',
    r.titluri.includes('Membrii familiei în gospodărie') && r.titluri.includes('III. Rudele de gradul I ale beneficiarului') && !r.titluri.some(t => /Membrii gospodăriei|Componența familiei/.test(t)), r);
  check('Household: member rows show no kinship',
    r.gosp.join() === '1 · BEJAN TUDOR,2 · BEJAN ALIONA,3 · BEJAN MIHAI', r);
  check('Relatives: first-degree relatives come from the call, in and outside the household',
    r.fam.join() === 'Membru 1 | Bejan Aliona · Soț/Soție,Membru 2 | Bejan Mihai · Fiu/Fiică,Membru 3 | Bejan Ion · Tată', r);
  check('Relatives: no manual add', !r.adauga, r);

  r = await evaluate(`(async()=>{${H}
    const p=[...fam().querySelectorAll('.panelmembru')];
    const del=p.map(x=>x.querySelectorAll('.membrurand__del').length);
    p[0].querySelector('.card__head').click(); await w(300);
    const open=fam().querySelector('.panelmembru.is-open');
    const camp=t=>[...open.querySelectorAll('.field')].find(f=>(f.querySelector('label')?.innerText||'').startsWith(t)).querySelector('select,input,textarea');
    const rud=camp('Rudenie'); const res=camp('Reședința'); const com=camp('Comentariu');
    const ro=['Nume','Prenume','Rudenie','IDNP','Data nașterii','Sex'].map(t=>camp(t).disabled);
    const etnie=camp('Etnia');
    const manual={etnieTag:etnie.tagName+':'+(etnie.type||''), etnieRo:etnie.disabled, gradRo:camp('Gradul de dizabilitate').disabled,
      statutRo:!![...open.querySelectorAll('.field')].find(f=>(f.querySelector('label')?.innerText||'').startsWith('Statut ocupațional')).querySelector('[disabled],[aria-disabled="true"]')};
    etnie.value='Moldovean'; etnie.dispatchEvent(new Event('input'));
    const etnieKept=Object.values(DB.caz('SCENEVAL00001').evalInit.rudeApel||{}).some(x=>x.etnie==='Moldovean');
    return {del, rud:rud.value, rudRo:rud.disabled, numeRo:camp('Nume').disabled, res:res.value, resRo:res.disabled, comRo:com.disabled, ro, manual, etnieKept}; })()`);
  check('Relatives: only kinship, IDNP, last name, first name, birth date and sex are read-only', r.ro.every(Boolean), r);
  check('Relatives: ethnicity is a free text field, disability and occupation are filled in manually',
    r.manual.etnieTag === 'INPUT:text' && !r.manual.etnieRo && !r.manual.gradRo && !r.manual.statutRo, r);
  check('Relatives: manually filled ethnicity is kept on the case', r.etnieKept, r);
  check('Relatives: no relative can be deleted', r.del.join() === '0,0,0', r);
  check('Relatives: kinship and card data are read-only', r.rud === 'Soț/Soție' && r.rudRo && r.numeRo, r);
  check('Relatives: residence of a household member defaults to the household address, editable with the comment',
    /Ismail 84/.test(r.res) && !r.resRo && !r.comRo, r);

  r = await evaluate(`(async()=>{${H}
    const open=fam().querySelector('.panelmembru.is-open');
    const ta=[...open.querySelectorAll('.field')].find(f=>(f.querySelector('label')?.innerText||'').startsWith('Comentariu')).querySelector('textarea');
    ta.value='Fără probleme de sănătate'; ta.dispatchEvent(new Event('change')); await w(100);
    tab('Inițiere caz'); await w(200); tab('Evaluare inițială'); await w(300);
    const kept=DB.caz('SCENEVAL00001').evalInit.rudeApel['2999000000102'].comentariu;
    const p=[...fam().querySelectorAll('.panelmembru')]; p[2].querySelector('.card__head').click(); await w(300);
    const open2=fam().querySelectorAll('.panelmembru')[2];
    const resIon=[...open2.querySelectorAll('.field')].find(f=>(f.querySelector('label')?.innerText||'').startsWith('Reședința')).querySelector('input,textarea,select').value;
    const g=DB.gospodarie('G-000601'); const mb=g.membri.find(m=>m.idnp==='2999000000103');
    g.membri.splice(g.membri.indexOf(mb),1); tab('Inițiere caz'); await w(200); tab('Evaluare inițială'); await w(300);
    const fam1=famRows(); g.membri.push(mb);
    return {kept, resIon, fam1}; })()`);
  check('Relatives: comment is kept on the case', r.kept === 'Fără probleme de sănătate', r);
  check('Relatives: a relative outside the household has the address from the card', /Alba Iulia 12/.test(r.resIon), r);
  check('Relatives: leaving the household does not remove a relative from the call', r.fam1.length === 3 && r.fam1.join().includes('Mihai'), r);
} catch (e) {
  check('run', false, String(e));
} finally {
  ws?.close(); chrome.kill();
}
const failed = results.filter(x => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
