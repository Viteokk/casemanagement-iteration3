// Headless e2e: PIS (Level 2) as on DEV. New referral flow through the profile directorate, service evaluation,
// PIS preparation, monitoring with revision, closing; the legacy referral flow; the main negative paths.
// Usage: node tools/e2e-pis-nivel2.mjs [baseUrl] [screenshotDir]   (server must be running)
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = process.argv[2] || 'http://localhost:4310';
const SHOTS = process.argv[3] || '';
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', '--no-first-run', '--remote-debugging-port=' + PORT,
  '--user-data-dir=' + mkdtempSync(join(tmpdir(), 'e2e-')), '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let ws, id = 0; const pending = new Map(), errors = [];
for (let i = 0; i < 50 && !ws; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
    ws = new WebSocket(list.find(t => t.type === 'page').webSocketDebuggerUrl);
  } catch { await sleep(200); }
}
await new Promise(r => ws.addEventListener('open', r));
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const run = async expr => {
  const r = await send('Runtime.evaluate', { expression: `(async()=>{${H}${expr}})()`, awaitPromise: true, returnByValue: true });
  if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'eval error');
  return r.result.result.value;
};
const results = [];
const check = (name, ok, info) => { results.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  → ' + JSON.stringify(info)?.slice(0, 900))); };
const shot = async name => {
  if (!SHOTS) return;
  const h = await run(`document.querySelectorAll('.toasts > *').forEach(x=>x.remove()); return document.documentElement.scrollHeight;`);
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: Math.min(Math.max(h, 700), 3000), deviceScaleFactor: 1, mobile: false });
  await sleep(150);
  const r = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(SHOTS, name + '.png'), Buffer.from(r.result.data, 'base64'));
  await send('Emulation.clearDeviceMetricsOverride');
};

const H = `const w=ms=>new Promise(r=>setTimeout(r,ms)); const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
  const t=x=>x.textContent.replace(/\\s+/g,' ').trim();
  const open=async(id,rol,mod)=>{App.state.rolId=rol; location.hash='#/x'; await w(60); location.hash='#/casepis/'+id+(mod?'?mod=editare':''); await w(150);};
  const btn=async(n,r)=>{const b=$$('button',r||document.getElementById('main')).find(x=>t(x)===n); if(!b) throw new Error('no button '+n); b.click(); await w(120);};
  const modal=()=>document.getElementById('modal-root');
  const menu=async()=>{if(!document.querySelector('.acmenu__list')) await btn('Acțiuni'); return $$('.acmenu__item').map(x=>t(x)+(x.disabled?' (off)':''));};
  const act=async n=>{await menu(); $$('.acmenu__item').find(x=>t(x)===n).click(); await w(120);};
  const root=()=>modal().hidden?document.getElementById('main'):modal();
  const set=async(k,v,i)=>{const f=$$('[data-camp="'+k+'"]',root())[i||0]; if(!f) throw new Error('no field '+k);
    f.input=f.querySelector('input,select,textarea'); f.input.value=v; f.input.dispatchEvent(new Event('input',{bubbles:true})); f.input.dispatchEvent(new Event('change',{bubbles:true})); await w(60);};
  const errs=()=>$$('.field__err',root()).map(t);
  const heads=()=>$$('#main .card__head h2, #main .masura__head b, #main .beneficiarbox > summary').map(t);
  const add=async(l,v)=>{const s=$$('select[aria-label="'+l+'"]')[0]; s.value=v; s.dispatchEvent(new Event('change',{bubbles:true})); await w(80);};
  const badges=()=>$$('.caseheader__top .es-sbadge').map(t);
  const P=id=>DB.cazPis(id); const opts=k=>$$('[data-camp="'+k+'"] option').map(t);
  const toasts=()=>$$('.toasts').map(t).join('|');
  const general=async(id,rol)=>{App.state.rolId=rol; location.hash='#/x'; await w(60); location.hash='#/caz/'+id; await w(200);};
  const masura=n=>$$('.masura').find(x=>t(x.querySelector('.masura__head b'))===n);
  const areBtn=m=>$$('button',m).some(x=>t(x)==='Confirmă completare');`;
const ID = 'REF-2026-0095';

