// Complex Evaluation forms (one per risk) from tools/evaluare-complexa.json.
// Usage: node tools/build-evaluare-complexa.js js/data-formulare-ordin.js   (replaces only these forms in the file)
// Also used by tools/build-formulare-ordin.js, which builds the whole file from the text of the Order.
const fs = require('fs');
const path = require('path');

/* evaluare-complexa.json holds the text of the documents "Formular nr. 6, 7, 8, 9, 10, 12 – Evaluare complexă":
   the questions, needs and recommended measures of each risk. An instruction in brackets ("dacă DA, …") is the
   tooltip of its question; a blank inside a question or an option is a field of its own, shown by `when`:
   [text of an earlier question in the section, its answer].
   Not in the form: what repeats in every document and belongs to the step (beneficiary card, date, document no.,
   EMD, summary and case manager's conclusion, signatures). */
const DOCS = JSON.parse(fs.readFileSync(path.join(__dirname, 'evaluare-complexa.json'), 'utf8'));
const PART = 'Evaluarea situației';
/* The risk of the platform behind an option; null = the platform has no such risk, so ticking it adds nothing. */
const RISC = { 'Venituri mici': 'Venituri Mici', 'Dizabilitate și/sau etate': 'Dizabilitate și etate',
  'Victimă a infracțiunii': 'Victima infracțiunilor', 'Victimă a traficului de ființe umane': null };

function form(d) {
  let nq = 0, ns = 0;
  const sections = [];
  const sec = (title, part) => { const s = { id: 's' + (++ns), title, questions: [] }; if (part) s.part = part; sections.push(s); return s; };
  const q = (s, type, text, options, extra) => {
    const id = 'q' + (++nq);
    const n = Object.assign({ id, text, type, required: false,
      options: (options || []).map((o, i) => ({ id: id + '_o' + (i + 1), text: o, score: 0 })),
      conditional: false, dependsOn: null, dependsValue: null, tooltip: '' }, extra || {});
    s.questions.push(n); return n;
  };
  const when = (parent, value) => {
    if (!parent || !parent.options.some(o => o.text === value)) throw new Error(d.id + ': no answer "' + value + '"');
    return { conditional: true, dependsOn: parent.id, dependsValue: value };
  };
  const add = (s, x, parent) => q(s, x.type, x.text, x.options, Object.assign({ tooltip: x.tooltip || '' },
    x.when ? when(parent || s.questions.filter(y => y.text === x.when[0]).pop(), x.when[1]) : {}));

  const start = d.sections.findIndex(x => x.questions.some(y => (y.options || []).includes('Nu este aplicabil')) || /^1\./.test(x.title));
  const end = d.sections.findIndex(x => /^(Necesități identificate|Progresul|Măsuri)/.test(x.title));
  d.sections.forEach((x, i) => {
    const s = sec(x.title, i >= start && i < end ? PART : null);
    x.questions.forEach(y => add(s, y));
  });

  const alte = sec('Alte riscuri de vulnerabilitate');
  const da = q(alte, 'Da/Nu', 'Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?', ['Da', 'Nu']);
  /* Ticking a vulnerability adds it to the risks of the step the form is filled in, so its form appears. */
  const bif = q(alte, 'Alegere multipla', 'Bifați vulnerabilitatea corespunzătoare', d.alte, Object.assign(when(da, 'Da'), { effect: 'addRisk' }));
  bif.options.forEach(o => { o.risc = o.text in RISC ? RISC[o.text] : o.text; });

  const c = sec('Concluziile managerului de caz și ale membrilor EMD');
  const conf = q(c, 'Alegere unica', 'Managementul de caz a fost inițiat pentru vulnerabilitatea ”' + d.vuln + '” care s-a:', ['Confirmat', 'Infirmat']);
  d.conclusions.forEach(x => add(c, x, x.when && x.when[0] === '*' ? conf : null));
  q(c, 'Text deschis', 'Comentarii');
  q(c, 'Text deschis', d.opinion);
  return { id: d.id, name: d.name, domain: '', status: 'Activ',
    display: { stage: 'ComplexEvaluation', rule: { type: 'risk', any: d.risc } }, document: 'EC', sections };
}

module.exports = () => DOCS.map(form);

if (require.main === module) {
  const OUT = process.argv[2], src = fs.readFileSync(OUT, 'utf8'), mark = 'DB.formulareOrdin = ';
  const at = src.indexOf(mark) + mark.length;
  const all = JSON.parse(src.slice(at).replace(/;\s*$/, ''));
  const i = all.findIndex(t => t.document === 'EC');
  const rest = all.filter(t => t.document !== 'EC');
  rest.splice(i, 0, ...module.exports());
  fs.writeFileSync(OUT, src.slice(0, at) + JSON.stringify(rest, null, 1) + ';\n');
  rest.filter(t => t.document === 'EC').forEach(t => console.log(t.id, '| sections', t.sections.length, '| questions', t.sections.reduce((a, x) => a + x.questions.length, 0)));
}
