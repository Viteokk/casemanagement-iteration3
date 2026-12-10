// Builds js/data-formulare-ordin.js from the text of "Ordin MC & MCS - ver 15".
// Usage: node tools/build-formulare-ordin.js <ordin.txt> js/data-formulare-ordin.js
// ordin.txt = the Order .docx exported to plain text (e.g. textutil -convert txt).
const fs = require('fs');
const [, , SRC, OUT] = process.argv;
const L = fs.readFileSync(SRC, 'utf8').split('\n');

const clean = s => s.replace(/^[\s•\t]+/, '').replace(/\s+/g, ' ').trim();
const lineOf = (re, after = 0) => { for (let i = after; i < L.length; i++) if (re.test(L[i])) return i; return -1; };
const ro = t => ({ ro: t });
const DA_NU = ['Da', 'Nu'];
const DA_NU_NS = ['Da', 'Nu', 'Nu știu'];

/* ---------------- complex evaluation annexes (6-12): parsed from the text ---------------- */
function parseBlocks(from, to) {
  const lines = L.slice(from, to).map(s => s.replace(/\s+$/, ''));
  const out = []; let sec = null;
  for (let i = 2; i < lines.length; i++) {
    const raw = lines[i], t = clean(raw);
    if (!t || /^(DA|NU|Da|Nu)$/.test(t) || /^I\.\d/.test(t) || /^Detalii de identificare/.test(t)) continue;
    const bullet = /^\s*•/.test(raw) || /^\s*[IVX]+\.\s/.test(raw);
    const row = !lines[i + 1]?.trim() && !lines[i + 2]?.trim() && !bullet;
    if (bullet && !row) { sec = { t, items: [] }; out.push(sec); continue; }
    if (!sec) { sec = { t: '', items: [] }; out.push(sec); }
    sec.items.push(row ? { q: t } : { h: t });
  }
  return out;
}

const GENERIC = /^(Situație( de dificultate)? identificată|Situație identificată|Necesități)$/i;
const SKIP_H = /^(Denumirea serviciului|nr$|_{5,}|Nr\.?$)/i;
const RISC_NOM = {
  'Violență în familie': 'Violență în familie', 'Copil cu dizabilități': 'Copil cu dizabilități',
  'Copil în situație de risc': 'Copil în situație de risc', 'Venituri mici': 'Venituri Mici',
  'Refugiați': 'Refugiat', 'Dizabilitate și etate': 'Dizabilitate și etate',
  'Dizabilitate și/sau etate': 'Dizabilitate și etate', 'Copii în situație de risc': 'Copil în situație de risc',
  'Refugiat': 'Refugiat', 'Copil în situație defavorizată': 'Copil în situație defavorizată',
  'Victimă a infracțiunii': 'Victima infracțiunilor'
};

