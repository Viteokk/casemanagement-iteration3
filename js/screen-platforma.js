/* Ecrane: Utilizatorii platformei — listă, creare, cartelă, activitate. */

var ScreenPlatforma = (function () {
  var el = UI.el;

  var stLista = { q: '', roluri: [], stari: [], selectate: [], ascunse: [],
                  pagina: 1, marimePagina: 10, meniu: null };
  var stDet = { tab: 'detalii', jurnal: 'actiuni', filtruModul: '', deLa: '', panaLa: '' };

  /* ------------------------------------------------------------------ listă
     Reproduce user-list din platformă: căutarea și filtrele „⊕ Roluri" /
     „⊕ Stări" fără etichete, butonul „Vizionare" pentru coloane, tabelul cu
     rolurile grupate pe modul, bifa de organizație și statutul cu bulină. */
  var COLOANE = [
    { id: 'idnp', den: 'IDNP' }, { id: 'nume', den: 'Nume' }, { id: 'email', den: 'Email' },
    { id: 'telefon', den: 'Telefon' }, { id: 'roluri', den: 'Roluri' },
    { id: 'org', den: 'Organizație' }, { id: 'statut', den: 'Statut' }
  ];

  /* user-status: bulină de 8px verde / roșie, fără contur */
  function statutUtilizator(statut) {
    return el('span.es-status', [ el('i.es-status__dot.es-status__dot--' + (statut === 'Activ' ? 'on' : 'off')), statut ]);
  }

  /* the platform administrator who acts on the user cards */
  var ADMIN = 'p5';

  function comutaStatut(u) {
    var vechi = u.statut;
    u.statut = vechi === 'Activ' ? 'Blocat' : 'Activ';
    DBPlatforma.activitate.push({
      id: 'a' + (DBPlatforma.activitate.length + 1), user: ADMIN, tip: 'modificare',
      data: UI.acum(), modul: 'SYS', obiect: 'Utilizator ' + u.nume,
      descriere: u.statut === 'Blocat' ? 'A blocat contul' : vechi === 'Inactiv' ? 'A activat contul' : 'A deblocat contul',
      camp: 'Statut', vechi: vechi, nou: u.statut,
      ip: '10.10.4.55', dispozitiv: 'Chrome 129 · macOS', sesiune: 'Email'
    });
    UI.toast('Statut modificat', u.nume + ' — ' + u.statut, 'ok');
  }

  function renderLista(root) {
    stLista.meniu = null;
    ES.inchideMeniuRand();
    deseneazaLista(root);
  }

  function deseneazaLista(root) {
    var st = stLista;
    var rr = function () { deseneazaLista(root); };
    ES.leaga(st, rr, '#/platforma');

    /* toate rolurile existente, pentru filtru — cheia e „modul|rol" */
    var roluri = [];
    DBPlatforma.utilizatori.forEach(function (u) {
      u.roluri.forEach(function (r) {
        var k = r.modul + '|' + r.rol;
        if (!roluri.some(function (x) { return x.value === k; })) {
          roluri.push({ value: k, text: DBPlatforma.modul(r.modul).den + ' ' + r.rol, eticheta: r.rol,
            continut: function () {
              return el('span.es-opt', [ el('span.es-chip.es-chip--primar', DBPlatforma.modul(r.modul).den), r.rol ]);
            } });
        }
      });
    });

    var randuri = DBPlatforma.utilizatori.filter(function (u) {
      if (st.stari.length && st.stari.indexOf(u.statut) === -1) return false;
      if (st.roluri.length && !u.roluri.some(function (r) { return st.roluri.indexOf(r.modul + '|' + r.rol) !== -1; })) return false;
      if (!st.q) return true;
      var hay = (u.idnp + ' ' + u.nume + ' ' + u.email + ' ' + u.telefon).toLowerCase();
      return hay.indexOf(st.q.toLowerCase()) !== -1;
    });

    ES.randeaza(root, function () {
      var pag = ES.pagineaza(randuri);
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      ecran.appendChild(el('div.es-head', [
        el('h1.es-h1', 'Utilizatori'),
        el('div.es-head__act',
          el('a.es-btn', { href: '#/platforma-nou' }, [ Icons.el('circlePlus'), 'Adaugă utilizator' ]))
      ]));

      ecran.appendChild(el('div.es-toolbar', [
        el('div.es-toolbar__filters', [
          ES.cautare('pl-cautare', 'q', 'Căutare'),
          ES.selector({
            cheie: 'roluri', filtru: true, titlu: 'Roluri', max: 2, cautare: true, latimePop: true,
            ales: st.roluri, optiuni: roluri, schimba: function (v) { st.roluri = v; }
          }),
          ES.selector({
            cheie: 'stari', filtru: true, titlu: 'Stări', max: 2, ales: st.stari,
            optiuni: [ 'Activ', 'Inactiv', 'Blocat' ].map(function (x) {
              return { value: x, text: x, continut: function () { return el('span.es-chip', x); } };
            }),
            schimba: function (v) { st.stari = v; }
          })
        ]),
        ES.setariColoane(COLOANE)
      ]));

      var vizibil = function (id) { return st.ascunse.indexOf(id) === -1; };
      var ids = randuri.map(function (u) { return u.id; });
      var alese = ids.filter(function (id) { return st.selectate.indexOf(id) !== -1; }).length;
      var toate = ES.bifa(ids.length > 0 && alese === ids.length, 'Selectează tot', function (bifat) {
        st.selectate = bifat ? ids.slice() : [];
        rr();
      });
      toate.indeterminate = alese > 0 && alese < ids.length;

      var celule = {
        idnp: function (u) { return el('span.es-cell.es-mono', u.idnp || ''); },
        nume: function (u) { return el('a.es-cell.es-cell--name.es-cell--link', { href: '#/platforma/' + u.id }, u.nume); },
        email: function (u) { return el('a.es-cell.es-link', { href: 'mailto:' + u.email }, u.email); },
        telefon: function (u) {
          return u.telefon ? el('a.es-cell.es-link', { href: 'tel:' + u.telefon.replace(/\s/g, '') }, u.telefon) : '';
        },
        /* user-module-roles-cell: „Modul :" urmat de rolurile ca badge-uri secundare */
        roluri: function (u) {
          var peModul = {};
          u.roluri.forEach(function (r) { (peModul[r.modul] = peModul[r.modul] || []).push(r.rol); });
          return el('div.es-roles', Object.keys(peModul).map(function (cod) {
            return el('div.es-roles__row', [ el('span.es-roles__mod', DBPlatforma.modul(cod).den + ' :') ]
              .concat(peModul[cod].map(function (rol) { return el('span.es-badge', rol); })));
          }));
        },
        org: function (u) {
          return el('input.es-check', { type: 'checkbox', checked: !!u.areOrganizatie, disabled: true,
            'aria-label': 'Organizație principală', title: u.organizatie || '' });
        },
        statut: function (u) { return statutUtilizator(u.statut); }
      };

      var col = COLOANE.filter(function (c) { return vizibil(c.id); });
      var corp = !pag.vizibile.length
        ? [ el('tr', { style: 'height:' + st.marimePagina * 42 + 'px' },
            el('td.es-table__empty', { colspan: col.length + 2 }, 'Nu sunt date')) ]
        : pag.vizibile.map(function (u) {
            var ales = st.selectate.indexOf(u.id) !== -1;
            return el('tr', { 'data-state': ales ? 'selected' : null },
              [ el('td', ES.bifa(ales, 'Selectează ' + u.nume, function (bifat) {
                  if (bifat) st.selectate.push(u.id);
                  else st.selectate = st.selectate.filter(function (x) { return x !== u.id; });
                  rr();
                })) ]
              .concat(col.map(function (c) { return el('td' + (c.id === 'org' ? '.es-td--c' : ''), celule[c.id](u)); }))
              .concat([ el('td', ES.butonRand(u.id, 'Acțiuni pentru ' + u.nume, function () {
                var vedere = { ico: 'eye', text: 'Vizualizare', href: '#/platforma/' + u.id };
                return [ vedere, '-',
                  u.statut === 'Activ'
                    ? { ico: 'shieldOff', text: 'Dezactivare', onclick: function () { comutaStatut(u); rr(); } }
                    : { ico: 'shieldCheck', text: 'Activare', onclick: function () { comutaStatut(u); rr(); } }
                ];
              })) ]));
          });

      ecran.appendChild(el('div.es-table-wrap.es-table-wrap--flush', el('table.es-table', [
        el('thead', el('tr', [ el('th', { style: 'width:40px' }, toate) ]
          .concat(col.map(function (c) {
            return el('th' + (c.id === 'org' ? '.es-td--c' : ''), { style: c.id === 'org' ? 'width:128px' : null }, c.den);
          }))
          .concat([ el('th', { style: 'width:80px' }, '') ]))),
        el('tbody', corp)
      ])));
      ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini, st.selectate.length));
    });
  }

  /* ----------------------------------------------------------------- creare */
  function renderCreare(root) {
    UI.clear(root);
    var d = { prenume: '', nume: '', idnp: '', telefon: '', email: '', titlu: '',
              dataNasterii: '', sex: '', raion: '', localitate: '', strada: '',
              nr: '', bloc: '', ap: '' };

    root.appendChild(el('div.pagehead-back', [
      el('a.userhead__back', { href: '#/platforma' }, '←'),
      el('h1', 'Creează utilizator')
    ]));

    root.appendChild(el('div.card', [
      el('div.card__head', el('div', [
        el('h2', 'Informații personale'),
        el('p.t-sm.t-mute', 'Gestionați informațiile personale')
      ])),
      el('div.card__body', [
        el('div.formgrid3', [
          UI.field({ label: 'Prenume', obligatoriu: true, value: d.prenume,
            oninput: function (e) { d.prenume = e.target.value; } }),
          UI.field({ label: 'Nume', obligatoriu: true, value: d.nume,
            oninput: function (e) { d.nume = e.target.value; } }),
          UI.field({ label: 'IDNP', value: d.idnp, placeholder: '1234567891234',
            oninput: function (e) { d.idnp = e.target.value; } })
        ]),
        el('div.formgrid3.mt-12', [
          UI.field({ label: 'Telefon', value: d.telefon, placeholder: '+373 79876548',
            oninput: function (e) { d.telefon = e.target.value; } }),
          UI.field({ label: 'Email', obligatoriu: true, value: d.email,
            placeholder: 'nume.prenume@social.gov.md',
            oninput: function (e) { d.email = e.target.value; } }),
          UI.field({ label: 'Titlu de muncă', tip: 'select', value: d.titlu,
            placeholder: 'Selectează ...',
            optiuni: ['Specialist protecția drepturilor copilului', 'Asistent social',
                      'Șef serviciu asistență socială', 'Manager serviciu',
                      'Supervizor EVF', 'Administrator platformă'],
            onchange: function (e) { d.titlu = e.target.value; } })
        ]),
        el('div.formgrid.mt-12', [
          UI.field({ label: 'Data nașterii', tip: 'date', value: d.dataNasterii,
            onchange: function (e) { d.dataNasterii = e.target.value; } }),
          UI.field({ label: 'Sex', tip: 'select', value: d.sex, placeholder: 'Selectează ...',
            optiuni: DB.nom.sex, onchange: function (e) { d.sex = e.target.value; } })
        ]),

        el('h3.mt-20', 'Adresa'),
        el('div.formgrid', [
          UI.field({ label: 'Raion/Municipiu', tip: 'select', value: d.raion,
            placeholder: 'Selectați Raion/Municipiu', optiuni: DB.nom.raion,
            onchange: function (e) { d.raion = e.target.value; } }),
          UI.field({ label: 'Localitatea', tip: 'select', value: d.localitate,
            placeholder: 'Selectați Localitatea', optiuni: DB.nom.localitate[d.raion] || [],
            onchange: function (e) { d.localitate = e.target.value; } })
        ]),
        el('div.formgrid4.mt-12', [
          UI.field({ label: 'Strada', value: d.strada, oninput: function (e) { d.strada = e.target.value; } }),
          UI.field({ label: 'Nr.', value: d.nr, oninput: function (e) { d.nr = e.target.value; } }),
          UI.field({ label: 'Bloc', value: d.bloc, oninput: function (e) { d.bloc = e.target.value; } }),
          UI.field({ label: 'Apartament', value: d.ap, oninput: function (e) { d.ap = e.target.value; } })
        ])
      ])
    ]));

    root.appendChild(el('div.hstack.mt-16', [
      el('button.btn.btn--primary', { onclick: function () {
          if (!(d.nume && d.prenume && d.email)) {
            UI.toast('Câmpuri obligatorii', 'Completați Prenume, Nume și Email.', 'warn');
            return;
          }
          /* Profilul intră în BD Inactiv, fără parolă. Administratorul îl activează,
             iar utilizatorul își setează parola din resetare. */
          var u = { id: 'p' + (DBPlatforma.utilizatori.length + 1), idnp: d.idnp,
            nume: d.prenume + ' ' + d.nume, email: d.email, telefon: d.telefon, titlu: d.titlu,
            adresa: [ d.localitate, d.strada, d.nr ].filter(Boolean).join(', '),
            dataNasterii: d.dataNasterii, sex: d.sex, organizatie: '', areOrganizatie: false,
            statut: 'Inactiv', roluri: [ { modul: 'CM', rol: 'Manager de Caz' } ], ultimaAutentificare: '' };
          DBPlatforma.utilizatori.push(u);
          DBRoluri.conturi.push({ user: u.id, parola: null, roluri: [ 'case_manager' ], rolMacheta: 'mc_asc' });
          UI.toast('Utilizator creat', u.nume + ' — statut Inactiv până la activare.', 'ok');
          location.hash = '#/platforma';
        } }, 'Salvare'),
      el('a.btn', { href: '#/platforma' }, 'Anulare')
    ]));
  }

  /* ---------------------------------------------------------------- cartelă */
  function renderCartela(root, params) {
    var u = DBPlatforma.user(params.id);
    UI.clear(root);
    if (!u) { root.appendChild(el('div.alert.alert--err', 'Utilizatorul nu există.')); return; }
    var rr = function () { renderCartela(root, params); };

    var initiale = u.nume.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2);
    root.appendChild(el('div.userhead', [
      el('a.userhead__back', { href: '#/platforma' }, '←'),
      el('div.avatar.avatar--lg', initiale),
      el('div.userhead__info', [
        el('h1', u.nume),
        el('p.t-sm.t-mute', u.email),
        el('span.badge.badge--' + (u.statut === 'Activ' ? 'ok' : u.statut === 'Inactiv' ? 'warn' : 'err'),
          [ el('span.dot.dot--' + (u.statut === 'Activ' ? 'ok' : u.statut === 'Inactiv' ? 'warn' : 'err')), ' ' + u.statut ])
      ]),
      el('div.userhead__act', [
        el('button.btn', { onclick: function () {
            comutaStatut(u);
            rr();
          } }, u.statut === 'Activ' ? 'Dezactivare' : 'Activare')
      ])
    ]));

    function tabBtn(id, den, extra) {
      return el('button.tab' + (stDet.tab === id ? '.is-active' : ''),
        { onclick: function () { stDet.tab = id; rr(); } },
        extra ? [ den, el('span.badge.badge--mute', extra) ] : den);
    }
    root.appendChild(el('div.tabs', [
      tabBtn('detalii', 'Detalii'),
      tabBtn('organizatii', 'Organizații'),
      tabBtn('activitate', 'Activitate')
    ]));
    if (stDet.tab === 'detalii') root.appendChild(tabDetalii(u, rr));
    else if (stDet.tab === 'organizatii') root.appendChild(tabOrganizatii(u));
    else root.appendChild(panouActivitate(u, rr));
  }

  function tabDetalii(u, rr) {
    var box = el('div');

    box.appendChild(el('div.card', el('div.card__body', [
      el('div.dl', [
        UI.dlItem('Nume', u.nume),
        UI.dlItem('IDNP', u.idnp),
        UI.dlItem('Email', u.email),
        UI.dlItem('Telefon', u.telefon || '—'),
        UI.dlItem('Titlu de muncă', u.titlu),
        UI.dlItem('Adresa', u.adresa)
      ]),
      el('div.mt-16', el('button.btn.btn--sm', {
        onclick: function () { UI.toast('Editare', 'Formularul de editare — machetă.', 'ok'); } },
        'Editare'))
    ])));

    /* Module și Accese — rolurile pe module, cu permisiunile pe care le poartă */
    var peModul = {};
    u.roluri.forEach(function (r) { (peModul[r.modul] = peModul[r.modul] || []).push(r.rol); });

    box.appendChild(el('div.card.mt-16', [
      el('div.card__head', el('div', [
        el('h2', 'Module și Accese'),
        el('p.t-sm.t-mute', 'Vizualizați modulele și accesul utilizatorului')
      ])),
      el('div.card__body', [
        el('div', Object.keys(peModul).map(function (cod) {
          return el('div.mt-16', [
            el('div.hstack', [
              el('h3.mt-0.mb-0', DBPlatforma.modul(cod).den),
              el('span.t-mute', { style: 'margin-left:auto;' }, '⋯')
            ]),
            el('div', peModul[cod].map(function (rol) {
              var perm = DBPlatforma.permisiuniRol[rol] || [];
              return el('div.mt-8', [
                el('div.hstack', [
                  el('span.t-sm.t-mute', rol),
                  el('div.hstack.chipwrap', perm.map(function (p) {
                    return el('span.badge.badge--info', p);
                  }))
                ])
              ]);
            }))
          ]);
        })),
        el('div.mt-16', el('button.btn.btn--sm', {
          onclick: function () { atribuieModul(u, rr); } }, '+ Atribuie modul'))
      ])
    ]));

    return box;
  }

  function atribuieModul(u, rr) {
    var d = { modul: '', rol: '' };
    var m;
    function act() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Atribuie', tip: 'primary', disabled: !(d.modul && d.rol),
          onclick: function () {
            u.roluri.push({ modul: d.modul, rol: d.rol });
            DBPlatforma.activitate.push({
              id: 'a' + (DBPlatforma.activitate.length + 1), user: ADMIN, tip: 'modificare',
              data: UI.acum(), modul: 'SYS', obiect: 'Utilizator ' + u.nume,
              descriere: 'A atribuit rolul ' + d.rol + ' pe modulul ' + DBPlatforma.modul(d.modul).den,
              camp: 'Roluri', vechi: '—', nou: DBPlatforma.modul(d.modul).den + ': ' + d.rol,
              ip: '10.10.4.55', dispozitiv: 'Chrome 129 · macOS', sesiune: 'Email'
            });
            m.close();
            UI.toast('Modul atribuit', DBPlatforma.modul(d.modul).den + ' — ' + d.rol, 'ok');
            rr();
          } }
      ]);
    }
    function redeseneaza() {
      var corp = m.root.querySelector('.modal__body');
      UI.clear(corp); corp.appendChild(corpModal());
      act();
    }
    function corpModal() {
      return el('div.formgrid', [
        UI.field({ label: 'Modul', obligatoriu: true, tip: 'select', value: d.modul,
          placeholder: 'Selectați modulul',
          optiuni: DBPlatforma.module.map(function (x) { return { value: x.cod, text: x.den }; }),
          onchange: function (e) { d.modul = e.target.value; d.rol = ''; redeseneaza(); } }),
        UI.field({ label: 'Rol', obligatoriu: true, tip: 'select', value: d.rol,
          placeholder: 'Selectați rolul',
          optiuni: d.modul ? DBPlatforma.modul(d.modul).roluri : [],
          onchange: function (e) { d.rol = e.target.value; act(); } })
      ]);
    }
    m = UI.modal({ titlu: 'Atribuie modul', sub: 'Rolul aduce cu el permisiunile lui',
      body: el('div') });
    redeseneaza();
  }

  function tabOrganizatii(u) {
    return el('div.card', UI.tabel({
      coloane: [
        { key: 'org', den: 'Organizație' },
        { key: 'rol', den: 'Rol în organizație' },
        { key: 'din', den: 'Din data', render: function (r) {
            return el('span.t-mono', r.din); } }
      ],
      randuri: u.areOrganizatie
        ? [ { org: u.organizatie, rol: u.titlu, din: '01.02.2026' } ]
        : [],
      gol: 'Utilizatorul nu este atribuit niciunei organizații.'
    }));
  }

  /* ------------------------------------------------------------- activitate */
  /* Tab separat al cartelei, lângă Organizații. Filtre: modul și perioadă
     (de la / până la). Fiecare intrare arată cine, ce, când, iar pentru
     modificări valoarea veche alături de cea nouă. */
  var TIPURI = {
    autentificare: { den: 'Autentificare' },
    iesire:        { den: 'Deconectare' },
    vizualizare:   { den: 'Vizualizare' },
    modificare:    { den: 'Modificare' },
    creare:        { den: 'Creare' },
    stergere:      { den: 'Ștergere' },
    export:        { den: 'Export' },
    acces_refuzat: { den: 'Acces refuzat' }
  };

  function panouActivitate(u, rr) {
    var asupra = stDet.jurnal === 'cont';
    var toate = asupra ? DBPlatforma.modificariAsupra(u.id) : DBPlatforma.activitateaLui(u.id);
    var perioadaInvalida = stDet.deLa && stDet.panaLa && stDet.deLa > stDet.panaLa;
    var randuri = toate.filter(function (a) {
      var zi = String(a.data).slice(0, 10);
      if (stDet.filtruModul && a.modul !== stDet.filtruModul) return false;
      if (stDet.deLa && zi < stDet.deLa) return false;
      if (stDet.panaLa && zi > stDet.panaLa) return false;
      return true;
    });

    var filtre = el('div.activitypanel__filters', [
      UI.field({ label: 'Modul', tip: 'select', value: stDet.filtruModul, placeholder: 'Toate',
        optiuni: DBPlatforma.module.map(function (x) { return { value: x.cod, text: x.den }; }),
        onchange: function (e) { stDet.filtruModul = e.target.value; rr(); } }),
      UI.field({ label: 'De la', tip: 'date', value: stDet.deLa,
        onchange: function (e) { stDet.deLa = e.target.value; rr(); } }),
      UI.field({ label: 'Până la', tip: 'date', value: stDet.panaLa,
        eroare: perioadaInvalida ? 'Data de sfârșit este înaintea datei de început.' : null,
        onchange: function (e) { stDet.panaLa = e.target.value; rr(); } })
    ]);

    var lista = perioadaInvalida ? null
      : randuri.length
        ? el('div', randuri.map(function (a) { return intrare(u, a); }))
        : el('p.t-mute.t-sm.mt-0', toate.length
            ? 'Nicio acțiune pentru filtrele selectate.' : 'Nicio acțiune înregistrată.');

    function jurnalBtn(id, den) {
      return el('button.tab' + (stDet.jurnal === id ? '.is-active' : ''),
        { onclick: function () { stDet.jurnal = id; rr(); } }, den);
    }
    var comutator = el('div.tabs.tabs--sub', [
      jurnalBtn('actiuni', 'Acțiunile utilizatorului'),
      jurnalBtn('cont', 'Modificări asupra contului')
    ]);

    return el('div.card', el('div.card__body', [ comutator, filtre, lista ]));
  }

  function intrare(u, a) {
    var t = TIPURI[a.tip] || { den: a.tip };
    var autor = a.user === u.id ? u : (DBPlatforma.user(a.user) || u);

    /* la modificări se arată perechea vechi → nou; la restul, contextul acțiunii */
    var campuri = a.camp
      ? [{ den: a.camp, vechi: a.vechi, nou: a.nou }]
      : [];

    return el('div.actitem', [
      el('div.actitem__head', [
        el('b', autor.nume),
        el('span', ' ' + (a.esuat ? t.den + ' eșuată' : t.den))
      ]),
      el('div.actitem__time', UI.dataOra(a.data)),
      el('div.actitem__fields', [
        a.obiect ? el('div.actitem__obj', a.obiect) : null,
        el('div.actitem__desc', a.descriere),
        el('div', campuri.map(function (f) {
          return el('div.actfield', [
            el('div.actfield__k', f.den),
            el('div.actfield__v', [
              f.vechi ? el('span.pill.pill--vechi', f.vechi) : null,
              f.vechi ? el('span.actfield__arrow', '→') : null,
              el('span.pill.pill--nou', f.nou || '—')
            ])
          ]);
        })),
        el('div.actitem__src', [
          a.modul ? el('span', DBPlatforma.modul(a.modul).den) : null,
          el('span', a.ip),
          el('span', a.dispozitiv),
          el('span', a.sesiune)
        ])
      ])
    ]);
  }

  return { renderLista: renderLista, renderCreare: renderCreare, renderCartela: renderCartela };
})();
