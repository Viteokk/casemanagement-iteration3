/* Ecran: Caz PIS (Nivel 2), după codul de pe DEV (owa: domains/case-pis; reguli: owa.backend,
   Handlers/PiasDetails). Pașii referirii, rolurile și nomenclatoarele sunt în data-casepis.js. */

var ScreenCasePis = (function () {
  var el = UI.el;

  /* Starea listei. meniu = selectorul deschis ('stari', 'etape', 'servicii'...). */
  var stLista = {
    q: '', deLa: '', panaLa: '',
    stari: [], etape: [], servicii: [], atas: [], stas: [], manager: '', masuri: [],
    pagina: 1, marimePagina: 10,
    meniu: null
  };

  /* ================================================== listă
     Reproduce owa-case-pis-list: doar titlul, apoi owa-case-pis-data-table —
     căutare + interval de date pe primul rând, cinci selectoare pe al doilea,
     tabelul nex-table cu paginare și meniul „⋯" de pe rând. */

  /* Culoarea bulinei din owa-outline-badge, după hărțile din case-pis-status,
     case-pis-phase și case-pis-activity-status. Cheile sunt textele din ro.json. */
  var BULINA_STARE = {
    'Activ': 'warning', 'Închis planificat': 'success', 'Închis neplanificat': 'destructive',
    'Suspendat': 'destructive', 'În lista de așteptare': 'default', 'Neadmis': 'destructive'
  };
  var BULINA_ETAPA = {
    Referral: 'success', ServiceEvaluation: 'warning', PiasPreparation: 'destructive',
    PiasExecution: 'tertiary', Execution: 'muted'
  };
  var BULINA_MASURA = { 'Nou': 'default', 'Referit': 'tertiary', 'Admis': 'warning', 'În așteptare': 'muted', 'În lucru': 'warning',
    'Suspendat': 'warning', 'Realizat': 'success', 'Anulat': 'destructive', 'Neadmis': 'destructive' };

  /* piasListFilterStatuses */
  var STARI_PIS = ['Activ', 'Închis planificat', 'Închis neplanificat', 'Suspendat', 'În lista de așteptare', 'Neadmis'];
  /* InterventionMeasureStatuses — filtrul „Statut" */
  var STARI_MASURA = ['Referit', 'Admis', 'În așteptare', 'Realizat', 'Anulat', 'Neadmis', 'În lucru', 'Suspendat'];
  /* Stările în care cazul se poate edita (Start / InWaiting în columns.ts). */
  var STARI_EDITABILE = ['Activ', 'În lista de așteptare'];

  /* Statutul măsurii de intervenție din cazul general. */
  function statutMasura(c) { return c.masura || ''; }

  /* canEditCase din columns.ts: editare globală (Șef STAS, Șef Serviciu, Administrator)
     sau „doar ale mele" pentru managerul de caz în serviciu atribuit. */
  function poateEdita(c) {
    var r = App.rol();
    var global = ['sef_stas', 'sef_srv', 'admin'].indexOf(r.id) !== -1;
    var alMeu = r.id === 'mc_srv' && c.referire && c.referire.managerServiciu === r.utilizator;
    return (global || alMeu) && STARI_EDITABILE.indexOf(c.statutGeneral) !== -1;
  }

  function renderLista(root) {
    stLista.meniu = null;
    stDet.cazId = null;
    ES.inchideMeniuRand();
    deseneazaLista(root);
  }

  function deseneazaLista(root) {
    var s = stLista;
    var rr = function () { deseneazaLista(root); };
    ES.leaga(s, rr, '#/casepis');
    /* Filtrul de manager apare doar pentru Șef Serviciu (Roles.CaseManagementServiceBoss). */
    var cuManager = App.rol().id === 'sef_srv';

    var randuri = DB.cazuriPis.filter(function (c) {
      if (s.q) {
        var hay = (c.id + ' ' + c.beneficiar + ' ' + (c.idnp || '') + ' ' + c.caz).toLowerCase();
        if (hay.indexOf(s.q.toLowerCase()) === -1) return false;
      }
      if (s.deLa && c.dataCreare < s.deLa) return false;
      if (s.panaLa && c.dataCreare > s.panaLa) return false;
      if (s.stari.length && s.stari.indexOf(c.statutGeneral) === -1) return false;
      if (s.etape.length && s.etape.indexOf(c.etapa) === -1) return false;
      if (s.servicii.length && s.servicii.indexOf(c.serviciu) === -1) return false;
      /* ATAS și STAS împreună: cazurile oricăreia dintre organizațiile alese (de verificat). */
      var orgs = s.atas.concat(s.stas);
      if (orgs.length && orgs.indexOf(c.org) === -1) return false;
      if (cuManager && s.manager && (c.referire || {}).managerServiciu !== s.manager) return false;
      if (s.masuri.length && s.masuri.indexOf(statutMasura(c)) === -1) return false;
      return true;
    }).sort(function (a, b) { return a.dataCreare < b.dataCreare ? 1 : a.dataCreare > b.dataCreare ? -1 : 0; });

    /* Filtrul unui nivel de organizație (ATAS sau STAS): organizațiile acelui nivel. */
    function filtruOrg(nivel, cheie) {
      return ES.campSelector(nivel, {
        cheie: cheie, max: 2, cautare: true, ales: s[cheie],
        inactiv: cuManager && !!s.manager,
        optiuni: DB.organizatii.filter(function (o) { return o.nivel === nivel; })
          .map(function (o) { return { value: o.id, text: o.den }; }),
        schimba: function (v) { s[cheie] = v; }
      });
    }

    ES.randeaza(root, function () {
      var pag = ES.pagineaza(randuri);
      var azi = UI.acum().slice(0, 10);
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      ecran.appendChild(el('div.es-head', el('h1.es-h1', 'Caz PIS')));

      /* Primul rând: căutare și intervalul de date. */
      ecran.appendChild(el('div.es-filters', [
        ES.cautare('pis-cautare', 'q', 'Caută după Cod, IDNP/BP, Telefon, Email'),
        ES.campData('De la', 'deLa', { max: s.panaLa || azi }),
        ES.campData('Până la', 'panaLa', { min: s.deLa, max: azi })
      ]));

      /* Al doilea rând: ATAS, STAS, stări, etape, manager (rol), serviciu social, statutul măsurii.
         ATAS și STAS (UC-CASE3-27 AC2): câte un filtru, cu selecție multiplă; ASC nu e la Nivel 2.
         ATAS/STAS și Manager de caz în serviciu se exclud reciproc (UC-CASE3-10). */
      ecran.appendChild(el('div.es-filters.es-filters--2', [
        filtruOrg('ATAS', 'atas'),
        filtruOrg('STAS', 'stas'),
        ES.campSelector('Stări', {
          cheie: 'stari', max: 2, ales: s.stari,
          optiuni: STARI_PIS.map(function (x) {
            return { value: x, text: x, continut: function () { return ES.badgeContur(x, BULINA_STARE[x]); } };
          }),
          schimba: function (v) { s.stari = v; }
        }),
        ES.campSelector('Etape', {
          cheie: 'etape', max: 2, ales: s.etape,
          optiuni: DB.etapePis.map(function (e) {
            return { value: e.key, text: e.den, continut: function () { return ES.badgeContur(e.den, BULINA_ETAPA[e.key]); } };
          }),
          schimba: function (v) { s.etape = v; }
        }),
        cuManager ? ES.campSelector('Manager de caz în serviciu', {
          cheie: 'manager', unic: true, cautare: true, inactiv: s.atas.length + s.stas.length > 0,
          ales: s.manager ? [ s.manager ] : [],
          optiuni: DB.utilizatori.filter(function (u) { return u.rol === 'Manager de caz în serviciu'; })
            .map(function (u) { return { value: u.id, text: u.nume }; }),
          schimba: function (v) { s.manager = v[0] || ''; }
        }) : null,
        ES.campSelector('Serviciu Social', {
          cheie: 'servicii', max: 2, cautare: true, ales: s.servicii,
          optiuni: DB.servicii.map(function (x) { return { value: x.id, text: x.den }; }),
          schimba: function (v) { s.servicii = v; }
        }),
        ES.campSelector('Statut', {
          cheie: 'masuri', filtru: true, titlu: 'Statut', max: 2, ales: s.masuri,
          optiuni: STARI_MASURA.map(function (x) { return { value: x, text: x }; }),
          schimba: function (v) { s.masuri = v; }
        })
      ]));

      ecran.appendChild(tabelPis(pag.vizibile));
      ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini));
    });
  }

  /* nex-table cu coloanele și lățimile din case-pis-data-table/columns.ts. */
  function tabelPis(pagina) {
    var coloane = [
      { den: 'Cod', w: 160 },
      { den: 'Nume' },
      { den: 'IDNP/BP', w: 128 },
      { den: 'Manager de caz în serviciu', w: 224 },
      { den: 'Stare', w: 176 },
      { den: 'Statut', w: 160 },
      { den: 'Etapă', w: 224 },
      { den: 'Data inițierii', w: 128 },
      { den: '', w: 64 }
    ];

    var corp = !pagina.length
      ? [ el('tr', { style: 'height:' + stLista.marimePagina * 42 + 'px' },
          el('td.es-table__empty', { colspan: coloane.length }, 'Nu sunt date')) ]
      : pagina.map(function (c) {
          var u = DB.user((c.referire || {}).managerServiciu);
          var masura = statutMasura(c);
          /* Meniul de pe rând, ca în columns.ts: Editare pe cazul editabil, Vizualizare în rest. */
          var editare = poateEdita(c), legatura = '#/casepis/' + c.id + (editare ? '?mod=editare' : '');
          return el('tr', [
            el('td', el('a.es-cell.es-cell--link', { href: legatura }, c.id)),
            el('td', el('span.es-cell.es-cell--name', String(c.beneficiar || '').toUpperCase())),
            el('td', el('span.es-cell', c.idnp ? DB.idnpMascat(c.idnp) : '')),
            el('td', u ? u.nume : ''),
            el('td', ES.badgeContur(c.statutGeneral, BULINA_STARE[c.statutGeneral])),
            el('td', masura ? ES.badgeContur(masura, BULINA_MASURA[masura]) : ''),
            el('td', ES.badgeContur(DB.etapaPisDen(c.etapa), BULINA_ETAPA[c.etapa])),
            el('td', el('span.es-cell', UI.dataRo(c.dataCreare))),
            el('td', ES.butonRand(c.id, 'Acțiuni pentru ' + c.id, function () {
              return [ { ico: editare ? 'pencil' : 'eye', text: editare ? 'Editare' : 'Vizualizare',
                         href: legatura } ];
            }))
          ]);
        });

    return el('div.es-table-wrap', el('table.es-table', [
      el('thead', el('tr', coloane.map(function (k) {
        return el('th', { style: k.w ? 'width:' + k.w + 'px' : null }, k.den);
      }))),
      el('tbody', corp)
    ]));
  }

  /* ================================================== detaliu
     Reproduce owa/domains/case-pis de pe DEV: antet (case-pis-summary), taburi, datele
     etapelor, apoi etapa deschisă. Etapa curentă a unui caz Activ se deschide în editare
     pentru managerul de caz în serviciu al cazului; restul e doar de consultat. */
  var ACTIV = 'Activ', ASTEPTARE = 'În lista de așteptare';
  var stDet = {};
  function reseteaza(tab, editare) {
    stDet.tab = tab; stDet.editare = !!editare;
    stDet.d = null; stDet.erori = {}; stDet.revizie = false; stDet.meniu = false; stDet.data = null;
  }

  function copie(x) { return JSON.parse(JSON.stringify(x || {})); }
  function gol(v) { return !String(v === null || v === undefined ? '' : v).trim(); }
  function azi() { return UI.acum().slice(0, 10); }
  function numeUser(id) { return (DB.user(id) || {}).nume || ''; }
  function eu() { return App.rol().utilizator; }
  function general(c) { return DB.caz(c.caz) || {}; }
  function generalSuspendat(c) { return general(c).status === 'Suspendat'; }
  function esteManager(c) { return App.rol().id === 'mc_srv' && c.referire.managerServiciu === eu(); }
  /* Acțiunile pe serviciu: rolurile cu editare globală sau managerul cazului. */
  function poateActiona(c) { return ['sef_stas', 'sef_srv', 'admin'].indexOf(App.rol().id) !== -1 || esteManager(c); }
  function inEditare(c) {
    return stDet.editare && stDet.tab === c.etapa && c.etapa !== 'Referral' && c.statutGeneral === ACTIV &&
      !generalSuspendat(c) && esteManager(c);
  }
  function jurnal(c, titlu, campuri) {
    c.activitate.push({ tip: 'modificare', user: eu(), data: UI.acum(), titlu: titlu, campuri: campuri || [] });
  }
  function istoric(c, text) { c.referire.istoric.push({ data: UI.acum(), text: text }); }
  function laLista() { location.hash = '#/casepis'; }
  function blocatDeGeneral(c, reactivare) {
    if (!generalSuspendat(c)) return false;
    UI.toast(reactivare
      ? 'Cazul nu poate fi reactivat. Reactivați mai întâi cazul de nivelul 1 asociat (nr. ' + c.caz + ').'
      : 'Acțiunea nu poate fi efectuată deoarece cazul PIA (nr. ' + c.caz + ') este suspendat. Măsurile suspendate odată cu acesta vor fi reactivate automat la reactivarea cazului general.', null, 'err');
    return true;
  }

  /* Câmp de formular: valoarea se scrie în obiect, iar eroarea lui dispare când e completat. */
  function camp(opt, obj, cheie, eroare) {
    var f;
    opt.value = obj[cheie]; opt.eroare = eroare; opt.optiuneGoala = opt.optiuneGoala || opt.placeholder;
    function scrie(e) {
      obj[cheie] = e.target.value;
      if (!gol(e.target.value) && f.classList.contains('is-invalid')) {
        f.classList.remove('is-invalid'); f.querySelector('.field__err').remove();
      }
    }
    opt.onchange = function (e) { scrie(e); if (opt.dupa) opt.dupa(); };
    opt.oninput = scrie;
    f = UI.field(opt);
    if (opt.min) f.input.min = opt.min;
    if (opt.max) f.input.max = opt.max;
    f.setAttribute('data-camp', cheie);
    return f;
  }
  function eroareData(v, min, max, lipsa) {
    return gol(v) ? lipsa : min && v < min ? 'Data introdusă nu poate fi mai mică decât data etapei precedente'
      : max && v > max ? 'Data nu poate fi mai mare decât data curentă (' + UI.dataRo(max) + ')' : '';
  }
  function pune(er, cheie, mesaj) { if (mesaj) er[cheie] = mesaj; }

  function render(root, params) {
    var c = DB.cazPis(params.id);
    UI.clear(root);
    if (!c) { root.appendChild(el('div.alert.alert--err', 'Cazul PIS ' + params.id + ' nu există.')); return; }
    if (stDet.cazId !== c.id) {
      stDet.cazId = c.id; stDet.activitate = false; stDet.istoricDeschis = false;
      reseteaza(c.etapa, params.mod === 'editare');
    }
    var rr = function () { render(root, params); };

    root.appendChild(UI.crumbs([ { text: 'Caz PIS', href: '#/casepis' }, { text: c.id } ]));
    root.appendChild(antet(c, rr));
    var corp = el('div.caselayout' + (stDet.activitate ? '.caselayout--cu-activitate' : ''));
    var stanga = el('div.caselayout__main', [ taburi(c, rr), dateEtape(c, rr) ]);
    stanga.appendChild(ETAPE[stDet.tab](c, rr, inEditare(c)));
    corp.appendChild(stanga);
    if (stDet.activitate) corp.appendChild(ScreenCaseProd.panouActivitate(c));
    root.appendChild(corp);
  }

  /* ---- antetul ---- */
  function insigna(text, varianta) { return text ? el('span.es-sbadge.es-sbadge--' + (varianta || 'default'), text) : null; }
  function meta(k, v, cls) { return el('span', [ el('span.t-mute', k), el('b' + (cls || ''), v) ]); }

  function antet(c, rr) {
    var b = DB.beneficiar(c.idnp) || {}, g = general(c), s = c.suspendare || {}, i = c.inchidere;
    var inchis = /^Închis/.test(c.statutGeneral);
    return el('div.caseheader', [
      el('div.caseheader__top', [
        el('div.hstack', [
          el('h1', (DB.serviciu(c.serviciu) || {}).den),
          insigna(DB.etapaPisDen(c.etapa), BULINA_ETAPA[c.etapa]),
          insigna(c.masura, BULINA_MASURA[c.masura]),
          insigna(g.status, (ScreenCasesProd.BULINA_STARE || {})[g.status])
        ]),
        el('div.caseheader__act', el('div.acmenu', [
          el('button.btn.btn--soft', { onclick: function () { stDet.meniu = !stDet.meniu; rr(); } }, 'Acțiuni'),
          stDet.meniu ? el('div.acmenu__list', actiuni(c, rr).map(function (a) {
            return el('button.acmenu__item', { disabled: a.inactiv, onclick: function () { stDet.meniu = false; rr(); a.fa(); } },
              [ el('span.acmenu__ico', Icons.el(a.ico)), a.den ]);
          })) : null
        ]))
      ]),
      el('div.caseheader__meta', [
        meta('ID caz', c.id),
        meta('Persoană', String(c.beneficiar || '').toUpperCase()),
        b.dataDeces ? meta('Data decesului', UI.dataRo(b.dataDeces), '.t-err')
          : b.dataNasterii ? meta('Vârsta', UI.varstaText(b.dataNasterii)) : null,
        c.referire.managerServiciu ? meta('Manager de caz serviciu', numeUser(c.referire.managerServiciu)) : null,
        el('a', { href: '#/caz/' + c.caz, target: '_blank' }, 'Vezi Cazul General'),
        el('label.toggle.caseheader__toggle', [
          el('span', 'Activitate'),
          el('input', { type: 'checkbox', checked: stDet.activitate,
            onchange: function (e) { stDet.activitate = e.target.checked; rr(); } })
        ])
      ]),
      inchis && i ? el('div.caseheader__meta', [
        meta('Data executării', UI.dataRo(i.data)), meta('Motivul închiderii', i.motiv), meta('Concluzii', i.concluzii)
      ]) : null,
      c.statutGeneral === 'Suspendat' && s.motiv ? el('div.caseheader__meta', [
        meta('Motivul suspendării', s.motiv), s.comentariu ? meta('Comentariu', s.comentariu) : null
      ]) : null
    ]);
  }

  /* ---- meniul Acțiuni ---- */
  function actiuni(c, rr) {
    var activ = c.statutGeneral === ACTIV, peServiciu = poateActiona(c), inchidere = c.etapa === 'Execution';
    var out = [];
    if (stDet.tab !== 'Referral') {
      if (activ && esteManager(c) && stDet.tab === c.etapa && !inEditare(c) && !generalSuspendat(c)) {
        out.push({ den: 'Editează caz', ico: 'pencil', fa: function () { reseteaza(c.etapa, true); rr(); } });
      }
      if (inEditare(c) && c.etapa === 'PiasExecution') {
        out.push({ den: 'Monitorizare și revizuire', ico: 'listChecks', inactiv: stDet.revizie, fa: function () {
          stDet.revizie = true; stDet.erori = {}; stDet.d = null; rr();
        } });
      }
      if (activ && peServiciu && !inchidere && !generalSuspendat(c)) {
        out.push({ den: 'Închide Serviciu neplanificat', ico: 'circleX', fa: function () { inchideNeplanificat(c); } });
        if (['Admis', 'În lucru'].indexOf(c.masura) !== -1) {
          out.push({ den: 'Suspendare serviciu', ico: 'pause', fa: function () { suspendaServiciu(c); } });
        }
      }
      if (c.statutGeneral === 'Suspendat' && peServiciu) {
        out.push({ den: 'Reactivare serviciu', ico: 'play', fa: function () { reactiveaza(c, rr); } });
      }
    }
    /* Imprimare = raportul complet; Imprimare etapă = etapa deschisă în tab. */
    out.push({ den: 'Imprimare', ico: 'printer', fa: function () { RaportCaz.pis(c, null); } });
    if (stDet.tab !== 'Execution' || c.statutGeneral === 'Închis planificat') {
      out.push({ den: 'Imprimare etapă', ico: 'printer', fa: function () { RaportCaz.pis(c, stDet.tab); } });
    }
    return out;
  }

  /* Fereastră cu formular: la Confirmă se validează, iar erorile apar pe câmpuri. */
  function fereastra(opt) {
    var d = opt.d, corp = el('div'), er = {};
    function deseneaza() { UI.clear(corp); corp.appendChild(opt.formular(d, er)); }
    deseneaza();
    var m = UI.modal({ titlu: opt.titlu, sub: opt.sub, body: corp, actiuni: [
      { text: 'Anulează', onclick: function () { m.close(); } },
      { text: opt.buton || 'Confirmă', tip: 'primary', onclick: function () {
        er = opt.valideaza(d);
        if (Object.keys(er).length) { deseneaza(); return; }
        m.close(); opt.gata(d);
      } }
    ] });
  }

  function suspendaServiciu(c) {
    fereastra({ titlu: 'Suspendarea serviciului', d: { motiv: '', comentariu: '' },
      formular: function (d, er) {
        return el('div', [
          camp({ label: 'Motivul', tip: 'select', obligatoriu: true, wide: true, placeholder: 'Selectați motivul',
            optiuni: DB.motiveSuspendarePis }, d, 'motiv', er.motiv),
          el('div.mt-12', camp({ label: 'Comentarii', tip: 'textarea', wide: true }, d, 'comentariu'))
        ]);
      },
      valideaza: function (d) { return gol(d.motiv) ? { motiv: 'Motivul este obligatoriu' } : {}; },
      gata: function (d) {
        c.suspendare = { motiv: d.motiv, comentariu: d.comentariu.trim(), masura: c.masura };
        c.statutGeneral = 'Suspendat'; c.masura = 'Suspendat';
        jurnal(c, 'Suspendare serviciu', [ { den: 'Stare', vechi: ACTIV, nou: 'Suspendat' }, { den: 'Motivul suspendării', nou: d.motiv } ]);
        UI.toast('Serviciul a fost suspendat cu succes', null, 'ok'); laLista();
      } });
  }
  function reactiveaza(c, rr) {
    if (blocatDeGeneral(c, true)) return;
    c.statutGeneral = ACTIV; c.masura = (c.suspendare || {}).masura || 'Admis'; delete c.suspendare;
    jurnal(c, 'Reactivare serviciu', [ { den: 'Stare', vechi: 'Suspendat', nou: ACTIV } ]);
    UI.toast('Serviciul a fost reactivat cu succes', null, 'ok'); rr();
  }

  /* Formularul „Detaliile finalizării”: etapa de închidere și închiderea neplanificată. */
  function dataPrecedenta(c, etapa) {
    var out = '';
    DB.etapePis.slice(0, DB.etapaPisIndex(etapa)).forEach(function (e) { out = c.date[e.key] || out; });
    return out;
  }
  function formularInchidere(c, d, er, min) {
    return el('div', [
      el('div.formgrid', [
        camp({ label: 'Data executării', tip: 'date', obligatoriu: true, min: min, max: azi() }, d, 'data', er.data),
        camp({ label: 'Motivul închiderii', tip: 'select', obligatoriu: true, optiuni: DB.motiveInchiderePis }, d, 'motiv', er.motiv)
      ]),
      el('div.mt-12', camp({ label: 'Concluzii', tip: 'textarea', obligatoriu: true, wide: true }, d, 'concluzii', er.concluzii))
    ]);
  }
  function valideazaInchidere(d, min) {
    var er = {};
    pune(er, 'data', eroareData(d.data, min, azi(), 'Data este obligatorie'));
    pune(er, 'motiv', gol(d.motiv) && 'Motivul închiderii este obligatoriu');
    pune(er, 'concluzii', gol(d.concluzii) && 'Concluzia este obligatorie');
    return er;
  }
  function inchideNeplanificat(c) {
    var min = c.date[c.etapa] || dataPrecedenta(c, c.etapa);
    fereastra({ titlu: 'Închiderea PIS', buton: 'Închide PIS', d: { data: '', motiv: '', concluzii: '' },
      formular: function (d, er) { return formularInchidere(c, d, er, min); },
      valideaza: function (d) { return valideazaInchidere(d, min); },
      gata: function (d) { inchide(c, d, 'Închis neplanificat', 'Anulat'); } });
  }
  function inchide(c, d, stare, masura) {
    c.inchidere = d; c.statutGeneral = stare;
    if (masura === 'Anulat') activitati(c.requirements).forEach(function (a) {
      if (['Realizat', 'Anulat'].indexOf(a.status) === -1) a.status = 'Anulat';
    });
    jurnal(c, 'Închidere PIS', [ { den: 'Stare', vechi: ACTIV, nou: stare }, { den: 'Statut', vechi: c.masura, nou: masura },
      { den: 'Motivul închiderii', nou: d.motiv } ]);
    c.masura = masura;
    UI.toast('Cazul a fost închis cu succes', null, 'ok'); laLista();
  }

  /* ---- taburile și datele etapelor ---- */
  function taburi(c, rr) {
    var curenta = DB.etapaPisIndex(c.etapa);
    return el('div.tabs', DB.etapePis.map(function (e, i) {
      return el('button.tab' + (stDet.tab === e.key ? '.is-active' : '') + (i > curenta ? '.is-disabled' : ''), {
        disabled: i > curenta, onclick: function () { reseteaza(e.key, true); rr(); }
      }, e.den);
    }));
  }

  function dateEtape(c, rr) {
    var chei = DB.etapePis.slice(0, 4).map(function (e) { return e.key; });
    var editabil = poateActiona(c) && c.statutGeneral !== 'Închis neplanificat' && !generalSuspendat(c);
    var cuData = chei.filter(function (k) { return c.date[k]; });
    if (!cuData.length) return el('div');
    return el('div.pisdate', cuData.map(function (k) {
      var i = chei.indexOf(k), st = stDet.data && stDet.data.k === k ? stDet.data : null;
      var min = k === 'Referral' ? '' : dataPrecedenta(c, k);
      var dupa = chei.slice(i + 1).filter(function (x) { return c.date[x]; })[0];
      var max = k === 'Referral' ? '' : dupa ? c.date[dupa] : azi();
      return el('div.pisdate__item', { 'data-etapa': k }, [
        el('span.t-mute', DB.etapaPisDen(k)), el('b', UI.dataRo(c.date[k])),
        editabil ? el('button.btn.btn--sm.btn--ghost', { type: 'button', 'aria-label': 'Modifică data: ' + DB.etapaPisDen(k),
          onclick: function () { stDet.data = st ? null : { k: k, v: c.date[k] }; rr(); } }, Icons.el('pencil')) : null,
        st ? el('div.pisdate__pop', [
          camp({ tip: 'date', min: min, max: max }, st, 'v', st.eroare),
          el('div.formactions', [
            el('button.btn.btn--sm', { type: 'button', onclick: function () { stDet.data = null; rr(); } }, 'Anulare'),
            el('button.btn.btn--sm.btn--primary', { type: 'button', onclick: function () {
              st.eroare = gol(st.v) ? 'Data este obligatorie'
                : min && st.v < min ? 'Data introdusă nu poate fi mai mică decât data etapei precedente'
                : max && st.v > max ? (dupa ? 'Data introdusă nu poate fi mai mare decât data etapei următoare'
                  : 'Data nu poate fi mai mare decât data curentă (' + UI.dataRo(max) + ')') : '';
              if (!st.eroare) {
                jurnal(c, 'Modificarea datei etapei', [ { den: DB.etapaPisDen(k), vechi: UI.dataRo(c.date[k]), nou: UI.dataRo(st.v) } ]);
                c.date[k] = st.v; stDet.data = null;
                UI.toast('Data etapei a fost modificată cu succes', null, 'ok');
              }
              rr();
            } }, 'Confirmare')
          ])
        ]) : null
      ]);
    }));
  }

  /* ================================================== 1. Referire */
  function card(titlu, corp, data) {
    return el('div.card', data || null, [ el('div.card__head', el('h2', titlu)), el('div.card__body', corp) ]);
  }
  /* Notele din istoric au numele persoanelor îngroșate. */
  function cuNume(text) {
    var nume = DB.utilizatori.map(function (u) { return u.nume; });
    return text.split(new RegExp('(' + nume.join('|') + ')')).map(function (x) { return nume.indexOf(x) !== -1 ? el('b', x) : x; });
  }

  function fazaReferire(c, rr) {
    var r = c.referire, pas = DB.pasReferire(r.pas), rol = App.rol().id, box = el('div');
    if (r.istoric.length) {
      var note = r.istoric.slice().reverse();
      box.appendChild(el('div.card', { 'data-istoric': '' }, [
        el('div.card__head.pisistoric', { onclick: function () { stDet.istoricDeschis = !stDet.istoricDeschis; rr(); } },
          [ el('h2', 'Istoric referire'), Icons.el(stDet.istoricDeschis ? 'chevronDown' : 'chevronRight') ]),
        el('div.card__body', (stDet.istoricDeschis ? note : note.slice(0, 3)).map(function (h) {
          return el('div.pisnota', [ el('span.t-mute', UI.dataOra(h.data)), el('div', cuNume(h.text)) ]);
        }))
      ]));
    }
    if (c.etapa !== 'Referral' || !pas || [ACTIV, ASTEPTARE].indexOf(c.statutGeneral) === -1 || generalSuspendat(c)) return box;

    /* Atribuirea curentă: cine a făcut-o o poate anula, cine a primit-o o poate refuza. */
    var inapoi = r.examinare ? null : DB.pasAtribuire(r.pas);
    if (inapoi && (inapoi.rol === 'sef_stas' ? rol === 'sef_stas' : rol === inapoi.rol && r[inapoi.detinator] === eu())) {
      box.appendChild(card(inapoi.titlu || inapoi.den, el('div.pisatribuire', [
        meta(inapoi.eticheta + ':', numeUser(r[inapoi.atribuie])),
        el('button.btn.btn--danger', { onclick: function () { retrage(c, inapoi, false); } }, 'Anulare atribuire')
      ])));
    }
    if (inapoi && rol === pas.rol && r[inapoi.atribuie] === eu()) {
      box.appendChild(card('Atribuire curentă', el('div.pisatribuire', [
        meta(inapoi.atribuit + ':', numeUser(r[inapoi.atribuie])),
        el('button.btn.btn--danger', { onclick: function () { retrage(c, inapoi, true); } }, 'Refuz atribuire')
      ])));
    }
    if (rol === pas.rol && (!pas.detinator || r[pas.detinator] === eu())) {
      box.appendChild(pas.tip === 'examinare' && r.examinare === 'Incomplet'
        ? el('div.alert.alert--info', 'PIS este în curs de revizuire')
        : formularPas(c, pas, rr));
    }
    return box;
  }

  /* Titlul persoanei în notele din istoric. */
  var TITLU = { sefDirectie: 'Șeful direcției de profil', specialist: 'Specialistul direcției de profil',
                sefServiciu: 'Șef serviciu', managerServiciu: 'Manager de caz în serviciu' };
  function autor(pas) { return (pas.detinator ? TITLU[pas.detinator] : 'Șef stas') + ' ' + numeUser(eu()); }

  function retrage(c, pas, refuz) {
    var r = c.referire, persoana = TITLU[pas.atribuie] + ' ' + numeUser(r[pas.atribuie]);
    fereastra({ titlu: 'Anulare atribuire', sub: 'Vă rugăm să indicați motivul anulării referirii', d: { comentariu: '' },
      formular: function (d, er) {
        return camp({ label: 'Comentariu', tip: 'textarea', obligatoriu: true, wide: true }, d, 'comentariu', er.comentariu);
      },
      valideaza: function (d) { return gol(d.comentariu) ? { comentariu: 'Comentariul este obligatoriu' } : {}; },
      gata: function (d) {
        istoric(c, refuz ? persoana + ' a refuzat referirea cu comentariul: ' + d.comentariu.trim()
          : autor(pas) + ' a anulat referirea lui ' + persoana + ', cu comentariul: ' + d.comentariu.trim());
        jurnal(c, refuz ? 'Refuz atribuire' : 'Anulare atribuire', [ { den: 'Pasul referirii', vechi: DB.pasReferire(r.pas).den, nou: pas.den } ]);
        r[pas.atribuie] = null; r.pas = pas.key;
        UI.toast(refuz ? 'Referirea a fost refuzată cu succes' : 'Referirea a fost anulată cu succes', null, 'ok');
        laLista();
      } });
  }

  function formularPas(c, pas, rr) {
    var r = c.referire, er = stDet.erori, plata = (DB.serviciu(c.serviciu) || {}).contraPlata;
    var d = stDet.d || (stDet.d = { user: '', data: azi(), status: '', motiv: '', plata: '', comentariu: '' });
    var cuComentariu = pas.tip === 'examinare' ? d.status === 'Incomplet' : /Neadmis|așteptare/.test(d.status);
    var cuPlata = pas.tip === 'decizie' && plata && /Admis|așteptare/.test(d.status);
    var campuri = [];
    function statut(eticheta, optiuni) {
      campuri.push(camp({ label: eticheta, tip: 'select', obligatoriu: true, placeholder: 'Selectează statut', optiuni: optiuni,
        dupa: function () { stDet.erori = {}; rr(); } }, d, 'status', er.status));
    }
    if (pas.atribuie) {
      campuri.push(camp({ label: pas.eticheta, tip: 'select', obligatoriu: true, placeholder: pas.gol,
        optiuni: DB.utilizatori.filter(function (u) { return u.rol === pas.alege; })
          .map(function (u) { return { value: u.id, text: u.nume }; }) }, d, 'user', er.user));
    } else if (pas.tip === 'examinare') {
      campuri.push(camp({ label: 'Data completării', tip: 'date', obligatoriu: true, max: azi() }, d, 'data', er.data));
      statut('Statut verificare dosar', ['Complet', 'Incomplet']);
    } else if (pas.tip === 'recomandare') {
      statut('Alege statutul recomandat', ['Admis', 'Lista de așteptare', 'Neadmis']);
    } else if (pas.tip === 'decizie') {
      statut('Alege deciziei', ['Admis', 'Lista de așteptare', 'Neadmis']);
      if (cuPlata) campuri.push(camp({ label: 'Tipul de plată', tip: 'select', obligatoriu: true, placeholder: 'Selectează tipul de plată',
        optiuni: DB.tipuriPlataPis }, d, 'plata', er.plata));
      if (d.status === 'Neadmis') campuri.push(camp({ label: 'Motiv', tip: 'select', obligatoriu: true, placeholder: 'Selectați motivul',
        optiuni: DB.motiveNeadmitere }, d, 'motiv', er.motiv));
    }
    return card(pas.titlu || pas.den, [
      pas.tip === 'acceptare' ? el('p.mt-0', 'Confirmați preluarea cazului în serviciu') : el('div.formgrid', campuri),
      cuComentariu ? el('div.mt-12', camp({ label: 'Comentariu', tip: 'textarea', obligatoriu: true, wide: true }, d, 'comentariu', er.comentariu)) : null,
      el('div.formactions', el('button.btn.btn--primary', { onclick: function () {
        var e = {};
        if (pas.atribuie) pune(e, 'user', gol(d.user) && 'Selectați un utilizator');
        if (pas.tip === 'examinare') pune(e, 'data', eroareData(d.data, '', azi(), 'Data completării este obligatorie'));
        if (/examinare|recomandare|decizie/.test(pas.tip)) pune(e, 'status', gol(d.status) && 'Statusul este obligatoriu');
        if (cuPlata) pune(e, 'plata', gol(d.plata) && 'Tipul de plată este obligatoriu');
        if (pas.tip === 'decizie' && d.status === 'Neadmis') pune(e, 'motiv', gol(d.motiv) && 'Motivul este obligatoriu');
        if (cuComentariu) pune(e, 'comentariu', gol(d.comentariu) && 'Comentariul este obligatoriu');
        stDet.erori = e;
        if (Object.keys(e).length) { rr(); return; }
        confirmaPas(c, pas, d, cuComentariu ? d.comentariu.trim() : '');
        UI.toast('Referirea a fost actualizată cu succes', null, 'ok');
        if (c.etapa === 'ServiceEvaluation' && esteManager(c)) { reseteaza(c.etapa, true); rr(); } else laLista();
      } }, 'Confirmă'))
    ], { 'data-pas': pas.key });
  }

  function confirmaPas(c, pas, d, com) {
    var r = c.referire, vechi = pas.den;
    if (pas.atribuie) {
      r[pas.atribuie] = d.user;
      istoric(c, autor(pas) + (pas.detinator ? ' a repartizat la ' : ' a repartizat dosarul către ') +
        (pas.atribuie === 'sefServiciu' || pas.atribuie === 'managerServiciu' ? TITLU[pas.atribuie].charAt(0).toLowerCase() + TITLU[pas.atribuie].slice(1) : TITLU[pas.atribuie]) +
        ' ' + numeUser(d.user));
      r.pas = pas.urm;
    } else if (pas.tip === 'examinare') {
      r.data = d.data; r.examinare = d.status; r.comentariu = com;
      istoric(c, autor(pas) + ' a setat statutul ' + (d.status === 'Complet' ? 'Completat' : 'Incomplet cu comentariul: ' + com));
      if (d.status === 'Complet') r.pas = pas.urm;
    } else if (pas.tip === 'recomandare') {
      r.recomandare = d.status; r.comentariu = com;
      istoric(c, autor(pas) + ' a setat statutul recomandat ' + d.status + (com ? ' cu comentariul: ' + com : ''));
      r.pas = pas.urm;
    } else if (pas.tip === 'decizie') {
      r.decizie = d.status; r.comentariu = com;
      c.date.Referral = c.date.Referral || c.dataCreare;
      istoric(c, autor(pas) + ' a setat statutul deciziei ' + d.status + (d.status === 'Neadmis' ? ' cu motivul: ' + d.motiv : '') +
        (com ? ', cu comentariul: ' + com : ''));
      if (d.status === 'Neadmis') { r.motivNeadmis = d.motiv; c.statutGeneral = 'Neadmis'; c.masura = 'Neadmis'; }
      else {
        r.tipPlata = d.plata || null;
        if (d.status !== 'Admis') { c.statutGeneral = ASTEPTARE; c.masura = 'În așteptare'; }
        else {
          c.statutGeneral = ACTIV;
          /* Fluxul nou mai are de numit șeful de serviciu și managerul; cel vechi îi are deja. */
          if (r.sefDirectie) { r.pas = 'AppointServiceBoss'; c.masura = 'Referit'; }
          else incepeEvaluarea(c);
        }
      }
    } else if (pas.tip === 'acceptare') incepeEvaluarea(c);
    jurnal(c, 'Referire', [ { den: 'Pasul referirii', vechi: vechi, nou: c.etapa === 'Referral' ? DB.pasReferire(r.pas).den : 'Evaluare' } ]
      .concat(d.status ? [ { den: 'Statut', nou: d.status } ] : []));
  }
  function incepeEvaluarea(c) { c.masura = 'Admis'; c.etapa = 'ServiceEvaluation'; }

  /* ================================================== piese comune etapelor 2–5 */
  function beneficiarul(c) {
    return ScreenCaseProd.detaliiBeneficiar({ idnp: c.idnp, beneficiar: c.beneficiar }, false, { faraGospodarie: true });
  }
  function activitati(necesitati) {
    return (necesitati || []).reduce(function (o, r) { return o.concat(r.activitati || []); }, []);
  }
  function criza(d, rr) {
    return el('div.mt-16', [
      el('label.toggle.toggle--left', [ el('span', 'Intervenție de criză'),
        el('input', { type: 'checkbox', checked: !!d.criza, onchange: function (e) { d.criza = e.target.checked; rr(); } }) ]),
      d.criza ? el('div.mt-8', card('Măsurile întreprinse',
        camp({ tip: 'textarea', wide: true, placeholder: 'Descrieți măsurile luate...' }, d, 'masuri', stDet.erori.masuri))) : null
    ]);
  }
  function crizaVedere(d) { return d.criza ? card('Măsurile întreprinse', el('div', d.masuri)) : null; }
  function erCriza(er, d, mesaj) { if (d.criza) pune(er, 'masuri', gol(d.masuri) && (mesaj || 'Detaliile situației de urgență sunt obligatorii')); }
  function butoane(lista) {
    return el('div.formactions', lista.filter(Boolean).map(function (b) {
      return el('button.btn' + (b[2] ? '.btn--primary' : ''), { type: 'button', onclick: b[1] }, b[0]);
    }));
  }
  /* Schimbă etapa: deschide etapa nouă în editare. */
  function treci(c, etapa, rr) {
    jurnal(c, 'Schimbarea etapei', [ { den: 'Etapă', vechi: DB.etapaPisDen(c.etapa), nou: DB.etapaPisDen(etapa) } ]);
    c.etapa = etapa; reseteaza(etapa, true); window.scrollTo(0, 0); rr();
  }
  function panou(titlu, extra, corp, opt) {
    var d = el('details.masura' + ((opt || {}).cls || ''), { 'data-panou': titlu });
    d.open = (opt || {}).inchis !== true;
    d.appendChild(el('summary.masura__head', [ el('b', titlu), extra ? el('span.pispanou__extra', extra) : null ]));
    d.appendChild(el('div.masura__body', corp));
    return d;
  }
  function cos(titlu, fa) {
    return el('button.btn.btn--sm.btn--ghost', { type: 'button', title: 'Șterge', 'aria-label': 'Șterge ' + titlu,
      onclick: function (e) { e.preventDefault(); fa(); } }, Icons.el('trash2'));
  }
  /* Select care adaugă la alegere: „Adaugă activitate”, „Adaugă necesitate”. */
  function adauga(eticheta, optiuni, fa) {
    var f = UI.field({ tip: 'select', optiuneGoala: eticheta, optiuni: optiuni, onchange: function (e) { if (e.target.value) fa(e.target.value); } });
    f.classList.add('pisadauga'); f.input.setAttribute('aria-label', eticheta);
    return f;
  }
  function necesitatiServiciu(c) { return DB.necesitatiPis[c.serviciu] || {}; }
  function neadaugate(lista, existente, cheie) {
    var au = existente.map(function (x) { return x[cheie]; });
    return lista.filter(function (x) { return au.indexOf(x) === -1; });
  }
  function activitateNoua(nume) {
    return { name: nume, nou: true, confirmed: true, status: 'Nou', startDate: '', endDate: '', frequencyCount: '', frequencyPeriod: '',
             responsiblePerson: '', job: '', comentariu: '', comentariuRevizie: '', istoric: [] };
  }
  function adaugari(c, d, rr) {
    return adauga('Adaugă necesitate', neadaugate(Object.keys(necesitatiServiciu(c)), d.necesitati, 'den'), function (v) {
      d.necesitati.push({ den: v, nou: true, confirmed: true, activitati: [] }); rr();
    });
  }
  function adaugaActivitate(c, n, rr) {
    return adauga('Adaugă activitate', neadaugate(necesitatiServiciu(c)[n.den] || [], n.activitati, 'name'), function (v) {
      n.activitati.push(activitateNoua(v)); rr();
    });
  }
  function faraMarcaje(necesitati) {
    return necesitati.map(function (n) {
      delete n.nou; n.activitati.forEach(function (a) { delete a.nou; }); return n;
    });
  }

  /* ================================================== 2. Evaluare în serviciu */
  function fazaEvaluare(c, rr, editare) {
    var ev = c.evaluare;
    if (!editare) {
      return el('div', [
        beneficiarul(c),
        card('Evaluare în serviciu', el('div.dl', [
          UI.dlItem('Data completării', ev.data ? UI.dataRo(ev.data) : ''),
          UI.dlItem('Necesități', (ev.necesitati || []).join(', ')), UI.dlItem('Comentariu', ev.comentariu)
        ])),
        (ev.emd || []).length ? card('Echipa multidisciplinară (EMD)', ev.emd.map(function (m) {
          return panou(m.categoria, null, el('div.dl.dl--tight', [
            UI.dlItem('Funcția', m.functia), UI.dlItem('Prenume', m.prenume), UI.dlItem('Nume', m.nume),
            UI.dlItem('Telefon', m.telefon ? '+373 ' + m.telefon : ''), UI.dlItem('Email', m.email)
          ]));
        })) : null,
        crizaVedere(ev)
      ]);
    }
    var d = stDet.d || (stDet.d = Object.assign({ data: '', necesitati: [], comentariu: '', emd: [] }, copie(ev)));
    var er = stDet.erori, min = c.date.Referral;
    function salveaza(continua) {
      var e = {}, emd = {};
      pune(e, 'data', eroareData(d.data, min, azi(), 'Data este obligatorie'));
      d.emd.forEach(function (m, i) {
        var x = {};
        pune(x, 'categoria', gol(m.categoria) && 'Categoria este obligatorie');
        if (continua) {
          pune(x, 'functia', gol(m.functia) && 'Funcția este obligatorie');
          pune(x, 'contact', gol(m.telefon) && gol(m.email) && 'Telefonul sau emailul este obligatoriu');
        }
        pune(x, 'prenume', !gol(m.prenume) && m.prenume.trim().length < 2 && 'Minimum 2 caractere');
        pune(x, 'nume', !gol(m.nume) && m.nume.trim().length < 2 && 'Minimum 2 caractere');
        if (Object.keys(x).length) emd[i] = x;
      });
      if (Object.keys(emd).length) e.emd = emd;
      if (continua) {
        pune(e, 'necesitati', !d.necesitati.length && 'Este necesară cel puțin o necesitate');
        erCriza(e, d);
      }
      stDet.erori = e;
      if (Object.keys(e).length) { rr(); return; }
      c.evaluare = copie(d); c.date.ServiceEvaluation = d.data;
      jurnal(c, 'Evaluare în serviciu', [ { den: 'Data completării', nou: UI.dataRo(d.data) }, { den: 'Necesități', nou: d.necesitati.join(', ') || '—' } ]);
      UI.toast('Evaluarea în serviciu a fost salvată cu succes', null, 'ok');
      if (!continua) { rr(); return; }
      c.requirements = d.necesitati.map(function (x) { return { den: x, confirmed: true, activitati: [] }; });
      treci(c, 'PiasPreparation', rr);
    }
    return el('div', [
      beneficiarul(c),
      card('Evaluare în serviciu', [
        el('div.formgrid', [
          camp({ label: 'Data completării', tip: 'date', obligatoriu: true, min: min, max: azi() }, d, 'data', er.data),
          UI.multiField({ label: 'Necesități', obligatoriu: true, value: d.necesitati, optiuni: Object.keys(necesitatiServiciu(c)),
            eroare: er.necesitati, onchange: function (l) { d.necesitati = l; } })
        ]),
        el('div.mt-12', camp({ label: 'Comentariu', tip: 'textarea', wide: true }, d, 'comentariu'))
      ]),
      ScreenCaseProd.componentaEmd(d, 'Echipa multidisciplinară (EMD)', rr, er.emd || {}),
      criza(d, rr),
      butoane([ [ 'Salvare', function () { salveaza(false); } ], [ 'Salvează și continuă', function () { salveaza(true); }, true ] ])
    ]);
  }

  /* ================================================== 3. Elaborare PIS */
  function confirmare(o, rr) {
    var nume = 'r' + Math.random().toString(36).slice(2);
    return el('div.hstack', [ ['Confirmat', true], ['Infirmat', false] ].map(function (x) {
      return el('label.radio', [ el('input', { type: 'radio', name: nume, checked: (o.confirmed !== false) === x[1],
        onchange: function () { o.confirmed = x[1]; rr(); } }), x[0] ]);
    }));
  }
  function infirmat(o) { return o.confirmed === false ? el('span.badge.badge--err', 'Infirmat') : null; }

  /* Datele activității. sufix = etichetele din Monitorizare diferă de cele din Elaborare. */
  function campuriActivitate(a, er, cheie, monitorizare) {
    function e(k) { return er[cheie + '.' + k]; }
    var com = monitorizare ? 'comentariuRevizie' : 'comentariu';
    return [
      el('div.formgrid', [
        monitorizare ? camp({ label: 'Status', tip: 'select', obligatoriu: true, optiuni: DB.statuturiActivitatePis }, a, 'status', e('status')) : null,
        camp({ label: monitorizare ? 'Perioada de la' : 'Data începerii', tip: 'date', obligatoriu: true }, a, 'startDate', e('startDate')),
        camp({ label: monitorizare ? 'Perioada până la' : 'Data finalizării', tip: 'date', obligatoriu: true }, a, 'endDate', e('endDate')),
        camp({ label: 'Frecvența', tip: 'select', obligatoriu: true, optiuni: ['0', '1', '2', '3', '4', '5', '6', '7'] }, a, 'frequencyCount', e('frequencyCount')),
        camp({ label: 'Periodicitatea', tip: 'select', obligatoriu: true, placeholder: 'Selectează perioada', optiuni: DB.periodicitatiPis }, a, 'frequencyPeriod', e('frequencyPeriod')),
        camp({ label: monitorizare ? 'Persoana responsabilă' : 'Nume prenume executor', obligatoriu: true }, a, 'responsiblePerson', e('responsiblePerson')),
        camp({ label: 'Funcția', tip: 'select', obligatoriu: true, placeholder: 'Selectează funcția', optiuni: DB.functiiPis }, a, 'job', e('job'))
      ]),
      el('div.mt-12', camp({ label: monitorizare ? 'Comentarii' : 'Comentariu', tip: 'textarea', wide: true, obligatoriu: monitorizare }, a, com, e(com)))
    ];
  }
  function valideazaActivitate(er, cheie, a, monitorizare, continua) {
    var com = monitorizare ? 'comentariuRevizie' : 'comentariu';
    function lipsa(k, mesaj) { pune(er, cheie + '.' + k, gol(a[k]) && mesaj); }
    if (monitorizare) lipsa('status', 'Statusul este obligatoriu');
    lipsa('startDate', monitorizare ? 'Data de început este obligatorie' : 'Data începerii este obligatorie');
    lipsa('endDate', monitorizare ? 'Data de sfârșit este obligatorie' : 'Data finalizării este obligatorie');
    if (!gol(a.startDate) && !gol(a.endDate) && a.startDate > a.endDate) er[cheie + '.startDate'] = 'Data începerii nu poate fi după data finalizării';
    lipsa('frequencyCount', 'Frecvența este obligatorie');
    lipsa('frequencyPeriod', 'Periodicitatea este obligatorie');
    lipsa('responsiblePerson', monitorizare ? 'Persoana responsabilă este obligatorie' : 'Numele și prenumele executorului sunt obligatorii');
    lipsa('job', 'Funcția este obligatorie');
    if (monitorizare) lipsa(com, 'Comentariul este obligatoriu');
    else if (continua) lipsa(com, 'Comentariul este obligatoriu pentru activitățile confirmate la tranziție');
  }

  function fazaElaborare(c, rr, editare) {
    if (!editare) {
      return el('div', [
        beneficiarul(c),
        card('Detalii Elaborare PIS', [
          el('div.dl.mb-16', UI.dlItem('Data completării', c.elaborare.data ? UI.dataRo(c.elaborare.data) : '')),
          el('div', c.requirements.map(function (n) {
            return panou(n.den, infirmat(n), n.confirmed === false ? null : n.activitati.map(function (a) {
              return panou(a.name, infirmat(a), a.confirmed === false ? null : el('div.dl.dl--tight', [
                UI.dlItem('Data începerii', a.startDate ? UI.dataRo(a.startDate) : ''), UI.dlItem('Data finalizării', a.endDate ? UI.dataRo(a.endDate) : ''),
                UI.dlItem('Frecvența', String(a.frequencyCount)), UI.dlItem('Periodicitatea', a.frequencyPeriod),
                UI.dlItem('Nume prenume executor', a.responsiblePerson), UI.dlItem('Funcția', a.job), UI.dlItem('Comentariu', a.comentariu)
              ]));
            }));
          }))
        ]),
        crizaVedere(c.elaborare)
      ]);
    }
    var d = stDet.d || (stDet.d = Object.assign({ data: '' }, copie(c.elaborare), { necesitati: copie(c.requirements) }));
    var er = stDet.erori, min = c.date.ServiceEvaluation;
    function salveaza(continua) {
      var e = {}, active = d.necesitati.filter(function (n) { return n.confirmed !== false; });
      pune(e, 'data', eroareData(d.data, min, azi(), 'Data este obligatorie'));
      d.necesitati.forEach(function (n, i) {
        if (n.confirmed === false) return;
        n.activitati.forEach(function (a, j) { if (a.confirmed !== false) valideazaActivitate(e, i + '.' + j, a, false, continua); });
        if (continua && !n.activitati.some(function (a) { return a.confirmed !== false; })) {
          e['n' + i] = 'Pentru o necesitate confirmată trebuie să fie adăugată cel puțin o activitate.';
        }
      });
      if (continua) {
        if (!active.length) e.general = 'Pentru a continua, este necesar să existe cel puțin o necesitate activă cu activitate de intervenție.';
        erCriza(e, d);
      }
      stDet.erori = e;
      if (Object.keys(e).length) { rr(); return; }
      c.requirements = faraMarcaje(copie(d.necesitati));
      c.elaborare = { data: d.data, criza: d.criza, masuri: d.masuri };
      c.date.PiasPreparation = d.data;
      jurnal(c, 'Elaborare PIS', [ { den: 'Data completării', nou: UI.dataRo(d.data) },
        { den: 'Necesități', nou: active.map(function (n) { return n.den; }).join(', ') || '—' } ]);
      UI.toast('Elaborarea PIS a fost salvată cu succes', null, 'ok');
      if (!continua) { stDet.d = null; rr(); return; }
      activitati(c.requirements).forEach(function (a) {
        a.status = 'Nou'; a.istoric = [ { versiune: 'Elaborare PIS', autor: numeUser(eu()), data: d.data, text: a.comentariu } ];
      });
      c.masura = 'În lucru';
      treci(c, 'PiasExecution', rr);
    }
    return el('div', [
      beneficiarul(c),
      card('Detalii Elaborare PIS', [
        el('div.formgrid.mb-16', camp({ label: 'Data completării', tip: 'date', obligatoriu: true, min: min, max: azi() }, d, 'data', er.data)),
        el('div', d.necesitati.map(function (n, i) {
          return panou(n.den, n.nou ? cos(n.den, function () { d.necesitati.splice(i, 1); stDet.erori = {}; rr(); }) : null, [
            n.nou ? null : confirmare(n, rr),
            n.confirmed === false ? null : el('div.mt-12', [
              el('div', n.activitati.map(function (a, j) {
                return panou(a.name, a.nou ? cos(a.name, function () { n.activitati.splice(j, 1); stDet.erori = {}; rr(); }) : null, [
                  a.nou ? null : el('div.mb-12', confirmare(a, rr)),
                  a.confirmed === false ? null : el('div', campuriActivitate(a, er, i + '.' + j, false))
                ], { cls: '.masura--form' });
              })),
              er['n' + i] ? el('div.field__err.mb-12', er['n' + i]) : null,
              adaugaActivitate(c, n, rr)
            ])
          ]);
        })),
        adaugari(c, d, rr)
      ]),
      criza(d, rr),
      er.general ? el('div.field__err.mt-12', er.general) : null,
      butoane([ [ 'Salvare', function () { salveaza(false); } ], [ 'Salvează și continuă', function () { salveaza(true); }, true ] ])
    ]);
  }

  /* ================================================== 4. Monitorizare și revizuire PIS */
  function istoricComentarii(a) {
    return (a.istoric || []).length ? panou('Istoricul comentariilor', null, el('div.pistabel', el('table.es-table', [
      el('thead', el('tr', ['Versiune', 'Autor', 'Data', 'Comentarii'].map(function (x) { return el('th', x); }))),
      el('tbody', a.istoric.slice().reverse().map(function (h) {
        return el('tr', [ h.versiune, h.autor, UI.dataRo(h.data), h.text ].map(function (x) { return el('td', x); }));
      }))
    ])), { inchis: true }) : null;
  }
  function activitateVedere(a) {
    return [ el('div.dl.dl--tight.mb-12', [
      UI.dlItem('Status', el('span.es-sbadge.es-sbadge--' + (BULINA_MASURA[a.status] || 'default'), a.status)),
      UI.dlItem('Perioada de la', UI.dataRo(a.startDate)), UI.dlItem('Perioada până la', UI.dataRo(a.endDate)),
      UI.dlItem('Frecvența', String(a.frequencyCount)), UI.dlItem('Periodicitatea', a.frequencyPeriod),
      UI.dlItem('Persoana responsabilă', a.responsiblePerson), UI.dlItem('Funcția', a.job),
      UI.dlItem('Comentarii', a.comentariuRevizie || a.comentariu)
    ]), istoricComentarii(a) ];
  }
  function active(lista) { return lista.filter(function (x) { return x.confirmed !== false; }); }
  function incheiata(a) { return ['Realizat', 'Anulat'].indexOf(a.status) !== -1; }

  function fazaMonitorizare(c, rr, editare) {
    var rev = c.revizuiri[c.revizuiri.length - 1], er = stDet.erori;
    if (editare && stDet.revizie) return revizuire(c, rr);
    var box = el('div', [
      beneficiarul(c),
      panou('Detalii Monitorizare și Revizuire', null, rev ? el('div.dl', [
        UI.dlItem('Versiune', String(rev.versiune)), UI.dlItem('Data completării', UI.dataRo(rev.data)), UI.dlItem('Canal de comunicare', rev.canal)
      ]) : el('div.t-mute', 'Nu a fost trimisă nicio revizuire încă')),
      el('div', active(c.requirements).map(function (n) {
        return panou(n.den, null, active(n.activitati).map(function (a) { return panou(a.name, null, activitateVedere(a)); }));
      }))
    ]);
    if (!editare) { box.appendChild(crizaVedere(c.monitorizare) || el('span')); return box; }

    var d = stDet.d || (stDet.d = Object.assign({ criza: false, masuri: '' }, copie(c.monitorizare)));
    box.appendChild(criza(d, rr));
    if (er.general) box.appendChild(el('div.field__err.mt-12', er.general));
    box.appendChild(butoane([
      d.criza ? [ 'Salvare', function () {
        var e = {}; erCriza(e, d, 'Detaliile de urgență sunt obligatorii');
        stDet.erori = e;
        if (!Object.keys(e).length) {
          c.monitorizare = copie(d);
          jurnal(c, 'Intervenție de criză', [ { den: 'Măsurile întreprinse', nou: d.masuri } ]);
          UI.toast('Revizuirea a fost trimisă cu succes', null, 'ok');
        }
        rr();
      } ] : null,
      [ 'Închide Serviciu', function () {
        if (!c.revizuiri.length) { stDet.erori = { general: 'Este necesară cel puțin o revizuire pentru finalizare' }; rr(); return; }
        UI.confirma('Confirmați închiderea', 'Sunteți sigur că doriți să închideți cazul?', function () {
          var toate = activitati(active(c.requirements)).filter(function (a) { return a.confirmed !== false; });
          if (!toate.length || !toate.every(incheiata)) {
            stDet.erori = { general: 'Nu puteți continua – toate activitățile trebuie să aibă statut „Anulat” sau „Realizat”.' }; rr(); return;
          }
          if (d.criza) c.monitorizare = copie(d);
          c.date.PiasExecution = c.date.PiasPreparation;   /* ca pe DEV (EditPiasExecutionCommand) */
          treci(c, 'Execution', rr);
        });
      }, true ]
    ]));
    return box;
  }

  function revizuire(c, rr) {
    var d = stDet.d || (stDet.d = { data: azi(), canal: '', necesitati: copie(c.requirements) });
    var er = stDet.erori, rev = c.revizuiri[c.revizuiri.length - 1], min = rev ? rev.data : c.date.PiasPreparation;
    /* Activitățile încheiate înainte de această revizuire rămân blocate. */
    function blocata(n, a) {
      var vn = c.requirements.filter(function (x) { return x.den === n.den; })[0];
      var va = vn && vn.activitati.filter(function (x) { return x.name === a.name; })[0];
      return !!va && incheiata(va);
    }
    function trimite() {
      var e = {};
      pune(e, 'data', eroareData(d.data, min, azi(), 'Data completării este obligatorie'));
      pune(e, 'canal', gol(d.canal) && 'Canalul de comunicare este obligatoriu');
      d.necesitati.forEach(function (n, i) {
        if (n.confirmed === false) return;
        if (!active(n.activitati).length) e['n' + i] = 'Pentru o necesitate confirmată trebuie să fie adăugată cel puțin o activitate.';
        n.activitati.forEach(function (a, j) { if (a.confirmed !== false && !blocata(n, a)) valideazaActivitate(e, i + '.' + j, a, true); });
      });
      stDet.erori = e;
      if (Object.keys(e).length) { rr(); return; }
      var v = c.revizuiri.length + 1;
      d.necesitati.forEach(function (n) {
        if (n.confirmed !== false) n.activitati.forEach(function (a) {
          if (a.confirmed !== false && !blocata(n, a)) a.istoric.push({ versiune: String(v), autor: numeUser(eu()), data: d.data, text: a.comentariuRevizie });
        });
      });
      c.requirements = faraMarcaje(copie(d.necesitati));
      c.revizuiri.push({ versiune: v, data: d.data, canal: d.canal });
      c.masura = 'În lucru';
      jurnal(c, 'Revizuire PIS', [ { den: 'Versiune', nou: String(v) }, { den: 'Canal de comunicare', nou: d.canal } ]);
      UI.toast('Revizuirea a fost trimisă cu succes', null, 'ok');
      reseteaza('PiasExecution', true); window.scrollTo(0, 0); rr();
    }
    return el('div', [
      beneficiarul(c),
      panou('Detalii Monitorizare și Revizuire', null, el('div.formgrid', [
        camp({ label: 'Data completării', tip: 'date', obligatoriu: true, min: min, max: azi() }, d, 'data', er.data),
        camp({ label: 'Canal de comunicare', tip: 'select', obligatoriu: true, optiuni: DB.canalePis }, d, 'canal', er.canal)
      ])),
      el('div', d.necesitati.map(function (n, i) {
        if (n.confirmed === false) return null;
        return panou(n.den, n.nou ? cos(n.den, function () { d.necesitati.splice(i, 1); stDet.erori = {}; rr(); }) : null, [
          el('div', n.activitati.map(function (a, j) {
            if (a.confirmed === false) return null;
            if (blocata(n, a)) return panou(a.name, null, activitateVedere(a));
            return panou(a.name, a.nou ? cos(a.name, function () { n.activitati.splice(j, 1); stDet.erori = {}; rr(); }) : null,
              campuriActivitate(a, er, i + '.' + j, true).concat([ el('div.mt-12', istoricComentarii(a)) ]), { cls: '.masura--form' });
          })),
          er['n' + i] ? el('div.field__err.mb-12', er['n' + i]) : null,
          adaugaActivitate(c, n, rr)
        ]);
      })),
      adaugari(c, d, rr),
      butoane([ [ 'Anulează', function () { reseteaza('PiasExecution', true); rr(); } ], [ 'Trimite revizuirea', trimite, true ] ])
    ]);
  }

  /* ================================================== 5. Închiderea cazului */
  function fazaInchidere(c, rr, editare) {
    var i = c.inchidere || {};
    if (!editare) {
      return card('Detaliile finalizării', el('div.dl', [
        UI.dlItem('Data executării', i.data ? UI.dataRo(i.data) : ''), UI.dlItem('Motivul închiderii', i.motiv), UI.dlItem('Concluzii', i.concluzii)
      ]));
    }
    var d = stDet.d || (stDet.d = { data: '', motiv: '', concluzii: '' }), min = dataPrecedenta(c, 'Execution');
    return el('div', [
      card('Detaliile finalizării', formularInchidere(c, d, stDet.erori, min)),
      butoane([ [ 'Închide PIS', function () {
        stDet.erori = valideazaInchidere(d, min);
        if (Object.keys(stDet.erori).length) { rr(); return; }
        inchide(c, copie(d), 'Închis planificat', 'Realizat');
      }, true ] ])
    ]);
  }

  var ETAPE = { Referral: fazaReferire, ServiceEvaluation: fazaEvaluare, PiasPreparation: fazaElaborare,
                PiasExecution: fazaMonitorizare, Execution: fazaInchidere };

  return { render: render, renderLista: renderLista };
})();
