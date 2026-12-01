/* Integrare Form Builder ↔ Case Management — propunere Iterația 3.

   Modulul Form Builder (owa/domains/form-builder) există deja, independent: administrare
   de șabloane de chestionare cu secțiuni, întrebări scorate și praguri de risc, plus un
   randor generic (form-builder-form.component.ts) reutilizabil pentru orice șablon.
   Ce lipsește din cod, confirmat de comentariul `// TODO: replace with save mutation
   when API is available` din form-builder-renderer.page.ts, e punctul de aplicare la
   un context concret: niciun fișier din case-management/case-pis nu referențiază
   form-builder.

   Mecanismul de mai jos NU e un formular fix (ex. doar „risc violență”) — e o bibliotecă:
   orice șablon publicat cu modul „csm” poate fi aplicat oricărui caz, din orice etapă,
   iar un caz poate avea oricâte formulare completate, de tipuri diferite. Asta respectă
   Form Builder-ul descris în ToR (UC-CASE3-01, UC-CASE3-11) — creat pe secțiuni
   reutilizabile, fără formular hardcodat per proces. */

var FormBuilder = (function () {
  var el = UI.el;

  function nrSectiuni(t) { return t.content.sections.length; }
  function nrIntrebari(t) { return t.content.sections.reduce(function (s, sec) { return s + sec.questions.length; }, 0); }

  function badgeStatus(status) {
    var map = { 'Published': 'ok', 'Draft': 'warn', 'Archived': 'mute' };
    var den = { 'Published': 'Activ', 'Draft': 'Draft', 'Archived': 'Dezactivat' };
    return el('span.badge.badge--' + (map[status] || 'mute'), den[status] || status);
  }

  /* ---------- vizualizare generică, ancorată la un caz (Nivel 1 sau PIS) ---------- */
  /* opt = { titlu, etapaCurenta, denCaz, sugestie: {typeId, motiv} sau null } */
  function view(caz, opt, rerender) {
    if (!caz.formulareCompletate) caz.formulareCompletate = [];
    var box = el('div');

    if (opt.sugestie) {
      var tplSugerat = DB.formTemplates.filter(function (t) { return t.typeId === opt.sugestie.typeId && t.status === 'Published'; })[0];
      if (tplSugerat && !caz.formulareCompletate.some(function (f) { return f.templateId === tplSugerat.id; })) {
        box.appendChild(el('div.alert.alert--warn', [
          el('span.alert__ico', '💡'),
          el('div', [
            el('div', { html: '<b>Sugestie:</b> ' + opt.sugestie.motiv }),
            el('button.btn.btn--sm.mt-8', { onclick: function () { aplicaFormular(caz, tplSugerat, opt, rerender); } },
              'Aplică „' + tplSugerat.title.ro + '”')
          ])
        ]));
      }
    }

    box.appendChild(el('div.card', [
      el('div.card__head', [ el('div', [ el('h2', 'Bibliotecă Form Builder'),
        el('div.sub', 'Șabloane publicate, aplicabile acestui caz') ]) ]),
      el('div.card__body.card__body--flush', UI.tabel({
        coloane: [
          { key: 'titlu', den: 'Nume', render: function (t) { return el('div.cellstack', [ el('span', t.title.ro), el('small', t.description.ro) ]); } },
          { key: 'tip', den: 'Tip', render: function (t) {
              var id = t.typeId, den = Object.keys(DB.formTypeIds).filter(function (k) { return DB.formTypeIds[k] === id; })[0];
              return el('span.t-sm', (den && DEN_TIP[den]) || den || String(id)); } },
          { key: 'sectiuni', den: 'Secțiuni', align: 'right', render: function (t) { return String(nrSectiuni(t)); } },
          { key: 'intrebari', den: 'Întrebări', align: 'right', render: function (t) { return String(nrIntrebari(t)); } },
          { key: 'status', den: 'Status', render: function (t) { return badgeStatus(t.status); } },
          { key: 'version', den: 'Versiune', render: function (t) { return 'v' + t.version; } },
          { key: 'act', den: '', render: function (t) {
              if (t.status !== 'Published') return el('span.t-mute.t-sm', 'indisponibil (draft)');
              return el('button.btn.btn--sm', { onclick: function () { aplicaFormular(caz, t, opt, rerender); } }, 'Aplică formular'); } }
        ],
        randuri: DB.formTemplates,
        gol: 'Niciun șablon disponibil.'
      }))
    ]));

    box.appendChild(el('div.card', [
      el('div.card__head', [ el('div', [ el('h2', 'Formulare completate pe acest caz'),
        el('div.sub', UI.nr(caz.formulareCompletate.length, 'formular completat', 'formulare completate')) ]) ]),
      caz.formulareCompletate.length
        ? UI.tabel({
            coloane: [
              { key: 'titlu', den: 'Formular' },
              { key: 'etapa', den: 'Etapă la completare' },
              { key: 'scor', den: 'Scor', align: 'right', render: function (f) { return el('span.t-mono', f.scor + ' pct'); } },
              { key: 'nivel', den: 'Nivel', render: function (f) { return el('span.badge.badge--' + f.culoare, f.nivel); } },
              { key: 'data', den: 'Data', render: function (f) { return el('span.t-mono', UI.dataOra(f.data)); } },
              { key: 'autor', den: 'Autor', render: function (f) { return (DB.user(f.autor) || {}).nume || '—'; } },
              { key: 'act', den: '', render: function (f) {
                  return el('button.btn.btn--sm', { onclick: function () { vezRaspunsuri(f); } }, 'Vezi răspunsurile'); } }
            ],
            randuri: caz.formulareCompletate.slice().reverse()
          })
        : el('div.card__body', el('div.empty', 'Niciun formular completat încă pentru acest caz.'))
    ]));

    return box;
  }

  /* ---------- randare dinamică + completare — echivalentul mock al owa-form-builder-form ---------- */
  function aplicaFormular(caz, template, opt, rerender) {
    var raspunsuri = {};
    var m;

    function toateCompletate() {
      return template.content.sections.every(function (sec) {
        return sec.questions.every(function (q) { return !q.required || (raspunsuri[q.key] !== undefined && raspunsuri[q.key] !== ''); });
      });
    }

    function finalizeaza() {
      var rez = DB.calculScorFormular(template, raspunsuri);
      caz.formulareCompletate.push({
        templateId: template.id, titlu: template.title.ro, etapa: opt.etapaCurenta,
        raspunsuri: raspunsuri, scor: rez.scor, nivel: rez.eticheta, culoare: rez.culoare,
        data: UI.acum(), autor: App.rol().utilizator, version: template.version
      });
      if (opt.logIstoric) opt.logIstoric(caz, template.title.ro + ' completat — scor ' + rez.scor + ' (' + rez.eticheta + ')');
      m.close();
      UI.toast('Formular finalizat', template.title.ro + ' · nivel ' + rez.eticheta + '.', rez.culoare === 'err' ? 'err' : 'ok');
      rerender();
    }

    /* actualizează doar starea butonului „Finalizează" — fără să reconstruiască DOM-ul,
       ca să nu piardă focusul din câmpurile de text în timpul tastării */
    function actualizeazaButon() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Finalizează', tip: 'primary', disabled: !toateCompletate(), onclick: finalizeaza }
      ]);
    }

    function randIntrebare(q) {
      if (q.kind === 'text') {
        return UI.field({ label: q.text.ro, tip: 'textarea', rows: 2, obligatoriu: q.required, wide: true,
          value: raspunsuri[q.key],
          oninput: function (e) { raspunsuri[q.key] = e.target.value; actualizeazaButon(); } });
      }
      if (q.kind === 'date') {
        return UI.field({ label: q.text.ro, tip: 'date', obligatoriu: q.required, value: raspunsuri[q.key],
          onchange: function (e) { raspunsuri[q.key] = e.target.value; actualizeazaButon(); } });
      }
      if (q.kind === 'multi-choice') {
        var alese = raspunsuri[q.key] || [];
        return el('div.field', [
          el('label', [ q.text.ro, q.required ? el('span.req', '*') : null ]),
          el('div.vstack', q.options.map(function (o) {
            return el('label.check', [
              el('input', { type: 'checkbox', checked: alese.indexOf(o.value) !== -1, onchange: function (e) {
                var arr = raspunsuri[q.key] || [];
                if (e.target.checked) arr.push(o.value); else arr = arr.filter(function (v) { return v !== o.value; });
                raspunsuri[q.key] = arr; redeseneaza();
              } }),
              el('span', o.text.ro)
            ]);
          }))
        ]);
      }
      /* confirmation / single-choice / dropdown — toate randate ca select, ca în restul machetei */
      return UI.field({ label: q.text.ro, tip: 'select', obligatoriu: q.required, value: raspunsuri[q.key],
        optiuni: q.options.map(function (o) { return { value: o.value, text: o.text.ro }; }),
        onchange: function (e) { raspunsuri[q.key] = e.target.value; redeseneaza(); } });
    }

    function corp() {
      /* multi-choice foloseste alt tip de calcul scor (suma tuturor selectate) — deja acoperit
         de calculScorFormular doar pentru valori scalare; pentru simplitate aici scorul ignoră
         intrebarile multi-choice daca exista (nu apar in sabloanele mock) */
      var rez = DB.calculScorFormular(template, raspunsuri);
      return el('div', [
        el('div.alert.alert--' + rez.culoare, [
          el('span.alert__ico', rez.culoare === 'err' ? '🚨' : (rez.culoare === 'warn' ? '⚠' : 'ℹ')),
          el('div', { html: '<b>Scor total: ' + rez.scor + ' pct</b> · Nivel de risc: ' + rez.eticheta +
            (DB.recomandareRisc[rez.prag.label] ? '<br>' + DB.recomandareRisc[rez.prag.label] : '') })
        ]),
        el('div', template.content.sections.map(function (sec) {
          return el('div.card.mt-12', [
            el('div.card__head', el('h2', sec.title.ro)),
            el('div.card__body', el('div.formgrid', sec.questions.map(randIntrebare)))
          ]);
        })),
        el('div.field__hint.mt-8', 'Răspunsurile sunt validate automat la trimitere.')
      ]);
    }

    /* reconstruire completă — folosită la select/confirmation/multi-choice, unde răspunsul
       poate schimba scorul afișat în banner */
    function redeseneaza() {
      var b = m.root.querySelector('.modal__body');
      var sus = b.scrollTop;
      UI.clear(b); b.appendChild(corp()); b.scrollTop = sus;
      actualizeazaButon();
    }

    m = UI.modal({
      titlu: template.title.ro, sub: template.description.ro + ' · v' + template.version, latime: 'lg', body: el('div')
    });
    redeseneaza();
  }

  function vezRaspunsuri(entry) {
    var template = DB.formTemplate(entry.templateId);
    var body = el('div', [
      el('div.alert.alert--' + entry.culoare, [ el('span.alert__ico', 'ℹ'),
        el('div', { html: '<b>Scor total: ' + entry.scor + ' pct</b> · Nivel: ' + entry.nivel }) ])
    ]);
    if (template) {
      template.content.sections.forEach(function (sec) {
        var card = el('div.card.mt-12', [ el('div.card__head', el('h2', sec.title.ro)),
          el('div.card__body', el('div.dl', sec.questions.map(function (q) {
            var v = entry.raspunsuri[q.key];
            var text = v;
            if (Array.isArray(v)) text = v.map(function (val) { var o = q.options.filter(function (x) { return x.value === val; })[0]; return o ? o.text.ro : val; }).join(', ');
            else { var opt = (q.options || []).filter(function (o) { return o.value === v; })[0]; if (opt) text = opt.text.ro; }
            return UI.dlItem(q.text.ro, text);
          }))) ]);
        body.appendChild(card);
      });
    }
    var m = UI.modal({ titlu: entry.titlu, sub: 'Completat la ' + UI.dataOra(entry.data), latime: 'lg', body: body,
      actiuni: [ { text: 'Închide', tip: 'primary', onclick: function () { m.close(); } } ] });
  }

  /* ---------- ecran: biblioteca generală de șabloane (referință, în afara unui caz) ---------- */
  /* Oglindește form-builder-list.page.ts + form-builder-data-table.component.ts din owa:
     titlu „Chestionare", buton „Template nou", căutare după nume, filtrele Modul și
     Status (owa-multi-select, mod filtru), tabel nex-table cu meniul „⋯" pe rând. */
  var stLista = { q: '', module: [], stari: [], pagina: 1, marimePagina: 10, meniu: null };

  /* denumirile din formBuilder/i18n/ro.json (designer.module, designer.typeId, designer.status) */
  var DEN_MODUL = {
    csm: 'Gestiunea cazurilor', evf: 'EVF', srsp: 'SRSP', registry: 'Registru', identity: 'Identitate',
    notification: 'Notificări', reporting: 'Rapoarte', 'service-access': 'Acces servicii',
    objectstorage: 'Stocare obiecte', datahub: 'DataHub', audit: 'Audit', mconnect: 'MConnect', 'ai-bot': 'Bot AI'
  };
  var DEN_TIP = {
    saracie: 'Sărăcie', dizabilitate: 'Dizabilitate', sanatateMentala: 'Sănătate mentală',
    varstnici: 'Vârstnici', protectiaCopilului: 'Protecția copilului', violentaDeGen: 'Violență de gen'
  };
  var DEN_STATUS = { 'Published': 'Activ', 'Draft': 'Draft', 'Archived': 'Dezactivat' };
  var DEN_KIND = {
    'confirmation': 'Da/Nu', 'single-choice': 'Alegere unică', 'multi-choice': 'Alegere multiplă',
    'text': 'Text deschis', 'slider': 'Cursor', 'date': 'Dată', 'number': 'Număr',
    'dropdown': 'Listă derulantă', 'repeater': 'Tabel repetabil'
  };
  var DEN_NIVEL = { 'scoring.low': 'Scăzut', 'scoring.medium': 'Mediu', 'scoring.high': 'Ridicat' };

  function denTip(t) {
    var cheie = Object.keys(DB.formTypeIds).filter(function (k) { return DB.formTypeIds[k] === t.typeId; })[0];
    return cheie ? (DEN_TIP[cheie] || cheie) : String(t.typeId);
  }

  /* owa-template-status: pastilă plină, fără bulină */
  function statusSablon(status) {
    var v = { 'Published': 'success', 'Draft': 'warning', 'Archived': 'muted' }[status] || 'muted';
    return el('span.es-badge.es-badge--' + v, DEN_STATUS[status] || status);
  }

  /* owa-template-version-badge: ascuns pe Draft */
  function versiuneSablon(t) {
    if (t.status === 'Draft' || !(t.version > 0)) return '';
    return el('span.es-badge.es-badge--muted.es-mono', 'v' + t.version);
  }

  function scorMaxim(t) {
    return t.content.sections.reduce(function (s, sec) {
      return s + sec.questions.reduce(function (s2, q) {
        var sc = (q.options || []).map(function (o) { return o.score || 0; });
        if (!sc.length) return s2;
        return s2 + (q.kind === 'multi-choice'
          ? sc.reduce(function (a, b) { return a + Math.max(0, b); }, 0)
          : Math.max.apply(null, sc));
      }, 0);
    }, 0);
  }

  function renderLista(root) {
    stLista.meniu = null;
    ES.inchideMeniuRand();
    deseneazaLista(root);
  }

  function deseneazaLista(root) {
    var st = stLista;
    var rr = function () { deseneazaLista(root); };
    ES.leaga(st, rr, '#/formulare');

    /* filtrare ca în form-builder-base-table: termenul caută în title.ro */
    var randuri = DB.formTemplates.filter(function (t) {
      if (st.q && t.title.ro.toLowerCase().indexOf(st.q.toLowerCase()) === -1) return false;
      if (st.module.length && st.module.indexOf(t.module) === -1) return false;
      if (st.stari.length && st.stari.indexOf(t.status) === -1) return false;
      return true;
    });

    ES.randeaza(root, function () {
      var pag = ES.pagineaza(randuri);
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      /* designerul de șabloane nu face parte din prototip */
      ecran.appendChild(el('div.es-head', [
        el('h1.es-h1', 'Chestionare'),
        el('div.es-head__act',
          el('button.es-btn', { type: 'button', onclick: function () {
            UI.toast('Template nou', 'Designerul de șabloane (Form Builder) nu este inclus în prototip.');
          } }, [ Icons.el('circlePlus'), 'Template nou' ]))
      ]));

      ecran.appendChild(el('div.es-filters', [
        ES.cautare('fb-cautare', 'q', 'Caută după nume'),
        ES.campSelector('Toate modulele', {
          cheie: 'module', filtru: true, titlu: 'Toate modulele', max: 2, ales: st.module,
          optiuni: Object.keys(DEN_MODUL).map(function (m) { return { value: m, text: DEN_MODUL[m] }; }),
          schimba: function (v) { st.module = v; }
        }),
        ES.campSelector('Toate statusurile', {
          cheie: 'stari', filtru: true, titlu: 'Toate statusurile', max: 2, ales: st.stari,
          optiuni: [ 'Draft', 'Published', 'Archived' ].map(function (s) {
            return { value: s, text: DEN_STATUS[s], continut: function () { return statusSablon(s); } };
          }),
          schimba: function (v) { st.stari = v; }
        })
      ]));

      /* coloanele din columns.ts; Secțiuni/Întrebări rămân din prototip (chei în list.table) */
      var coloane = [
        { den: 'Nume' },
        { den: 'Modul' },
        { den: 'Tip' },
        { den: 'Secțiuni', w: 96, c: true },
        { den: 'Întrebări', w: 96, c: true },
        { den: 'Status', w: 128 },
        { den: 'Versiune', w: 80, c: true },
        { den: 'Ultima modificare', w: 128 },
        { den: '', w: 80 }
      ];

      var corp = !pag.vizibile.length
        ? [ el('tr', { style: 'height:' + st.marimePagina * 42 + 'px' },
            el('td.es-table__empty', { colspan: coloane.length }, 'Nu sunt date')) ]
        : pag.vizibile.map(function (t) {
            return el('tr', [
              el('td', el('span.es-cell', { title: t.description.ro }, t.title.ro)),
              el('td', DEN_MODUL[t.module] || t.module),
              el('td', denTip(t)),
              el('td.es-td--c', String(nrSectiuni(t))),
              el('td.es-td--c', String(nrIntrebari(t))),
              el('td', statusSablon(t.status)),
              el('td.es-td--c', versiuneSablon(t)),
              el('td', UI.dataRo(t.updatedAt)),
              /* form-builder-row-actions: Vizualizare; Editare doar dacă nu e arhivat */
              el('td', ES.butonRand(t.id, 'Acțiuni pentru ' + t.title.ro, function () {
                var art = [ { ico: 'eye', text: 'Vizualizare', onclick: function () { previzualizare(t); } } ];
                if (t.status !== 'Archived') {
                  art.push({ ico: 'pencil', text: 'Editare', onclick: function () {
                    UI.toast('Editare', 'Designerul de șabloane (Form Builder) nu este inclus în prototip.');
                  } });
                }
                return art;
              }))
            ]);
          });

      ecran.appendChild(el('div.es-table-wrap', el('table.es-table', [
        el('thead', el('tr', coloane.map(function (k) {
          return el('th' + (k.c ? '.es-td--c' : ''), { style: k.w ? 'width:' + k.w + 'px' : null }, k.den);
        }))),
        el('tbody', corp)
      ])));
      ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini));
    });
  }

  /* Previzualizare read-only (echivalentul rutei form-builder/:id): secțiuni,
     întrebări cu scorurile opțiunilor și pragurile de risc. */
  function previzualizare(t) {
    var body = el('div', [
      el('p.mt-0', [
        'Secțiuni: ' + nrSectiuni(t) + ' · Întrebări: ' + nrIntrebari(t) + ' · Scor maxim: ',
        el('span.t-mono', scorMaxim(t) + ' pct')
      ])
    ]);
    t.content.sections.forEach(function (sec) {
      body.appendChild(el('div.card.mt-12', [
        el('div.card__head', el('h2', sec.title.ro)),
        el('div.card__body', el('div.vstack', sec.questions.map(function (q) {
          return el('div', [
            el('div', [ el('b', q.text.ro + (q.required ? ' *' : '')), ' ',
              el('span.es-badge', DEN_KIND[q.kind] || q.kind) ]),
            (q.options && q.options.length) ? el('div.t-mute', q.options.map(function (o) {
              return o.text.ro + (typeof o.score === 'number' ? ' (' + o.score + ' pct)' : '');
            }).join(' · ')) : null
          ]);
        })))
      ]));
    });
    var praguri = (t.content.scoringRanges || []);
    if (praguri.length) {
      body.appendChild(el('div.card.mt-12', [
        el('div.card__head', el('h2', 'Scorare')),
        el('div.card__body', el('div.dl', praguri.map(function (p) {
          return UI.dlItem(DEN_NIVEL[p.label] || p.label, p.min + '–' + (p.max >= 99 ? '∞' : p.max) + ' pct');
        })))
      ]));
    }
    var m = UI.modal({ titlu: t.title.ro, sub: t.description.ro + (t.status === 'Draft' ? '' : ' · v' + t.version),
      latime: 'lg', body: body,
      actiuni: [ { text: 'Închide', tip: 'primary', onclick: function () { m.close(); } } ] });
  }

  return { view: view, renderLista: renderLista, aplicaFormular: aplicaFormular };
})();
