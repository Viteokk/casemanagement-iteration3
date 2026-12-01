/* Acțiuni pe caz (transfer, tipărire), coada de aprobări și notificări.
   UC-CASE3-05/08 (transfer + aprobare Șef STAS — aliniat cu case-request-transfer/case-transfer
   reale), UC-CASE3-20 (acordul beneficiarului la transfer), UC-CASE3-21 (inițiere caz —
   restrictedConsentAboutPersonalDataProcess, real), UC-CASE3-25 (tipărire pe etapă).
   UC-CASE3-19 (EMD) rămâne marcat propunere acolo unde e folosit (screen-case.js). */

var CaseActions = (function () {
  var el = UI.el;

  /* ============================================ UC-08 + UC-20 — transfer cu acord (real) */
  function solicitaTransfer(caz, rerender) {
    var d = { catre: '', motiv: '', comentariu: '', acord: '' };
    var m;
    function actiuni() {
      return [
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Trimite spre aprobare', tip: 'primary',
          disabled: !(d.catre && d.motiv && d.acord), onclick: function () {
            var id = 'TR-2026-00' + (30 + DB.solicitariTransfer.length);
            DB.solicitariTransfer.unshift({
              id: id, cazuri: [caz.id], dela: caz.manager, catre: d.catre, motiv: d.motiv,
              comentariu: d.comentariu, acord: d.acord, data: UI.acum(), status: 'În așteptare aprobare'
            });
            caz.inTransfer = true;
            DB.notificari.unshift({
              id: 'n' + (DB.notificari.length + 1), catre: 'u6', tip: 'Solicitare de transfer',
              data: UI.acum(), citita: false, uc: 'requestTransfer (real)', link: '#/aprobari',
              text: (DB.user(caz.manager) || {}).nume + ' solicită transferul cazului ' + caz.id +
                    ' către ' + DB.user(d.catre).nume + '. Motiv: ' + d.motiv + '.'
            });
            istoric(caz, 'Solicitarea de transfer a fost trimisă cu succes', 'Către ' + DB.user(d.catre).nume + ' · ' + d.motiv);
            m.close();
            UI.toast('Solicitarea de transfer a fost trimisă cu succes', 'Statut: „În așteptare aprobare”.', 'ok');
            rerender();
          } }
      ];
    }
    m = UI.modal({
      titlu: 'Solicită transfer caz',
      latime: 'lg',
      body: el('div', [
        el('div.alert.alert--warn', [ el('span.alert__ico', '⚠'),
          el('div', 'Fără acordul beneficiarului pentru transfer, solicitarea nu poate fi trimisă.') ]),
        el('div.formgrid.mt-16', [
          UI.field({ label: 'Manager de caz destinatar', tip: 'select', obligatoriu: true, wide: true,
            optiuni: DB.utilizatori.filter(function (u) { return u.rol === 'Manager de caz ASC' && u.id !== caz.manager; })
                       .map(function (u) { return { value: u.id, text: u.nume + ' · ' + (DB.org(u.org) || {}).den }; }),
            onchange: function (e) { d.catre = e.target.value; m.setActiuni(actiuni()); } }),
          UI.field({ label: 'Motivul transferului', tip: 'select', obligatoriu: true, wide: true,
            optiuni: ['Concediu / absență prelungită', 'Încetarea raporturilor de muncă',
                      'Reechilibrarea volumului de lucru', 'Schimbarea zonei de deservire', 'Alt motiv'],
            onchange: function (e) { d.motiv = e.target.value; m.setActiuni(actiuni()); } }),
          el('div.span-2', UI.field({ label: 'Comentarii suplimentare', tip: 'textarea', rows: 2, wide: true,
            oninput: function (e) { d.comentariu = e.target.value; } })),
          el('div.span-2.field', [
            el('label', [ 'Adăugați acordul beneficiarului pentru transferul cazului', el('span.req', '*') ]),
            el('div.hstack', [
              el('button.btn', { onclick: function (e) {
                d.acord = 'Acord beneficiar — 03.08.2026.pdf';
                e.target.parentNode.querySelector('.nume-fisier').textContent = d.acord;
                m.setActiuni(actiuni());
              } }, '📎 Atașează acordul'),
              el('span.nume-fisier.t-sm.t-mute', 'niciun fișier ales')
            ])
          ])
        ])
      ])
    });
    m.setActiuni(actiuni());
  }

  /* ============================================ UC-19 — EMD în monitorizare/revizuire (propunere) */
  function gestioneazaEMD(caz, rerender) {
    if (!caz.emdMonitorizare) caz.emdMonitorizare = [];
    var m;
    function corp() {
      return el('div', [
        el('div.mt-16', UI.tabel({
          coloane: [
            { key: 'nume', den: 'Specialist', render: function (s) {
                return el('div.cellstack', [ el('span', s.nume), el('small', s.institutie) ]); } },
            { key: 'rol', den: 'Rol în EMD' },
            { key: 'act', den: '', render: function (s) {
                var inclus = caz.emdMonitorizare.indexOf(s.id) !== -1;
                return el('button.btn.btn--sm' + (inclus ? '.btn--danger' : ''), { onclick: function () {
                  if (inclus) caz.emdMonitorizare.splice(caz.emdMonitorizare.indexOf(s.id), 1); else caz.emdMonitorizare.push(s.id);
                  istoric(caz, inclus ? 'Membru EMD eliminat' : 'Membru EMD adăugat', s.nume + ' (' + s.rol + ')');
                  redeseneaza();
                } }, inclus ? 'Elimină' : 'Adaugă'); } }
          ],
          randuri: DB.specialistiEMD
        }))
      ]);
    }
    function redeseneaza() {
      var b = m.root.querySelector('.modal__body'); UI.clear(b); b.appendChild(corp());
    }
    m = UI.modal({ titlu: 'Echipa Multidisciplinară', latime: 'lg', body: el('div'),
      actiuni: [ { text: 'Închide', tip: 'primary', onclick: function () { m.close(); rerender(); } } ] });
    redeseneaza();
  }

  /* ============================================ inițiere caz nou — UC-CASE3-21 real (bifă de consimțământ) */
  function cazNou(dupa) {
    var d = { idnp: '', org: '', manager: '', faraAcord: false, justificare: '' };
    var m;
    function actiuni() {
      return [
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Inițiază cazul', tip: 'primary',
          disabled: !(d.idnp && d.org && d.manager),
          onclick: function () {
            var b = DB.beneficiar(d.idnp) || {};
            var id = 'NOU' + Date.now().toString().slice(-6);
            var azi = '2026-08-03';
            DB.cazuri.unshift({
              id: id, idnp: d.idnp, beneficiar: (b.nume || '') + ' ' + (b.prenume || ''),
              org: d.org, manager: d.manager, status: 'Activ', etapa: 'Initiation',
              dataCreare: azi, vulnerabilitati: [],
              ultimaMonitorizare: '', ultimaRevizuire: '', ultimaModificare: UI.acum(),
              faraAcordDate: d.faraAcord, gospodarie: b.gospodarie || '', serviciu: null,
              activitate: false, inTransfer: false, archiveMeasuresVisible: false,
              initiere: { data: azi, ora: '10:00', localitate: (DB.org(d.org) || {}).den, tip: 'Autosesizare',
                          acordSemnat: !d.faraAcord, restrictedAcord: d.faraAcord, justificareRestricted: d.justificare },
              evalInit: null, evalComplexa: null, pia: null, monitorizare: null,
              sesizari: [], documente: [], formulareCompletate: [],
              istoric: [ { data: UI.acum(), actiune: 'Caz creat cu succes',
                detaliu: d.faraAcord ? 'Caz special — victima refuză semnarea acordului privind datele personale' : 'Caz standard',
                user: App.rol().utilizator } ]
            });
            m.close();
            UI.toast('Caz a fost creat cu succes', id, 'ok');
            location.hash = '#/caz/' + id;
            if (dupa) dupa();
          } }
      ];
    }
    function corp() {
      return el('div', [
        el('div.formgrid', [
          UI.field({ label: 'Persoană (IDNP)', tip: 'select', obligatoriu: true, wide: true,
            optiuni: DB.beneficiari.filter(function (b) { return !b.faraIdnp; })
                       .map(function (b) { return { value: b.idnp, text: b.nume + ' ' + b.prenume + ' · ' + b.idnp }; }),
            onchange: function (e) { d.idnp = e.target.value; m.setActiuni(actiuni()); } }),
          UI.field({ label: 'Localitate (ASC)', tip: 'select', obligatoriu: true,
            optiuni: DB.organizatii.filter(function (o) { return o.nivel === 'ASC'; })
                       .map(function (o) { return { value: o.id, text: o.den }; }),
            onchange: function (e) { d.org = e.target.value; m.setActiuni(actiuni()); } }),
          UI.field({ label: 'Manager de Caz', tip: 'select', obligatoriu: true,
            optiuni: DB.utilizatori.filter(function (u) { return u.rol === 'Manager de caz ASC'; })
                       .map(function (u) { return { value: u.id, text: u.nume }; }),
            onchange: function (e) { d.manager = e.target.value; m.setActiuni(actiuni()); } }),
          el('div.span-2', el('label.check', [
            el('input', { type: 'checkbox', checked: d.faraAcord, onchange: function (e) {
              d.faraAcord = e.target.checked; redeseneaza();
            } }),
            el('span', [
              'Subiectul datelor cu caracter personal este victima violenței sau infracțiunii și refuză să semneze acordul privind prelucrarea datelor cu caracter personal',
              el('small', 'Până la bifarea acordului general, vor fi disponibile doar vulnerabilitățile legate de violență / infracțiune.')
            ])
          ]))
        ]),
        d.faraAcord ? el('div.formgrid.mt-12', [
          el('div.span-2', UI.field({ label: 'Justificare', tip: 'textarea', rows: 2, wide: true,
            value: d.justificare, oninput: function (e) { d.justificare = e.target.value; } }))
        ]) : null
      ]);
    }
    function redeseneaza() {
      var b = m.root.querySelector('.modal__body'); UI.clear(b); b.appendChild(corp()); m.setActiuni(actiuni());
    }
    m = UI.modal({ titlu: 'Adaugă caz', latime: 'lg', body: el('div') });
    redeseneaza();
  }

  /* ---------- helper istoric caz ---------- */
  function istoric(caz, actiune, detaliu) {
    if (!caz.istoric) caz.istoric = [];
    caz.istoric.push({ data: UI.acum(), actiune: actiune, detaliu: detaliu, user: App.rol().utilizator });
    caz.ultimaModificare = UI.acum();
  }

  /* ============================================ ecran: coada de aprobări (UC-08)
     Reproduce approval-workflow din platformă: titlul „Flux de aprobări", tabul
     „Managementul cazurilor", filtrele cu etichetă (Data, Solicitant, Categoria)
     și tabelul cu Aprobă / Respinge pe rând. Coloanele Acord beneficiar și
     Status, cu filtrul de status, sunt ale machetei (platforma arată doar
     cererile în așteptare). */
  var IN_ASTEPTARE = 'În așteptare aprobare';
  var stA = { data: '', solicitanti: [], categorii: [], stari: [ IN_ASTEPTARE ],
              pagina: 1, marimePagina: 10, meniu: null };

  /* bulina din owa-outline-badge, pe starea cererii (ApprovalStatus + Retrasă) */
  var BULINA_CERERE = {
    'În așteptare aprobare': 'warning', 'Aprobat': 'success', 'Respins': 'destructive', 'Retrasă': 'tertiary'
  };
  /* approvalWorkflow.categories — toate cererile machetei sunt transferuri */
  var CATEGORII = [ { value: 'CsmCaseTransfer', text: 'Transfer caz' } ];

  function categorie(s) { return s.tip || 'CsmCaseTransfer'; }
  function numeUser(id) { return (DB.user(id) || {}).nume || ''; }

  function renderAprobari(root) {
    stA.meniu = null;
    ES.inchideMeniuRand();
    deseneazaAprobari(root);
  }

  function deseneazaAprobari(root) {
    var st = stA;
    var rr = function () { deseneazaAprobari(root); };
    ES.leaga(st, rr, '#/aprobari');

    var potAproba = App.rol().den === 'Șef STAS';
    var azi = UI.acum().slice(0, 10);

    /* solicitanții existenți, pentru filtru */
    var solicitanti = [];
    DB.solicitariTransfer.forEach(function (s) {
      if (!solicitanti.some(function (x) { return x.value === s.dela; })) {
        solicitanti.push({ value: s.dela, text: numeUser(s.dela) });
      }
    });

    var randuri = DB.solicitariTransfer.filter(function (s) {
      if (st.data && String(s.data).slice(0, 10) !== st.data) return false;
      if (st.solicitanti.length && st.solicitanti.indexOf(s.dela) === -1) return false;
      if (st.categorii.length && st.categorii.indexOf(categorie(s)) === -1) return false;
      if (st.stari.length && st.stari.indexOf(s.status) === -1) return false;
      return true;
    });

    ES.randeaza(root, function () {
      var pag = ES.pagineaza(randuri);
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      ecran.appendChild(el('div.es-head', el('h1.es-h1', 'Flux de aprobări')));
      ecran.appendChild(el('div.tabs.es-tabs', { role: 'tablist' },
        el('a.tab.is-active', { href: '#/aprobari', role: 'tab', 'aria-selected': 'true' }, 'Managementul cazurilor')));

      if (!potAproba) {
        ecran.appendChild(el('div.alert.alert--warn.es-alert', [
          el('span.alert__ico', Icons.el('lock')),
          el('div', { html: 'Aprobarea solicitărilor aparține rolului <b>Șef STAS</b>. Comută rolul din bara de sus ca să poți decide.' })
        ]));
      }

      ecran.appendChild(el('div.es-filters', [
        ES.campData('Data', 'data', { max: azi }),
        ES.campSelector('Solicitant', {
          cheie: 'solicitanti', cautare: true,
          ales: st.solicitanti, optiuni: solicitanti,
          schimba: function (v) { st.solicitanti = v; }
        }),
        ES.campSelector('Categoria', {
          cheie: 'categorii', unic: true,
          ales: st.categorii, optiuni: CATEGORII,
          schimba: function (v) { st.categorii = v; }
        }),
        ES.campSelector('Status', {
          cheie: 'stari', filtru: true, titlu: 'Status', max: 2, ales: st.stari,
          optiuni: Object.keys(BULINA_CERERE).map(function (x) {
            return { value: x, text: x, continut: function () { return ES.badgeContur(x, BULINA_CERERE[x]); } };
          }),
          schimba: function (v) { st.stari = v; }
        })
      ]));

      ecran.appendChild(tabelAprobari(pag.vizibile, potAproba, rr));
      ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini));
    });
  }

  /* nex-table cu coloanele din columns.ts (w-48, w-40, w-44, w-32, w-44, w-44, w-58) */
  function tabelAprobari(pagina, potAproba, rr) {
    var coloane = [
      { den: 'Cod caz', w: 192 },
      { den: 'Tip', w: 160 },
      { den: 'Solicitant', w: 176 },
      { den: 'Data creării', w: 128 },
      { den: 'Manager', w: 176 },
      { den: 'Beneficiar', w: 176 },
      { den: 'Acord beneficiar' },
      { den: 'Status', w: 208 },
      { den: '', w: 232 }
    ];

    var gol = !DB.solicitariTransfer.length ? 'Nicio solicitare de transfer înregistrată.'
      : (stA.stari.length === 1 && stA.stari[0] === IN_ASTEPTARE ? 'Nu există cereri în așteptare' : 'Nu sunt date');

    var corp = !pagina.length
      ? [ el('tr', { style: 'height:' + stA.marimePagina * 42 + 'px' },
          el('td.es-table__empty', { colspan: coloane.length }, gol)) ]
      : pagina.map(function (s) {
          return el('tr', [
            /* approval-workflow-csm-code-cell: codul cazului, link spre caz */
            el('td', el('div', s.cazuri.map(function (c) {
              return el('a.es-cell.es-cell--name.es-link', { href: '#/caz/' + c }, c);
            }))),
            el('td', el('div', [
              el('span.es-cell', 'Transfer caz'),
              s.motiv ? el('span.es-cell.t-sm.t-mute', { title: s.motiv }, s.motiv) : null
            ])),
            el('td', el('span.es-cell', numeUser(s.dela))),
            el('td', el('span.es-cell', UI.dataOra(s.data))),
            el('td', el('span.es-cell', numeUser(s.catre))),
            el('td', el('div', s.cazuri.map(function (c) {
              var caz = DB.caz(c);
              return el('span.es-cell.es-cell--name', caz && caz.beneficiar ? String(caz.beneficiar).toUpperCase() : '—');
            }))),
            el('td', s.acord
              ? el('span.es-cell.es-acord', { title: s.acord }, [ Icons.el('paperclip', 14), ' ', s.acord ])
              : ES.badgeContur('lipsă', 'destructive')),
            el('td', ES.badgeContur(s.status, BULINA_CERERE[s.status])),
            el('td', actiuniCerere(s, potAproba, rr))
          ]);
        });

    return el('div.es-table-wrap', el('table.es-table', [
      el('thead', el('tr', coloane.map(function (k) {
        return el('th', { style: k.w ? 'width:' + k.w + 'px' : null }, k.den);
      }))),
      el('tbody', corp)
    ]));
  }

  /* approval-workflow-csm-actions-cell: Aprobă (implicit) + Respinge (destructive).
     Solicitantul își poate retrage cererea cât timp e în așteptare. */
  function actiuniCerere(s, potAproba, rr) {
    if (s.status !== IN_ASTEPTARE) {
      return s.decisDe
        ? el('span.es-cell.t-sm.t-mute', 'de ' + numeUser(s.decisDe) + (s.dataDecizie ? ' · ' + UI.dataOra(s.dataDecizie) : ''))
        : el('span.es-cell.t-mute', '—');
    }
    if (!potAproba) {
      return el('button.es-btn.es-btn--outline.es-btn--sm', { type: 'button', onclick: function () {
        s.status = 'Retrasă';
        s.cazuri.forEach(function (idc) { var c = DB.caz(idc); if (c) c.inTransfer = false; });
        UI.toast('Solicitare retrasă', 'Retragerea e permisă cât timp transferul nu a fost aprobat.', 'warn');
        rr();
      } }, 'Retrage solicitarea');
    }
    return el('div.es-acts', [
      el('button.es-btn.es-btn--sm', { type: 'button', onclick: function () {
        s.status = 'Aprobat'; s.decisDe = App.rol().utilizator; s.dataDecizie = UI.acum();
        s.cazuri.forEach(function (idc) {
          var c = DB.caz(idc);
          if (c) { istoric(c, 'Cazul a fost transferat cu succes',
            'De la ' + (DB.user(c.manager) || {}).nume + ' la ' + (DB.user(s.catre) || {}).nume + ' · ' + s.motiv);
            c.manager = s.catre; c.inTransfer = false; }
        });
        UI.toast('Cazul a fost transferat cu succes', null, 'ok');
        rr();
      } }, 'Aprobă'),
      el('button.es-btn.es-btn--sm.es-btn--destructive', { type: 'button', onclick: function () {
        s.status = 'Respins'; s.decisDe = App.rol().utilizator; s.dataDecizie = UI.acum();
        s.cazuri.forEach(function (idc) { var c = DB.caz(idc); if (c) c.inTransfer = false; });
        UI.toast('Transfer respins', 'Cazul rămâne atribuit managerului inițial, care a fost notificat.', 'warn');
        rr();
      } }, 'Respinge')
    ]);
  }

  /* ============================================ ecran: notificări
     Reproduce notifications din platformă: lista în stânga (avatar, expeditor,
     dată, bulina de necitit, titlu, extras din conținut) și detaliul în dreapta.
     Deschiderea unei notificări o marchează ca citită, ca în detaliul real. */
  var stN = { ales: null, necititeIntai: false, pagina: 1, marimePagina: 10, meniu: null };

  function renderNotificari(root) {
    stN.meniu = null;
    ES.inchideMeniuRand();
    deseneazaNotificari(root);
  }

  /* owa-avatar: inițiale pe o culoare derivată din nume */
  function avatar(nume, mare) {
    var suma = nume.split('').reduce(function (s, ch) { return s + ch.charCodeAt(0); }, 0);
    var initiale = nume.split(' ').map(function (p) { return p.charAt(0); }).join('').slice(0, 2).toUpperCase();
    return el('span.topbar__avatar.es-avatar' + (mare ? '' : '.es-avatar--sm'), {
      style: 'background:hsl(' + (suma % 360) + ', 100%, 20%)', 'aria-hidden': 'true'
    }, initiale);
  }

  function textSimplu(html) {
    var d = document.createElement('div');
    d.innerHTML = html || '';
    return (d.textContent || '').trim();
  }

  function deseneazaNotificari(root) {
    var st = stN;
    var rr = function () { deseneazaNotificari(root); };
    ES.leaga(st, rr, '#/notificari');

    var eu = App.rol().utilizator;
    var ale = DB.notificari.filter(function (n) { return n.catre === eu; });
    /* ordinea: cele mai noi primele; comutatorul pune necititele întâi */
    var ordonate = ale.slice().sort(function (a, b) {
      if (st.necititeIntai && a.citita !== b.citita) return a.citita ? 1 : -1;
      return String(b.data).localeCompare(String(a.data));
    });
    var ales = ale.filter(function (n) { return n.id === st.ales; })[0] || null;
    if (!ales) st.ales = null;

    ES.randeaza(root, function () {
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      ecran.appendChild(el('div.es-head', [
        el('h1.es-h1', 'Notificări'),
        ale.some(function (n) { return !n.citita; })
          ? el('div.es-head__act', el('button.es-btn.es-btn--outline', { type: 'button', onclick: function () {
              ale.forEach(function (n) { n.citita = true; }); rr(); App.renderAntet();
            } }, [ Icons.el('check'), 'Marchează toate ca citite' ]))
          : null
      ]));
      ecran.appendChild(el('p.es-sub', 'Rolul curent: ' + App.rol().den + '.'));

      var vizibile = ordonate.slice(0, st.pagina * st.marimePagina);
      var lista = el('aside.es-notif__list', [
        el('div.es-notif__tools', el('button.es-btn.es-btn--ghost.es-btn--sm' + (st.necititeIntai ? '.is-on' : ''), {
          type: 'button', 'aria-pressed': st.necititeIntai ? 'true' : 'false',
          title: 'Necitite primele', 'aria-label': 'Necitite primele',
          onclick: function () { st.necititeIntai = !st.necititeIntai; rr(); }
        }, Icons.el(st.necititeIntai ? 'arrowDown' : 'arrowUp', 20))),
        !ale.length
          ? el('div.es-notif__empty', 'Rolul curent nu are notificări. Încearcă „Manager de caz ASC” sau „Șef STAS”.')
          : el('div.es-notif__items', vizibile.map(function (n) {
              return el('button.es-notif__item' + (n.id === st.ales ? '.is-active' : ''), {
                type: 'button', 'aria-current': n.id === st.ales ? 'true' : null,
                onclick: function () { st.ales = n.id; n.citita = true; rr(); App.renderAntet(); }
              }, [
                avatar('Sistem'),
                el('div.es-notif__body', [
                  el('div.es-notif__row', [
                    el('p.es-notif__from', 'Sistem'),
                    el('span.es-notif__date', UI.dataOra(n.data))
                  ]),
                  el('div.es-notif__title' + (n.citita ? '' : '.is-unread'), [
                    n.citita ? null : el('span.es-notif__dot', { 'aria-label': 'necitit' }),
                    el('span', n.tip)
                  ]),
                  el('p.es-notif__text', textSimplu(n.text))
                ])
              ]);
            }))
      ]);

      /* încărcare treptată, ca lista infinită din platformă */
      if (ordonate.length > vizibile.length && window.IntersectionObserver) {
        var santinela = el('div.es-notif__more', { 'aria-hidden': 'true' });
        lista.appendChild(santinela);
        var obs = new IntersectionObserver(function (intrari) {
          if (intrari[0].isIntersecting) { obs.disconnect(); st.pagina++; rr(); }
        });
        obs.observe(santinela);
      }

      var detaliu = el('section.es-notif__detail', !ales
        ? el('div.es-notif__empty', 'Selectați o notificare din listă.')
        : [
            el('div.es-notif__dhead', [
              el('div.es-notif__sender', [
                avatar('Sistem', true),
                el('div', [ el('p.es-notif__lbl', 'De la'), el('h3.es-notif__name', 'Sistem') ])
              ]),
              el('span.es-notif__date', UI.dataOra(ales.data))
            ]),
            ales.uc ? el('div.es-notif__tags', el('span.es-badge', ales.uc)) : null,
            el('h2.es-notif__h2', ales.tip),
            el('div.es-notif__content', { html: ales.text }),
            ales.link ? el('div.es-notif__acts', el('a.es-btn.es-btn--outline.es-btn--sm', {
              href: ales.link, onclick: function () { ales.citita = true; }
            }, 'Deschide')) : null
          ]);

      ecran.appendChild(el('div.es-notif', [ lista, detaliu ]));
    });
  }

  return {
    solicitaTransfer: solicitaTransfer, gestioneazaEMD: gestioneazaEMD,
    cazNou: cazNou, istoric: istoric,
    renderAprobari: renderAprobari, renderNotificari: renderNotificari
  };
})();
