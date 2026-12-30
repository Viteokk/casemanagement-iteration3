/* Formularele dintr-un pas al cazului.

   Formularele sunt șabloane construite ca în esocial-formbuilder (DB.formulareOrdin):
   secțiuni cu întrebări de tipurile constructorului (Da/Nu, Alegere unica, Alegere
   multipla, Text deschis, Numeric, Data, Scala), cu tooltip, obligatoriu și afișare
   condiționată (dependsOn / dependsValue). Se completează cu randarea constructorului.

   Fiecare șablon spune în ce pas apare (display.stage) și când (display.rule): un risc
   de vulnerabilitate selectat, o măsură din PIA sau mereu. Formularul unui risc stă sub
   riscul lui; cel care nu ține de un risc (ex. Anexa 15) stă singur în pas. Răspunsurile
   stau pe caz, în c.formulare[idȘablon], și rămân acolo și când regula nu mai e îndeplinită.

   Un risc nou adăugat la Monitorizare (r.nou) aduce în pas formularul de Evaluare
   complexă al riscului, cu răspunsurile lui proprii (c.formulare[idȘablon@pas]), și
   scoate din pas formularul „Monitorizare și revizuire PIA” (Anexa 15).

   La fiecare monitorizare, dacă printre vulnerabilitățile cazului e „Violență în familie”
   sau „Victima infracțiunilor”, apare și formularul de evaluare a riscului. */