function complexForm(anexa, risc, from, to) {
  const blocks = parseBlocks(from, to);
  const sections = []; let cur = null, n = 0, grid = null;
  const key = () => 'q' + (++n);
  const newSection = t => { cur = { key: 's' + (sections.length + 1), title: ro(t.replace(/^[IVX]+\.\d*\.?\s*/, '')), questions: [] }; sections.push(cur); grid = null; };
  let i = 0;
  for (; i < blocks.length; i++) {
    const b = blocks[i];
    if (/^Detalii despre caz/.test(b.t)) continue;
    if (/^(V+I*\.\s*)?Au fost identificate/.test(b.t) || /alte (riscuri|vulnerabilit)/.test(b.t)) break;
    if (/Modalitatea de acordare/.test(b.t)) {
      newSection(b.t);
      cur.questions.push({ kind: 'single-choice', key: key(), text: ro('Modalitatea de acordare'), required: false,
        options: ['gratuit', 'cu plată parțială', 'cu plată integrală'].map(v => ({ value: v, text: ro(v) })) });
      continue;
    }
    if (GENERIC.test(b.t) && cur) { cur.questions.push({ kind: 'label', key: key(), text: ro(b.t) }); grid = null; }
    else newSection(b.t);
    b.items.forEach(it => {
      if (it.h && /^☐\s*$/.test(it.h)) return;
      if (it.h && /^☐\s*\S/.test(it.h)) it = { q: it.h };
      if (it.q) it = { q: it.q.replace(/^☐\s*/, '') };
      if (it.h) {
        if (SKIP_H.test(it.h)) return;
        if (/^[IVX]+\.\d+/.test(it.h)) { newSection(it.h); return; }
        cur.questions.push({ kind: 'label', key: key(), text: ro(it.h) }); grid = null; return;
      }
      if (!grid) {
        grid = { kind: 'grid', key: key(), rows: [], columns: [ { key: 'r', kind: 'choice', options: DA_NU } ] };
        cur.questions.push(grid);
      }
      grid.rows.push({ key: 'r' + (grid.rows.length + 1), text: ro(it.q) });
    });
  }
  for (let k = sections.length - 1; k >= 0; k--) if (!sections[k].questions.length) sections.splice(k, 1);
  // "other risks" question: the list between "Da. Dacă ..." and "Componența EMD"
  const alte = [];
  for (i++; i < blocks.length && !/Componența/.test(blocks[i].t); i++) {
    const t = blocks[i].t.replace(/^□\s*/, '');
    if (/^Da\.|^Nu$/.test(t)) continue;
    alte.push(t);
  }
  if (alte.length) {
    sections.push({ key: 'alte', title: ro('Alte riscuri de vulnerabilitate identificate'), questions: [
      { kind: 'confirmation', key: 'alteDa', text: ro('Au fost identificate și alte riscuri de vulnerabilitate în cadrul evaluării complexe?'),
        required: true, options: DA_NU.map(v => ({ value: v, text: ro(v) })) },
      { kind: 'multi-choice', key: 'alteRiscuri', text: ro('Vulnerabilitatea identificată'), required: false,
        visibleWhen: { key: 'alteDa', equals: 'Da' }, effect: 'addRisk',
        options: alte.map(v => ({ value: v, text: ro(v), risc: RISC_NOM[v] || null })) }
    ] });
  }
  const titlu = clean(L[from]).replace(/^Anexa nr\. \d+ - Formular\s*/, '').replace(/[“”"]/g, '');
  return {
    id: 'anexa-' + anexa, anexa, module: 'csm', status: 'Published', version: 1,
    title: ro(titlu),
    display: { stage: 'ComplexEvaluation', rule: { type: 'risk', any: risc } },
    document: 'EC', content: { sections }
  };
}

const A = n => lineOf(new RegExp('^\\s*Anexa nr\\. ' + n + ' - Formular'), 1200);
const complexe = [
  complexForm(6, ['Dizabilitate și etate'], A(6), A(7)),
  complexForm(7, ['Copil cu dizabilități'], A(7), A(8)),
  complexForm(8, ['Copil în situație defavorizată', 'Copil în situație de risc'], A(8), A(9)),
  complexForm(9, ['Venituri Mici'], A(9), A(10)),
  complexForm(10, ['Violență în familie'], A(10), A(11)),
  complexForm(11, ['Victimele TFU'], A(11), A(12)),
  complexForm(12, ['Refugiat'], A(12), A(13))
];

/* ---------------- Annex 4: domestic violence risk evaluation ---------------- */
function rowsBetween(startRe, endRe, after) {
  const a = lineOf(startRe, after), b = lineOf(endRe, a + 1);
  return L.slice(a + 1, b).map(clean)
    .filter(t => t && !/^(☐|□|Da|Nu|Nu știu|Nu se cunoaște|Nr\.?|\d+\.?|1\.|Indicator \/ întrebare de evaluare|Sursa ?\/ ?observații)$/i.test(t))
    .filter(t => !/^(Un singur|Completați această|Riscul scăzut se|Acești factori|Bifați separat|Indicator)/.test(t));
}
const a4 = A(4);
const va = rowsBetween(/^V\.A\./, /^V\.B\./, a4);
const vb = rowsBetween(/^V\.B\./, /^V\.C\./, a4);
const vc = rowsBetween(/^V\.C\./, /VI\. Factori/, a4);
const factori = rowsBetween(/VI\. Factori/, /^VII\. Măsuri/, a4);
const masuri = rowsBetween(/^VII\. Măsuri/, /^VIII\./, a4).filter(t => !/^(Măsură|Recomandată|Realizată|Instituție|Observații)/.test(t));
// VIII: element names are the short lines followed by a long description
const p8a = lineOf(/^Element$/, a4), p8b = lineOf(/^Observații ale managerului/, p8a);
const elemente = [], descrieri = {};
for (let i = p8a + 1; i < p8b; i++) {
  const t = clean(L[i]); if (!t || /^(Decizie|Responsabil|Termen)/.test(t)) continue;
  if (t.length < 70) elemente.push(t); else if (elemente.length) descrieri[elemente[elemente.length - 1]] = t;
}

/* In V.C some conditions describe a danger ("Au existat amenințări...?"):
   for those the safe answer is "Nu". To verify with the analysts. */
const VC_NU = [/^Au existat amenințări/, /^Au existat loviri/, /^Există urmărire/, /^Există izolare/, /^Există presiuni/,
  /^Au existat intervenții repetate/, /^Există ordonanță de protecție încălcată/, /^Există semne că situația s-a agravat/,
  /^Agresorul are comportament imprevizibil/, /^Consumul de alcool/, /^Managerul de caz identifică semne/];

const rows = (list, extra) => list.map((t, i) => Object.assign({ key: 'r' + (i + 1), text: ro(t) }, extra ? extra(t) : {}));
const opts = list => list.map(v => ({ value: v, text: ro(v) }));
const gridRisc = (key, list, extra) => ({ kind: 'grid', key, rows: rows(list, extra),
  columns: [ { key: 'r', kind: 'choice', options: DA_NU_NS }, { key: 'sursa', kind: 'text', text: ro('Sursa / observații') } ] });

const anexa4 = {
  id: 'anexa-4', anexa: 4, module: 'csm', status: 'Published', version: 1,
  title: ro('Evaluarea riscului pentru cazurile de violență în familie'),
  display: { stage: 'InitialEvaluation', rule: { type: 'risk', any: ['Violență în familie'] } },
  document: 'EI_ER',
  content: {
    sections: [
      { key: 'i', title: ro('I. Date administrative'), questions: [
        { kind: 'date', key: 'dataEvaluarii', text: ro('Data evaluării'), required: true },
        { kind: 'time', key: 'ora', text: ro('Ora') },
        { kind: 'text', key: 'loc', text: ro('Locul evaluării') },
        { kind: 'confirmation', key: 'sigura', text: ro('Evaluarea este sigură pentru victimă?'), options: opts(DA_NU) },
        { kind: 'text', key: 'canal', text: ro('Canal sigur de contact') },
        { kind: 'confirmation', key: 'mesaj', text: ro('Poate fi lăsat mesaj?'), options: opts(DA_NU) }
      ] },
      { key: 'ii', title: ro('II. Date despre beneficiar(ă)/victimă'), questions: [
        { kind: 'confirmation', key: 'locuintaSigura', text: ro('Locuință sigură acum?'), options: opts(DA_NU) },
        { kind: 'text', key: 'limba', text: ro('Limba de comunicare') },
        { kind: 'confirmation', key: 'interpret', text: ro('Are nevoie de interpret / suport accesibil?'), options: opts(DA_NU) }
      ] },
      { key: 'iii', title: ro('III. Date despre agresor'), questions: [
        { kind: 'text', key: 'agresor', text: ro('Agresor: nume, prenume') },
        { kind: 'single-choice', key: 'relatia', text: ro('Relația cu victima'), required: true,
          options: opts(['În condiția de conlocuire', 'În condiția de locuire separată']) },
        { kind: 'textarea', key: 'dateAgresor', text: ro('Date cunoscute despre agresor (vârstă, ocupație, domiciliu, antecedente, consum alcool/droguri, acces la arme, probleme de sănătate mintală, alte informații relevante)') },
        { kind: 'confirmation', key: 'locuiesteCu', text: ro('Locuiește cu victima?'), options: opts(DA_NU) },
        { kind: 'confirmation', key: 'acces', text: ro('Are acces la victimă/copii?'), options: opts(DA_NU) }
      ] },
      { key: 'iv', title: ro('IV. Tipurile de violență în familie identificate'), questions: [
        { kind: 'grid', key: 'tipuri', rows: rows(['Fizică', 'Psihologică', 'Sexuală', 'Economică', 'Spirituală']),
          columns: [ { key: 'r', kind: 'choice', options: DA_NU, text: ro('Prezentă') },
                     { key: 'fizic', kind: 'check', text: ro('Mediu fizic') },
                     { key: 'digital', kind: 'check', text: ro('Mediu digital') },
                     { key: 'descriere', kind: 'text', text: ro('Descriere scurtă / sursă') } ] }
      ] },
      { key: 'va', title: ro('V.A. Întrebări care califică automat RISC ÎNALT'), questions: [ gridRisc('va', va) ] },
      { key: 'vb', title: ro('V.B. Indicatori pentru RISC MEDIU'), visibleWhen: { noneEquals: { grid: ['va'], value: 'Da' } },
        questions: [ gridRisc('vb', vb) ] },
      { key: 'vc', title: ro('V.C. Condiții pentru RISC SCĂZUT'), visibleWhen: { noneEquals: { grid: ['va', 'vb'], value: 'Da' } },
        questions: [ gridRisc('vc', vc, t => ({ expected: VC_NU.some(re => re.test(t)) ? 'Nu' : 'Da' })) ] },
      { key: 'vi', title: ro('VI. Factori care pot crește prioritatea intervenției'), questions: [ gridRisc('vi', factori) ] },
      { key: 'vii', title: ro('VII. Măsuri imediate și sprijin recomandat'), questions: [
        { kind: 'grid', key: 'masuri', rows: rows(masuri),
          columns: [ { key: 'recomandata', kind: 'check', text: ro('Recomandată') },
                     { key: 'realizata', kind: 'check', text: ro('Realizată în timpul evaluării') },
                     { key: 'institutie', kind: 'text', text: ro('Instituție/responsabil') },
                     { key: 'obs', kind: 'text', text: ro('Observații') } ] }
      ] },
      { key: 'viii', title: ro('VIII. Întocmirea Planului de siguranță'), questions: [
        { kind: 'grid', key: 'plan', rows: rows(elemente),
          columns: [ { key: 'actiune', kind: 'text', text: ro('Decizie / acțiune') },
                     { key: 'responsabil', kind: 'text', text: ro('Responsabil') },
                     { key: 'termen', kind: 'date', text: ro('Termen') } ] },
        { kind: 'textarea', key: 'obsManager', text: ro('Observații ale managerului de caz') },
        { kind: 'confirmation', key: 'discutat', text: ro('Planul a fost discutat cu victima'), options: opts(DA_NU) },
        { kind: 'text', key: 'motivNediscutat', text: ro('Motivul'), visibleWhen: { key: 'discutat', equals: 'Nu' } },
        { kind: 'confirmation', key: 'copie', text: ro('Victima poate păstra în siguranță o copie a planului'), options: opts(DA_NU) },
        { kind: 'date', key: 'dataPlan', text: ro('Data întocmirii planului') }
      ] },
      { key: 'ix', title: ro('IX. Statutul cazului'), questions: [
        { kind: 'single-choice', key: 'statut', text: ro('Caz de violență în familie'), required: true,
          options: opts(['Confirmat', 'Necesită verificare suplimentară', 'Infirmat']) }
      ] },
      /* Added at the Directorate's request (step 2 form structure), not in the Order text:
         the manager picks the assessed risk level, one option only. */
      { key: 'x', title: ro('X. Riscul evaluat'), questions: [
        { kind: 'single-choice', key: 'riscEvaluat', text: ro('Riscul evaluat'),
          options: opts(['Risc înalt', 'Risc mediu', 'Risc scăzut']) }
      ] }
    ],
    /* Nivelul de risc, secțiunea V a anexei: se evaluează în ordine, prima regulă îndeplinită câștigă. */
    resultRules: [
      { label: 'Risc înalt', tone: 'err', when: { anyEquals: { grid: ['va'], value: 'Da' } } },
      { label: 'Risc mediu', tone: 'warn', when: { allAnswered: ['va'], noneEquals: { grid: ['va'], value: 'Da' }, anyEquals: { grid: ['vb'], value: 'Da' } } },
      { label: 'Risc scăzut', tone: 'ok', when: { allAnswered: ['va', 'vb'], noneEquals: { grid: ['va', 'vb'], value: 'Da' }, allExpected: ['vc'] } }
    ],
    statusKey: 'statut'
  }
};

/* ---------------- Annex 20: rights of domestic violence victims ---------------- */
const a20 = A(20);
const drepturi = [];
for (let i = a20 + 1; i < L.length; i++) {
  const t = clean(L[i]);
  if (/^☐/.test(t) || /^Data_/.test(t)) break;
  const m = t.match(/^\d+\)\s*(.*)$/); if (m) drepturi.push(m[1]);
}
const anexa20 = {
  id: 'anexa-20', anexa: 20, module: 'csm', status: 'Published', version: 1,
  title: ro('Formular de informare privind drepturile victimei violenței în familie'),
  display: { stage: 'InitialEvaluation', rule: { type: 'risk', any: ['Violență în familie'] } },
  content: { sections: [
    { key: 'drepturi', title: ro('Victimele violenței în familie au următoarele drepturi'), questions: [
      { kind: 'info', key: 'lista', items: drepturi.map(ro) }
    ] },
    { key: 'confirmare', title: ro('Informarea'), questions: [
      { kind: 'multi-choice', key: 'informare', text: ro('Informarea'), required: true,
        options: opts(['Material informativ înmânat persoanei.', 'Drepturile au fost explicate într-o limbă pe care persoana o înțelege.']) },
      { kind: 'date', key: 'data', text: ro('Data'), required: true }
    ] }
  ] }
};

/* ---------------- Annex 1: cooperation agreement ---------------- */
const a1 = lineOf(/^Anexa nr\. 1 - Formular/, 1000);
const angajamente = [];
for (let i = a1; i < lineOf(/^Anexa nr\. 2 - Formular/, a1); i++) if (/^\s*•/.test(L[i])) angajamente.push(clean(L[i]));
const anexa1 = {
  id: 'anexa-1', anexa: 1, module: 'csm', status: 'Published', version: 1,
  title: ro('Acord de colaborare între Beneficiar și Manager de caz'),
  display: { stage: 'PiaPreparation', rule: { type: 'always' } },
  content: { sections: [
    { key: 'confirmari', title: ro('Prin semnarea prezentului acord, părțile confirmă că'), questions: [
      { kind: 'info', key: 'lista', items: angajamente.map(ro) }
    ] },
    { key: 'semnare', title: ro('Semnarea'), questions: [
      { kind: 'date', key: 'data', text: ro('Data'), required: true },
      { kind: 'confirmation', key: 'semnat', text: ro('Acordul a fost semnat de beneficiar'), required: true, options: opts(DA_NU) },
      { kind: 'textarea', key: 'motivRefuz', text: ro('Motivul refuzului'), visibleWhen: { key: 'semnat', equals: 'Nu' } }
    ] }
  ] }
};

/* ---------------- Annex 14: external referral ---------------- */
const anexa14 = {
  id: 'anexa-14', anexa: 14, module: 'csm', status: 'Published', version: 1,
  title: ro('Fișă de referire externă'),
  display: { stage: 'PiaExecution', rule: { type: 'measure', any: ['Referire la alte servicii'] } },
  content: { sections: [
    { key: 'i', title: ro('Date privind referirea'), questions: [
      { kind: 'date', key: 'data', text: ro('Data referirii'), required: true },
      { kind: 'textarea', key: 'motiv', text: ro('Motivul referirii'), required: true }
    ] }
  ] }
};

/* ---------------- Initial evaluation: situations that indicate each risk ----------------
   From the step 2 form structure ("Structura Formularelor la Evaluarea inițială"), not the Order.
   One checklist per risk; the SI administrator adds or removes situations in the form builder.
   The document gives two situations per risk; the sub-situations of the crime victim
   (rape, torture, trafficking) are not given yet. */
const situatii = (id, risc, nume, lista) => ({
  id, anexa: null, module: 'csm', status: 'Published', version: 1,
  title: ro('Situații care indică la riscul de vulnerabilitate: ' + nume),
  display: { stage: 'InitialEvaluation', rule: { type: 'risk', any: [risc] } },
  content: { sections: [
    { key: 'situatii', title: ro('Situații care indică la riscul de vulnerabilitate'), questions: [
      { kind: 'multi-choice', key: 'situatii', text: ro('Situații identificate'), options: opts(lista) }
    ] }
  ] }
});
const sitVF = situatii('situatii-vf', 'Violență în familie', 'Violență în familie', [
  'Existența unor suspiciuni de săvârșire a unor acte sau amenințări de violență fizică, sexuală, psihologică, economică ori spirituală',
  'Frica față de agresor sau față de consecințele solicitării ajutorului']);
const sitVM = situatii('situatii-vm', 'Venituri Mici', 'Venituri mici', [
  'A fost solicitat ajutor social sau alte prestații de asistență socială',
  'Familia are în întreținere trei sau mai mulți copii']);
const sitDE = situatii('situatii-de', 'Dizabilitate și etate', 'Dizabilitate și/sau etate', [
  'Persoana este în etate', 'Persoana cu dizabilitate']);
const sitCD = situatii('situatii-cd', 'Copil cu dizabilități', 'Copil cu dizabilitate', [
  'Copilul prezintă limitări funcționale cauzate de dizabilitate care afectează dezvoltarea, autonomia corespunzătoare vârstei și participarea la viața familială, educațională și comunitară',
  'Copilul prezintă dificultăți de mobilitate și necesită dispozitive asistive, tehnologii de suport sau ajutorul unei alte persoane pentru deplasare']);
const sitCDef = situatii('situatii-cdef', 'Copil în situație defavorizată', 'Copil în situație defavorizată', [
  'Copil care se confruntă cu circumstanțe ce pot afecta bunăstarea sa',
  'Copil cu acces limitat sau inexistent la educație (neînmatriculat într-o instituție de învățământ)']);
const sitRef = situatii('situatii-ref', 'Refugiat', 'Refugiat', [
  'Persoană strămutată forțat ca urmare a războiului, conflictului armat sau persecuției']);
const sitVI = situatii('situatii-vi', 'Victima infracțiunilor', 'Victima infracțiunii', [
  'Victima violului', 'Victima torturii', 'Victima trafic ființe umane']);
/* Each crime victim situation has its own sub-situations, shown only when it is checked
   (conditional question on the multiple choice). The document gives two per situation
   without their text yet: "Test 1/2" are placeholders until MMPS sends the values. */
sitVI.content.sections[0].questions.push(...['Victima violului', 'Victima torturii', 'Victima trafic ființe umane'].map((v, i) => ({
  kind: 'multi-choice', key: 'sub' + (i + 1), text: ro(v), options: opts(['Test 1', 'Test 2']),
  visibleWhen: { key: 'situatii', equals: v } })));

/* Risk evaluation for trafficking victims (TFU, form received from the MMPS Directorate),
   copied as it is in the DEV form builder (template "Victima infracțiunii (varianta 2)"):
   in the situations section, after the sub-situations, every question shown only when
   "Victima trafic ființe umane" is checked; "Acțiuni întreprinse" only on immediate
   intervention. The two dates of the safety plan are kept, as on DEV. */
(function tfuVI() {
  const TFU = { key: 'situatii', equals: 'Victima trafic ființe umane' };
  const q = [];
  let n = 0;
  const add = (kind, text, extra) => q.push(Object.assign({ kind, key: 'tfu' + (++n), text: ro(text), visibleWhen: TFU }, extra || {}));
  const DA_NU_NSC = ['Da', 'Nu', 'Nu se cunoaște'];
  ['Persoana care a exercitat/exercită controlul o poate localiza, contacta în prezent',
   'Există amenințări sau intimidări față de persoană ori de apropiații săi',
   'Persoana declară că este impusă de cineva/ceva să revină în exploatare',
   'Persoana nu are un loc sigur unde să locuiască ori nu se poate deplasa în siguranță',
   'Există indicii de urgență (medicală, criză psihologică sau risc de autovătămare)',
   'Există indicii că un copil este implicat',
   'Alte situații care afectează siguranța persoanei (exemple: telefon monitorizat sau acte reținute care îi împiedică deplasarea, etc.)'
  ].forEach(t => { add('single-choice', t, { options: opts(DA_NU_NSC) }); add('text', 'Comentarii/Justificări'); });
  add('single-choice', 'Aprecierea siguranței', { options: opts(['Pericol', 'Niciun risc identificat']),
    tooltip: 'Un singur indiciu poate justifica intervenția imediată.' });
  add('text', 'Opinia profesionistului');
  add('text', 'Opinia persoanei pentru propria siguranță');
  ['Cazare și transport', 'Hrană, îmbrăcăminte, igienă, mijloace de trai', 'Asistență medicală',
   'Sprijin psihologic', 'Intervenția specialistului în sănătate mintală', 'Asistență juridică',
   'Perfectarea actelor de identitate', 'Stabilirea statutului migrațional', 'Traducere/interpretariat',
   'Adaptări pentru dizabilitate, sarcină, alte necesități speciale', 'Protecția copilului',
   'Contact cu familia/persoane de încredere', 'Prestații sociale/suport material', 'Alte necesități individuale'
  ].forEach(t => { add('single-choice', t, { options: opts(['Da', 'Nu']) }); add('text', 'Comentarii'); });
  add('text', 'Servicii deja accesate/bariere de acces');
  add('single-choice', 'Decizia', { key: 'tfuDecizia',
    options: opts(['Este necesară intervenția imediată.', 'Nu a fost identificată o necesitate de intervenție imediată.']),
    tooltip: 'Indiferent de decizia luată, se va perfecta Planul individual de siguranță și va fi realizată consilierea informațională despre drepturi și servicii (formular specializat).' });
  add('text', 'Acțiuni întreprinse', { visibleWhen: { key: 'tfuDecizia', equals: 'Este necesară intervenția imediată.' },
    tooltip: 'Se apelează 112, se facilitează accesul la asistență medicală sau la cazare sigură ori se sesizează autoritatea tutelară, accesul la avocat garantat de stat, intervenția ONG.' });
  add('text', 'Asistentul social comunitar');
  add('text', 'Persoană de încredere');
  add('text', 'Serviciu specializat de protecție a victimelor traficului');
  add('date', 'Data elaborării', { keepDate: true });
  add('text', 'Planul a fost explicat victimei de către', { tooltip: "Dacă traficantul o contactează telefonic sau prin intermediul altor persoane: să nu accepte întâlniri și să nu ofere informații despre locul unde se află. Să anunțe asistentul social sau poliția. Dacă traficantul o amenință sau o șantajează: să nu cedeze presiunilor, să solicite ajutorul poliției la 112 și să informeze o persoană de încredere. Dacă este urmărită sau observă că este supravegheată: să se deplaseze într-un loc public și sigur, să solicite ajutor și să nu meargă acasă dacă acest lucru i-ar pune siguranța în pericol. Dacă i se propune un loc de muncă sau o plecare în străinătate în condiții suspecte: să nu accepte propunerea până nu verifică angajatorul, contractul și condițiile de muncă. Să solicite sfatul unei persoane de încredere. Dacă cineva încearcă să-i ia actele/telefonul/banii: să nu permită reținerea documentelor și să solicite ajutorul autorităților. Dacă ajunge din nou într-o situație de exploatare sau este constrânsă să facă ceva împotriva voinței sale: să încerce să ajungă într-un loc sigur, să apeleze 112 și să contacteze serviciile specializate pentru victimele traficului de persoane. Persoane/servicii la care poate solicita ajutor: Poliția – 112; asistentul social comunitar; persoană de încredere; serviciu specializat de protecție a victimelor traficului; specialistul în domeniul violenței în familie și reabilitării victimelor infracțiunilor. Victima trebuie să păstreze acest plan și să îl poată consulta ori de câte ori se confruntă cu o situație de risc. Dacă nu poate acționa conform recomandărilor din cauza constrângerii sau a pericolului, prioritatea este să își salveze viața și să solicite ajutor atunci când are posibilitatea." });
  add('date', 'Data revizuirii planului', { keepDate: true });
  sitVI.content.sections[0].questions.push(...q);
})();

/* Information on the rights of the crime victim: same shape as Annex 20. The list of
   rights is not in the Order text; to be received with the form. */
const informareVI = {
  id: 'informare-vi', anexa: null, module: 'csm', status: 'Published', version: 1,
  title: ro('Informarea victimei infracțiunii despre drepturile sale'),
  display: { stage: 'InitialEvaluation', rule: { type: 'risk', any: ['Victima infracțiunilor'] } },
  content: { sections: [
    { key: 'confirmare', title: ro('Informarea'), questions: [
      { kind: 'multi-choice', key: 'informare', text: ro('Informarea'), required: true,
        options: opts(['Material informativ înmânat persoanei.', 'Drepturile au fost explicate într-o limbă pe care persoana o înțelege.']) },
      { kind: 'date', key: 'data', text: ro('Data'), required: true }
    ] }
  ] }
};

/* Annex 4 grids with several columns become one question per column, in the form-builder types. */
(function a4ToFbShape() {
  const s = anexa4.content.sections;
  const iv = s.find(x => x.key === 'iv');
  iv.questions = [
    { kind: 'multi-choice', key: 'tipuri', text: ro('Tipurile de violență prezente'), options: opts(['Fizică', 'Psihologică', 'Sexuală', 'Economică', 'Spirituală']) },
    { kind: 'multi-choice', key: 'mediu', text: ro('Mediul în care s-a produs violența'), options: opts(['Mediu fizic', 'Mediu digital']) },
    { kind: 'textarea', key: 'descriere', text: ro('Descriere scurtă / sursă') }
  ];
  const vii = s.find(x => x.key === 'vii');
  vii.questions = [
    { kind: 'multi-choice', key: 'recomandate', text: ro('Măsuri recomandate'), options: opts(masuri) },
    { kind: 'multi-choice', key: 'realizate', text: ro('Măsuri realizate în timpul evaluării'), options: opts(masuri) },
    { kind: 'textarea', key: 'institutie', text: ro('Instituție/responsabil, observații') }
  ];
  const viii = s.find(x => x.key === 'viii');
  viii.questions = elemente.map((e, i) => ({ kind: 'textarea', key: 'plan' + i, text: ro(e + ' — decizie / acțiune, responsabil, termen'), tooltip: descrieri[e] }))
    .concat(viii.questions.filter(q => q.kind !== 'grid'));
})();

/* ---------------- One form per risk in the initial evaluation ----------------
   The step 2 structure lists, for each risk, ONE form ("Formulare aferente riscului de
   vulnerabilitate") made of parts: the situations, the risk evaluation (Annex 4 for domestic
   violence) and the information on rights (Annex 20). Each part keeps its title; a part with
   several sections (Annex 4) groups them under that title. */
/* The forms in the initial evaluation carry no date questions: the date is the step's own
   "Data efectuării evaluării inițiale". Except the dates of the TFU safety plan (keepDate),
   which the DEV template has. */
const faraDate = secs => secs.map(sec => Object.assign({}, sec, { questions: sec.questions.filter(q => q.kind !== 'date' || q.keepDate) }));
const parte = (title, t) => faraDate(t.content.sections).map(sec => Object.assign({}, sec, { part: title }));
const formularRisc = (id, risc, nume, parti) => ({
  id, anexa: null, module: 'csm', status: 'Published', version: 1,
  title: ro(nume),
  display: { stage: 'InitialEvaluation', rule: { type: 'risk', any: [risc] } },
  content: { sections: parti.length > 1 ? [].concat(...parti.map(x => parte(x[0], x[1]))) : faraDate(parti[0][1].content.sections) }
});
const T_SIT = 'Situații care indică la riscul de vulnerabilitate';
const formVF = formularRisc('risc-vf', 'Violență în familie', 'Violență în familie', [
  [T_SIT, sitVF], ['Evaluarea riscului pentru cazurile de violență în familie', anexa4],
  ['Informarea victimei violenței în familie despre drepturile sale', anexa20]]);
const formVM = formularRisc('risc-vm', 'Venituri Mici', 'Venituri mici', [[T_SIT, sitVM]]);
const formDE = formularRisc('risc-de', 'Dizabilitate și etate', 'Dizabilitate și/sau etate', [[T_SIT, sitDE]]);
const formCD = formularRisc('risc-cd', 'Copil cu dizabilități', 'Copil cu dizabilitate', [[T_SIT, sitCD]]);
const formCDef = formularRisc('risc-cdef', 'Copil în situație defavorizată', 'Copil în situație defavorizată', [[T_SIT, sitCDef]]);
const formRef = formularRisc('risc-ref', 'Refugiat', 'Refugiat', [[T_SIT, sitRef]]);
/* The risk evaluation for trafficking (TFU) is in the situations section; the one for rape is still to be received from the MMPS Directorate. */
const formVI = formularRisc('risc-vi', 'Victima infracțiunilor', 'Victima infracțiunii', [
  [T_SIT, sitVI], ['Informarea victimei infracțiunii despre drepturile sale', informareVI]]);
formVF.document = anexa4.document;
/* The assessed risk level (single choice) closes only the domestic violence and crime victim
   forms. Domestic violence already has it as "X. Riscul evaluat" (Annex 4). */
[formVI].forEach(t => t.content.sections.push(
  { key: 'riscEvaluat', title: ro('Riscul evaluat'), questions: [
    { kind: 'single-choice', key: 'nivelRisc', text: ro('Care este nivelul riscului evaluat?'),
      options: opts(['Risc înalt', 'Risc mediu', 'Risc scăzut']) }
  ] }));

/* ---------------- conversion to the esocial-formbuilder template model ----------------
   Template: { name, domain, sections: [ { id, title, questions: [ { id, text, type, required,
   tooltip, conditional, dependsOn, dependsValue, options: [ { id, text, score } ] } ] } ] }.
   Types: Da/Nu, Scala (1-5), Scala (1-10), Alegere unica, Alegere multipla, Text deschis,
   Numeric, Data. Anything the Order has that these types cannot hold (the "Sursa / observații"
   column, sub-headings, info texts) is mapped as noted below. */
const TIP = { confirmation: 'Da/Nu', 'single-choice': 'Alegere unica', 'multi-choice': 'Alegere multipla',
  text: 'Text deschis', textarea: 'Text deschis', time: 'Text deschis', date: 'Data' };
const optiuni = (list, qid) => list.map((v, i) => ({ id: qid + '_o' + (i + 1), text: v, score: 0 }));

function toFB(t) {
  let nq = 0, ns = 0;
  const qid = () => 'q' + (++nq);
  const sections = [];
  let part = null;
  const sectiune = (title, src) => { const s = { id: 's' + (++ns), title, questions: [] }; if (part) s.part = part; if (src) s.src = src; sections.push(s); return s; };
  const byKey = {};   // old question key -> new question (for conditions)
  let tooltip = null; // info text waiting for the next question

  t.content.sections.forEach(sec => {
    part = sec.part || null;
    let cur = sectiune(sec.title.ro, sec.key);
    sec.questions.forEach(q => {
      if (q.kind === 'label') {                      // sub-heading -> its own section
        if (/^(Situație|Necesități)/.test(q.text.ro) && cur.questions.length === 0 && !/—/.test(cur.title)) { cur.title += ' — ' + q.text.ro; return; }
        const baza = sec.title.ro;
        cur = sectiune(/^(Situație|Necesități)/.test(q.text.ro) ? baza + ' — ' + q.text.ro : q.text.ro, sec.key);
        return;
      }
      if (q.kind === 'info') { tooltip = q.items.map((x, i) => (i + 1) + ') ' + x.ro).join('\n'); return; }
      const push = n => {
        n.conditional = !!n.dependsOn; n.dependsOn = n.dependsOn || null; n.dependsValue = n.dependsValue || null;
        if (tooltip && !n.tooltip) { n.tooltip = tooltip; tooltip = null; }
        n.tooltip = n.tooltip || '';
        cur.questions.push(n); return n;
      };
      if (q.kind === 'grid') {
        const choice = q.columns.find(c => c.kind === 'choice');
        q.rows.forEach(r => {
          const id = qid();
          const n = { id, text: r.text.ro, required: false,
            type: choice && choice.options.length === 2 ? 'Da/Nu' : 'Alegere unica',
            options: optiuni(choice ? choice.options : DA_NU, id) };
          push(n);
        });
        return;
      }
      const id = qid();
      const n = { id, text: q.text.ro, type: TIP[q.kind] || 'Text deschis', required: !!q.required,
        options: q.options ? optiuni(q.options.map(o => o.value), id) : [] };
      if (q.visibleWhen && byKey[q.visibleWhen.key]) { n.dependsOn = byKey[q.visibleWhen.key].id; n.dependsValue = q.visibleWhen.equals; }
      if (q.effect) { n.effect = q.effect; n.options.forEach((o, i) => { o.risc = q.options[i].risc || null; }); }
      byKey[q.key] = push(n);
    });
  });
  for (let k = sections.length - 1; k >= 0; k--) if (!sections[k].questions.length) sections.splice(k, 1);
  const out = { id: t.id, anexa: t.anexa, name: t.title.ro, domain: t.domain || '', status: 'Activ',
    display: t.display, document: t.document || null, sections };
  const st = sections.flatMap(s => s.questions).find(q => q.text === 'Caz de violență în familie');
  if (st) out.statusQuestion = st.id;
  sections.forEach(s => { delete s.src; });
  return out;
}


/* ---------------- Complex Evaluation forms (one per risk, from the MMPS form documents) ----------------
   "Formular Evaluare complexă (CD/CSD/DE/VF/VM).docx". The documents give the section titles but leave
   the rows of the tables empty, so every table holds the placeholder rows "Test 1" and "Test 2" until
   the values are received. Each row is answered with the document's two tick columns
   ("S-a stabilit" / "Nu-i aplicabil"); the PIA recommendations have one column ("Se propune").
   Not in the form: the header fields (document no., date, beneficiary: generated by the case),
   the EMD composition (own card on the step) and the signatures (print). */
const EC_ROWS = ['Test 1', 'Test 2'];
const EC_NEEDS = 'Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite';
const EC_NEEDS_VF = 'Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite';
const EC_OPINION = 'Opinia beneficiarului/ reprezentantului/ responsabilului legal';
const EC_DOCS = [
  { id: 'ec-cd', name: 'Evaluare complexă pentru vulnerabilitatea copil cu dizabilitate', risc: ['Copil cu dizabilități'],
    vuln: 'Copil cu dizabilitate', needs: EC_NEEDS, opinion: EC_OPINION, situations: [
      'Situații de dificultate privind capacitatea de auto-deservire',
      'Situații de dificultate privind dezvoltarea și funcționalitatea copilului',
      'Situații de dificultate privind sănătatea mintală și comportamentul copilului',
      'Situații de dificultate privind dependențele nocive',
      'Situații de dificultate referitoare la situația și incluziunea educațională a copilului cu necesități speciale',
      'Situații de dificultate referitoare la adaptabilitatea locuinței la necesitățile copilului'],
    alte: ['Dizabilitate și/sau etate', 'Violență în familie', 'Copil în dificultate', 'Copil în situație de risc', 'Venituri mici', 'Refugiați'] },
  { id: 'ec-csd', name: 'Evaluare complexă pentru vulnerabilitatea copil în situație de dificultate',
    risc: ['Copil în situație defavorizată', 'Copil în situație de risc'],
    vuln: 'Copil în situație de dificultate', needs: EC_NEEDS,
    opinion: 'Opinia reprezentantului/responsabilului legal / persoanei în grija căruia se află copilul',
    numeric: 'Numărul total de copii (0 - 17 ani) în familia beneficiarului', situations: [
      'Situații de dificultate aferente siguranței copilului',
      'Situații de dificultate aferente sănătății copilului',
      'Situații de dificultate aferente realizărilor copilului',
      'Situații de dificultate în asigurarea îngrijirii și a sprijinului afectiv necesar copilului',
      'Situații de dificultate privind participarea copilului și exprimarea opiniei sale (Activismul)',
      'Situații de dificultate privind tratament demn și nediscriminatoriu a copilului (Respectul)',
      'Situații de dificultate privind autonomia și comportamentul corect al copilului (Responsabilitatea)',
      'Situații de dificultate privind asigurarea acceptării și integrării copilului (Incluziunea)'],
    alte: ['Venituri mici', 'Violență în familie', 'Copii în situație de risc', 'Copil cu dizabilități', 'Copil în situație defavorizată', 'Dizabilitate și/sau etate', 'Refugiat'] },
  { id: 'ec-de', name: 'Evaluare complexă pentru vulnerabilitatea dizabilitate și/sau etate', risc: ['Dizabilitate și etate'],
    vuln: 'Dizabilitate și/sau etate', needs: EC_NEEDS, opinion: EC_OPINION, situations: [
      'Situații de dificultate privind capacitatea de auto-deservire',
      'Situații de dificultate privind limitările vizibile de funcționalitate',
      'Situații de dificultate privind sănătatea mintală',
      'Situații de dificultate privind dependențele nocive',
      'Situații de dificultate referitoare la starea emoțională persoanei',
      'Situații de dificultate referitoare la veniturile și rețeaua de suport',
      'Situații de dificultate referitoare la adaptabilitatea locuinței la necesitățile persoanei',
      'Situații de dificultate referitoare la deplasarea și accesul în instituții',
      'Situații de dificultate referitoare la drepturile și securitatea persoanei'],
    alte: ['Violență în familie', 'Copil cu dizabilități', 'Copil în dificultate', 'Copil în situație de risc', 'Venituri mici', 'Refugiați'] },
  { id: 'ec-vf', name: 'Evaluare complexă pentru vulnerabilitatea violență în familie', risc: ['Violență în familie'],
    vuln: 'Violență în familie', needs: EC_NEEDS_VF, opinion: EC_OPINION, situations: [
      'Situații de dificultate aferente stării de sănătate fizică și emoțională a victimei violenței în familie',
      'Situații de dificultate aferente dependenței financiară a victimei violenței în familie față de agresor',
      'Situații de dificultate aferente dependenței emoționale și psihologice a victimei violenței în familie față de agresor',
      'Situații de dificultate aferente fricii victimei violenței în familie de represalii sau de escaladare a violenței',
      'Situații de dificultate referitoare la copii și responsabilitățile parentale ale victimei violenței în familie',
      'Situații de dificultate referitoare la presiunile sociale, culturale sau familiale asupra victimei violenței în familie',
      'Situații de dificultate referitoare la încrederea victimei violenței în familie în autorități și instituții',
      'Situații de dificultate referitoare la locuință alternativă / adăpostul victimei violenței în familie',
      'Situații de dificultate referitoare la tolerarea și justificarea violenței în familie de către victima violenței în familie'],
    alte: ['Dizabilitate și/sau etate', 'Copil cu dizabilități', 'Copil în dificultate', 'Copil în situație de risc', 'Venituri mici', 'Refugiați'] },
  { id: 'ec-vm', name: 'Evaluare complexă pentru vulnerabilitatea venituri mici', risc: ['Venituri Mici'],
    vuln: 'Venituri mici', needs: EC_NEEDS, opinion: EC_OPINION, situations: [
      'Situații de dificultate aferente veniturilor',
      'Situații de dificultate aferente statutului ocupațional și posibilitățile de integrare în muncă',
      'Situații de dificultate aferente stării sănătății și dependențele care prezintă dificultăți de integrare',
      'Situații de dificultate aferente locuinței și gospodăriei',
      'Situații de dificultate referitoare la asigurarea alimentației'],
    alte: ['Violență în familie', 'Victimă a infracțiunii', 'Copil cu dizabilități', 'Copil în dificultate', 'Copil în situație de risc', 'Dizabilitate și etate', 'Refugiați'] }
];
const EC_PART = 'Evaluarea situațiilor de dificultate și a necesităților';

function ecForm(d) {
  let nq = 0, ns = 0;
  const sections = [];
  const sec = (title, part) => { const s = { id: 's' + (++ns), title, questions: [] }; if (part) s.part = part; sections.push(s); return s; };
  const q = (s, type, text, options, extra) => {
    const id = 'q' + (++nq);
    const n = Object.assign({ id, text, type, required: false, options: optiuni(options || [], id),
      conditional: false, dependsOn: null, dependsValue: null, tooltip: '' }, extra || {});
    s.questions.push(n); return n;
  };
  const rows = s => EC_ROWS.forEach(r => q(s, 'Alegere unica', r, ['S-a stabilit', 'Nu-i aplicabil']));
  d.situations.forEach((t, i) => {
    const s = sec(t, EC_PART);
    if (i === 0 && d.numeric) q(s, 'Numeric', d.numeric);
    rows(s);
    rows(sec(d.needs, EC_PART));
  });
  q(sec('Recomandări de măsuri de intervenție propuse pentru PIA'), 'Alegere multipla', 'Se propune', EC_ROWS);
  const alte = sec('Alte riscuri de vulnerabilitate');
  const da = q(alte, 'Da/Nu', 'Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?', DA_NU);
  /* Ticking a vulnerability adds it to the risks of the step the form is filled in, so its form appears
     (effect addRisk). "Copil în dificultate" has no matching risk in the nomenclature, so it adds nothing. */
  const bif = q(alte, 'Alegere multipla', 'Bifați vulnerabilitatea corespunzătoare', d.alte,
    { conditional: true, dependsOn: da.id, dependsValue: 'Da', effect: 'addRisk' });
  bif.options.forEach(o => { o.risc = RISC_NOM[o.text] || null; });
  const c = sec('Concluziile managerului de caz și ale membrilor EMD');
  q(c, 'Alegere unica', 'Managementul de caz a fost inițiat pentru vulnerabilitatea ”' + d.vuln + '” care s-a:', ['Confirmat', 'Infirmat']);
  q(c, 'Text deschis', 'Comentarii');
  q(c, 'Text deschis', d.opinion);
  return { id: d.id, name: d.name, domain: '', status: 'Activ',
    display: { stage: 'ComplexEvaluation', rule: { type: 'risk', any: d.risc } }, document: 'EC', sections };
}

/* ---------------- Annex 15: Monitoring and revision of the PIA ----------------
   "Formular 15 Monitorizare și reviz (MODIFICAT).docx". Filled in when a monitoring is done
   (Acțiuni → Monitorizare și revizuire). Not in the form: the header (no., date, beneficiary: from
   the case), the progress table of the PIA measures (the measure cards of the step: status, dates,
   executor, comments), the new vulnerabilities and measures (added on the step: "Adaugă
   vulnerabilitate" brings up the Complex Evaluation form of the risk), the signatures and the EMD. */
function anexa15() {
  let nq = 0, ns = 0;
  const sections = [];
  const sec = title => { const s = { id: 's' + (++ns), title, questions: [] }; sections.push(s); return s; };
  const q = (s, type, text, options, extra) => {
    const id = 'q' + (++nq);
    const n = Object.assign({ id, text, type, required: false, options: optiuni(options || [], id),
      conditional: false, dependsOn: null, dependsValue: null, tooltip: '' }, extra || {});
    s.questions.push(n); return n;
  };
  const d = sec('Monitorizare și revizuire PIA');
  const tip = q(d, 'Alegere multipla', 'Tipul de monitorizare', ['Planificată', 'Neplanificată', 'Anunțată', 'Inopinată', 'La solicitarea']);
  q(d, 'Text deschis', 'La solicitarea', [], { conditional: true, dependsOn: tip.id, dependsValue: 'La solicitarea' });
  q(d, 'Alegere multipla', 'Modalitatea de monitorizare', ['La domiciliu', 'În persoană (nu la domiciliu)',
    'Prin mijloace de comunicare', 'Comunicare cu profesioniști / autorități']);
  q(sec('Evaluarea progresului de implementare a măsurilor de intervenție planificate în PIA la data monitorizării'),
    'Text deschis', 'Concluzie generală');
  const f = sec('Vulnerabilități și măsuri de intervenție noi, stabilite în rezultatul monitorizării');
  q(f, 'Text deschis', 'Comentariu');
  q(f, 'Text deschis', 'Menționați dacă au fost sau nu intervenții de criză');
  q(f, 'Data', 'Data propusă a următoarei monitorizări');
  return { id: 'anexa-15', anexa: 15, name: 'Monitorizare și revizuire PIA', domain: '', status: 'Activ',
    display: { stage: 'PiaExecution', rule: { type: 'always' } }, document: null, sections };
}

/* Only the Initial Evaluation forms built in the DEV form builder (one per risk); the forms of
   the other steps (Annexes 1, 6-12, 14) are not in the prototype for now. The Complex Evaluation
   forms come from the MMPS form documents above (ecForm). */
const all = [formVF, formVM, formDE, formCD, formCDef, formRef, formVI].map(t => {
  const fb = toFB(t);
  // keep per-question tooltips declared in the source (Annex 4, VIII)
  const src = t.content.sections.flatMap(x => x.questions).filter(q => q.tooltip);
  src.forEach(q => { const n = fb.sections.flatMap(x => x.questions).find(m => m.text === q.text.ro); if (n) n.tooltip = q.tooltip; });
  return fb;
}).concat(EC_DOCS.map(ecForm), [anexa15()]);

/* ---------------- Risk evaluation at each monitoring (VF and crime victim) ----------------
   Requested by MMPS (Luca Igor, 10.12.2026): when a monitoring is done and the case has the
   "Violență în familie" or "Victima infracțiunilor" vulnerability, the risk is evaluated again.
   The forms reuse the risk evaluation of the Initial Evaluation forms: Annex 4 (sections I–X) for
   domestic violence; "Riscul evaluat" (risk level) for the crime victim. The situations checklists
   and the information on rights are not repeated. */
const monEval = (id, src, name, keep, risc) => {
  const t = all.find(x => x.id === src);
  const sections = JSON.parse(JSON.stringify(t.sections.filter(keep))).map(x => { delete x.part; return x; });
  const out = { id, anexa: null, name, domain: '', status: 'Activ',
    display: { stage: 'PiaExecution', rule: { type: 'risk', any: [risc] } }, document: null, sections };
  if (t.statusQuestion && sections.some(x => x.questions.some(q => q.id === t.statusQuestion))) out.statusQuestion = t.statusQuestion;
  return out;
};
all.push(
  monEval('mon-risc-vf', 'risc-vf', 'Evaluarea riscului pentru cazurile de violență în familie',
    x => x.part === 'Evaluarea riscului pentru cazurile de violență în familie', 'Violență în familie'),
  monEval('mon-risc-vi', 'risc-vi', 'Evaluarea riscului: Victima infracțiunii',
    x => x.title === 'Riscul evaluat', 'Victima infracțiunilor'));
const header = `/* Formularele din Ordinul MC & MCS (ver. 15, pilot), ca șabloane esocial-formbuilder
   (name / sections / questions cu tipurile constructorului). Generat din textul Ordinului
   de tools/build-formulare-ordin.js — nu edita manual. La Evaluarea inițială e câte un
   formular pe risc (structura formularelor pentru pasul 2): situațiile, evaluarea riscului și
   informarea sunt părți ale lui (section.part). Pe lângă modelul constructorului:
   display (pasul și regula de afișare în caz). */\n`;
fs.writeFileSync(OUT, header + 'DB.formulareOrdin = ' + JSON.stringify(all, null, 1) + ';\n');
all.forEach(t => console.log(t.id, t.name.slice(0, 55), '| sections', t.sections.length, '| questions', t.sections.reduce((a, x) => a + x.questions.length, 0)));