try {
  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.navigate', { url: BASE + '/#/casepis' });
  for (let i = 0; i < 50; i++) {
    const x = await send('Runtime.evaluate', { expression: "typeof App !== 'undefined' && document.querySelectorAll('.es-table').length > 0", returnByValue: true });
    if (x.result?.result?.value) break;
    await sleep(200);
  }
  let r;

  // ------------------------------------------------------------ list
  r = await run(`App.state.rolId='sef_stas'; location.hash='#/x'; await w(80); location.hash='#/casepis'; await w(300); return $$('.es-table tbody tr').map(x=>t(x));`);
  check('List: the new referral is Activ, Referit, at Referire', r.some(x => x.includes(ID) && /Activ.*Referit.*Referire/.test(x)), r);

  // ------------------------------------------------------------ new referral flow
  r = await run(`await open('${ID}','mc_asc'); const o={h:t(document.querySelector('.caseheader h1')),b:badges(),meta:t(document.querySelector('.caseheader__meta')),forms:$$('[data-pas]').length,m:await menu(),tabs:$$('.tab').map(x=>x.disabled)}; return o;`);
  check('Header: service name, stage and measure badges, link to the general case', r.h === 'Serviciul de îngrijire socială la domiciliu' && r.b[0] === 'Referire' && r.b[1] === 'Referit' && r.b.length === 3 && /ID caz.*Persoană ?URSU VASILE.*Vârsta.*Vezi Cazul General/.test(r.meta), r);
  check('Referral: another role gets no form, only the print actions, later stages disabled', r.forms === 0 && r.m.join() === 'Imprimare,Imprimare etapă' && r.tabs.join() === 'false,true,true,true,true', r);

  r = await run(`await open('${ID}','sef_stas'); const o={card:heads()}; await btn('Confirmă'); o.e=errs(); o.opt=opts('user'); await set('user','u11'); await btn('Confirmă'); o.hash=location.hash; o.pas=P('${ID}').referire.pas; return o;`);
  check('Step 1, Șef STAS assigns the directorate head; required; back to the list', r.card.join() === 'Asignare direcție de profil' && r.e.join() === 'Selectați un utilizator' && r.opt.join() === 'Selectează un șef de direcție,Tatiana Botnaru' && r.hash === '#/casepis' && r.pas === 'AssignSpecialistProfileDirectorate', r);

  r = await run(`await open('${ID}','sef_dir'); const o={c:heads()}; await btn('Refuz atribuire'); await btn('Confirmă',modal()); o.e=errs(); await set('comentariu','Alt domeniu'); await btn('Confirmă',modal()); o.pas=P('${ID}').referire.pas; o.sd=P('${ID}').referire.sefDirectie; o.i=P('${ID}').referire.istoric.at(-1).text;
    await open('${ID}','sef_stas'); await set('user','u11'); await btn('Confirmă'); await open('${ID}','sef_stas'); o.c2=heads(); await btn('Anulare atribuire'); await set('comentariu','Greșit'); await btn('Confirmă',modal()); o.i2=P('${ID}').referire.istoric.at(-1).text; o.pas2=P('${ID}').referire.pas;
    await open('${ID}','sef_stas'); await set('user','u11'); await btn('Confirmă'); return o;`);
  check('Refusal: required comment, one step back, note in the history', r.c.includes('Atribuire curentă') && r.e.join() === 'Comentariul este obligatoriu' && r.pas === 'AssignHeadProfileDirectorate' && r.sd === null && r.i === 'Șeful direcției de profil Tatiana Botnaru a refuzat referirea cu comentariul: Alt domeniu', r);
  check('Cancellation by the assigner: one step back, note in the history', r.c2.join() === 'Istoric referire,Asignare direcție de profil' && r.i2 === 'Șef stas Sergiu Popescu a anulat referirea lui Șeful direcției de profil Tatiana Botnaru, cu comentariul: Greșit' && r.pas2 === 'AssignHeadProfileDirectorate', r);

  r = await run(`await open('${ID}','sef_dir'); await set('user','u12'); await btn('Confirmă'); await open('${ID}','spec_dir'); const o={c:heads()}; await btn('Confirmă'); o.e=errs(); await set('status','Incomplet'); await btn('Confirmă'); o.e2=errs(); await set('comentariu','Lipsește certificatul'); await btn('Confirmă');
    await open('${ID}','spec_dir'); o.t=t(document.getElementById('main')); o.forms=$$('[data-pas]').length; o.pas=P('${ID}').referire.pas;
    const M='Serviciul de îngrijire socială la domiciliu', G='B3RTY8WZCLFKQ';
    await general(G,'mc_asc'); o.b=$$('.masura').map(areBtn); o.m=t(masura(M)); return o;`);
  await shot('nivel1-confirma-completare');
  check('Level 1: the button and the examiner\'s comment only on the measure with the incomplete PIS', r.b.filter(Boolean).length === 1 && r.m.includes('Confirmă completare') && r.m.includes('Evaluare dosar') && r.m.includes('Comentariu: Lipsește certificatul'), r);
  const inc = r;
  r = await run(`const M='Serviciul de îngrijire socială la domiciliu', G='B3RTY8WZCLFKQ', o={};
    await general(G,'sef_asc'); o.alt=areBtn(masura(M));
    DB.caz(G).status='Suspendat'; await general(G,'mc_asc'); o.susp=areBtn(masura(M)); DB.caz(G).status='Activ';
    await general(G,'mc_asc'); await act('Monitorizare și Revizuire'); o.rev=$$('.masura--form').length+':'+$$('.masura').some(areBtn); await btn('Anulare');
    await btn('Confirmă completare',masura(M)); o.toast=toasts(); o.dupa=t(masura(M)); o.i=P('${ID}').referire.istoric.at(-1).text; o.a=P('${ID}').activitate.at(-1).titlu; o.n=[DB.notificari[0].catre,DB.notificari[0].link]; return o;`);
  check('No confirmation for another role, on a suspended case or in a new monitoring', r.alt === false && r.susp === false && r.rev === '2:false', r);
  check('Confirmed: message, button and comment gone, history, activity, the specialist is notified', r.toast.includes('Completarea a fost confirmată cu succes') && !/Confirmă completare|Evaluare dosar/.test(r.dupa) && r.i === 'Manager de caz, Vadim Ciobanu a confirmat completarea.' && r.a === 'Confirmă completare' && r.n.join() === 'u12,#/casepis/' + ID, r);
  r = await run(`const o={};
    await open('${ID}','spec_dir'); await set('status','Complet'); await btn('Confirmă'); o.pas2=P('${ID}').referire.pas; return o;`);
  r = { ...inc, pas2: r.pas2 };
  check('Examination: status required, comment required for Incomplet', r.c.includes('Verificare dosar') && r.e.join() === 'Statusul este obligatoriu' && r.e2.join() === 'Comentariul este obligatoriu', r);
  check('Incomplete examination: notice instead of the form, the step stays', r.forms === 0 && r.t.includes('PIS este în curs de revizuire') && r.pas === 'SpecialistProfileDirectorateDecision' && r.pas2 === 'HeadProfileDirectorateRecommendation', r);

  r = await run(`await open('${ID}','sef_dir'); const o={}; await set('status','Lista de așteptare'); await btn('Confirmă'); o.e=errs(); await set('status','Admis'); await btn('Confirmă');
    await open('${ID}','sef_stas'); await set('status','Neadmis'); await btn('Confirmă'); o.e2=errs(); await set('status','Admis'); await btn('Confirmă'); o.e3=errs(); await set('plata','Gratis'); await btn('Confirmă'); const c=P('${ID}'); o.s=[c.referire.pas,c.etapa,c.statutGeneral,c.masura,c.date.Referral]; return o;`);
  check('Recommendation and decision: the conditional fields are required', r.e.join() === 'Comentariul este obligatoriu' && r.e2.join() === 'Motivul este obligatoriu,Comentariul este obligatoriu' && r.e3.join() === 'Tipul de plată este obligatoriu', r);
  check('Admitted in the new flow: the service head is appointed next, still at Referire', r.s.join() === 'AppointServiceBoss,Referral,Activ,Referit,2026-07-27', r);

  r = await run(`await open('${ID}','sef_stas'); const o={}; await set('user','u7'); await btn('Confirmă'); await open('${ID}','sef_srv'); await set('user','u8'); await btn('Confirmă'); await open('${ID}','mc_srv'); o.c=heads(); o.i=$$('.pisnota').length; await btn('Confirmă'); const c=P('${ID}'); o.s=[c.etapa,c.masura]; o.tab=t(document.querySelector('.tab.is-active')); o.b=$$('.formactions button').map(t); return o;`);
  await shot('evaluare');
  check('Manager accepts: Evaluare în serviciu opens in edit mode, measure Admis', r.c.includes('Acceptare caz') && r.i === 3 && r.s.join() === 'ServiceEvaluation,Admis' && r.tab === 'Evaluare în serviciu' && r.b.join() === 'Salvare,Salvează și continuă', r);

  // ------------------------------------------------------------ service evaluation
  r = await run(`const o={}; await btn('Adaugă membru EMD'); $$('.toggle--left input')[0].click(); await w(80); await btn('Salvează și continuă'); o.e=errs(); await set('data','2026-07-01'); await btn('Salvează și continuă'); o.e2=errs()[0];
    await set('data','2026-07-28'); $$('.membrurand__del')[0].click(); await w(80); await set('masuri','Ajutor alimentar'); await btn('Salvare'); o.saved=[P('${ID}').etapa,P('${ID}').date.ServiceEvaluation,errs().length];
    $$('.ms-field .es-ms')[0].click(); await w(80); $$('.ms-field .es-pop__opt')[0].click(); await w(80); document.body.dispatchEvent(new MouseEvent('mousedown',{bubbles:true})); await w(60); await btn('Salvează și continuă'); o.s=[P('${ID}').etapa,P('${ID}').requirements.map(x=>x.den).join()]; return o;`);
  check('Evaluation: required fields', ['Data este obligatorie', 'Este necesară cel puțin o necesitate', 'Categoria este obligatorie', 'Funcția este obligatorie', 'Telefonul sau emailul este obligatoriu', 'Detaliile situației de urgență sunt obligatorii'].every(x => r.e.includes(x)) && r.e.length === 6, r);
  check('Evaluation: the date cannot be before the previous stage', r.e2 === 'Data introdusă nu poate fi mai mică decât data etapei precedente', r);
  check('Evaluation: partial save needs only the date and stays on the stage', r.saved.join() === 'ServiceEvaluation,2026-07-28,0', r);
  check('Evaluation: continue opens Elaborare PIS with the needs chosen', r.s.join() === 'PiasPreparation,Îngrijire personală zilnică', r);

  // ------------------------------------------------------------ PIS preparation
  r = await run(`const o={}; await btn('Salvează și continuă'); o.e=errs(); await add('Adaugă activitate','Vizite de îngrijire la domiciliu'); await btn('Salvează și continuă'); o.e2=errs();
    await set('data','2026-07-28'); await set('startDate','2026-09-01'); await set('endDate','2026-08-01'); await set('frequencyCount','3'); await set('frequencyPeriod','Săptămână'); await set('responsiblePerson','Ana Popescu'); await set('job','Asistent social'); await set('comentariu','Dimineața'); await btn('Salvează și continuă'); o.e3=errs();
    await set('endDate','2026-12-01'); await add('Adaugă necesitate','Asigurarea hranei'); o.trash=$$('[aria-label="Șterge Asigurarea hranei"]').length; $$('[aria-label="Șterge Asigurarea hranei"]')[0].click(); await w(80); return o;`);
  await shot('elaborare');
  check('Preparation: date and an activity are required', r.e.join() === 'Data este obligatorie,Pentru o necesitate confirmată trebuie să fie adăugată cel puțin o activitate.', r);
  check('Preparation: activity fields are required', r.e2.length === 8 && r.e2.includes('Comentariul este obligatoriu pentru activitățile confirmate la tranziție'), r);
  check('Preparation: start after end is refused; a new need can be removed', r.e3.join() === 'Data începerii nu poate fi după data finalizării' && r.trash === 1, r);
  r = await run(`await btn('Salvează și continuă'); const c=P('${ID}'); return [c.etapa,c.masura,c.requirements.length,c.requirements[0].activitati[0].status,c.date.PiasPreparation, $$('.pisdate__item').length];`);
  check('Preparation: continue opens Monitorizare, measure În lucru, activity Nou', r.join() === 'PiasExecution,În lucru,1,Nou,2026-07-28,3', r);

  // ------------------------------------------------------------ monitoring
  r = await run(`const o={t:t(document.getElementById('main'))}; await btn('Închide Serviciu'); o.e=errs(); o.m=await menu(); await act('Monitorizare și revizuire'); o.m2=await menu(); await btn('Acțiuni'); await btn('Trimite revizuirea'); o.e2=errs();
    await set('canal','La domiciliu'); await set('comentariuRevizie','Totul în regulă'); await set('status','În lucru'); return o;`);
  await shot('revizuire');
  check('Monitoring: closing needs a revision', r.t.includes('Nu a fost trimisă nicio revizuire încă') && r.e.join() === 'Este necesară cel puțin o revizuire pentru finalizare', r);
  check('Monitoring: actions as on DEV, the revision action is off while one is open', r.m.join() === 'Monitorizare și revizuire,Închide Serviciu neplanificat,Suspendare serviciu,Imprimare,Imprimare etapă' && r.m2.includes('Monitorizare și revizuire (off)'), r);
  check('Revision: channel and comment are required', r.e2.join() === 'Canalul de comunicare este obligatoriu,Comentariul este obligatoriu', r);
  r = await run(`const o={}; await btn('Trimite revizuirea'); o.v=P('${ID}').revizuiri.length; o.i=P('${ID}').requirements[0].activitati[0].istoric.map(x=>x.versiune); await btn('Închide Serviciu'); await btn('Confirmă',modal()); o.e=errs(); o.et=P('${ID}').etapa;
    await act('Monitorizare și revizuire'); await set('canal','Prin telefon'); await set('comentariuRevizie','Încheiat'); await set('status','Realizat'); await btn('Trimite revizuirea'); await act('Monitorizare și revizuire'); o.locked=$$('[data-camp="status"]').length; await btn('Anulează'); return o;`);
  await shot('monitorizare');
  check('Revision 1 is saved with the comment history; an open activity blocks closing', r.v === 1 && r.i.join() === 'Elaborare PIS,1' && /toate activitățile trebuie să aibă statut/.test(r.e.join()) && r.et === 'PiasExecution', r);
  check('Finished activities are locked in the next revision', r.locked === 0, r);

  // ------------------------------------------------------------ stage dates, closing
  r = await run(`const o={}; const pen=k=>$$('[data-etapa="'+k+'"] button')[0]; pen('ServiceEvaluation').click(); await w(80); await set('v','2026-07-29'); await btn('Confirmare'); o.e=errs(); await set('v','2026-07-27'); await btn('Confirmare'); o.d=P('${ID}').date.ServiceEvaluation;
    await btn('Închide Serviciu'); await btn('Confirmă',modal()); o.et=P('${ID}').etapa; o.m=await menu(); await btn('Acțiuni'); await btn('Închide PIS'); o.e2=errs(); await set('data','2026-07-29'); await set('motiv','Obiective realizate'); await set('concluzii','Obiective atinse'); return o;`);
  await shot('inchidere');
  check('Stage date: not after the next stage; a valid one is saved', r.e.join() === 'Data introdusă nu poate fi mai mare decât data etapei următoare' && r.d === '2026-07-27', r);
  check('Closing stage: required fields; no stage print, no unplanned close or suspension', r.et === 'Execution' && r.m.join() === 'Imprimare' && r.e2.join() === 'Data este obligatorie,Motivul închiderii este obligatoriu,Concluzia este obligatorie', r);
  r = await run(`await btn('Închide PIS'); const c=P('${ID}'); const o={s:[c.statutGeneral,c.masura,location.hash]}; await open('${ID}','mc_srv',1); o.meta=t(document.querySelector('.caseheader')); o.inputs=$$('#main .caselayout input,#main .caselayout textarea').length; o.m=await menu(); return o;`);
  check('Closed as planned: Închis planificat, Realizat, read-only, details in the header', r.s.join() === 'Închis planificat,Realizat,#/casepis' && /Data executării.*Motivul închiderii.*Concluzii/.test(r.meta) && r.inputs === 0 && r.m.join() === 'Imprimare,Imprimare etapă', r);

  // ------------------------------------------------------------ suspension, unplanned close
  r = await run(`const o={}; await open('REF-2026-0092','mc_srv'); o.m=await menu(); await act('Suspendare serviciu'); await btn('Confirmă',modal()); o.e=errs(); await set('motiv','Imposibilitate de contact'); await btn('Confirmă',modal()); const c=P('REF-2026-0092'); o.s=[c.statutGeneral,c.masura];
    await open('REF-2026-0092','mc_srv'); o.meta=t(document.querySelector('.caseheader')); o.b=$$('.formactions button').length; await act('Reactivare serviciu'); o.s2=[c.statutGeneral,c.masura]; await act('Editează caz'); o.b2=$$('.formactions button').length; return o;`);
  check('Suspension: reason required, read-only while suspended, reactivation restores the measure status', r.e?.join() === 'Motivul este obligatoriu' && r.s.join() === 'Suspendat,Suspendat' && r.meta.includes('Motivul suspendării') && r.b === 0 && r.s2.join() === 'Activ,Admis' && r.b2 === 2, r);
  r = await run(`const o={}; await open('REF-2026-0092','sef_srv',1); o.b=$$('.formactions button').length; await open('REF-2026-0064','mc_srv',1); await act('Închide Serviciu neplanificat'); await btn('Închide PIS',modal()); o.e=errs(); await set('data','2026-07-29'); await set('motiv','Deces'); await set('concluzii','x'); await btn('Închide PIS',modal()); const c=P('REF-2026-0064'); o.s=[c.statutGeneral,c.masura,c.etapa,c.requirements[0].activitati[0].status]; return o;`);
  check('Only the case manager edits the stages', r.b === 0, r);
  check('Unplanned close: required fields, Închis neplanificat, Anulat, the stage stays', r.e.length === 3 && r.s.join() === 'Închis neplanificat,Anulat,PiasExecution,Anulat', r);
  r = await run(`const o={}; const g=DB.caz('M5NGD1SVXJHTR'), old=g.status; g.status='Suspendat'; const c=P('REF-2026-0092'); c.statutGeneral='Suspendat'; c.masura='Suspendat'; c.suspendare={motiv:'x',masura:'Admis'}; await open('REF-2026-0092','mc_srv'); await act('Reactivare serviciu'); o.s=c.statutGeneral; o.t=document.body.textContent.includes('Reactivați mai întâi cazul de nivelul 1'); g.status=old; return o;`);
  check('A service cannot be reactivated while the general case is suspended', r.s === 'Suspendat' && r.t, r);

  // ------------------------------------------------------------ legacy referral flow
  r = await run(`const L='REF-2026-0088',o={}; await open(L,'mc_srv'); await set('status','Incomplet'); await set('comentariu','Lipsește ancheta'); await btn('Confirmă'); await open(L,'mc_srv'); o.f=$$('[data-pas]').length;
    await general('B3RTY8WZCLFKQ','mc_asc'); await btn('Confirmă completare',masura('Centru de zi pentru persoane vârstnice')); o.n=DB.notificari[0].catre; await open(L,'mc_srv'); o.c=heads(); return o;`);
  check('Legacy flow: the confirmation gives the file back to the service case manager', r.f === 0 && r.n === 'u8' && r.c.includes('Istoric referire') && r.c.length > 1, r);
  r = await run(`const L='REF-2026-0088',o={}; await open(L,'mc_srv'); o.c=heads(); await set('status','Complet'); await btn('Confirmă'); await open(L,'sef_srv'); o.c2=heads(); await set('status','Admis'); await btn('Confirmă'); await open(L,'sef_stas'); await set('status','Admis'); await set('plata','Gratis'); await btn('Confirmă'); const c=P(L); o.s=[c.etapa,c.masura,c.statutGeneral]; return o;`);
  check('Legacy flow: examination, service head recommendation, decision opens the evaluation directly', r.c.join() === 'Istoric referire,Atribuire curentă,Examinare dosar' && r.c2.includes('Recomandare șef de serviciu') && r.s.join() === 'ServiceEvaluation,Admis,Activ', r);
  r = await run(`await open('REF-2026-0071','sef_stas'); const o={f:$$('[data-pas="BossDecision"]').length}; await set('status','Neadmis'); await set('motiv',DB.motiveNeadmitere[0]); await set('comentariu','x'); await btn('Confirmă'); const c=P('REF-2026-0071'); o.s=[c.statutGeneral,c.masura,c.etapa]; await open('REF-2026-0071','sef_stas'); o.f2=$$('[data-pas]').length; return o;`);
  check('Waiting list: the decision can be taken again; Neadmis ends the referral', r.f === 1 && r.s.join() === 'Neadmis,Neadmis,Referral' && r.f2 === 0, r);

  // ------------------------------------------------------------ history, activity
  r = await run(`await open('REF-2026-0092','mc_asc'); $$('.tab')[0].click(); await w(80); const o={n:$$('.pisnota').length}; document.querySelector('.pisistoric').click(); await w(80); o.n2=$$('.pisnota').length; $$('.caseheader__toggle input')[0].click(); await w(80); o.a=$$('.activitypanel .actitem').length; return o;`);
  await shot('referire-istoric');
  check('History: 3 newest notes, all when opened; the activity panel opens', r.n === 3 && r.n2 === 7 && r.a >= 2, r);
  await run(`App.state.rolId='sef_srv'; await open('REF-2026-0090','sef_srv'); return 1;`);
  await shot('referire-pas');
  check('No JavaScript errors', errors.length === 0, errors);
} catch (e) { check('Script completed', false, e.message + ' ' + errors.join()); }
finally { chrome.kill(); }
const ok = results.filter(Boolean).length;
console.log(`${ok}/${results.length} passed`);
process.exit(ok === results.length ? 0 : 1);
