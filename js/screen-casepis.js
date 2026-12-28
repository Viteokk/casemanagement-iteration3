/* Ecran: Caz PIS (Nivel 2) — reconstruit după codul sursă real
   (owa/domains/case-pis: case-pis-referring.component.ts, case-pis.ts, i18n/ro.json).

   Fluxul de Referire are exact 5 pași, cu 3 roluri reale (nu 7 pași cu „Direcție de profil”
   / „Specialist” cum descrie ToR RO la UC-CASE3-23):
     1. Atribuire șef serviciu           — rol Boss           (mapat pe Șef STAS)
     2. Atribuire manager de caz în serviciu — rol ServiceBoss (mapat pe Șef Serviciu)
     3. Examinare dosar (Complet/Incomplet)  — rol ServiceManager (Manager de caz în serviciu)
     4. Recomandare șef de serviciu       — rol ServiceBoss
     5. Luare deciziei (Admis/Lista de așteptare/Neadmis + tip plată) — rol Boss
   Suspendarea/reactivarea serviciului sunt reale la acest nivel (case-pis-suspend) —
   spre deosebire de Nivel 1, unde suspendarea nu există în platformă. */

var ScreenCasePis = (function () {
  var el = UI.el;

  /* Starea listei. meniu = selectorul deschis ('stari', 'etape', 'servicii'...). */
  var stLista = {
    q: '', deLa: '', panaLa: '',
    stari: [], etape: [], servicii: [], atas: [], stas: [], manager: '', masuri: [],
    pagina: 1, marimePagina: 10,
    meniu: null
  };
  var stDet = { tab: null };

  /* ================================================== listă
     Reproduce owa-case-pis-list: doar titlul, apoi owa-case-pis-data-table —
     căutare + interval de date pe primul rând, cinci selectoare pe al doilea,
     tabelul nex-table cu paginare și meniul „⋯" de pe rând. */

  /* Culoarea bulinei din owa-outline-badge, după hărțile din case-pis-status,
     case-pis-phase și case-pis-activity-status. Cheile sunt textele din ro.json. */
  var BULINA_STARE = {
    'Fără': 'default', 'Incomplet': 'warning', 'Complet': 'success',
    'Închis neplanificat': 'destructive', 'Lista de așteptare': 'default',
    'Activ': 'warning', 'Închis planificat': 'success', 'Admis': 'success',
    'În lucru': 'warning', 'Suspendat': 'destructive'
  };
  var BULINA_ETAPA = {
    Referral: 'success', ServiceEvaluation: 'warning', PiasPreparation: 'destructive',
    PiasExecution: 'tertiary', Execution: 'muted'
  };
  var BULINA_MASURA = { 'Nou': 'default', 'În lucru': 'warning', 'Realizat': 'success', 'Anulat': 'destructive' };

  /* Stările din filtru: cele folosite de machetă + „Suspendat" (setat la suspendarea cazului general). */
  var STARI_PIS = ['În lucru', 'Admis', 'Neadmis', 'Lista de așteptare', 'Închis planificat', 'Închis neplanificat', 'Suspendat'];
  /* InterventionMeasureStatuses — filtrul „Statut" */
  var STARI_MASURA = ['Referit', 'Admis', 'În așteptare', 'Realizat', 'Anulat', 'Neadmis', 'În lucru', 'Suspendat'];
  /* Stările în care cazul se poate edita (Start / InWaiting în columns.ts). */
  var STARI_EDITABILE = ['În lucru', 'Activ', 'Lista de așteptare', 'În lista de așteptare'];

  /* Statutul măsurii de intervenție: primul statut de activitate din PIS. */
  function statutMasura(c) {
    var out = '';
    (c.requirements || []).some(function (r) {
      return (r.activitati || []).some(function (a) { if (a.status) { out = a.status; return true; } return false; });
    });
    return out;
  }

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
          var editare = poateEdita(c);
          return el('tr', [
            el('td', el('a.es-cell.es-cell--link', { href: '#/casepis/' + c.id }, c.id)),
            el('td', el('span.es-cell.es-cell--name', String(c.beneficiar || '').toUpperCase())),
            el('td', el('span.es-cell', c.idnp ? DB.idnpMascat(c.idnp) : '')),
            el('td', u ? u.nume : ''),
            el('td', ES.badgeContur(c.statutGeneral, BULINA_STARE[c.statutGeneral])),
            el('td', masura ? ES.badgeContur(masura, BULINA_MASURA[masura]) : ''),
            el('td', ES.badgeContur(DB.etapaPisDen(c.etapa), BULINA_ETAPA[c.etapa])),
            el('td', el('span.es-cell', UI.dataRo(c.dataCreare))),
            el('td', ES.butonRand(c.id, 'Acțiuni pentru ' + c.id, function () {
              return [ { ico: editare ? 'pencil' : 'eye', text: editare ? 'Editare' : 'Vizualizare',
                         href: '#/casepis/' + c.id } ];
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

  /* ================================================== detaliu */
  function render(root, params) {
    var caz = DB.cazPis(params.id);
    UI.clear(root);
    if (!caz) { root.appendChild(el('div.alert.alert--err', 'Cazul PIS ' + params.id + ' nu există.')); return; }
    if (stDet.cazId !== caz.id) { stDet.cazId = caz.id; stDet.tab = caz.etapa; }
    var rerender = function () { render(root, params); };

    var serviciu = DB.serviciu(caz.serviciu) || {};
    var etapaIdx = DB.etapaPisIndex(caz.etapa);

    root.appendChild(UI.crumbs([ { text: 'Caz PIS', href: '#/casepis' }, { text: caz.id } ]));
    var etapaTab = stDet.printTot ? null : DB.etapePis.filter(function (e) { return e.key === stDet.tab; })[0];
    root.appendChild(el('div.cmp-doar-print.printtitlu', [
      el('div.printtitlu__den', 'Raport dosar PIS'),
      etapaTab ? el('div.printtitlu__etapa', etapaTab.den) : null
    ]));
    root.appendChild(el('div.case-head', [
      el('div.case-head__top', [
        el('div.case-head__id', [
          el('h1', 'ID caz ' + caz.id),
          el('span.pill--stage', DB.etapaPisDen(caz.etapa))
        ]),
        el('div.case-head__right', [
          el('a.btn.btn--soft', { href: '#/caz/' + caz.caz }, 'Vezi Cazul General'),
          meniuAcțiuniPis(caz, rerender)
        ])
      ]),
      el('div.meta-line', [
        el('span', ['Manager de caz serviciu', el('b', (DB.user(caz.referire.managerServiciu) || {}).nume || 'neatribuit')]),
        el('span', ['Persoană', el('b', String(caz.beneficiar).toUpperCase())]),
        el('span', ['IDNP', el('b.t-mono', DB.idnpMascat(caz.idnp))]),
        el('span', ['Organizație', el('b', (DB.org(caz.org) || {}).den)])
      ])
    ]));

    root.appendChild(el('div.hstack.mb-16', [
      el('span.dotbadge', [ el('i', { style: 'background:var(--' + DB.culoareStatusPis(caz.statutGeneral) + '-dot)' }), caz.statutGeneral ]),
      serviciu.den ? el('span.badge.badge--mute', serviciu.den) : null,
      serviciu.contraPlata ? el('span.badge.badge--warn', 'serviciu contra plată' + (caz.referire.tipPlata ? ' · ' + caz.referire.tipPlata : '')) : null
    ]));

    root.appendChild(el('div.tabs', DB.etapePis.map(function (e, i) {
      var blocat = i > etapaIdx;
      return el('button.tab' + (stDet.tab === e.key ? '.is-active' : ''), {
        disabled: blocat,
        title: blocat ? 'Etapă viitoare — indisponibilă până la avansarea cazului' : null,
        onclick: function () { stDet.tab = e.key; rerender(); }
      }, e.den);
    })));

    /* Raportul complet: toate etapele parcurse, una după alta, doar la tipărire. */
    if (stDet.printTot) {
      DB.etapePis.slice(0, etapaIdx + 1).forEach(function (e) {
        root.appendChild(el('div.printetapa', e.den));
        root.appendChild(fazaPis(e.key, caz, rerender));
      });
    } else {
      root.appendChild(fazaPis(stDet.tab, caz, rerender));
    }
  }

  function fazaPis(key, caz, rerender) {
    switch (key) {
      case 'Referral': return fazaReferire(caz, rerender);
      case 'ServiceEvaluation': return fazaEvaluareServiciu(caz);
      case 'PiasPreparation': return fazaElaborarePis(caz);
      case 'PiasExecution': return fazaMonitorizarePis(caz);
      case 'Execution': return fazaInchiderePis(caz);
      default: return el('div.empty', 'Etapă necunoscută.');
    }

  }

  /* ---- meniul Acțiuni la nivel PIS ---- */
  function meniuAcțiuniPis(caz, rerender) {
    var box = el('div.rowmenu');
    var lista = null;
    function scoate() { if (lista) { lista.remove(); lista = null; } }
    var poateSuspenda = caz.statutGeneral === 'Admis';
    var poateReactiva = caz.statutGeneral === 'Suspendat';
    function imprima(tot) {
      stDet.printTot = tot; rerender();
      requestAnimationFrame(function () { window.print(); stDet.printTot = false; rerender(); });
    }
    box.appendChild(el('button.btn.btn--soft', { onclick: function (e) {
      e.stopPropagation();
      if (lista) { scoate(); return; }
      lista = el('div.rowmenu__list', [
        el('button', { disabled: !poateSuspenda, onclick: function () { scoate(); suspendaServiciu(caz, rerender); } }, '⏸ Suspendare serviciu'),
        el('button', { disabled: !poateReactiva, onclick: function () {
          scoate(); caz.statutGeneral = 'Admis';
          caz.referire.istoric.push({ data: UI.acum(), text: 'Serviciul a fost reactivat cu succes' });
          UI.toast('Serviciul a fost reactivat cu succes', null, 'ok'); rerender();
        } }, '▶ Reactivare serviciu'),
        el('hr'),
        /* Imprimare = raportul complet; Imprimare etapă = doar etapa deschisă în tab. */
        el('button', { onclick: function () { scoate(); imprima(true); } }, '🖶 Imprimare'),
        el('button', { onclick: function () { scoate(); imprima(false); } }, '🖶 Imprimare etapă')
      ]);
      box.appendChild(lista);
      setTimeout(function () { document.addEventListener('click', function inchide() { scoate(); document.removeEventListener('click', inchide); }); }, 0);
    } }, ['Acțiuni ▾']));
    return box;
  }

  function suspendaServiciu(caz, rerender) {
    var motiv = '', comentariu = '';
    var m = UI.modal({
      titlu: 'Suspendarea serviciului',
      body: el('div.formgrid', [
        UI.field({ label: 'Motivul', tip: 'select', obligatoriu: true, wide: true, optiuni: DB.motiveSuspendarePis,
          onchange: function (e) { motiv = e.target.value; m.setActiuni(actiuni()); } }),
        el('div.span-2', UI.field({ label: 'Comentarii', tip: 'textarea', rows: 2, wide: true,
          oninput: function (e) { comentariu = e.target.value; } }))
      ])
    });
    function actiuni() {
      return [
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Suspendă serviciul', tip: 'primary', disabled: !motiv, onclick: function () {
            caz.statutGeneral = 'Suspendat';
            caz.referire.istoric.push({ data: UI.acum(), text: 'Serviciul a fost suspendat cu succes — ' + motiv });
            m.close(); UI.toast('Serviciul a fost suspendat cu succes', null, 'ok'); rerender();
          } }
      ];
    }
    m.setActiuni(actiuni());
  }

  /* ---- Faza Referire — sub-fluxul cu 5 pași și 3 roluri ---- */
  function fazaReferire(caz, rerender) {
    var r = caz.referire;
    var pasIdx = DB.pasReferireIndex(r.pas);
    var rolCurent = App.rol();
    var box = el('div');

    /* istoric referire — accordion, ca în componenta reală */
    if (r.istoric.length) {
      box.appendChild(el('div.card--collapse.card', [
        el('div.card__head', { onclick: function (e) { e.currentTarget.parentNode.classList.toggle('is-closed'); } }, [
          el('h2', 'Istoric referire'), el('span.chev', '▾')
        ]),
        el('div.card__body', r.istoric.slice().reverse().map(function (h) {
          return el('div.kv', [ el('b', UI.dataOra(h.data) + ' — '), h.text ]);
        }))
      ]));
    }

    /* stepper cu cei 5 pași */
    box.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Fluxul de referire')),
      el('div.card__body', el('div.stepper', DB.pasiReferire.map(function (p, i) {
        var cls = i < pasIdx || r.finalizata ? '.is-done' : (i === pasIdx ? '.is-current' : '');
        return el('div.step' + cls, { title: p.den + ' — ' + (DB.roluri.filter(function (x) { return x.id === p.rol; })[0] || {}).den },
          [ el('span.step__n', (i < pasIdx || r.finalizata) ? '✓' : (i + 1)), p.den ]);
      })))
    ]));

    /* rezumat pas cu pas (echivalentul cardurilor „atribuire curentă” din codul real) */
    box.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Atribuire curentă')),
      el('div.card__body', el('div.dl', [
        UI.dlItem('Șef serviciu atribuit', (DB.user(r.sefServiciu) || {}).nume || 'neatribuit'),
        UI.dlItem('Manager de caz în serviciu atribuit', (DB.user(r.managerServiciu) || {}).nume || 'neatribuit'),
        UI.dlItem('Statut verificare dosar', r.examinare ? el('span.badge.badge--' + (r.examinare === 'Complet' ? 'ok' : 'warn'), r.examinare) : ''),
        UI.dlItem('Recomandare șef serviciu', r.recomandare ? el('span.badge.badge--' + DB.culoareStatusPis(r.recomandare === 'Lista de așteptare' ? 'Lista de așteptare' : r.recomandare), r.recomandare) : ''),
        UI.dlItem('Decizie', r.decizie ? el('span.badge.badge--' + DB.culoareStatusPis(r.decizie === 'Lista de așteptare' ? 'Lista de așteptare' : r.decizie), r.decizie) : '')
      ]))
    ]));

    if (r.finalizata) {
      box.appendChild(el('div.alert.alert--' + (r.decizie === 'Admis' ? 'ok' : (r.decizie === 'Neadmis' ? 'err' : 'info')), [
        el('span.alert__ico', '●'),
        el('div', { html: '<b>Referirea este finalizată.</b> Decizie: ' + r.decizie +
          (r.tipPlata ? ' · tip plată: ' + r.tipPlata : '') + (r.decizieComentariu ? '<br>' + r.decizieComentariu : '') })
      ]));
      return box;
    }

    var pasCurent = DB.pasiReferire[pasIdx];
    var potActiona = rolCurent.id === pasCurent.rol;

    if (!potActiona) {
      box.appendChild(el('div.alert.alert--warn', [
        el('span.alert__ico', '🔒'),
        el('div', { html: 'Pasul curent — <b>' + pasCurent.den + '</b> — aparține rolului <b>' +
          (DB.roluri.filter(function (x) { return x.id === pasCurent.rol; })[0] || {}).den +
          '</b>. Comută rolul din bara de sus ca să poți acționa.' })
      ]));
      return box;
    }

    box.appendChild(panouPasReferire(caz, pasCurent, rerender));
    return box;
  }

  function panouPasReferire(caz, pas, rerender) {
    var r = caz.referire;
    var corp = el('div.card__body');
    var card = el('div.card', [ el('div.card__head', el('h2', pas.den)), corp ]);

    function avanseaza(pasNou, textIstoric) {
      r.pas = pasNou;
      r.istoric.push({ data: UI.acum(), text: textIstoric });
      rerender();
    }

    if (pas.key === 'AssignServiceBoss') {
      var sel1 = '';
      corp.appendChild(el('div.formgrid', [
        UI.field({ label: 'Alege șef serviciu', tip: 'select', obligatoriu: true, wide: true,
          optiuni: DB.utilizatori.filter(function (u) { return u.rol === 'Șef Serviciu'; }).map(function (u) { return { value: u.id, text: u.nume }; }),
          onchange: function (e) { sel1 = e.target.value; btn1.disabled = !sel1; } }) ]));
      var btn1 = el('button.btn.btn--primary.mt-16', { disabled: true, onclick: function () {
        r.sefServiciu = sel1;
        avanseaza('AssignServiceManager', 'Referirea a fost actualizată cu succes — atribuit Șef Serviciu ' + DB.user(sel1).nume);
        UI.toast('Referirea a fost actualizată cu succes', null, 'ok');
      } }, 'Confirmă');
      corp.appendChild(btn1);

    } else if (pas.key === 'AssignServiceManager') {
      var sel2 = '';
      corp.appendChild(el('div.formgrid', [
        UI.field({ label: 'Alege manager de caz în serviciu', tip: 'select', obligatoriu: true, wide: true,
          optiuni: DB.utilizatori.filter(function (u) { return u.rol === 'Manager de caz în serviciu'; }).map(function (u) { return { value: u.id, text: u.nume }; }),
          onchange: function (e) { sel2 = e.target.value; btn2.disabled = !sel2; } }) ]));
      var btn2 = el('button.btn.btn--primary.mt-16', { disabled: true, onclick: function () {
        r.managerServiciu = sel2;
        avanseaza('ServiceManagerDecision', 'Referirea a fost actualizată cu succes — atribuit Manager de caz în serviciu ' + DB.user(sel2).nume);
        UI.toast('Referirea a fost actualizată cu succes', null, 'ok');
      } }, 'Confirmă');
      corp.appendChild(btn2);
      corp.appendChild(el('button.btn.btn--danger.mt-8', { style: 'margin-left:8px', onclick: function () {
        refuzaAtribuire(caz, rerender, 'Șeful de serviciu a refuzat atribuirea');
      } }, 'Refuz atribuire'));

    } else if (pas.key === 'ServiceManagerDecision') {
      var data3 = '2026-08-03', status3 = '', comentariu3 = '';
      corp.appendChild(el('div.formgrid', [
        UI.field({ label: 'Data completării', tip: 'date', obligatoriu: true, value: data3,
          onchange: function (e) { data3 = e.target.value; } }),
        UI.field({ label: 'Statut verificare dosar', tip: 'select', obligatoriu: true,
          optiuni: ['Complet', 'Incomplet'],
          onchange: function (e) { status3 = e.target.value; redeseneaza(); } })
      ]));
      var zonaComentariu = el('div');
      corp.appendChild(zonaComentariu);
      var btn3 = el('button.btn.btn--primary.mt-16', { disabled: true, onclick: function () {
        r.examinare = status3; r.examinareComentariu = comentariu3;
        if (status3 === 'Incomplet') {
          r.istoric.push({ data: UI.acum(), text: 'Referirea a fost actualizată cu succes — dosar incomplet: ' + comentariu3 });
          UI.toast('Referirea a fost actualizată cu succes', 'Dosarul rămâne la statutul „Incomplet” până la o nouă examinare.', 'warn');
          rerender(); return;
        }
        avanseaza('ServiceBossRecommendation', 'Examinare dosar: Complet');
        UI.toast('Referirea a fost actualizată cu succes', null, 'ok');
      } }, 'Confirmă');
      function redeseneaza() {
        UI.clear(zonaComentariu);
        if (status3 === 'Incomplet') {
          zonaComentariu.appendChild(UI.field({ label: 'Comentariu', tip: 'textarea', rows: 3, obligatoriu: true, wide: true,
            oninput: function (e) { comentariu3 = e.target.value; btn3.disabled = !comentariu3.trim(); } }));
          btn3.disabled = true;
        } else { btn3.disabled = !status3; }
      }
      corp.appendChild(btn3);
      corp.appendChild(el('button.btn.btn--danger.mt-8', { style: 'margin-left:8px', onclick: function () {
        refuzaAtribuire(caz, rerender, 'Managerul de caz în serviciu a refuzat atribuirea');
      } }, 'Refuz atribuire'));

    } else if (pas.key === 'ServiceBossRecommendation') {
      var status4 = '', comentariu4 = '';
      corp.appendChild(el('div.formgrid', [
        UI.field({ label: 'Alege statutul recomandat', tip: 'select', obligatoriu: true,
          optiuni: ['Admis', 'Lista de așteptare', 'Neadmis'],
          onchange: function (e) { status4 = e.target.value; redeseneaza4(); } }) ]));
      var zc4 = el('div'); corp.appendChild(zc4);
      var btn4 = el('button.btn.btn--primary.mt-16', { disabled: true, onclick: function () {
        r.recomandare = status4; r.recomandareComentariu = comentariu4;
        avanseaza('BossDecision', 'Recomandare șef serviciu: ' + status4);
        UI.toast('Referirea a fost actualizată cu succes', null, 'ok');
      } }, 'Confirmă');
      function redeseneaza4() {
        UI.clear(zc4);
        if (status4 === 'Neadmis' || status4 === 'Lista de așteptare') {
          zc4.appendChild(UI.field({ label: 'Comentariu', tip: 'textarea', rows: 3, obligatoriu: true, wide: true,
            oninput: function (e) { comentariu4 = e.target.value; btn4.disabled = !comentariu4.trim(); } }));
          btn4.disabled = true;
        } else { btn4.disabled = !status4; }
      }
      corp.appendChild(btn4);

    } else if (pas.key === 'BossDecision') {
      var serviciu = DB.serviciu(caz.serviciu) || {};
      var status5 = '', tipPlata5 = '', motiv5 = '', comentariu5 = '';
      corp.appendChild(el('div.formgrid', [
        UI.field({ label: 'Alege deciziei', tip: 'select', obligatoriu: true,
          optiuni: ['Admis', 'Lista de așteptare', 'Neadmis'],
          onchange: function (e) { status5 = e.target.value; redeseneaza5(); } }) ]));
      var zc5 = el('div'); corp.appendChild(zc5);
      var btn5 = el('button.btn.btn--primary.mt-16', { disabled: true, onclick: function () {
        r.decizie = status5; r.decizieComentariu = comentariu5; r.motivNeadmis = motiv5 || null;
        r.tipPlata = tipPlata5 || null; r.finalizata = true; r.pas = 'BossDecision';
        caz.statutGeneral = status5;
        if (status5 === 'Admis') caz.etapa = 'ServiceEvaluation';
        r.istoric.push({ data: UI.acum(), text: 'Decizie: ' + status5 + (tipPlata5 ? ' · tip plată: ' + tipPlata5 : '') + (motiv5 ? ' · motiv: ' + motiv5 : '') });
        UI.toast('Referirea a fost actualizată cu succes', status5 === 'Admis' ? 'Beneficiarul a fost admis în serviciu.' : status5, status5 === 'Admis' ? 'ok' : 'warn');
        rerender();
      } }, 'Confirmă decizia');
      function redeseneaza5() {
        UI.clear(zc5);
        var campuri = [];
        if (serviciu.contraPlata && (status5 === 'Admis' || status5 === 'Lista de așteptare')) {
          campuri.push(UI.field({ label: 'Tipul de plată', tip: 'select', obligatoriu: true,
            optiuni: ['Gratis', 'Plată parțială', 'Plată integrală'],
            onchange: function (e) { tipPlata5 = e.target.value; verifica(); } }));
        }
        if (status5 === 'Neadmis') {
          campuri.push(UI.field({ label: 'Motiv', tip: 'select', obligatoriu: true, optiuni: DB.motiveNeadmitere,
            onchange: function (e) { motiv5 = e.target.value; verifica(); } }));
        }
        if (status5 === 'Neadmis' || status5 === 'Lista de așteptare') {
          campuri.push(el('div.span-2', UI.field({ label: 'Comentariu', tip: 'textarea', rows: 3, obligatoriu: true, wide: true,
            oninput: function (e) { comentariu5 = e.target.value; verifica(); } })));
        }
        campuri.forEach(function (c) { zc5.appendChild(c); });
        verifica();
        function verifica() {
          var ok = !!status5;
          if (serviciu.contraPlata && (status5 === 'Admis' || status5 === 'Lista de așteptare') && !tipPlata5) ok = false;
          if (status5 === 'Neadmis' && !motiv5) ok = false;
          if ((status5 === 'Neadmis' || status5 === 'Lista de așteptare') && !comentariu5.trim()) ok = false;
          btn5.disabled = !ok;
        }
      }
      corp.appendChild(btn5);
    }

    return card;
  }

  function refuzaAtribuire(caz, rerender, text) {
    var comentariu = '';
    var m = UI.modal({
      titlu: 'Anulare atribuire', sub: 'Vă rugăm să indicați motivul anulării referirii',
      body: UI.field({ label: 'Comentariu', tip: 'textarea', rows: 3, obligatoriu: true, wide: true,
        oninput: function (e) { comentariu = e.target.value; m.setActiuni(actiuni()); } })
    });
    function actiuni() {
      return [
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Confirmă', tip: 'danger', disabled: !comentariu.trim(), onclick: function () {
            caz.referire.istoric.push({ data: UI.acum(), text: text + ' — ' + comentariu });
            caz.referire.pas = 'AssignServiceBoss'; caz.referire.sefServiciu = null; caz.referire.managerServiciu = null;
            m.close(); UI.toast('Referirea a fost refuzată cu succes', null, 'warn'); rerender();
          } }
      ];
    }
    m.setActiuni(actiuni());
  }

  /* ---- celelalte 4 etape — rezumate read-only ---- */
  function fazaEvaluareServiciu(caz) {
    if (caz.statutGeneral !== 'Admis' && DB.etapaPisIndex(caz.etapa) < 1) {
      return el('div.card', el('div.card__body', el('div.empty', 'Această etapă devine disponibilă după admiterea în serviciu.')));
    }
    return el('div.card', [
      el('div.card__head', el('h2', 'Evaluare în serviciu')),
      el('div.card__body', el('div.dl', [
        UI.dlItem('Data completării', UI.dataRo(caz.dataCreare)),
        UI.dlItem('Necesități', (caz.requirements || []).map(function (r) { return r.den; }).join(', ') || '—'),
        UI.dlItem('Intervenție de criză', 'Infirmat')
      ]))
    ]);
  }

  function fazaElaborarePis(caz) {
    if (!caz.requirements.length) return el('div.card', el('div.card__body', el('div.empty', 'Această etapă nu a fost încă completată.')));
    return el('div.card', [
      el('div.card__head', el('h2', 'Detalii Elaborare PIS')),
      el('div.card__body.card__body--flush', caz.requirements.map(function (r) {
        return el('div.subcard', [
          el('div.subcard__head', [ el('h3', r.den), r.confirmed ? el('span.badge--slate.badge', 'Confirmat') : el('span.badge.badge--mute', 'Infirmat') ]),
          el('div.subcard__body', r.activitati.map(function (a) {
            return el('div.subcard.subcard--nested', [
              el('div.subcard__head', [ el('h3', a.name), el('span.badge.badge--ok', a.status) ]),
              el('div.subcard__body', el('div.dl.dl--tight', [
                UI.dlItem('Data de început', UI.dataRo(a.startDate)), UI.dlItem('Data de sfârșit', UI.dataRo(a.endDate)),
                UI.dlItem('Cantitate frecvență', String(a.frequencyCount)), UI.dlItem('Perioada frecvenței', a.frequencyPeriod),
                UI.dlItem('Persoana responsabilă', a.responsiblePerson), UI.dlItem('Funcția ocupată', a.job)
              ]))
            ]);
          }))
        ]);
      }))
    ]);
  }

  function fazaMonitorizarePis(caz) {
    return el('div.card', el('div.card__body', el('div.empty', 'Nu a fost trimisă nicio revizuire încă.')));
  }

  function fazaInchiderePis(caz) {
    if (caz.etapa !== 'Execution') return el('div.card', el('div.card__body', el('div.empty', 'Cazul este încă activ în serviciu.')));
    return el('div.card', [
      el('div.card__head', el('h2', 'Detaliile finalizării')),
      el('div.card__body', el('div.dl', [
        UI.dlItem('Statut', caz.statutGeneral),
        UI.dlItem('Motivul închiderii', 'Obiective realizate')
      ]))
    ]);
  }

  return { render: render, renderLista: renderLista };
})();
