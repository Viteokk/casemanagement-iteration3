/* Modulul Utilizatori — replica funcționalului existent în eSocial.

   Etapa curentă e de inventar: reproducem ce face sistemul azi, fără să adăugăm nimic
   din ToR. Comparația cu ToR-ul și golurile de acoperit vin după, ca pas separat — dacă
   le-am amesteca acum, n-am mai ști ce e livrat și ce e de făcut.

   Trei ecrane: lista, formularul de creare, cartela. Dacă un câmp e în sistem, e și aici.

   Ce nu e copiat, fiind funcțional, nu structură: filtrele avansate, permisiunile fine
   pe rol, importul în masă, acțiunile pe selecție multiplă. */

var ScreenUsers = (function () {
  var el = UI.el;

  /* Coloanele listei (beneficiaries columns.ts). Toate se pot ascunde din „Vizionare",
     ca în platformă; bifa și „⋯" rămân mereu. */
  var COLOANE = [
    { id: 'idnp',    den: 'IDNP/BP', latime: '128px' },
    { id: 'nume',    den: 'Nume' },
    { id: 'email',   den: 'Email' },
    { id: 'telefon', den: 'Telefon', latime: '112px' },
    { id: 'statut',  den: 'Statut',  latime: '128px' }
  ];

  var stLista = { q: '', ascunse: [], selectate: [], pagina: 1, marimePagina: 10, meniu: null };

  /* owa-user-status: badge de contur cu bulină — verde activ, roșie dezactivat, gri inactiv */
  function statutBeneficiar(statut) {
    var s = statut || 'Inactiv';
    return ES.badgeContur(s, s === 'Activ' ? 'success' : s === 'Dezactivat' ? 'destructive' : 'tertiary');
  }

  /* ------------------------------------------------------------ lista
     Reproduce beneficiary-list: titlul cu „Creați utilizatori", căutarea fără
     etichetă și „Vizionare", indiciul de sub bară, tabelul și paginarea. */
  function renderLista(root) {
    stLista.meniu = null;
    ES.inchideMeniuRand();
    deseneazaLista(root);
  }

  function deseneazaLista(root) {
    var st = stLista;
    var rr = function () { deseneazaLista(root); };
    ES.leaga(st, rr, '#/utilizatori');

    var randuri = DB.beneficiari.filter(function (b) {
      if (!st.q) return true;
      var hay = [b.idnp, b.tempId, b.nume, b.prenume, b.email, b.telefon].join(' ').toLowerCase();
      return hay.indexOf(st.q.toLowerCase()) !== -1;
    });

    ES.randeaza(root, function () {
      var pag = ES.pagineaza(randuri);
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      ecran.appendChild(el('div.es-head', [
        el('h1.es-h1', 'Utilizatori'),
        el('div.es-head__act',
          el('a.es-btn', { href: '#/utilizator-nou' }, [ Icons.el('circlePlus'), 'Creați utilizatori' ]))
      ]));

      ecran.appendChild(el('div.es-toolbar', [
        el('div.es-toolbar__filters', [ ES.cautare('ut-cautare', 'q', 'Căutare') ]),
        ES.setariColoane(COLOANE)
      ]));

      /* searchHint: text-sm text-muted-foreground, sub bara de căutare */
      ecran.appendChild(el('p', { style: 'margin:-8px 0 16px;font-size:14px;color:var(--muted-foreground)' },
        'Dacă nu ați găsit utilizatorul cu datele căutate, încercați încă o dată sau creați un utilizator nou'));

      var cheie = function (b) { return b.idnp || b.tempId; };
      var vizibil = function (id) { return st.ascunse.indexOf(id) === -1; };
      var ids = randuri.map(cheie);
      var alese = ids.filter(function (id) { return st.selectate.indexOf(id) !== -1; }).length;
      var toate = ES.bifa(ids.length > 0 && alese === ids.length, 'Selectează tot', function (bifat) {
        st.selectate = bifat ? ids.slice() : [];
        rr();
      });
      toate.indeterminate = alese > 0 && alese < ids.length;

      var celule = {
        /* persoana fără IDNP apare cu codul temporar, ca badge de avertizare */
        idnp: function (b) {
          if (b.faraIdnp) {
            var bd = ES.badgeContur(b.tempId, 'warning');
            bd.title = 'Persoană fără IDNP — identificată prin cod temporar';
            return bd;
          }
          return el('a.es-cell.es-cell--link', { href: '#/utilizator/' + b.idnp }, b.idnp);
        },
        nume: function (b) {
          return el('a.es-cell.es-cell--name.es-cell--link', { href: '#/utilizator/' + cheie(b) },
            b.nume + ' ' + b.prenume + (b.patronimic ? ' ' + b.patronimic : ''));
        },
        email: function (b) { return b.email ? el('a.es-cell.es-link', { href: 'mailto:' + b.email }, b.email) : ''; },
        telefon: function (b) {
          return b.telefon ? el('a.es-cell.es-link', { href: 'tel:' + b.telefon.replace(/\s/g, '') }, b.telefon) : '';
        },
        statut: function (b) { return statutBeneficiar(b.statut); }
      };

      var col = COLOANE.filter(function (c) { return vizibil(c.id); });
      var corp = !pag.vizibile.length
        ? [ el('tr', { style: 'height:' + st.marimePagina * 42 + 'px' },
            el('td.es-table__empty', { colspan: col.length + 2 }, 'Nu sunt date')) ]
        : pag.vizibile.map(function (b) {
            var id = cheie(b);
            var ales = st.selectate.indexOf(id) !== -1;
            var numeRand = b.nume + ' ' + b.prenume;
            return el('tr', { 'data-state': ales ? 'selected' : null },
              [ el('td', ES.bifa(ales, 'Selectează ' + numeRand, function (bifat) {
                  if (bifat) st.selectate.push(id);
                  else st.selectate = st.selectate.filter(function (x) { return x !== id; });
                  rr();
                })) ]
              .concat(col.map(function (c) { return el('td', celule[c.id](b)); }))
              /* nex-default-table-entity-actions: vizualizare, editare, activare/dezactivare */
              .concat([ el('td', ES.butonRand(id, 'Acțiuni pentru ' + numeRand, function () {
                return [
                  { ico: 'eye', text: 'Vizualizare', href: '#/utilizator/' + id },
                  { ico: 'pencil', text: 'Editare', href: '#/utilizator-editare/' + id },
                  '-',
                  b.statut === 'Activ'
                    ? { ico: 'shieldOff', text: 'Dezactivare', onclick: function () { comutaStatut(b, rr); } }
                    : { ico: 'shieldCheck', text: 'Activare', onclick: function () { comutaStatut(b, rr); } }
                ];
              })) ]));
          });

      ecran.appendChild(el('div.es-table-wrap.es-table-wrap--flush', el('table.es-table', [
        el('thead', el('tr', [ el('th', { style: 'width:40px' }, toate) ]
          .concat(col.map(function (c) { return el('th', { style: c.latime ? 'width:' + c.latime : null }, c.den); }))
          .concat([ el('th', { style: 'width:80px' }, '') ]))),
        el('tbody', corp)
      ])));
      ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini, st.selectate.length));
    });
  }

  /* ------------------------------------------- creare / editare utilizator */
  /* Ecran propriu, cu săgeată de întoarcere — ca în sistem, nu modal. */
  function renderCreare(root) {
    formular(root, {
      titlu: 'Creează utilizator',
      inapoi: '#/utilizatori',
      d: {
        prenume: '', nume: '', idnp: '', tipAct: 'idnp', bp: '', ec: '',
        telefon: '', email: '', dataNasterii: '', telefonContact: '',
        sex: '', cetatenie: 'Republica Moldova', stareCivila: '',
        statutOcupational: [], gradDizabilitate: '', nivelStudii: '',
        cauzaDizabilitatii: '', nrCertificatDiz: '', dizDataDeLa: '',
        persoanaReadmisa: false,
        raion: '', localitate: '', strada: '', nrCasa: '', bloc: '', apartament: ''
      },
      salveaza: creeazaUtilizator
    });
  }

  /* Editarea folosește același formular, precompletat. Sistemul are butonul „Editare"
     pe cartelă; ecranul lui nu ne-a fost dat, deci presupunem formularul de creare. */
  function renderEditare(root, params) {
    var b = gaseste(params.id);
    if (!b) { UI.clear(root); root.appendChild(el('div.alert.alert--err', 'Utilizatorul ' + params.id + ' nu există.')); return; }

    formular(root, {
      titlu: 'Editează utilizator',
      inapoi: '#/utilizator/' + (b.idnp || b.tempId),
      d: dateEditare(b),
      salveaza: function (dd) { actualizeazaUtilizator(b, dd); }
    });
  }

  function dateEditare(b) {
    var d = {};
    ['prenume','nume','idnp','bp','ec','email','dataNasterii','sex','cetatenie','stareCivila',
     'statutOcupational','gradDizabilitate','nivelStudii','persoanaReadmisa','pesteHotare',
     'cauzaDizabilitatii','nrCertificatDiz','dizDataDeLa',
     'raion','localitate','strada','nrCasa','bloc','apartament'].forEach(function (k) { d[k] = b[k] || ''; });
    d.tipAct = b.tipAct || (b.ec ? 'ec' : (b.bp ? 'bp' : (b.faraIdnp ? 'bp' : 'idnp')));
    d.persoanaReadmisa = !!b.persoanaReadmisa;
    d.pesteHotare = !!b.pesteHotare;
    d.statutOcupational = DB.ocupatii(b.statutOcupational);
    d.telefon = String(b.telefon || '').replace('+373', '').trim();
    d.telefonContact = String(b.telefonContact || '').replace('+373', '').trim();
    return d;
  }

  /* „Editați utilizatorul" — fereastra din platformă, deschisă din „Editare"
     pe membrul gospodăriei. Sus, banda de sincronizare MConnect; câmpurile
     preluate de acolo sunt blocate. Salvarea scrie pe cartelă și rămâne pe pagină. */
  function editeazaInModal(id, dupa) {
    var b = gaseste(id);
    if (!b) { UI.toast('Utilizator negăsit', id, 'warn'); return; }
    var m = UI.modal({ titlu: 'Editați utilizatorul', latime: 'lg', body: el('div'), actiuni: [] });
    m.root.classList.add('usermodal');
    var corp = m.root.querySelector('.modal__body');
    var sincronizat = !!b.ultimaSincronizare;
    var autor = b.sincronizatDe && DB.user ? DB.user(b.sincronizatDe) : null;
    if (sincronizat) {
      corp.appendChild(el('div.syncbanner', [
        el('div.syncbanner__t', 'Sincronizat din MConnect'),
        el('div', 'Ultima sincronizare la ' + UI.dataRo(b.ultimaSincronizare.slice(0, 10)) +
          b.ultimaSincronizare.slice(10).replace(' ', ', ') +
          (autor ? ' de către ' + autor.nume : '') +
          '. Câmpurile preluate din MConnect sunt blocate și nu pot fi editate.')
      ]));
    }
    var zona = el('div'); corp.appendChild(zona);
    formular(zona, {
      titlu: 'Editați utilizatorul', inModal: true,
      d: dateEditare(b),
      blocate: sincronizat ? [ 'prenume', 'nume', 'idnp', 'dataNasterii', 'sex', 'cetatenie' ] : [],
      onAnulare: function () { m.close(); },
      salveaza: function (dd) {
        ['prenume','nume','idnp','faraIdnp','email','dataNasterii','sex','cetatenie','stareCivila',
         'statutOcupational','gradDizabilitate','nivelStudii','persoanaReadmisa','pesteHotare',
         'cauzaDizabilitatii','nrCertificatDiz','dizDataDeLa',
         'raion','localitate','strada','nrCasa','bloc','apartament'].forEach(function (k) { b[k] = dd[k]; });
        b.telefon = dd.telefon ? '+373 ' + dd.telefon : '';
        b.telefonContact = dd.telefonContact ? '+373 ' + dd.telefonContact : '';
        b.adresa = adresaText(dd);
        App.logActivitate(b.idnp || b.tempId, 'Editare', '', 'manual', 'Date personale actualizate');
        m.close();
        UI.toast('Utilizator actualizat', b.nume + ' ' + b.prenume, 'ok');
        if (dupa) dupa(b);
      }
    });
  }

  /* Câmpurile obligatorii și mesajele lor, exact ca în captura cu erori. */
  function actDupa(v) {
    var l = DB.nom.tipAct;
    for (var i = 0; i < l.length; i++) if (l[i].v === v) return l[i];
    return l[0];
  }

  /* Identificatorul afișat: IDNP simplu, BP și EC cu prefixul lipit. */
  function actText(b) {
    var t = b.tipAct || (b.ec ? 'ec' : (b.bp ? 'bp' : (b.faraIdnp ? 'bp' : 'idnp')));
    if (t === 'idnp') return b.idnp || '';
    var cod = t === 'bp' ? (b.bp || b.tempId || '') : (b.ec || '');
    return cod ? actDupa(t).prefix + cod : (b.tempId || '');
  }

  var OBLIGATORII = [
    { key: 'prenume',          mesaj: 'Prenumele este obligatoriu' },
    { key: 'nume',             mesaj: 'Numele este obligatoriu' },
    { key: 'idnp',             mesaj: 'IDNP este obligatoriu' },
    { key: 'dataNasterii',     mesaj: 'Data nașterii este obligatorie' },
    { key: 'sex',              mesaj: 'Sexul este obligatoriu' },
    { key: 'stareCivila',      mesaj: 'Starea civilă este obligatorie' },
    { key: 'statutOcupational', mesaj: 'Ocupația este obligatorie' },
    { key: 'raion',            mesaj: 'Raion/Municipiu este obligatoriu' },
    { key: 'localitate',       mesaj: 'Localitatea este obligatorie' }
  ];

  function valideaza(d) {
    var erori = {};
    OBLIGATORII.forEach(function (c) {
      /* IDNP-ul nu e cerut când persoana se identifică cu BP sau EC. */
      if (c.key === 'idnp' && d.tipAct !== 'idnp') return;
      if (!String(d[c.key] || '').trim()) erori[c.key] = c.mesaj;
    });
    if (d.tipAct === 'idnp') {
      if (d.idnp && !/^\d{13}$/.test(d.idnp)) erori.idnp = 'IDNP-ul trebuie să conțină exact 13 cifre';
    } else {
      var act = actDupa(d.tipAct);
      if (!String(d[d.tipAct] || '').trim()) erori[d.tipAct] = 'Codul ' + act.prefix + ' este obligatoriu';
      else if (!/^\d{8}$/.test(d[d.tipAct])) erori[d.tipAct] = 'Codul ' + act.prefix + ' trebuie să conțină exact 8 cifre';
    }
    return erori;
  }

  function formular(root, opt) {
    var d = opt.d;
    var erori = {};
    /* Câmpurile preluate din MConnect sunt blocate la editare (opt.blocate). */
    function blocat(k) { return !!(opt.blocate && opt.blocate.indexOf(k) !== -1); }

    deseneaza();

    function deseneaza() {
      UI.clear(root);

      if (!opt.inModal) {
        root.appendChild(el('div.pagehead-back', [
          el('a.userhead__back', { href: opt.inapoi }, '←'),
          el('h1', opt.titlu)
        ]));
      }

      root.appendChild(el('div.card', [
        el('div.card__head', [
          el('div', [
            el('h2', 'Informații personale'),
            el('p.t-sm.t-mute', 'Gestionați informațiile personale')
          ])
        ]),
        el('div.card__body', [
          el('div.formgrid3', [
            UI.field({ label: 'Prenume', value: d.prenume, placeholder: 'Victor', eroare: erori.prenume, readonly: blocat('prenume'),
              oninput: function (e) { d.prenume = e.target.value; actualizeazaActiuni(); } }),
            UI.field({ label: 'Nume', value: d.nume, placeholder: 'Ursu', eroare: erori.nume, readonly: blocat('nume'),
              oninput: function (e) { d.nume = e.target.value; actualizeazaActiuni(); } }),
            campAct()
          ]),

          el('label.check.mt-8', [
            /* în `.field`, inputurile au min-width; bifa nu trebuie */
            el('input', { type: 'checkbox', checked: d.tipAct !== 'idnp', disabled: blocat('idnp'),
              style: 'width:15px; min-width:0; flex:none',
              onchange: function (e) {
                d.tipAct = e.target.checked ? 'bp' : 'idnp';
                if (d.tipAct !== 'idnp') d.idnp = '';
                deseneaza();
              } }),
            el('span', 'Utilizatorul nu are IDNP')
          ]),

          el('div.formgrid3.mt-16', [
            telefonField('Telefon', 'telefon'),
            UI.field({ label: 'Email', value: d.email, placeholder: 'daniel.ursu@gmail.com',
              oninput: function (e) { d.email = e.target.value; } }),
            UI.field({ label: 'Data nașterii', tip: 'date', value: d.dataNasterii, eroare: erori.dataNasterii, readonly: blocat('dataNasterii'),
              onchange: function (e) { d.dataNasterii = e.target.value; } })
          ]),

          el('div.formgrid3.mt-12', [ telefonField('Telefonul persoanei de contact', 'telefonContact') ]),

          el('div.formgrid3.mt-12', [
            UI.field({ label: 'Sex', tip: 'select', value: d.sex, optiuni: DB.nom.sex, eroare: erori.sex, readonly: blocat('sex'),
              onchange: function (e) { d.sex = e.target.value; } }),
            UI.field({ label: 'Cetățenie', value: d.cetatenie, readonly: blocat('cetatenie'),
              oninput: function (e) { d.cetatenie = e.target.value; } }),
            UI.field({ label: 'Stare civilă', tip: 'select', value: d.stareCivila, optiuni: DB.nom.stareCivila, eroare: erori.stareCivila,
              onchange: function (e) { d.stareCivila = e.target.value; } })
          ]),

          /* valorile din nomenclator sunt lungi: câmpul ocupă tot rândul */
          el('div.mt-12', [
            UI.multiField({ label: 'Statut ocupațional', value: DB.ocupatii(d.statutOcupational),
              optiuni: DB.nom.statutOcupational,
              eroare: erori.statutOcupational,
              onchange: function (lista) { d.statutOcupational = lista; } })
          ]),

          el('div.formgrid3.mt-12', [
            UI.field({ label: 'Gradul de dizabilitate', tip: 'select', value: d.gradDizabilitate,
              optiuni: DB.nom.gradDizabilitate,
              onchange: function (e) { d.gradDizabilitate = e.target.value; deseneaza(); } }),
            UI.field({ label: 'Studii', tip: 'select', value: d.nivelStudii, optiuni: DB.nom.nivelStudii,
              onchange: function (e) { d.nivelStudii = e.target.value; } })
          ]),

          /* Cartela afișează cauza, numărul certificatului și data stabilirii gradului.
             Fără ele aici, sunt trei câmpuri care se văd dar nu se pot întreține.
             Apar doar când e ales un grad — altfel n-au ce descrie. */
          d.gradDizabilitate ? el('div.formgrid3.mt-12', [
            UI.field({ label: 'Cauza dizabilității', tip: 'select', value: d.cauzaDizabilitatii,
              optiuni: DB.nom.cauzaDizabilitate,
              onchange: function (e) { d.cauzaDizabilitatii = e.target.value; } }),
            UI.field({ label: 'Numărul certificatului de dizabilitate', value: d.nrCertificatDiz,
              placeholder: 'CD-2026-0001',
              oninput: function (e) { d.nrCertificatDiz = e.target.value; } }),
            UI.field({ label: 'Data stabilirii gradului de dizabilitate', tip: 'date', value: d.dizDataDeLa,
              onchange: function (e) { d.dizDataDeLa = e.target.value; } })
          ]) : null,

          el('label.check.mt-12', [
            el('input', { type: 'checkbox', checked: d.persoanaReadmisa,
              onchange: function (e) { d.persoanaReadmisa = e.target.checked; } }),
            el('span', 'Persoana readmisă')
          ]),
          el('label.check.mt-12', [
            el('input', { type: 'checkbox', checked: d.pesteHotare,
              onchange: function (e) { d.pesteHotare = e.target.checked; } }),
            el('span', 'Aflat peste hotare')
          ]),

          el('h3.mt-20', 'Adresa'),
          el('div.formgrid.mt-8', [
            UI.field({ label: 'Raion/Municipiu', tip: 'select', value: d.raion, eroare: erori.raion,
              placeholder: 'Selectați Raion/Municipiu', optiuni: DB.nom.raion,
              onchange: function (e) { d.raion = e.target.value; d.localitate = ''; deseneaza(); } }),
            UI.field({ label: 'Localitatea', tip: 'select', value: d.localitate, eroare: erori.localitate,
              placeholder: 'Selectați Localitatea',
              optiuni: DB.nom.localitate[d.raion] || [],
              onchange: function (e) { d.localitate = e.target.value; } })
          ]),
          el('div.formgrid4.mt-12', [
            UI.field({ label: 'Strada', value: d.strada, oninput: function (e) { d.strada = e.target.value; } }),
            UI.field({ label: 'Nr.', value: d.nrCasa, oninput: function (e) { d.nrCasa = e.target.value; } }),
            UI.field({ label: 'Bloc', value: d.bloc, oninput: function (e) { d.bloc = e.target.value; } }),
            UI.field({ label: 'Apartament', value: d.apartament, oninput: function (e) { d.apartament = e.target.value; } })
          ])
        ])
      ]));

      root.appendChild(el('div.formactions', [
        el('button.btn.btn--primary', { onclick: function () {
          erori = valideaza(d);
          if (Object.keys(erori).length) { deseneaza(); return; }
          opt.salveaza(d);
        } }, 'Salvare'),
        opt.onAnulare
          ? el('button.btn.btn--ghost', { onclick: opt.onAnulare }, 'Anulare')
          : el('a.btn.btn--ghost', { href: opt.inapoi }, 'Anulare')
      ]));
    }

    /* Prefixul din câmp e chiar comutatorul: se apasă BP sau EC. */
    function comutatorAct() {
      return el('div.cmp-pre__sw', DB.nom.tipAct.filter(function (t) { return t.v !== 'idnp'; })
        .map(function (t) {
          return el('button' + (d.tipAct === t.v ? '.is-on' : ''), {
            type: 'button', title: t.den,
            onclick: function () { d.tipAct = t.v; deseneaza(); }
          }, t.prefix);
        }));
    }

    /* IDNP simplu; BP și EC cu prefixul în față, ca în platformă. */
    function campAct() {
      if (d.tipAct === 'idnp') {
        return UI.field({ label: 'IDNP', value: d.idnp, maxlength: 13, eroare: erori.idnp, readonly: blocat('idnp'),
          placeholder: '1234567891234',
          oninput: function (e) {
            d.idnp = e.target.value.replace(/\D/g, '').slice(0, 13);
            e.target.value = d.idnp; actualizeazaActiuni();
          } });
      }
      var act = actDupa(d.tipAct), cheie = d.tipAct;
      return el('div.field' + (erori[cheie] ? '.is-invalid' : ''), [
        el('label', 'Cod ' + act.prefix + ' (8 cifre)'),
        el('div.phone', [
          comutatorAct(),
          el('input.phone__in', { value: d[cheie] || '', maxlength: 8, placeholder: '85746389', disabled: blocat('idnp'),
            oninput: function (e) {
              d[cheie] = e.target.value.replace(/\D/g, '').slice(0, 8);
              e.target.value = d[cheie]; actualizeazaActiuni();
            } })
        ]),
        erori[cheie] ? el('div.field__err', erori[cheie]) : null
      ]);
    }

    function telefonField(eticheta, cheie) {
      return el('div.field', [
        el('label', eticheta),
        el('div.phone', [
          el('span.phone__pre', '+373'),
          el('input.phone__in', { value: d[cheie], placeholder: '79876548',
            oninput: function (e) { d[cheie] = e.target.value; } })
        ])
      ]);
    }

    /* Erorile se arată la Salvare, nu în timp ce se scrie — ca în sistem. */
    function actualizeazaActiuni() {}

    function nimic() {}
  }

  function creeazaUtilizator(d, taci) {
      /* `faraIdnp` și `tempId` rămân pentru restul platformei, care le citește:
         tempId primește chiar codul actului, ca afișările existente să fie corecte. */
      var faraIdnp = d.tipAct !== 'idnp';
      var tempId = faraIdnp ? actDupa(d.tipAct).prefix + (d[d.tipAct] || '') : '';
      DB.beneficiari.push({
        idnp: d.tipAct === 'idnp' ? d.idnp : '',
        bp: d.tipAct === 'bp' ? d.bp : '', ec: d.tipAct === 'ec' ? d.ec : '',
        tipAct: d.tipAct, tempId: tempId, faraIdnp: faraIdnp,
        nume: d.nume, prenume: d.prenume, patronimic: '',
        dataNasterii: d.dataNasterii, sex: d.sex, cetatenie: d.cetatenie,
        stareCivila: d.stareCivila, telefon: d.telefon ? '+373 ' + d.telefon : '',
        telefonContact: d.telefonContact ? '+373 ' + d.telefonContact : '',
        email: d.email, statut: 'Activ', statutOcupational: DB.ocupatii(d.statutOcupational),
        gradDizabilitate: d.gradDizabilitate, tipDizabilitate: '',
        cauzaDizabilitatii: d.cauzaDizabilitatii || '', nrCertificatDiz: d.nrCertificatDiz || '',
        dizDataDeLa: d.dizDataDeLa || '', dizDataPanaLa: '',
        nivelStudii: d.nivelStudii, persoanaReadmisa: d.persoanaReadmisa, pesteHotare: !!d.pesteHotare,
        raion: d.raion, localitate: d.localitate, strada: d.strada,
        nrCasa: d.nrCasa, bloc: d.bloc, apartament: d.apartament,
        adresa: adresaText(d), adresaResedinta: adresaText(d),
        ultimaSincronizare: '', sincronizatDe: '',
        ad_venitLunar: '', ad_sursaVenit: '', ad_codDosarPIS: '',
        ad_nrContractServiciu: '', ad_observatiiClinice: '',
        gospodarie: ''
      });
      var creat = DB.beneficiari[DB.beneficiari.length - 1];
      if (taci) return creat;
      UI.toast('Utilizator creat', d.nume + ' ' + d.prenume, 'ok');
      location.hash = '#/utilizator/' + (d.idnp || tempId);
      return creat;
  }

  function actualizeazaUtilizator(b, d) {
    ['prenume','nume','idnp','faraIdnp','email','dataNasterii','sex','cetatenie','stareCivila',
     'statutOcupational','gradDizabilitate','nivelStudii','persoanaReadmisa','pesteHotare',
     'cauzaDizabilitatii','nrCertificatDiz','dizDataDeLa',
     'raion','localitate','strada','nrCasa','bloc','apartament'].forEach(function (k) { b[k] = d[k]; });
    b.telefon = d.telefon ? '+373 ' + d.telefon : '';
    b.telefonContact = d.telefonContact ? '+373 ' + d.telefonContact : '';
    b.adresa = adresaText(d);
    App.logActivitate(b.idnp || b.tempId, 'Editare', '', 'manual', 'Date personale actualizate');
    UI.toast('Utilizator actualizat', b.nume + ' ' + b.prenume, 'ok');
    location.hash = '#/utilizator/' + (b.idnp || b.tempId);
  }

  function gaseste(id) {
    var b = DB.beneficiar(id);
    if (!b) DB.beneficiari.forEach(function (x) { if (x.tempId === id) b = x; });
    return b;
  }

  function adresaText(b) {
    var p = [];
    if (b.localitate) p.push(b.localitate);
    if (b.strada) p.push('str. ' + b.strada + (b.nrCasa ? ' ' + b.nrCasa : ''));
    if (b.bloc) p.push('bl. ' + b.bloc);
    if (b.apartament) p.push('ap. ' + b.apartament);
    return p.join(', ');
  }

  /* ======================================================================
     „Căutați utilizatorul" — selectorul de beneficiar.

     Trăiește aici fiindcă modulul Utilizatori e stăpânul cartelelor. Îl folosesc
     și Gestionarea cazurilor („Alegeți beneficiarul"), și Gospodăria („Adaugă
     membru"): în ambele, a adăuga o persoană înseamnă a lega o cartelă existentă,
     iar dacă nu există, a o crea pe loc.
     ====================================================================== */
  function alege(opt, dupa) {
    opt = opt || {};
    var st = { q: '', ales: null };
    var m;

    function randuri() {
      /* Lista pornește goală și se umple pe măsură ce se caută, ca în sistem. */
      if (!st.q) return [];
      return DB.beneficiari.filter(function (b) {
        if (opt.exclude && opt.exclude.indexOf(b.idnp || b.tempId) !== -1) return false;
        var hay = [b.idnp, b.tempId, b.nume, b.prenume, b.email, b.telefon].join(' ').toLowerCase();
        return hay.indexOf(st.q.toLowerCase()) !== -1;
      });
    }

    function corp() {
      var lista = randuri();
      return el('div', [
        el('p.t-sm.t-mute.mt-0', opt.subtitlu ||
          'Căutați și alegeți utilizatorul pentru care doriți să creați cererea sau creați un utilizator nou.'),
        el('div.userbar', [
          el('div.userbar__search.searchico', [ Icons.el('search'), UI.field({ placeholder: 'Căutare', value: st.q, wide: true,
            oninput: function (e) { st.q = e.target.value; redeseneaza(); } }) ]),
          el('div.userbar__view', [
            el('button.btn', { type: 'button' }, [ Icons.el('slidersHorizontal'), 'Vizionare' ]),
            el('button.btn.btn--primary', { onclick: function () {
              m.close();
              creeazaInModal(function (b) {
                if (b) dupa(b); else alege(opt, dupa);
              });
            } }, [ Icons.el('circlePlus'), 'Creați utilizatori' ])
          ])
        ]),
        el('p.t-sm.t-mute.mt-8',
          'Dacă nu ați găsit utilizatorul cu datele căutate, încercați încă o dată sau creați un utilizator nou'),
        el('div.card.mt-8', UI.tabel({
          coloane: [
            { key: 'sel', den: '', render: function (b) {
                var cheie = b.idnp || b.tempId;
                /* Ca în platformă: bifa pe rând alege persoana și închide fereastra. */
                return el('input', { type: 'checkbox', checked: st.ales === cheie,
                  onchange: function () { m.close(); dupa(gaseste(cheie)); } }); } },
            { key: 'idnp', den: 'IDNP/BP/EC', render: function (b) {
                return el('span.t-mono', b.faraIdnp ? actText(b)
                  : (b.idnp ? DB.idnpMascat(b.idnp) : '—')); } },
            { key: 'nume', den: 'Nume', render: function (b) {
                return String(b.nume + ' ' + b.prenume).toUpperCase(); } },
            { key: 'email', den: 'Email', render: function (b) {
                return b.email ? el('span', b.email) : el('span.t-mute', ''); } },
            { key: 'telefon', den: 'Telefon', render: function (b) {
                return b.telefon ? el('span.t-mono', b.telefon) : el('span.t-mute', ''); } },
            { key: 'statut', den: 'Statut', render: function (b) {
                return el('span.badge.badge--' + (b.statut === 'Activ' ? 'ok' : 'mute'),
                  [ el('span.dot.dot--' + (b.statut === 'Activ' ? 'ok' : 'mute')), ' ' + (b.statut || 'Inactiv') ]); } }
          ],
          randuri: lista,
          gol: 'Nu sunt date'
        })),
        lista.length ? el('p.t-sm.t-mute.mt-8', 'Total: ' + lista.length) : null
      ]);
    }

    function redeseneaza() {
      var b = m.root.querySelector('.modal__body');
      UI.clear(b); b.appendChild(corp());
      m.setActiuni([
        { text: 'Anulare', tip: 'ghost', onclick: function () { m.close(); dupa(null); } }
      ]);
    }

    m = UI.modal({ titlu: opt.titlu || 'Căutați utilizatorul', latime: 'lg', body: el('div') });
    redeseneaza();
  }

  /* Formularul de creare, deschis peste selector. Întoarce cartela creată. */
  function creeazaInModal(dupa) {
    var m = UI.modal({ titlu: 'Creați utilizatori', latime: 'lg', body: el('div'), actiuni: [] });
    var corp = m.root.querySelector('.modal__body');

    formular(corp, {
      titlu: 'Creați utilizatori', inModal: true,
      onAnulare: function () { m.close(); dupa(null); },
      d: {
        prenume: '', nume: '', idnp: '', faraIdnp: false,
        telefon: '', email: '', dataNasterii: '', telefonContact: '',
        sex: '', cetatenie: 'Republica Moldova', stareCivila: '',
        statutOcupational: [], gradDizabilitate: '', nivelStudii: '',
        cauzaDizabilitatii: '', nrCertificatDiz: '', dizDataDeLa: '',
        persoanaReadmisa: false,
        raion: '', localitate: '', strada: '', nrCasa: '', bloc: '', apartament: ''
      },
      salveaza: function (d) {
        var b = creeazaUtilizator(d, true);
        m.close();
        UI.toast('Utilizator creat', d.nume + ' ' + d.prenume, 'ok');
        dupa(b);
      }
    });
  }

  /* --------------------------------------------------------- cartela */
  var stDet = { tab: 'compensatii', subGosp: 'curenta', activitate: false, tipAct: '', deLa: '', panaLa: '' };

  function render(root, params) {
    var b = gaseste(params.id);
    UI.clear(root);
    if (!b) { root.appendChild(el('div.alert.alert--err', 'Utilizatorul ' + params.id + ' nu există.')); return; }
    var rerender = function () { render(root, params); };

    var numeIntreg = (b.nume + ' ' + b.prenume).toUpperCase();
    var initiale = (b.nume.charAt(0) + b.prenume.charAt(0)).toUpperCase();

    root.appendChild(UI.crumbs([ { text: 'Utilizatori', href: '#/utilizatori' }, { text: b.nume + ' ' + b.prenume } ]));

    root.appendChild(el('div.userhead', [
      el('a.userhead__back', { href: '#/utilizatori' }, '←'),
      el('div.avatar', initiale),
      el('div.userhead__id', [
        el('h1', numeIntreg),
        el('div.t-sm.t-mute', b.email || '—'),
        el('span.badge.badge--' + (b.statut === 'Activ' ? 'ok' : 'mute'),
          [ el('span.dot.dot--' + (b.statut === 'Activ' ? 'ok' : 'mute')), ' ' + (b.statut || 'Inactiv') ])
      ]),
      el('div.userhead__act', [
        el('label.toggle', [
          el('span', 'Activitate'),
          el('input', { type: 'checkbox', checked: stDet.activitate,
            onchange: function (e) { stDet.activitate = e.target.checked; rerender(); } })
        ]),
        el('button.btn', { disabled: b.faraIdnp,
          title: b.faraIdnp ? 'Persoană fără IDNP — sincronizarea nu este disponibilă' : '',
          onclick: function () { sincronizeaza(b, rerender); } }, 'Sincronizează din MConnect'),
        el('button.btn', { onclick: function () { comutaStatut(b, rerender); } },
          [ el('span', '🚫 '), b.statut === 'Activ' ? 'Dezactivare' : 'Activare' ])
      ])
    ]));

    /* Comutatorul „Activitate" deschide jurnalul cartelei ca panou lateral;
       conținutul cartelei se îngustează în coloana din stânga. */
    var corp = el('div.caselayout' + (stDet.activitate ? '.caselayout--cu-activitate' : ''));
    var stanga = el('div.caselayout__main');
    corp.appendChild(stanga);
    if (stDet.activitate) corp.appendChild(panouActivitate(b, rerender));
    root.appendChild(corp);

    /* Cartela, cu toate câmpurile din sistemul real. */
    var u = b.sincronizatDe ? DB.user(b.sincronizatDe) : null;
    stanga.appendChild(el('div.card', [
      el('div.card__body', [
        el('div.dl.dl--rows', [
          UI.dlItem('Nume', numeIntreg),
          UI.dlItem(b.faraIdnp ? 'Act de identitate' : 'IDNP',
            b.faraIdnp ? actText(b) + ' (fără IDNP)' : b.idnp),
          UI.dlItem('Email', UI.dt(b.email)),
          UI.dlItem('Telefon', UI.dt(b.telefon)),
          UI.dlItem('Telefonul persoanei de contact', UI.dt(b.telefonContact)),
          UI.dlItem('Sex', b.sex === 'F' ? 'Feminin' : b.sex === 'M' ? 'Masculin' : '—'),
          UI.dlItem('Data nașterii', b.dataNasterii ? UI.dataRo(b.dataNasterii) : '—'),
          UI.dlItem('Vârsta', b.dataNasterii ? UI.varstaText(b.dataNasterii) : '—'),
          UI.dlItem('Cetățenie', UI.dt(b.cetatenie)),
          UI.dlItem('Stare civilă', UI.dt(b.stareCivila)),
          UI.dlItem('Statut ocupațional', ocupatiiCartela(b)),
          UI.dlItem('Gradul de dizabilitate', UI.dt(b.gradDizabilitate)),
          UI.dlItem('Cauza dizabilității', UI.dt(b.cauzaDizabilitatii)),
          UI.dlItem('Numărul certificatului de dizabilitate', b.nrCertificatDiz ? 'Nr: ' + b.nrCertificatDiz : '—'),
          UI.dlItem('Data stabilirii gradului de dizabilitate', b.dizDataDeLa ? UI.dataRo(b.dizDataDeLa) : '—'),
          UI.dlItem('Studii', UI.dt(b.nivelStudii)),
          UI.dlItem('Adresa', UI.dt(b.adresa)),
          el('div.dl__item', [
            el('div.dl__k', 'Persoana readmisă'),
            el('div.dl__v', el('input', { type: 'checkbox', checked: !!b.persoanaReadmisa, disabled: true }))
          ]),
          el('div.dl__item', [
            el('div.dl__k', 'Aflat peste hotare'),
            el('div.dl__v', el('input', { type: 'checkbox', checked: !!b.pesteHotare, disabled: true }))
          ]),
          UI.dlItem('Sincronizat din MConnect', b.ultimaSincronizare
            ? UI.dataOra(b.ultimaSincronizare) + (u ? ' · ' + u.nume : '')
            : 'nesincronizat')
        ]),
        el('div.mt-16', el('a.btn.btn--sm', { href: '#/utilizator-editare/' + (b.idnp || b.tempId) },
          [ el('span', '✎ '), 'Editare' ]))
      ])
    ]));

    /* Tab-urile de pe cartelă, ca în sistem. */
    function tabBtn(id, den) {
      return el('button.tab' + (stDet.tab === id ? '.is-active' : ''),
        { onclick: function () { stDet.tab = id; rerender(); } }, den);
    }

    stanga.appendChild(el('div.tabs', [
      tabBtn('compensatii', 'Compensații'),
      tabBtn('vouchere', 'Vouchere'),
      tabBtn('consultatii', 'Consultații'),
      tabBtn('cazuri', 'Cazuri'),
      tabBtn('vzilier', 'Vouchere zilier'),
      tabBtn('gospodarie', 'Gospodăria')
    ]));

    if (stDet.tab === 'cazuri') stanga.appendChild(tabCazuri(b));
    else if (stDet.tab === 'gospodarie') stanga.appendChild(tabGospodarie(b, rerender));
    else stanga.appendChild(tabGol(etichetaTab(stDet.tab)));

  }

  /* ------------------------------------------------ activitatea cartelei */
  /* Același panou ca la caz și la gospodărie: cine, ce, când; la modificări
     valoarea veche alături de cea nouă. Filtre: tipul acțiunii și perioada. */
  var TIPURI_ACT = ['Creare', 'Editare', 'Sincronizare', 'Vizualizare', 'Gospodărie'];

  function panouActivitate(b, rerender) {
    var cheie = b.idnp || b.tempId;
    var toate = DB.activitatiCartela.filter(function (a) { return a.idnp === cheie; })
      .slice().sort(function (x, y) { return x.data < y.data ? 1 : -1; });
    var invalid = stDet.deLa && stDet.panaLa && stDet.deLa > stDet.panaLa;
    var randuri = toate.filter(function (a) {
      var zi = String(a.data).slice(0, 10);
      if (stDet.tipAct && a.tip !== stDet.tipAct) return false;
      if (stDet.deLa && zi < stDet.deLa) return false;
      if (stDet.panaLa && zi > stDet.panaLa) return false;
      return true;
    });

    var filtre = el('div.activitypanel__filters', [
      UI.field({ label: 'Tip acțiune', tip: 'select', value: stDet.tipAct, optiuni: TIPURI_ACT,
        onchange: function (e) { stDet.tipAct = e.target.value; rerender(); } }),
      UI.field({ label: 'De la', tip: 'date', value: stDet.deLa,
        onchange: function (e) { stDet.deLa = e.target.value; rerender(); } }),
      UI.field({ label: 'Până la', tip: 'date', value: stDet.panaLa,
        eroare: invalid ? 'Data de sfârșit este înaintea datei de început.' : null,
        onchange: function (e) { stDet.panaLa = e.target.value; rerender(); } })
    ]);

    var lista = invalid ? null
      : randuri.length ? el('div', randuri.map(intrareActivitate))
      : el('p.t-mute.t-sm.mt-0', toate.length
          ? 'Nicio acțiune pentru filtrele selectate.' : 'Nicio acțiune înregistrată.');

    return el('div.activitypanel', [ filtre, lista ]);
  }

  function intrareActivitate(a) {
    var u = DB.user(a.user);
    var campuri = a.camp ? a.camp.split(/,\s*/) : [];
    var cuValori = a.vechi && a.vechi !== '—' || a.nou && a.nou !== '—';
    return el('div.actitem', [
      el('div.actitem__head', [ el('b', u ? u.nume : (a.user || 'Sistem')), el('span', ' ' + a.tip) ]),
      el('div.actitem__time', UI.dataOra(a.data)),
      el('div.actitem__fields', [
        a.detaliu ? el('div.actitem__desc', a.detaliu) : null,
        cuValori
          ? el('div.actfield', [
              el('div.actfield__k', a.camp),
              el('div.actfield__v', [
                a.vechi && a.vechi !== '—' ? el('span.pill.pill--vechi', a.vechi) : null,
                a.vechi && a.vechi !== '—' ? el('span.actfield__arrow', '→') : null,
                el('span.pill.pill--nou', a.nou || '—')
              ])
            ])
          : campuri.length ? el('div.actitem__desc', 'Câmpuri: ' + campuri.join(', ')) : null,
        a.sursa ? el('div.actitem__src', [ el('span', a.sursa) ]) : null
      ])
    ]);
  }

  function etichetaTab(id) {
    return { compensatii: 'Compensații', vouchere: 'Vouchere', consultatii: 'Consultații',
             vzilier: 'Vouchere zilier' }[id] || id;
  }

  function tabGol(titlu) {
    return el('div', [
      el('h2.mt-16', titlu),
      el('div.card', el('div.card__body', el('div.empty', 'Nu sunt cereri depuse la moment')))
    ]);
  }

  function tabCazuri(b) {
    var cazuri = DB.cazuri.filter(function (c) { return c.idnp === b.idnp; });
    return el('div', [
      el('h2.mt-16', 'Cazuri'),
      el('div.card', UI.tabel({
        coloane: [
          { key: 'id', den: 'Cod caz', render: function (c) {
              return el('a.t-mono', { href: '#/caz/' + c.id }, c.id); } },
          { key: 'etapa', den: 'Etapa' },
          { key: 'status', den: 'Status', render: function (c) { return UI.statusBadge(c.status); } },
          { key: 'manager', den: 'Manager de caz', render: function (c) {
              var u = DB.user(c.manager); return u ? u.nume : '—'; } },
          { key: 'dataCreare', den: 'Creat la', render: function (c) {
              return el('span.t-mono', UI.dataRo(c.dataCreare)); } }
        ],
        randuri: cazuri,
        gol: 'Nu sunt cazuri deschise pentru acest utilizator'
      }))
    ]);
  }

  /* UC-CASE3-02 — „Fiecare utilizator are în cartela beneficiarului un funcțional nou
     «Gospodăria»". Scenariul principal începe aici: pasul 1 e dosarul beneficiarului,
     pasul 2 e secțiunea asta, iar pasul 3 e verificarea dacă există o gospodărie. */
  function tabGospodarie(b, rerender) {
    Household.promoveazaMembrii();
    var g = Household.gospodariaLui(b.idnp) || (b.gospodarie ? DB.gospodarie(b.gospodarie) : null);
    if (!stDet.subGosp) stDet.subGosp = 'curenta';

    var box = el('div', [ el('h2.mt-16', 'Gospodăria') ]);

    /* Cele două vederi ale aceleiași teme: unde e acum și pe unde a fost. */
    function subTab(id, den) {
      return el('button.tab' + (stDet.subGosp === id ? '.is-active' : ''),
        { onclick: function () { stDet.subGosp = id; rerender(); } }, den);
    }
    box.appendChild(el('div.tabs.tabs--sub', [
      subTab('curenta', 'Gospodăria curentă'),
      subTab('istoric', 'Istoricul apartenenței')
    ]));

    if (stDet.subGosp === 'istoric') {
      box.appendChild(istoricGospodarii(b));
      return box;
    }

    if (!g) {
      box.appendChild(el('div.card', el('div.card__body', [
        el('div.empty', 'Beneficiarul nu are gospodărie asociată'),
        el('div.alert.alert--info.mt-12', [ el('span.alert__ico', 'ℹ'),
          el('div', { html: 'Gospodăria se creează din <b>Evaluarea inițială</b> a cazului, ' +
            'la adăugarea primului membru sau prin asocierea uneia existente.' }) ])
      ])));
      return box;
    }

    /* Gospodăria se afișează cu aceeași structură ca rândul din Registrul
       gospodăriilor: ID clickabil, adresă, membri, referențiat de. Detaliile
       componenței stau pe pagina gospodăriei — ID-ul e linkul. */
    box.appendChild(el('div.card', UI.tabel({
      coloane: [
        { key: 'id', den: 'ID gospodărie', render: function (gr) {
            return el('div.hstack', [
              el('a.t-mono', { href: '#/gospodarie/' + gr.id,
                title: 'Deschide gospodăria ' + gr.id }, gr.id),
              gr.status === 'Arhivată' ? el('span.badge.badge--mute', 'Arhivată') : null
            ]); } },
        { key: 'adresa', den: 'Adresa fizică unică' },
        { key: 'membri', den: 'Membri', align: 'right', render: function (gr) {
            return el('b', String(Household.fapte(gr).nrMembri)); } },
        { key: 'cazuri', den: 'Referențiat de', render: function (gr) {
            var cz = Household.cazuri(gr);
            if (!cz.length) return el('span.t-mute', 'niciun caz');
            return el('div.cellstack', cz.map(function (c) {
              return el('a.t-sm', { href: '#/caz/' + c.id }, c.beneficiar);
            })); } },
        { key: 'act', den: '', render: function (gr) {
            return el('a.rowmenu', { href: '#/gospodarie/' + gr.id,
              title: 'Deschide gospodăria' }, '⋯'); } }
      ],
      randuri: [g],
      onRowClick: function (gr) { location.hash = '#/gospodarie/' + gr.id; }
    })));

    return box;
  }

  /* Traseul persoanei prin gospodării: unde a fost, cât timp, în ce calitate și
     de ce a plecat. Apartenența curentă e prima, restul în ordinea ieșirii. */
  function istoricGospodarii(b) {
    var linii = Household.istoricApartenente(b.idnp);

    var box = el('div.card', [
      el('div.card__head', el('p.t-sm.t-mute.mt-0',
        'Toate gospodăriile din care a făcut parte, cu perioada, calitatea și motivul ieșirii.'))
    ]);

    if (!linii.length) {
      box.appendChild(el('div.card__body',
        el('p.t-mute.mt-0', 'Persoana nu a figurat în nicio gospodărie.')));
      return box;
    }

    box.appendChild(el('div.card__body', el('ul.tl', linii.map(function (l) {
      var g = l.gospodarie;
      var perioada = (l.din ? UI.dataRo(l.din) : '—') + ' → ' +
                     (l.curenta ? 'prezent' : (l.pana ? UI.dataRo(l.pana) : '—'));
      return el('li', [
        el('div.tl__t', [
          el('a.t-mono', { href: '#/gospodarie/' + g.id }, g.id),
          el('span.badge.badge--' + (l.curenta ? 'ok' : 'mute'),
            l.curenta ? 'Apartenență curentă' : 'Încheiată')
        ]),
        el('div.tl__d', g.adresa),
        el('div.tl__m', perioada + (l.motiv ? ' · motivul ieșirii: ' + l.motiv : '')),
        (l.evenimente || []).length
          ? el('div.tl__d', el('div.cellstack', l.evenimente.map(function (e) {
              return el('span.t-sm.t-mute', UI.dataOra(e.data) + ' · ' + e.actiune + ' — ' + e.detaliu);
            })))
          : null
      ]);
    }))));

    return box;
  }

  /* --------------------------------------------------------- acțiuni */
  function sincronizeaza(b, rerender) {
    var m = UI.modal({
      titlu: 'Sincronizează din MConnect',
      sub: 'Datele se preiau din registrele de stat',
      body: el('div', [
        el('p.mt-0', { html: 'Se interoghează registrele de stat pentru IDNP <b>' + b.idnp + '</b> ' +
          'și se actualizează datele cartelei.' })
      ]),
      actiuni: [
        { text: 'Anulare', onclick: function () { m.close(); } },
        { text: 'Sincronizează', tip: 'primary', onclick: function () {
            var sursa = DB.mconnect[b.idnp];
            m.close();
            if (!sursa) { UI.toast('Persoană negăsită', 'Registrele nu au date pentru acest IDNP.', 'warn'); return; }
            for (var k in sursa) if (k !== 'statutOcupational') b[k] = sursa[k];
            var adaugate = sincronizeazaOcupatii(b, sursa.statutOcupational);
            if (adaugate.length) {
              App.logActivitate(b.idnp, 'Sincronizare', 'statutOcupational', 'MConnect',
                'Statut ocupațional preluat: ' + adaugate.join(', '));
            }
            b.ultimaSincronizare = UI.acum();
            b.sincronizatDe = App.rol().utilizator;
            App.logActivitate(b.idnp, 'Sincronizare', '', 'MConnect', 'Cartelă sincronizată din registre');
            UI.toast('Cartelă sincronizată', 'Datele au fost preluate din MConnect.', 'ok');
            rerender();
          } }
      ]
    });
  }

  /* Registrele pot întoarce mai multe statute ocupaționale. Ele se bifează
     automat, lângă cele puse manual; ce a deselectat specialistul revine doar
     dacă registrul îl întoarce din nou. Fără răspuns din registru, nu se atinge nimic. */
  function sincronizeazaOcupatii(b, dinRegistru) {
    if (!dinRegistru || !dinRegistru.length) return [];
    var curente = DB.ocupatii(b.statutOcupational);
    var adaugate = dinRegistru.filter(function (v) { return curente.indexOf(v) === -1; });
    b.statutOcupational = curente.concat(adaugate);
    return adaugate;
  }

  /* Pe cartelă, fiecare statut ca badge, ca în selector. */
  function ocupatiiCartela(b) {
    var lista = DB.ocupatii(b.statutOcupational);
    if (!lista.length) return '—';
    return el('span.es-ms__vals.ms-vals', lista.map(function (v) {
      return el('span.es-chip', el('span.es-chip__t', v));
    }));
  }

  function comutaStatut(b, rerender) {
    var dezactiveaza = b.statut === 'Activ';
    UI.confirma(
      dezactiveaza ? 'Dezactivare utilizator' : 'Activare utilizator',
      dezactiveaza
        ? 'Utilizatorul nu va mai putea fi selectat în fluxuri noi. Datele și istoricul rămân.'
        : 'Utilizatorul devine din nou disponibil în fluxuri.',
      function () {
        b.statut = dezactiveaza ? 'Inactiv' : 'Activ';
        App.logActivitate(b.idnp, 'Statut', 'statut', 'manual',
          'Utilizator ' + (dezactiveaza ? 'dezactivat' : 'activat'));
        UI.toast(dezactiveaza ? 'Utilizator dezactivat' : 'Utilizator activat', null, 'ok');
        rerender();
      },
      dezactiveaza ? 'Dezactivează' : 'Activează',
      dezactiveaza ? 'danger' : 'primary'
    );
  }

  return { renderLista: renderLista, render: render,
           renderCreare: renderCreare, renderEditare: renderEditare,
           /* selectorul de beneficiar, folosit de Cazuri și de Gospodărie */
           alege: alege, gaseste: gaseste, editeazaInModal: editeazaInModal };
})();