var FormularePas = (function () {
  var el = UI.el;
  var deschis = {};

  /* ------------------------------------------------------------ reguli de afișare */
  /* doarNoi: la monitorizare, doar riscurile adăugate în ea (pentru formularele de
     evaluare complexă); altfel toate vulnerabilitățile monitorizării. */
  function riscuriPas(c, pas, doarNoi) {
    if (pas === 'InitialEvaluation') return ((c.evalInit || {}).risks || []).slice();
    if (pas === 'ComplexEvaluation') {
      return ((c.evalComplexa || {}).risks || [])
        .filter(function (r) { return r.confirmed !== false; })
        .map(function (r) { return r.den; });
    }
    var o = pas === 'PiaExecution' ? c.monitorizare : null;
    return ((o || {}).risks || []).filter(function (r) { return !doarNoi || r.nou; })
      .map(function (r) { return r.den; });
  }

  var PASI_RISC_NOU = ['PiaExecution'];

  function masuriCaz(c) {
    var lista = [];
    [c.pia, c.monitorizare].forEach(function (o) {
      ((o || {}).risks || []).forEach(function (r) {
        (r.interventionMeasures || []).forEach(function (m) { lista.push({ risc: r.den, masura: m }); });
      });
    });
    return lista;
  }

  function regulaIndeplinita(c, t, pas) {
    var r = t.display.rule;
    if (r.type === 'always') return true;
    if (r.type === 'risk') {
      var riscuri = pas ? riscuriPas(c, pas, true) : riscuriPas(c, t.display.stage);
      return r.any.some(function (x) { return riscuri.indexOf(x) !== -1; });
    }
    if (r.type === 'measure') {
      return masuriCaz(c).some(function (x) { return r.any.indexOf(x.masura.type) !== -1; });
    }
    return false;
  }

  function aplicabile(c, pas) {
    var toate = DB.formulareOrdin || [];
    var proprii = toate.filter(function (t) {
      return t.display.stage === pas && regulaIndeplinita(c, t);
    });
    if (PASI_RISC_NOU.indexOf(pas) === -1) return proprii;
    var riscNou = toate.filter(function (t) {
      return t.display.stage === 'ComplexEvaluation' && t.display.rule.type === 'risk' && regulaIndeplinita(c, t, pas);
    }).map(function (t) { return Object.assign({}, t, { pas: pas, cheieRasp: t.id + '@' + pas }); });
    /* Cu un risc nou adăugat, formularul „Monitorizare și revizuire PIA” (Anexa 15) nu mai
       apare; evaluarea riscului (VF, victima infracțiunii) rămâne la fiecare monitorizare. */
    if (riscNou.length) proprii = proprii.filter(function (t) { return t.display.rule.type === 'risk'; });
    return proprii.concat(riscNou);
  }

  /* Cheia folosită de pași ca să știe dacă o schimbare (ex. riscurile) modifică lista. */
  function cheie(c, pas) { return aplicabile(c, pas).map(cheieRasp).join('|'); }
  function cheieRasp(t) { return t.cheieRasp || t.id; }

  /* ------------------------------------------------------------ răspunsuri */
  function raspunsuri(c, t) {
    c.formulare = c.formulare || {};
    var d = c.formulare[cheieRasp(t)] || (c.formulare[cheieRasp(t)] = { raspunsuri: {} });
    return d.raspunsuri;
  }

  function areRaspunsuri(c, t) {
    var R = ((c.formulare || {})[cheieRasp(t)] || {}).raspunsuri || {};
    return Object.keys(R).some(function (k) {
      return Array.isArray(R[k]) ? R[k].length > 0 : R[k] !== undefined && R[k] !== '';
    });
  }

  function intrebari(t) {
    return t.sections.reduce(function (a, s) { return a.concat(s.questions); }, []);
  }

  /* Afișare condiționată a constructorului: răspunsul la întrebarea dependsOn = dependsValue
     (la alegerea multiplă: opțiunea dependsValue e bifată), iar acea întrebare se vede și ea. */
  function vizibila(t, q, R) {
    if (!q.conditional || !q.dependsOn) return true;
    var r = R[q.dependsOn], p = intrebari(t).filter(function (x) { return x.id === q.dependsOn; })[0];
    if (p && !vizibila(t, p, R)) return false;
    return Array.isArray(r) ? r.indexOf(q.dependsValue) !== -1 : r === q.dependsValue;
  }

  /* Sub-alegerile multiple condiționate de o opțiune a unei alegeri multiple se arată sub
     opțiunea bifată (ex. „Victima violului” → Situație 1/2). Celelalte întrebări condiționate
     rămân la locul lor în secțiune, cu eticheta lor. */
  function subIntrebari(t, q, optiune) {
    return intrebari(t).filter(function (x) {
      return x.conditional && x.dependsOn === q.id && x.dependsValue === optiune && x.type === 'Alegere multipla';
    });
  }
  function subOptiune(t, q) {
    if (!q.conditional || !q.dependsOn || q.type !== 'Alegere multipla') return false;
    var p = intrebari(t).filter(function (x) { return x.id === q.dependsOn; })[0];
    return !!p && p.type === 'Alegere multipla';
  }

  /* ------------------------------------------------------------ formularele din pas */
  /* Riscul sub care stă formularul: primul din pas care îl cere. Un șablon comun mai multor
     riscuri (ex. copil în situație defavorizată / de risc) apare o singură dată. */
  function riscFormular(c, t, pas) {
    if (t.display.rule.type !== 'risk') return null;
    return riscuriPas(c, pas, !!t.pas).filter(function (den) {
      return t.display.rule.any.indexOf(den) !== -1;
    })[0] || null;
  }

  function randuri(c, lista, rr) {
    if (!lista.length) return null;
    return el('div.formrisc', lista.map(function (t) { return rand(c, t, rr); }));
  }

  /* Formularele unui risc, afișate sub el. */
  function subRisc(c, pas, den, rr) {
    return randuri(c, aplicabile(c, pas).filter(function (t) { return riscFormular(c, t, pas) === den; }), rr);
  }

  /* Formularele pasului care nu țin de un risc. */
  function faraRisc(c, pas, rr) {
    return randuri(c, aplicabile(c, pas).filter(function (t) { return !riscFormular(c, t, pas); }), rr);
  }

  function rrLoc(rr) {
    var y = window.scrollY;
    rr();
    requestAnimationFrame(function () { window.scrollTo(0, y); });
  }

  function rand(c, t, rr) {
    var id = c.id + ':' + cheieRasp(t);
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
        ? el('button.btn.btn--sm', { type: 'button', 'aria-label': 'Completează ' + t.name,
            onclick: function (e) { e.stopPropagation(); comuta(); } }, [ Icons.el('pencil'), 'Completează' ])
        : null
    ]);
    if (!esteDeschis) return el('div.card.mt-12.panelmembru', { 'data-formular': t.id }, [ antet ]);

    return el('div.card.mt-12.panelmembru.is-open', { 'data-formular': t.id }, [
      antet,
      el('div.card__body', randor(c, t, R, function () { rrLoc(rr); }))
    ]);
  }

  /* ------------------------------------------------------------ randorul constructorului */
  /* Un formular poate avea părți (section.part): o parte cu o singură secțiune
     îi dă titlul; una cu mai multe le grupează sub titlul ei (parte). */
  function parti(t) {
    var nr = {};
    t.sections.forEach(function (s) { if (s.part) nr[s.part] = (nr[s.part] || 0) + 1; });
    return t.sections.map(function (s) {
      return { parte: s.part && nr[s.part] > 1 ? s.part : null, titlu: s.part && nr[s.part] === 1 ? s.part : s.title,
               questions: s.questions };
    });
  }

  /* Ca pe prod: fiecare secțiune e un card cu antet (bulină + titlu), întrebările au
     eticheta, „*” la obligatorii și „?” cu sugestia. Fără panou de scor. */
  function randor(c, t, R, rr) {
    var form = el('div.fbr__form');
    var parteaCurenta = null;
    parti(t).forEach(function (s) {
      if (s.parte && s.parte !== parteaCurenta) form.appendChild(el('h3.fbr__part', s.parte));
      parteaCurenta = s.parte;
      form.appendChild(el('div.fbr__section', [
        el('div.fbr__sectionhead', [ el('span.fbr__dot'), el('h3', s.titlu) ]),
        el('div.fbr__sectionbody', s.questions.map(function (q) {
          if (!vizibila(t, q, R) || subOptiune(t, q)) return null;
          return intrebare(c, t, q, R, rr);
        }))
      ]));
    });
    /* Un singur buton: „Salvează” păstrează răspunsurile pe caz, fără verificarea obligatorii. */
    form.appendChild(el('div.formactions', [
      el('button.btn.btn--primary', { type: 'button', onclick: function () { UI.toast('Formular salvat', t.name, 'ok'); } }, 'Salvează')
    ]));
    return el('div.fbr', [ form ]);
  }

  function intrebare(c, t, q, R, rr) {
    return el('div.field.fbr__q', { 'data-qid': q.id }, [
      el('label.fbr__label', [
        el('span', q.text),
        q.required ? el('span.fbr__req', '*') : null,
        q.tooltip ? el('span.fbr__help', { tabindex: 0, 'aria-label': q.tooltip }, [ '?', el('span.fbr__tip', q.tooltip) ]) : null
      ]),
      control(c, t, q, R, rr)
    ]);
  }

  function control(c, t, q, R, rr) {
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
        var bifat = alese.indexOf(o.text) !== -1;
        var sub = bifat ? subIntrebari(t, q, o.text) : [];
        var eticheta = el('label.check', [
          el('input', { type: 'checkbox', checked: alese.indexOf(o.text) !== -1, onchange: function () {
            var i = alese.indexOf(o.text);
            if (i === -1) alese.push(o.text); else alese.splice(i, 1);
            if (q.effect === 'addRisk' && i === -1 && o.risc) adaugaRisc(c, o.risc, t.pas || t.display.stage);
            rr();
          } }),
          el('span', o.text)
        ]);
        if (!sub.length) return eticheta;
        return el('div', [ eticheta, el('div.fbr__sub', sub.map(function (x) {
          var n = control(c, t, x, R, rr);
          n.setAttribute('data-qid', x.id);
          return n;
        })) ]);
      }));
    }
    if (q.type === 'Text deschis') {
      return el('textarea.fbr__textarea', { 'aria-label': q.text, value: R[q.id] || '',
        oninput: function (e) { R[q.id] = e.target.value; } });
    }
    return el('input.fbr__input', { 'aria-label': q.text, type: q.type === 'Numeric' ? 'number' : 'date',
      value: R[q.id] || '', oninput: function (e) { R[q.id] = e.target.value; } });
  }

  /* Un risc bifat ca „identificat” intră în vulnerabilitățile pasului în care se
     completează formularul (evaluare complexă sau monitorizare), deci îi apare formularul. */
  function adaugaRisc(c, den, pas) {
    var o = pas === 'PiaExecution' ? (c.monitorizare || (c.monitorizare = { versiuni: [], risks: [] }))
      : (c.evalComplexa || (c.evalComplexa = { risks: [], emd: [] }));
    o.risks = o.risks || [];
    if (o.risks.some(function (r) { return r.den === den; })) return;
    o.risks.push(riscNou(den, pas));
    UI.toast('Vulnerabilitate adăugată', den, 'ok');
  }

  /* Riscul adăugat într-un pas. La monitorizare e „nou” (îi aduce formularul de evaluare
     complexă) și rămâne „în lucru” până se adaugă monitorizarea. */
  function riscNou(den, pas) {
    var r = { den: den, interventionMeasures: [] };
    if (pas === 'ComplexEvaluation') r.confirmed = true;
    if (PASI_RISC_NOU.indexOf(pas) !== -1) r.nou = true;
    if (pas === 'PiaExecution') r.inLucru = true;
    return r;
  }

  /* Formularele completate într-un pas, copiate pe versiune (ex. la „Adaugă” monitorizare). */
  function instantaneu(c, pas) {
    return aplicabile(c, pas).filter(function (t) { return areRaspunsuri(c, t); }).map(function (t) {
      return { id: t.id, raspunsuri: JSON.parse(JSON.stringify(raspunsuri(c, t))) };
    });
  }

  /* Întrebările cu răspuns ale unui formular salvat, în ordinea din șablon. */
  function raspunsuriCitire(f) {
    var t = (DB.formulareOrdin || []).filter(function (x) { return x.id === f.id; })[0];
    if (!t) return { name: f.id, randuri: [] };
    var R = f.raspunsuri || {};
    var randuri = intrebari(t).filter(function (q) {
      var v = R[q.id];
      return vizibila(t, q, R) && (Array.isArray(v) ? v.length > 0 : v !== undefined && v !== '');
    }).map(function (q) {
      var v = R[q.id];
      if (q.type === 'Data' && v) v = UI.dataRo(v);
      return { text: q.text, val: Array.isArray(v) ? v.join(', ') : String(v) };
    });
    return { name: t.name, randuri: randuri };
  }

  /* Formularele pasului, pentru raportul tipărit: toate întrebările vizibile, cu răspunsul
     lor; sub-alegerile unei opțiuni bifate stau după ea ({ inceput } = încă nealese). */
  function raport(c, pas) {
    return aplicabile(c, pas).map(function (t) {
      var R = ((c.formulare || {})[cheieRasp(t)] || {}).raspunsuri || {};
      return { name: t.name, sectiuni: parti(t).map(function (s) {
        return { titlu: s.titlu, intrebari: s.questions.filter(function (q) {
          return vizibila(t, q, R) && !subOptiune(t, q);
        }).map(function (q) {
          var v = R[q.id];
          return { text: q.text, lung: q.type === 'Text deschis', valoare: Array.isArray(v) ? v.map(function (x) {
            var subs = subIntrebari(t, q, x), alese = subs.reduce(function (a, y) { return a.concat(R[y.id] || []); }, []);
            return alese.length ? x + ': ' + alese.join(', ') : subs.length ? { inceput: x + ': ' } : x;
          }) : q.type === 'Data' && v ? UI.dataRo(v) : v };
        }) };
      }).filter(function (s) { return s.intrebari.length; }) };
    });
  }

  return { subRisc: subRisc, faraRisc: faraRisc, raport: raport, cheie: cheie, aplicabile: aplicabile, riscNou: riscNou,
           instantaneu: instantaneu, raspunsuriCitire: raspunsuriCitire, vizibila: vizibila };
})();
