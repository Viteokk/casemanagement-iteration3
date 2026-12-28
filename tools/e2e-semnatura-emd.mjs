// Headless e2e: signature rows per step (beneficiary, EMD members with first+last name; the case manager draws only on the PIA),
// electronic confirmation of the manager on Initial Evaluation, Complex Evaluation and monitoring; closure: beneficiary only.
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
  const sec=()=>document.querySelector('main [data-semnare]');
  const rows=()=>[...sec().querySelectorAll('tbody tr')].map(t=>t.children[1].textContent.trim()+':'+t.children[0].textContent.trim()+':'+(t.querySelector('button')?.textContent||''));
  const mbtn=t=>[...document.querySelectorAll('#modal-root button')].find(b=>b.textContent.trim()===t);
  const mainBtn=t=>[...document.querySelectorAll('main button')].find(b=>b.textContent.trim()===t);
  const rol=async id=>{const x=document.getElementById('ctx-rol'); x.value=id; x.dispatchEvent(new Event('change',{bubbles:true})); await w(400);};
  const rowM=()=>{const t=sec().querySelector('tr[data-semnatar="manager"]'); return [...t.children].map(x=>x.textContent.trim()).join('|');};
  const preview=async()=>{mainBtn('Previzualizare document').click(); await w(300); const r=document.querySelector('#modal-root');
    const o={conf:[...r.querySelectorAll('[data-confirmare]')].map(x=>x.textContent), imgInConf:r.querySelectorAll('[data-confirmare] img').length, imgs:r.querySelectorAll('img').length, text:r.innerText}; mbtn('Închide').click(); await w(200); return o;};
  const finalize=async()=>{mainBtn('Finalizează formularul').click(); await w(300); const t=document.querySelector('#modal-root').innerText; mbtn('Finalizează').click(); await w(400); return t;};
  const setF=(root,label,v)=>{const f=[...root.querySelectorAll('.field')].find(x=>x.querySelector('label')?.textContent.trim()===label); const i=f.querySelector('input,select'); i.value=v; i.dispatchEvent(new Event('input',{bubbles:true})); i.dispatchEvent(new Event('change',{bubbles:true}));};`;
// signs the row whose key starts with `cheie`; returns the modal's readonly values
const signRow = async cheie => {
  const m = await evaluate(`(async()=>{${H}
    sec().querySelector('tr[data-semnatar^="${cheie}"] button').click(); await w(300);
    return [...document.querySelectorAll('#modal-root input, #modal-root select')].filter(i=>i.type!=='checkbox').map(i=>i.value);})()`);
  await draw();
  await evaluate(`(async()=>{${H} document.querySelector('#modal-root input[type=checkbox]').click(); await w(150); mbtn('Confirmă semnătura').click(); await w(400);})()`);
  return m;
};

try {
  await send('Page.enable');
  await send('Page.navigate', { url: BASE + '/' });
  await sleep(1500);

  // Initial Evaluation
  let r = await evaluate(`(async()=>{${H}
    const c=DB.caz('S01-NESEMNAT'); c.evalInit.emd=[];
    location.hash='#/caz/S01-NESEMNAT'; await w(500); tab('Evaluare inițială'); await w(400);
    const inainte=rows(), finDis=mainBtn('Finalizează formularul').disabled;
    [...document.querySelectorAll('main button')].find(b=>b.textContent.trim()==='Adaugă membru EMD').click(); await w(300);
    const p=()=>document.querySelector('main [data-emd] .emdpanel');
    const etichete=[...p().querySelectorAll('.field > label')].map(l=>l.textContent.trim());
    const titlu=p().querySelector('.panelmembru__t').textContent, cos=!!p().querySelector('.membrurand__del');
    const dupaAdaugare=rows().length;
    setF(p(),'Prenume','Victor'); await w(300); const doarPrenume=rows().length;
    setF(p(),'Nume','Ursu'); await w(300);
    return {inainte, finDis, etichete, titlu, cos, dupaAdaugare, doarPrenume, dupaNume:rows()};})()`);
  r.cap = await evaluate(`(async()=>{${H} return [...sec().querySelectorAll('thead th')].map(t=>t.textContent).filter(Boolean).join();})()`);
  check('Signature table shows only Semnatar and Calitatea', r.cap === 'Semnatar,Calitatea', r.cap);
  check('IE: rows for beneficiary and case manager, finalization disabled', r.inainte.length === 2 && /^Beneficiar:/.test(r.inainte[0]) && /^Manager de caz:/.test(r.inainte[1]) && r.finDis, r);
  check('IE: EMD panel like the platform (EMD, Categoria, Funcția, Prenume, Nume, Telefon, Email, bin)', r.titlu === 'EMD' && r.cos && r.etichete.join() === 'Categoria,Funcția,Prenume,Nume,Telefon,Email', r);
  check('IE: EMD row appears only with first and last name', r.dupaAdaugare === 2 && r.doarPrenume === 2 && r.dupaNume.length === 3 && r.dupaNume[2] === 'Membru EMD:Victor Ursu:Semnează', r);
  check('IE: the manager has no Semnează button', /^Manager de caz:.+:$/.test(r.dupaNume[1]) && /:Semnează$/.test(r.dupaNume[0]), r);

  let m = await signRow('beneficiar');
  check('IE: beneficiary signs with quality select (Beneficiar)', m[0] === 'Beneficiar', m);
  r = await evaluate(`(async()=>{${H} return [...sec().querySelector('tr[data-semnatar="beneficiar"]').querySelectorAll('button')].map(b=>b.textContent);})()`);
  check('Signed row has no Vezi / Elimină buttons', r.length === 0, r);
  r = await evaluate(`(async()=>{${H} return {fin: mainBtn('Finalizează formularul').disabled, badge: sec().querySelector('.badge').textContent};})()`);
  check('IE: without the EMD signature finalization stays disabled', r.fin === true && r.badge === 'Semnat parțial', r);
  m = await signRow('emd:');
  check('IE: EMD signs with Membru EMD + name', m.join('|') === 'Membru EMD|Victor Ursu', m);
  r = await evaluate(`(async()=>{${H}
    const en=!mainBtn('Finalizează formularul').disabled; const p=await preview(); const rand=rowM(); return {en, p, rand};})()`);
  check('IE: beneficiary + EMD signatures enable finalization', r.en, r);
  check('IE: before finalization nothing looks confirmed', r.p.conf.length === 0 && !/Confirmat electronic/.test(r.p.text + r.rand) && /\|Neconfirmat$/.test(r.rand) && r.p.imgs === 2, r);
  // finalized by someone other than the assigned manager: the real user is recorded
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('S01-NESEMNAT'); await rol('sef_asc'); tab('Evaluare inițială'); await w(300);
    const dlg=await finalize(); const ev=c.evalInit; const j=c.activitate[c.activitate.length-1];
    return {dlg, atribuit: DB.user(c.manager).nume, fin: ev.semnare.finalizat, sem: ev.semnare.semnaturi.map(x=>x.calitate), x: ev.semnare.semnaturi[1], rand: rowM(), p: await preview(), j};})()`);
  check('IE: finalizing uses the existing dialog and records the confirmation', /Finalizează formularul/.test(r.dlg) && r.fin && r.sem.join() === 'Beneficiar,Șef ASC,Membru EMD' && r.x.confirmare && !r.x.semnatura, r);
  check('IE: the confirmation belongs to the logged-in user, not to the assigned manager', r.atribuit !== 'Natalia Grosu' && r.x.nume === 'Natalia Grosu' && r.x.utilizator === 'u5', r);
  check('IE: signature table shows the confirmation', r.rand === 'Natalia Grosu|Șef ASC|Confirmat electronic, 29.07.2026, 10:00', r.rand);
  check('IE preview: confirmation as text, no image', r.p.conf.join() === 'Confirmat electronic: Natalia Grosu, șef ASC, 29.07.2026, 10:00' && r.p.imgInConf === 0 && r.p.imgs === 2, r.p);
  check('Preview: drawn signatures without Facilitat de', !/Facilitat/.test(r.p.text) && /Membru EMD/.test(r.p.text), r.p);
  check('IE: the audit journal records the confirmation', r.j.titlu === 'Finalizare formular' && r.j.user === 'u5' && r.j.campuri.some(f => f.den === 'Confirmat electronic' && f.nou === 'Natalia Grosu, șef ASC, 29.07.2026, 10:00') && !/Natalia/.test(r.j.campuri.find(f => f.den === 'Semnatari').nou), r.j);

  // new version: the old confirmation stays in the history, the new one is needed again
  r = await evaluate(`(async()=>{${H}
    await rol('mc_asc'); tab('Evaluare inițială'); await w(300); mainBtn('Versiune nouă').click(); await w(300);
    const t=document.querySelector('#modal-root textarea'); t.value='Corectare'; t.dispatchEvent(new Event('input',{bubbles:true})); await w(150);
    mbtn('Creează versiunea 2').click(); await w(400);
    const s=DB.caz('S01-NESEMNAT').evalInit.semnare; const rand=rowM(), dis=mainBtn('Finalizează formularul').disabled, p=await preview();
    [...sec().querySelectorAll('label.toggle')].find(l=>/Istoric versiuni/.test(l.textContent)).querySelector('input').click(); await w(300);
    const ist=[...sec().querySelectorAll('.semn-versiune tbody tr')].map(x=>[...x.children].map(y=>y.textContent.trim()).join('|'));
    return {v:s.versiune, n:s.semnaturi.length, rand, dis, conf:p.conf, ist};})()`);
  check('New version: starts without a confirmation and without signatures', r.v === 2 && r.n === 0 && r.dis && r.conf.length === 0 && /\|Neconfirmat$/.test(r.rand), r);
  check('New version: the history keeps the confirmation of version 1', r.ist.length === 3 && r.ist[1] === 'Natalia Grosu|Șef ASC|Confirmat electronic, 29.07.2026, 10:00', r);
  await signRow('beneficiar'); await signRow('emd:');
  r = await evaluate(`(async()=>{${H} await finalize(); const s=DB.caz('S01-NESEMNAT').evalInit.semnare;
    return {nou:s.semnaturi.map(x=>x.nume), vechi:s.istoric[0].semnaturi.map(x=>x.nume), p:(await preview()).conf};})()`);
  check('New version: gets its own confirmation, version 1 is unchanged', r.nou[1] === 'Ana Cebotari' && r.vechi[1] === 'Natalia Grosu' && r.p.join() === 'Confirmat electronic: Ana Cebotari, manager de caz ASC, 29.07.2026, 10:00', r);

  // removing an EMD member drops its row and signature (form open)
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('S04-COMPLEXA'); c.evalComplexa=c.evalComplexa||{risks:[],emd:[]}; c.evalComplexa.emd=[{id:'x1',prenume:'Ana',nume:'Rusu'}];
    location.hash='#/caz/S01-NESEMNAT'; await w(200); location.hash='#/caz/S04-COMPLEXA'; await w(500); tab('Evaluare complexă'); await w(400);
    return rows();})()`);
  check('EC: rows for beneficiary, case manager and EMD member', r.length === 3 && /^Membru EMD:Ana Rusu/.test(r[2]), r);
  await signRow('emd:x1');
  r = await evaluate(`(async()=>{${H}
    const signed=DB.caz('S04-COMPLEXA').evalComplexa.semnare.semnaturi.length;
    document.querySelector('main [data-emd] .membrurand__del').click(); await w(300);
    return {signed, rows: rows().length, left: DB.caz('S04-COMPLEXA').evalComplexa.semnare.semnaturi.length};})()`);
  check('EC: deleting the EMD member removes its row and signature', r.signed === 1 && r.rows === 2 && r.left === 0, r);
  await signRow('beneficiar');
  r = await evaluate(`(async()=>{${H} const btns=sec().querySelectorAll('tr[data-semnatar="manager"] button').length, inainte=await preview(), en=!mainBtn('Finalizează formularul').disabled;
    await finalize(); const c=DB.caz('S04-COMPLEXA'); return {btns, inainte:inainte.conf, en, rand:rowM(), p:await preview(), j:c.activitate[c.activitate.length-1].campuri};})()`);
  check('EC: no signing for the manager; the beneficiary signature is enough to finalize', r.btns === 0 && r.en && r.inainte.length === 0, r);
  check('EC: confirmation in table, preview and journal', r.rand === 'Ana Cebotari|Manager de caz ASC|Confirmat electronic, 29.07.2026, 10:00' && r.p.conf.join() === 'Confirmat electronic: Ana Cebotari, manager de caz ASC, 29.07.2026, 10:00' && r.p.imgInConf === 0 && r.j.some(f => f.den === 'Confirmat electronic'), r);

  // PIA
  r = await evaluate(`(async()=>{${H}
    location.hash='#/caz/7HQ2M4XKPVDNL'; await w(500); tab('Elaborare PIA'); await w(400);
    return {rows: rows(), fin: !!mainBtn('Finalizează formularul')};})()`);
  check('PIA: signature section with beneficiary and case manager', r.rows.length === 2 && r.fin, r);
  await signRow('beneficiar');
  const pia1 = await evaluate(`(async()=>{${H} return {rand:rowM(), dis:mainBtn('Finalizează formularul').disabled};})()`);
  m = await signRow('manager');
  r = await evaluate(`(async()=>{${H} await finalize(); const c=DB.caz('7HQ2M4XKPVDNL'); return {x:c.pia.semnare.semnaturi[1], n:c.pia.semnare.semnaturi.length, p:await preview(), j:c.activitate[c.activitate.length-1].campuri.map(f=>f.den)};})()`);
  check('PIA unchanged: the manager still draws, finalization needs that signature', /Semnează$/.test(pia1.rand) && pia1.dis && m[0] === 'Manager de caz' && m[1].length > 0, { pia1, m });
  check('PIA unchanged: drawn signature in the preview, no electronic confirmation', r.n === 2 && /^data:image/.test(r.x.semnatura) && !r.x.confirmare && r.p.imgs === 2 && r.p.conf.length === 0 && r.j.join() === 'Formular,Semnatari', r);

  // Monitoring
  r = await evaluate(`(async()=>{${H}
    location.hash='#/caz/7HQ2M4XKPVDNL'; await w(400); tab('Monitorizare și revizuire PIA'); await w(300);
    const vedere=!!sec();
    mainBtn('Acțiuni').click(); await w(250); [...document.querySelectorAll('button, [role=menuitem], a')].find(b=>b.textContent.includes('Monitorizare și Revizuire')).click(); await w(500);
    const inainte=rows();
    [...document.querySelectorAll('main button')].find(b=>b.textContent.trim()==='Adaugă membru EMD').click(); await w(300);
    const p=()=>document.querySelector('main [data-emd="Componența EMD monitorizare și revizuire"] .emdpanel');
    setF(p(),'Prenume','Ion'); await w(200); setF(p(),'Nume','Rotari'); await w(300);
    return {vedere, inainte, rows: rows(), add: mainBtn('Adaugă').disabled};})()`);
  check('Monitoring: signatures only in the new monitoring, Adaugă disabled until signed', !r.vedere && r.inainte.length === 2 && r.add, r);
  check('Monitoring: EMD composition; filled EMD member gets a signature row', r.rows.length === 3 && r.rows[2] === 'Membru EMD:Ion Rotari:Semnează', r);
  await signRow('beneficiar');
  r = await evaluate(`(async()=>{${H} return {btns:sec().querySelectorAll('tr[data-semnatar="manager"] button').length, rand:rowM(), conf:(await preview()).conf};})()`);
  check('Monitoring: no signing for the manager, nothing confirmed before Adaugă', r.btns === 0 && /\|Neconfirmat$/.test(r.rand) && r.conf.length === 0, r);
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('7HQ2M4XKPVDNL'); const n=(c.monitorizare.versiuni||[]).length; const en=!mainBtn('Adaugă').disabled; mainBtn('Adaugă').click(); await w(400);
    const vs=c.monitorizare.versiuni||[]; const v=vs[vs.length-1]||{};
    return {en, added: vs.length===n+1, sem: (v.semnare?.semnaturi||[]).map(x=>x.calitate), emd: (v.emd||[]).map(x=>x.prenume+' '+x.nume), draft: !!c.monitorizare.nou, x:(v.semnare?.semnaturi||[])[1], j:c.activitate[c.activitate.length-1]};})()`);
  check('Monitoring: EMD signature optional — the beneficiary signature enables Adaugă', r.en && r.added && r.sem.join() === 'Beneficiar,Manager de caz ASC' && !r.draft, r);
  check('Monitoring: Adaugă records the confirmation, also in the journal', r.x.confirmare && r.x.nume === 'Ana Cebotari' && r.x.data === '2026-07-29 10:00' && r.j.campuri.some(f => f.den === 'Confirmat electronic' && f.nou === 'Ana Cebotari, manager de caz ASC, 29.07.2026, 10:00'), r);
  check('Monitoring: the EMD composition is saved with the monitoring', r.emd.join() === 'Ion Rotari', r);
  r = await evaluate(`(async()=>{${H}
    const act=t=>{[...document.querySelectorAll('main .acmenu > button')][0].click(); return w(150).then(()=>{const b=[...document.querySelectorAll('.acmenu__item')].find(x=>x.textContent.includes(t)); b.click(); return w(300);});};
    const ascuns=!document.querySelector('main [data-istoric-semnaturi]');
    await act('Afișează istoricul semnăturilor');
    const h=document.querySelector('main [data-istoric-semnaturi]'); const bl=[...h.querySelectorAll('[data-versiune]')];
    const top=bl[0]; const r={ascuns, versiuni: bl.map(b=>b.dataset.versiune), open: bl.map(b=>b.open), top: [...top.querySelectorAll('[data-semnatura]')].map(t=>t.dataset.semnatura), conf: top.querySelectorAll('[data-semnatura]')[1].textContent, titlu: h.querySelector('h2').textContent};
    await act('Ascunde istoricul semnăturilor'); r.dupaAscunde=!document.querySelector('main [data-istoric-semnaturi]'); return r;})()`);
  check('Monitoring view: history hidden by default, Acțiuni shows / hides it', r.ascuns && r.dupaAscunde, r);
  check('Monitoring view: Istoric semnături, newest version first (open), with its signatures', r.titlu === 'Istoric semnături' && r.versiuni[0] === String(Math.max(...r.versiuni.map(Number))) && r.open[0] && !r.open[1] && r.top.join() === 'Beneficiar,Manager de caz ASC' && /Confirmat electronic, 29\.07\.2026, 10:00$/.test(r.conf), r);
  r = await evaluate(`(async()=>{${H}
    location.hash='#/caz/ZNDA7TESTCAZ5'; await w(500); tab('Monitorizare și revizuire PIA'); await w(400);
    [...document.querySelectorAll('main .acmenu > button')][0].click(); await w(150);
    [...document.querySelectorAll('.acmenu__item')].find(x=>x.textContent.includes('Afișează istoricul semnăturilor')).click(); await w(300);
    const bl=[...document.querySelectorAll('main [data-istoric-semnaturi] [data-versiune]')];
    return bl.map(b=>b.dataset.versiune+':'+[...b.querySelectorAll('[data-semnatura]')].map(t=>t.dataset.semnatura).join('|'));})()`);
  check('Demo case: signatures per monitoring version (v1 with EMD, v0)', r.join(';') === '1:Beneficiar|Manager de caz|Membru EMD;0:Beneficiar|Manager de caz', r);
  r = await evaluate(`(async()=>{${H}
    const bl=[...document.querySelectorAll('main [data-istoric-semnaturi] [data-versiune]')];
    return bl.map(b=>{const f=b.querySelector('[data-istoric-formulare]'); return {sum:f.querySelector('summary').textContent,
      forms:[...f.querySelectorAll('li[data-formular]')].map(li=>li.querySelector('.tl__t').textContent+'|'+li.querySelectorAll('.tl__m').length),
      gol:(f.querySelector('p')||{}).textContent||''};});})()`);
  check('Monitoring history: Formulare accordion per version (v1 Annex 15 answers, v0 empty)', r[0].sum === 'Formulare' && r[0].forms.join() === 'Monitorizare și revizuire PIA|5' && r[1].forms.length === 0 && r[1].gol === 'În această monitorizare nu au fost completate formulare.', r);

  // existing data with a manager signature drawn before this change
  r = await evaluate(`(async()=>{${H}
    const c=DB.caz('S02-FINALIZAT'); const img=c.evalInit.semnare.semnaturi[0].semnatura;
    c.evalInit.semnare.semnaturi.push({calitate:'Manager de caz', nume:'Ana Cebotari', idnp:'', semnatura:img, data:'2026-07-20 11:40', facilitatDe:'u1'});
    location.hash='#/caz/S02-FINALIZAT'; await w(500); tab('Evaluare inițială'); await w(300); const rand=rowM(), p=await preview(); c.evalInit.semnare.semnaturi.pop(); return {rand, p};})()`);
  check('Old finalized form: the drawn manager signature still displays', r.rand === 'Ana Cebotari|Manager de caz|' && r.p.imgs === 3 && r.p.conf.length === 0, r);

  // Closure: beneficiary only
  r = await evaluate(`(async()=>{${H}
    location.hash='#/caz/7HQ2M4XKPVDNL'; await w(400); tab('Monitorizare și revizuire PIA'); await w(300); mainBtn('Închide cazul').click(); await w(400);
    return {rows: rows(), dis: mainBtn('Închide cazul').disabled, fin: !!mainBtn('Finalizează formularul')};})()`);
  check('Closure: only the beneficiary signs; Închide cazul disabled until signed', r.rows.length === 1 && /^Beneficiar:/.test(r.rows[0]) && r.dis && !r.fin, r);
  await signRow('beneficiar');
  r = await evaluate(`(async()=>{${H} return {dis: mainBtn('Închide cazul').disabled};})()`);
  check('Closure: beneficiary signature enables Închide cazul', r.dis === false, r);
} catch (e) { check('run', false, String(e)); }
finally {
  const failed = results.filter(x => !x.ok).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  ws.close(); chrome.kill(); process.exit(failed ? 1 : 0);
}
