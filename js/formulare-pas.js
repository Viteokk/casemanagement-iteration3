/* Secțiunea „Formulare” dintr-un pas al cazului.

   Formularele sunt șabloane construite ca în esocial-formbuilder (DB.formulareOrdin):
   secțiuni cu întrebări de tipurile constructorului (Da/Nu, Alegere unica, Alegere
   multipla, Text deschis, Numeric, Data, Scala), cu tooltip, obligatoriu și afișare
   condiționată (dependsOn / dependsValue). Se completează cu randarea constructorului.

   Fiecare șablon spune în ce pas apare (display.stage) și când (display.rule): un risc
   de vulnerabilitate selectat, o măsură din PIA sau mereu. Secțiunea apare doar dacă
   pasul are cel puțin un formular aplicabil. Răspunsurile stau pe caz, în
   c.formulare[idȘablon], și rămân acolo și când regula nu mai e îndeplinită. */

var FormularePas = (function () {
  var el = UI.el;
  var deschis = {};

  /* ------------------------------------------------------------ reguli de afișare */
  function riscuriPas(c, pas) {
    if (pas === 'InitialEvaluation') return ((c.evalInit || {}).risks || []).slice();
    if (pas === 'ComplexEvaluation') {
      return ((c.evalComplexa || {}).risks || [])
        .filter(function (r) { return r.confirmed !== false; })
        .map(function (r) { return r.den; });
    }
    return [];
  }

  function masuriCaz(c) {
    var lista = [];
    [c.pia, c.monitorizare].forEach(function (o) {
      ((o || {}).risks || []).forEach(function (r) {
        (r.interventionMeasures || []).forEach(function (m) { lista.push({ risc: r.den, masura: m }); });
      });
    });
    return lista;
  }

  function regulaIndeplinita(c, t) {
    var r = t.display.rule;
    if (r.type === 'always') return true;
    if (r.type === 'risk') {
      var riscuri = riscuriPas(c, t.display.stage);
      return r.any.some(function (x) { return riscuri.indexOf(x) !== -1; });
    }
    if (r.type === 'measure') {
      return masuriCaz(c).some(function (x) { return r.any.indexOf(x.masura.type) !== -1; });
    }
    return false;
  }

  function aplicabile(c, pas) {
    return (DB.formulareOrdin || []).filter(function (t) {
      return t.display.stage === pas && regulaIndeplinita(c, t);
    });
  }

  /* Cheia folosită de pași ca să știe dacă o schimbare (ex. riscurile) modifică lista. */
  function cheie(c, pas) { return aplicabile(c, pas).map(function (t) { return t.id; }).join('|'); }

  /* ------------------------------------------------------------ răspunsuri */
  function raspunsuri(c, t) {
    c.formulare = c.formulare || {};
    var d = c.formulare[t.id] || (c.formulare[t.id] = { raspunsuri: {} });
    return d.raspunsuri;
  }

  function areRaspunsuri(c, t) {
    var R = ((c.formulare || {})[t.id] || {}).raspunsuri || {};
    return Object.keys(R).some(function (k) {
      return Array.isArray(R[k]) ? R[k].length > 0 : R[k] !== undefined && R[k] !== '';
    });
  }

  function intrebari(t) {
    return t.sections.reduce(function (a, s) { return a.concat(s.questions); }, []);
  }

  /* Afișare condiționată a constructorului: răspunsul la întrebarea dependsOn = dependsValue. */
  function vizibila(q, R) { return !q.conditional || !q.dependsOn || R[q.dependsOn] === q.dependsValue; }

  /* ------------------------------------------------------------ secțiunea din pas */
  function sectiune(c, pas, rr) {
    var lista = aplicabile(c, pas);
    if (!lista.length) return null;
    return el('div.card', [
      el('div.card__head', el('h2', 'Formulare')),
      el('div.card__body', lista.map(function (t) { return rand(c, t, rr); }))
    ]);
  }

  function rrLoc(rr) {
    var y = window.scrollY;
    rr();
    requestAnimationFrame(function () { window.scrollTo(0, y); });
  }

  function rand(c, t, rr) {
    var id = c.id + ':' + t.id;
    var esteDeschis = !!deschis[id];
    var are = areRaspunsuri(c, t);
    var R = raspunsuri(c, t);
    var statut = t.statusQuestion ? R[t.statusQuestion] : null;

    function comuta() { deschis[id] = !esteDeschis; rrLoc(rr); }

    var antet = el('div.card__head.riscform', { style: 'cursor:pointer;', onclick: comuta }, [
      el('div.hstack', [
        el('span.t-mute.chevpliere', Icons.el(esteDeschis ? 'chevronDown' : 'chevronRight')),
        el('h4.panelmembru__t', t.name),
        statut ? el('span.badge.badge--mute', statut) : null
      ]),
      !esteDeschis && !are
        ? el('button.btn.btn--sm.btn--primary', { type: 'button',
            onclick: function (e) { e.stopPropagation(); comuta(); } }, 'Completează formularul')
        : null
    ]);
    if (!esteDeschis) return el('div.card.mt-12.panelmembru', { 'data-formular': t.id }, [ antet ]);

    return el('div.card.mt-12.panelmembru.is-open', { 'data-formular': t.id }, [
      antet,
      el('div.card__body', randor(c, t, R, function () { rrLoc(rr); }))
    ]);
  }

  /* ------------------------------------------------------------ randorul constructorului */
  /* Ca pe prod: fiecare secțiune e un card cu antet (bulină + titlu), întrebările au
     eticheta, „*” la obligatorii și „?” cu sugestia; în dreapta, panoul cu scorul total
     și scorul pe secțiuni. */
  function randor(c, t, R, rr) {
    var form = el('div.fbr__form', [ identificare(c, t) ]);
    t.sections.forEach(function (s) {
      form.appendChild(el('div.fbr__section', [
        el('div.fbr__sectionhead', [ el('span.fbr__dot'), el('h3', s.title) ]),
        el('div.fbr__sectionbody', s.questions.map(function (q) {
          if (!vizibila(q, R)) return null;
          return intrebare(c, q, R, rr);
        }))
      ]));
    });
    form.appendChild(el('div.formactions', [
      el('button.btn.btn--primary', { type: 'button', onclick: function () { finalizeaza(t, R, form); } }, 'Finalizează')
    ]));
    return el('div.fbr', [ form, panouScor(t, R) ]);
  }

  function scor(q, R) {
    var v = R[q.id];
    return (q.options || []).reduce(function (a, o) {
      var ales = Array.isArray(v) ? v.indexOf(o.text) !== -1 : v === o.text;
      return a + (ales ? (o.score || 0) : 0);
    }, 0);
  }
  function scorMax(q) {
    if (!q.options || !q.options.length) return 0;
    var sc = q.options.map(function (o) { return o.score || 0; });
    return q.type === 'Alegere multipla' ? sc.reduce(function (a, b) { return a + b; }, 0) : Math.max.apply(null, sc);
  }

  function panouScor(t, R) {
    var total = 0, max = 0;
    var randuri = t.sections.map(function (s) {
      var sc = 0;
      s.questions.forEach(function (q) { sc += scor(q, R); max += scorMax(q); });
      total += sc;
      return el('div.fbr__scoreitem', [ el('span', s.title), el('span', String(sc)) ]);
    });
    return el('div.fbr__panel', [
      el('div.fbr__scorehead', [
        el('div.fbr__scorelabel', 'Scor total'),
        el('div', [ el('span.fbr__scoretotal', String(total)), el('span.fbr__scoremax', ' / ' + max) ]),
        el('div.fbr__scorebar', el('div', { style: 'width:' + (max ? Math.round(total / max * 100) : 0) + '%' }))
      ]),
      el('div.fbr__scorebody', [
        el('div', randuri),
        el('div.fbr__note', 'Răspunsurile sunt validate automat la trimitere.')
      ])
    ]);
  }

  function finalizeaza(t, R, form) {
    var prima = null;
    t.sections.forEach(function (s) {
      s.questions.forEach(function (q) {
        var nod = form.querySelector('[data-qid="' + q.id + '"]');
        if (!nod) return;
        var gol = Array.isArray(R[q.id]) ? !R[q.id].length : !R[q.id];
        nod.classList.toggle('is-err', !!q.required && gol);
        if (q.required && gol && !prima) prima = nod;
      });
    });
    if (prima) {
      prima.scrollIntoView({ behavior: 'smooth', block: 'center' });
      UI.toast('Completați toate câmpurile obligatorii (*)', null, 'warn');
      return;
    }
    UI.toast('Formular finalizat', t.name, 'ok');
  }

  /* Datele de identificare vin din caz și nu se editează în formular. */
  function identificare(c, t) {
    var m = DB.user ? DB.user(c.manager) : null;
    var perechi = [
      [ 'Caz nr.', c.id ], [ 'Beneficiar', c.beneficiar ], [ 'IDNP', c.idnp ],
      [ 'Manager de caz', m ? m.nume : '—' ]
    ];
    if (t.document) perechi.push([ 'Nr. document', c.id + '_' + t.document ]);
    return el('div.benegrid.fbr__id', perechi.map(function (p) {
      return el('div.benegrid__item', [ el('span.benegrid__k', p[0]), el('span.benegrid__v', p[1] || '—') ]);
    }));
  }

  function intrebare(c, q, R, rr) {
    if (q.prefill && R[q.id] === undefined) R[q.id] = prefill(c, q.prefill);
    return el('div.field.fbr__q', { 'data-qid': q.id }, [
      el('label.fbr__label', [
        el('span', q.text),
        q.required ? el('span.fbr__req', '*') : null,
        q.tooltip ? el('span.fbr__help', { tabindex: 0, 'aria-label': q.tooltip }, [ '?', el('span.fbr__tip', q.tooltip) ]) : null
      ]),
      control(c, q, R, rr)
    ]);
  }

  function control(c, q, R, rr) {
    if (q.type === 'Da/Nu' || q.type === 'Alegere unica') {
      return el('select.fbr__select', {
        'aria-label': q.text,
        onchange: function (e) { R[q.id] = e.target.value; rr(); }
      }, [ el('option', { value: '' }, '') ].concat(q.options.map(function (o) {
        return el('option', { value: o.text, selected: R[q.id] === o.text }, o.text);
      })));
    }
    if (q.type === 'Alegere multipla') {
      var alese = R[q.id] || (R[q.id] = []);
      return el('div.fbr__checks', q.options.map(function (o) {
        return el('label.check', [
          el('input', { type: 'checkbox', checked: alese.indexOf(o.text) !== -1, onchange: function () {
            var i = alese.indexOf(o.text);
            if (i === -1) alese.push(o.text); else alese.splice(i, 1);
            if (q.effect === 'addRisk' && i === -1 && o.risc) adaugaRisc(c, o.risc);
            rr();
          } }),
          el('span', o.text)
        ]);
      }));
    }
    if (q.type === 'Text deschis') {
      return el('textarea.fbr__textarea', { 'aria-label': q.text, value: R[q.id] || '',
        oninput: function (e) { R[q.id] = e.target.value; } });
    }
    return el('input.fbr__input', { 'aria-label': q.text, type: q.type === 'Numeric' ? 'number' : 'date',
      value: R[q.id] || '', oninput: function (e) { R[q.id] = e.target.value; } });
  }

  /* Un risc bifat ca „identificat” într-o evaluare complexă intră în lista
     vulnerabilităților evaluării complexe, deci îi apare formularul. */
  function adaugaRisc(c, den) {
    var ev = c.evalComplexa || (c.evalComplexa = { risks: [], emd: [] });
    ev.risks = ev.risks || [];
    if (ev.risks.some(function (r) { return r.den === den; })) return;
    ev.risks.push({ den: den, confirmed: true, interventionMeasures: [] });
    UI.toast('Vulnerabilitate adăugată', den, 'ok');
  }

  function prefill(c, sursa) {
    var ref = masuriCaz(c).filter(function (x) { return x.masura.type === 'Referire la alte servicii'; })[0];
    if (!ref) return '';
    if (sursa === 'masuraReferire') return ref.masura.locationName || '';
    if (sursa === 'riscReferire') return ref.risc || '';
    return '';
  }

  return { sectiune: sectiune, cheie: cheie, aplicabile: aplicabile };
})();
