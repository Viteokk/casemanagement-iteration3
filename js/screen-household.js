/* Ecran: Gospodăria — registru unic, membri, istoric componență. */

var ScreenHousehold = (function () {
  var el = UI.el;

  var stLista = { q: '', sort: { key: 'id', dir: 'asc' }, pagina: 1, marimePagina: 10, meniu: null };

  /* ---------------------------------------------------- registru
     Aspectul listelor din platformă (case-management-list): titlu, căutare,
     tabel cu bordură, antete sortabile (column-header), meniul „⋯", paginare. */
  function renderLista(root) {
    stLista.meniu = null;
    ES.inchideMeniuRand();
    deseneazaLista(root);
  }

  function deseneazaLista(root) {
    var st = stLista;
    var rr = function () { deseneazaLista(root); };
    ES.leaga(st, rr, '#/gospodarii');
    Household.promoveazaMembrii();

    var randuri = DB.gospodarii.filter(function (g) {
      if (!st.q) return true;
      /* numele membrilor stau pe cartelă, nu pe apartenență — căutarea trece prin persoana() */
      var nume = g.membri.map(function (m) {
        var p = Household.persoana(m); return p.nume + ' ' + p.prenume + ' ' + (p.idnp || '');
      }).join(' ');
      var hay = (g.id + ' ' + g.adresa + ' ' + nume).toLowerCase();
      return hay.indexOf(st.q.toLowerCase()) !== -1;
    });
    randuri = UI.sorteaza(randuri, st.sort.key, st.sort.dir, function (g, k) {
      if (k === 'membri') return g.membri.length;
      return g[k];
    });

    /* column-header: buton ghost cu săgeata direcției; clic repetat inversează */
    function antet(key, den, dreapta) {
      var activ = st.sort.key === key;
      var ico = !activ ? 'chevronsUpDown' : (st.sort.dir === 'asc' ? 'arrowUp' : 'arrowDown');
      return el('button.es-btn.es-btn--ghost.es-btn--sm', {
        type: 'button', style: dreapta ? 'margin-right:-10px' : 'margin-left:-10px',
        'aria-label': den + (activ ? (st.sort.dir === 'asc' ? ', sortat crescător' : ', sortat descrescător') : ''),
        onclick: function () {
          if (activ) st.sort.dir = st.sort.dir === 'asc' ? 'desc' : 'asc';
          else { st.sort.key = key; st.sort.dir = 'asc'; }
          st.pagina = 1;
          rr();
        }
      }, [ den, Icons.el(ico, 14) ]);
    }

    ES.randeaza(root, function () {
      var pag = ES.pagineaza(randuri);
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      /* Registrul e doar view + search — crearea se face din Evaluarea inițială. */
      ecran.appendChild(el('div.es-head', [ el('h1.es-h1', 'Registrul gospodăriilor') ]));

      ecran.appendChild(el('div.es-toolbar', [
        el('div.es-toolbar__filters', [
          ES.cautare('gs-cautare', 'q', 'Căutare (ID / adresă / membru / IDNP)')
        ])
      ]));

      var coloane = [
        { th: antet('id', 'ID gospodărie'), w: 240 },
        { th: antet('adresa', 'Adresa fizică unică') },
        { th: antet('membri', 'Membri', true), w: 120, dreapta: true },
        { th: '', w: 80 }
      ];

      var corp = !pag.vizibile.length
        ? [ el('tr', { style: 'height:' + st.marimePagina * 42 + 'px' },
            el('td.es-table__empty', { colspan: coloane.length }, 'Nu sunt date')) ]
        : pag.vizibile.map(function (g) {
            return el('tr', {
              style: 'cursor:pointer',
              onclick: function (e) {
                if (e.target.closest && e.target.closest('a, button')) return;
                location.hash = '#/gospodarie/' + g.id;
              }
            }, [
              el('td', el('div.hstack', [
                el('a.es-cell.es-cell--link.es-mono', { href: '#/gospodarie/' + g.id }, g.id),
                g.status === 'Arhivată' ? ES.badgeContur('Arhivată', 'muted') : null
              ])),
              el('td', el('span.es-cell', g.adresa)),
              el('td', { style: 'text-align:right' },
                el('span.es-cell.es-cell--name', String(Household.fapte(g).nrMembri))),
              el('td', ES.butonRand(g.id, 'Acțiuni pentru ' + g.id, function () {
                return [ { ico: 'eye', text: 'Deschide gospodăria', href: '#/gospodarie/' + g.id } ];
              }))
            ]);
          });

      ecran.appendChild(el('div.es-table-wrap.es-table-wrap--flush', el('table.es-table', [
        el('thead', el('tr', coloane.map(function (k) {
          return el('th', { style: (k.w ? 'width:' + k.w + 'px;' : '') + (k.dreapta ? 'text-align:right' : '') }, k.th);
        }))),
        el('tbody', corp)
      ])));
      ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini));
    });
  }

  /* creare gospodărie — necesită document confirmativ.
     Se apelează din Evaluare inițială / Anchetă socială (UC-CASE3-02, condiții prealabile),
     nu din registru. `caz` e cazul din care se creează; poate lipsi. */
  /* Gospodăria NU se creează din registru: apare doar din Evaluarea inițială a
     cazului, la adăugarea primului membru sau prin asocierea uneia existente.
     Registrul rămâne view + search + administrarea componenței. */

  /* Adresa fizică unică e singurul atribut propriu al gospodăriei care se schimbă —
     familia se mută. Componența are propriile ecrane, documentul vine din caz. */
  function editeazaGospodaria(g, dupa) {
    var d = { raion: g.raion || '', localitate: g.localitate || '', strada: g.strada || '',
              nrCasa: g.nrCasa || '', bloc: g.bloc || '', apartament: g.apartament || '' };
    var vechea = g.adresa;
    var m;

    function act() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Salvează', tip: 'primary', disabled: !(d.raion && d.localitate),
          onclick: function () {
            g.raion = d.raion; g.localitate = d.localitate; g.strada = d.strada;
            g.nrCasa = d.nrCasa; g.bloc = d.bloc; g.apartament = d.apartament;
            g.adresa = Household.adresaText(d);
            g.istoric.push({ data: UI.acum(), actiune: 'Adresă modificată',
              detaliu: vechea + ' → ' + g.adresa, user: App.rol().utilizator });
            m.close();
            UI.toast('Adresă modificată', g.id + ' — ' + g.adresa, 'ok');
            if (dupa) dupa();
          } }
      ]);
    }

    function redeseneaza() {
      var corp = m.root.querySelector('.modal__body');
      UI.clear(corp); corp.appendChild(corpModal());
      act();
    }

    function corpModal() { return el('div', [
      el('div.formgrid.mt-16', [
        UI.field({ label: 'Raion/Municipiu', obligatoriu: true, tip: 'select', value: d.raion,
          placeholder: 'Selectați Raion/Municipiu', optiuni: DB.nom.raion,
          onchange: function (e) { d.raion = e.target.value; d.localitate = ''; redeseneaza(); } }),
        UI.field({ label: 'Localitatea', obligatoriu: true, tip: 'select', value: d.localitate,
          placeholder: 'Selectați Localitatea', optiuni: DB.nom.localitate[d.raion] || [],
          onchange: function (e) { d.localitate = e.target.value; act(); } }),
        el('div.span-2.formgrid4', [
          UI.field({ label: 'Strada', value: d.strada, oninput: function (e) { d.strada = e.target.value; } }),
          UI.field({ label: 'Nr.', value: d.nrCasa, oninput: function (e) { d.nrCasa = e.target.value; } }),
          UI.field({ label: 'Bloc', value: d.bloc, oninput: function (e) { d.bloc = e.target.value; } }),
          UI.field({ label: 'Apartament', value: d.apartament, oninput: function (e) { d.apartament = e.target.value; } })
        ])
      ])
    ]); }

    m = UI.modal({ titlu: 'Editați gospodăria', sub: g.id, latime: 'lg', body: el('div') });
    redeseneaza();
  }

  /* ---------------------------------------------------- detaliu */
  /* editare: ID-ul gospodăriei deschise pentru editare, după motiv și document */
  var stDet = { tab: 'membri', istoric: false, editare: null };

  /* În registru, documentul care confirmă editarea rămâne la gospodărie și
     intră în istoricul ei, cu motivul ales. */
  function deschideEditarea(g, rerender) {
    Household.cerereEditare({
      nota: 'Documentul se păstrează la gospodărie și apare în istoricul ei, cu motivul ales.',
      confirma: function (d) {
        g.documente = g.documente || [];
        g.documente.push({ data: UI.AZI.toISOString().slice(0, 10), tip: d.motiv,
          comentariu: d.comentariu, fisier: d.fisier, user: App.rol().utilizator });
        g.istoric.push({ data: UI.acum(), actiune: 'Editare gospodărie',
          detaliu: 'Motiv: ' + d.motiv + ' · Document: ' + d.fisier +
            (d.comentariu ? ' · ' + d.comentariu : ''), user: App.rol().utilizator });
        UI.toast('Document salvat', d.fisier + ' — la gospodăria ' + g.id + ', tip „' + d.motiv + '”.', 'ok');
        stDet.editare = g.id;
        rerender();
      }
    });
  }

  function render(root, params) {
    Household.promoveazaMembrii();
    var g = DB.gospodarie(params.id);
    UI.clear(root);
    if (!g) { root.appendChild(el('div.alert.alert--err', 'Gospodăria ' + params.id + ' nu există.')); return; }
    var rerender = function () { render(root, params); };

    var potModifica = Household.poateModifica();
    var inEditare = potModifica && stDet.editare === g.id;

    /* Venit din caz (?ret=ID caz): firimiturile pornesc de la caz, iar
       „Înapoi la caz" îl readuce acolo după editare. */
    var caz = params.ret ? DB.caz(params.ret) : null;
    root.appendChild(UI.crumbs(caz
      ? [ { text: 'Caz ID ' + caz.id, href: '#/caz/' + caz.id }, { text: 'Gospodăria ' + g.id } ]
      : [ { text: 'Registrul gospodăriilor', href: '#/gospodarii' }, { text: g.id } ]));
    /* Componența se editează în Evaluarea inițială a cazului și, după ea,
       doar din registru, de către rolurile cu permisiuni (din monitorizare
       se ajunge aici cu ?ret). Editarea din registru se deschide doar cu
       motiv și document. Rolurile fără drept nu
       văd butoane moarte, doar componența. */
    root.appendChild(UI.pageHead(g.id, g.adresa, [
      caz
        ? el('a.btn.btn--soft', { href: '#/caz/' + caz.id,
            onclick: function () { stDet.editare = null; } }, [ Icons.el('arrowLeft'), 'Înapoi la caz' ])
        : null,
      /* Istoricul se consultă în paralel cu componența, ca activitatea din
         cartela utilizatorului platformei — comutator, nu tab. */
      el('label.toggle', [
        el('span', 'Istoric'),
        el('input', { type: 'checkbox', checked: stDet.istoric,
          onchange: function (e) { stDet.istoric = e.target.checked; rerender(); } })
      ]),
      inEditare
        ? el('button.btn', { onclick: function () { editeazaGospodaria(g, rerender); } }, '✎ Editează adresa')
        : null,
      inEditare
        ? el('button.btn', { onclick: function () { adaugaMembru(g, rerender); } }, '+ Adaugă membru')
        : null,
      inEditare
        ? el('button.btn.btn--primary', { onclick: function () { stDet.editare = null; rerender(); } },
            'Închide editarea')
        : null,
      potModifica && !inEditare
        ? el('button.btn.btn--primary', { onclick: function () { deschideEditarea(g, rerender); } },
            '✎ Editează gospodăria')
        : null
    ]));

    if (g.status === 'Arhivată') {
      root.appendChild(el('div.alert.alert--warn', [
        el('span.alert__ico', '🗄'),
        el('div', { html: '<b>Gospodărie arhivată</b> — a rămas fără membri după mutarea ' +
          'ultimului membru. Istoricul și foștii membri rămân consultabili. ' +
          '<span class="badge badge--mute">? ipoteză</span> — întrebarea deschisă 5.6.' })
      ]));
    }

    var corp = el('div.caselayout' + (stDet.istoric ? '.caselayout--cu-activitate' : ''));
    var stanga = el('div.caselayout__main');
    stanga.appendChild(el('h2.mt-0',
      'Membri (' + g.membri.filter(function (m) { return !m.decedat; }).length + ')'));
    stanga.appendChild(tabMembri(g, rerender, inEditare));

    corp.appendChild(stanga);
    if (stDet.istoric) corp.appendChild(panouIstoric(g, rerender));
    root.appendChild(corp);
  }

  /* Panoul care face vizibilă „sursa unică de adevăr": cine referențiază gospodăria
     și ce servicii depind de componența lui. Fără el, ToR §3.1 rămâne o frază. */
  /* Verificarea AGE e o integrare de sistem, nu o acțiune de rând — de aceea stă în antet.
     UC-CASE3-04: sistemul interoghează periodic registrul; aici o declanșăm manual. */
  /* AGE e un apel de fundal: registrul Acte de Stare Civilă e interogat periodic de
     sistem, pentru toți membrii, fără ca interfața să arate rularea. Ce se vede e
     doar efectul — membrul decedat iese din componență și pleacă notificările.
     simuleazaAge rămâne doar ca unealtă de machetă, expusă pe ScreenHousehold și
     apelabilă din consolă, ca să poți demonstra Regulile 1–5 din UC-CASE3-04. */
  function simuleazaAge(g, rerender) {
    var vii = g.membri.filter(function (m) { return !m.decedat; });
    if (!vii.length) { UI.toast('Verificare AGE', 'Gospodăria nu are membri activi.', 'ok'); return; }
    var ales = null;
    var m;
    function actualizeaza() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Rulează verificarea', tip: 'primary', disabled: !ales, onclick: function () {
            m.close(); decesAge(g, ales, rerender);
          } }
      ]);
    }
    m = UI.modal({
      titlu: 'Verificare AGE — statutul decesului',
      sub: 'Simulează răspunsul registrului Acte de Stare Civilă',
      body: el('div', [
        el('p.mt-0', 'În sistemul real, verificarea rulează periodic pentru toți membrii. ' +
          'Aici alegi persoana pentru care AGE întoarce „decedat".'),
        el('div.formgrid', [
          el('div.span-2', UI.field({ label: 'Persoana raportată ca decedată', tip: 'select',
            obligatoriu: true,
            optiuni: vii.map(function (x) {
              var px = Household.persoana(x);
              return { value: x.idnp, text: px.nume + ' ' + px.prenume }; }),
            onchange: function (e) {
              ales = null;
              vii.forEach(function (x) { if (x.idnp === e.target.value) ales = x; });
              actualizeaza();
            } }))
        ])
      ])
    });
    actualizeaza();
  }

  function tabMembri(g, rerender, inEditare) {
    var box = el('div');
    var potModifica = Household.poateModifica();

    /* Coloanele tabelului de componență, cu denumirile din specificație.
       Nume, IDNP, data nașterii, sexul, etnia, gradul de dizabilitate și statutul
       ocupațional vin din cartelă; rudenia și comentariul narativ
       aparțin apartenenței și se completează aici. */
    var coloane = [
      { key: 'nume', den: 'Nume / Prenume', render: function (mb) {
          var m = Household.persoana(mb);
          return el('div.cellstack', [
            el('div.hstack', [
              DB.beneficiar(m.idnp)
                ? el('a', { href: '#/utilizator/' + m.idnp }, m.nume + ' ' + m.prenume)
                : el('span', m.nume + ' ' + m.prenume)
            ]),
            Household.statut(mb).length
              ? el('div.hstack', Household.statut(mb).map(function (st) {
                  return el('span.badge.badge--' + st.tip, st.den);
                }))
              : null
          ]); } },
      { key: 'idnp', den: 'IDNP', render: function (mb) {
          var m = Household.persoana(mb);
          return m.faraIdnp
            ? el('span.badge.badge--warn', { title: 'Persoană fără IDNP — cod temporar' }, m.tempId)
            : el('span.t-mono', UI.dt(m.idnp)); } },
      { key: 'dataNasterii', den: 'Data nașterii', render: function (mb) {
          var m = Household.persoana(mb);
          return el('div.cellstack', [
            el('span.t-mono', UI.dataRo(m.dataNasterii)),
            el('small.t-mute', UI.varstaText(m.dataNasterii))
          ]); } },
      { key: 'sex', den: 'Sex', render: function (mb) {
          var m = Household.persoana(mb);
          return UI.dt(m.sex === 'F' ? 'Feminin' : m.sex === 'M' ? 'Masculin' : ''); } },
      { key: 'gradDizabilitate', den: 'Gradul de dizabilitate', render: function (mb) {
          var m = Household.persoana(mb);
          return m.gradDizabilitate ? el('span', m.gradDizabilitate) : el('span.t-mute', '—'); } },
      { key: 'statutOcupational', den: 'Statut ocupațional', render: function (mb) {
          return UI.dt(DB.ocupatiiText(Household.persoana(mb).statutOcupational)); } },
      { key: 'spatiu', den: '', render: function () { return null; } }
    ];

    /* Membrul e o cartelă de beneficiar: din gospodărie se editează atât
       apartenența, cât și datele cartelei — modificările se văd în toate
       modulele. Cartela completă rămâne la un clic distanță. */
    coloane.push({ key: 'act', den: '', render: function (m) {
      var areCartela = !!DB.beneficiar(m.idnp);
      if (m.decedat) {
        return areCartela
          ? el('a.btn.btn--sm', { href: '#/utilizator/' + m.idnp }, 'Cartela')
          : el('span.t-mute', '—');
      }
      if (!potModifica) {
        return el('div.hstack', [
          areCartela ? el('a.btn.btn--sm', { href: '#/utilizator/' + m.idnp }, 'Cartela') : null,
          el('span.t-mute', { title: Household.motivBlocare() }, '🔒')
        ]);
      }
      /* Până la „Editează gospodăria" (motiv și document), rândul e doar consultare. */
      if (!inEditare) {
        return areCartela ? el('a.btn.btn--sm', { href: '#/utilizator/' + m.idnp }, 'Cartela') : null;
      }
      /* Eliminarea stă în dreptul fiecărui membru, nu ca acțiune de secțiune. */
      return el('div.hstack', [
        el('button.btn.btn--sm', { onclick: function () { editeazaMembru(g, m, rerender); },
          title: 'Apartenența și datele cartelei beneficiarului' }, 'Editează'),
        areCartela
          ? el('a.btn.btn--sm', { href: '#/utilizator-editare/' + m.idnp,
              title: 'Deschide cartela completă a beneficiarului' }, 'Cartela completă')
          : null,
        el('button.btn.btn--sm.btn--danger', {
          onclick: function () { eliminaMembru(g, m, rerender); } }, 'Elimină')
      ]); } });

    box.appendChild(el('div.card', UI.tabel({
      coloane: coloane,
      randuri: g.membri,
      gol: 'Gospodăria nu are membri înregistrați. Adaugă cel puțin beneficiarul cazului.'
    })));

    return box;
  }

  /* ------------------------------------------ panoul de istoric (comutabil) */
  /* Istoricul componenței e istoricul cartelelor care au trecut prin
     gospodărie. Panoul reia componentul din cartela utilizatorului platformei:
     cine, ce, când, plus filtrul pe membru, fiindcă aici asta se caută. */
  function panouIstoric(g, rerender) {
    /* persoanele la care se pot lega intrările; cine a plecat apare în filtru,
       nu într-un tabel separat de foști membri */
    var persoane = [];
    function adauga(idnp, nume, curent, extra) {
      if (!nume) return;
      if (persoane.some(function (x) { return x.nume === nume; })) return;
      persoane.push({ idnp: idnp || '', nume: nume, curent: curent,
        iesire: (extra || {}).dataIesire || '', motiv: (extra || {}).motiv || '' });
    }
    g.membri.forEach(function (m) {
      var p = Household.persoana(m);
      adauga(m.idnp, ((p.nume || '') + ' ' + (p.prenume || '')).trim(), true);
    });
    (g.fosti || []).forEach(function (f) {
      adauga(f.idnp, ((f.nume || '') + ' ' + (f.prenume || '')).trim(), false, f);
    });

    function persoanaIntrarii(h) {
      var gasit = null;
      persoane.forEach(function (x) {
        if (!gasit && String(h.detaliu || '').indexOf(x.nume) !== -1) gasit = x;
      });
      return gasit;
    }

    var randuri = g.istoric.slice().reverse();

    var lista = randuri.length
      ? el('div', randuri.map(function (h) { return intrareIstoric(h, persoanaIntrarii(h)); }))
      : el('p.t-mute.t-sm.mt-0', 'Nicio intrare în istoric.');

    return el('div.activitypanel', [lista]);
  }

  function intrareIstoric(h, pers) {
    var u = DB.user(h.user);
    return el('div.actitem', [
      el('div.actitem__head', [
        el('b', u ? u.nume : (h.user || 'Sistem')),
        el('span', ' ' + h.actiune)
      ]),
      el('div.actitem__time', UI.dataOra(h.data)),
      el('div.actitem__fields', [
        pers
          ? (pers.idnp && DB.beneficiar(pers.idnp)
              ? el('a.actitem__obj', { href: '#/utilizator/' + pers.idnp }, pers.nume)
              : el('div.actitem__obj', pers.nume))
          : null,
        el('div.actitem__desc', h.detaliu),
        el('div.actitem__src', [
          pers ? el('span', pers.curent ? 'Membru' : 'A ieșit') : el('span', 'Gospodărie'),
          u ? el('span', u.rol) : null
        ])
      ])
    ]);
  }

  /* ---- adăugare membru: se alege o cartelă existentă, ori se creează una ---- */
  /* Membrul gospodăriei e un beneficiar. De aceea nu mai există aici un formular
     propriu de persoană: se caută în registrul de beneficiari, iar dacă nu există,
     se creează pe loc — același flux ca la „Alegeți beneficiarul" din Cazuri. */
  function adaugaMembru(g, rerender) {
    var deja = g.membri.map(function (m) { return m.idnp || ''; });

    ScreenUsers.alege({
      titlu: 'Adaugă membru în gospodărie',
      subtitlu: 'Căutați beneficiarul care intră în gospodărie. Dacă nu există, creați-l.',
      exclude: deja
    }, function (b) {
      if (!b) return;

      var alta = Household.gospodariaLui(b.idnp);
      if (alta && alta.id !== g.id) { conflictGospodarie(g, b, alta, rerender); return; }

      detaliiApartenenta(g, b, rerender);
    });
  }

  /* O persoană nu poate fi în două gospodării — confirmat de MMPS. Mutarea nu e
     un funcțional de sine stătător: apare doar ca validare la adăugare, iar
     managerul confirmă că persoana trece în gospodăria curentă. */
  function conflictGospodarie(g, b, alta, rerender) {
    var vechi = null;
    alta.membri.forEach(function (x) { if (x.idnp === b.idnp) vechi = x; });
    if (!vechi) { detaliiApartenenta(g, b, rerender); return; }

    var motiv = '';
    var m;
    function act() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Confirmă mutarea', tip: 'primary', disabled: !motiv,
          onclick: function () {
            var p = Household.persoana(vechi);

            /* iese din gospodăria veche */
            var aveaAjutor = alta.membri.some(function (x) { return x.ajutorSocial; });
            alta.membri.splice(alta.membri.indexOf(vechi), 1);
            alta.fosti = alta.fosti || [];
            alta.fosti.push({ idnp: vechi.idnp, nume: p.nume, prenume: p.prenume,
              dataIesire: '2026-07-29', motiv: motiv });
            alta.istoric.push({ data: UI.acum(), actiune: 'Membru mutat',
              detaliu: p.nume + ' ' + p.prenume + ' — ' + motiv + ' → ' + g.id,
              user: App.rol().utilizator });
            Household.recalculeazaStatut(alta, 'Membru mutat în ' + g.id + '.');
            var notificati = Household.notificaAjutorSocial(alta, vechi.idnp, 'părăsit prin mutare', aveaAjutor);

            /* intră în gospodăria curentă, cu componența ei completă vizibilă */
            g.membri.push({ idnp: vechi.idnp, ajutorSocial: !!vechi.ajutorSocial,
              dataIntrare: '2026-07-29' });
            g.istoric.push({ data: UI.acum(), actiune: 'Membru adăugat prin mutare',
              detaliu: p.nume + ' ' + p.prenume + ' — venit din ' + alta.id,
              user: App.rol().utilizator });
            Household.recalculeazaStatut(g, 'Membru venit din ' + alta.id + '.');

            m.close();
            UI.toast('Mutare înregistrată',
              String(p.nume + ' ' + p.prenume).toUpperCase() + ' — ' + alta.id + ' → ' + g.id +
              '. Componența gospodăriei e afișată integral.', 'ok');
            if (notificati) UI.toast('Ajutor social', UI.nr(notificati, 'manager notificat', 'manageri notificați') +
              ' să oprească ajutorul social în ' + alta.id + '.', 'warn');
            rerender();
          } }
      ]);
    }

    m = UI.modal({
      titlu: 'Persoana are deja o gospodărie',
      sub: String(Household.persoana(vechi).nume + ' ' + Household.persoana(vechi).prenume).toUpperCase() +
           ' — membru în ' + alta.id,
      body: el('div', [
        el('div.alert.alert--warn', [ el('span.alert__ico', '⚠'),
          el('div', { html: 'Persoana este membru activ în <b>' + alta.id + '</b> (' + alta.adresa +
            '). Un beneficiar nu poate aparține simultan la două gospodării, deci adăugarea ' +
            'aici înseamnă mutarea lui — iese din gospodăria veche.' }) ]),
        vechi.ajutorSocial ? el('div.alert.alert--warn.mt-12', [ el('span.alert__ico', '⚠'),
          el('div', { html: '<b>Persoana beneficiază de Ajutor social</b> — modulul MAS va fi ' +
            'notificat despre necesitatea reevaluării prestației.' }) ]) : null,
        el('div.formgrid.mt-16', [
          el('div.span-2', UI.field({ label: 'Motivul ieșirii', obligatoriu: true, tip: 'select',
            optiuni: DB.nom.motivIesire, wide: true,
            onchange: function (e) { motiv = e.target.value; act(); } }))
        ])
      ])
    });
    act();
  }

  /* Apartenența nu mai are câmpuri proprii: identitatea vine din cartelă, iar
     rudenia, localizarea și comentariul narativ stau în Componența familiei. */
  function detaliiApartenenta(g, b, rerender) {
    var m = UI.modal({
      titlu: 'Adaugă în gospodărie — ' + b.nume + ' ' + b.prenume,
      sub: 'Datele vin din cartela beneficiarului',
      body: el('div', [
        el('div.card', el('div.card__body', el('div.dl', [
          UI.dlItem('Nume, prenume', String(b.nume + ' ' + b.prenume).toUpperCase()),
          UI.dlItem('IDNP', b.faraIdnp ? b.tempId : b.idnp),
          UI.dlItem('Data nașterii', b.dataNasterii ? UI.dataRo(b.dataNasterii) : '—'),
          UI.dlItem('Grad dizabilitate', UI.dt(b.gradDizabilitate))
        ])))
        /* Ajutorul social e prestație din modulul MAS (altă echipă) — se preia
           prin sincronizare la asociere, fără câmp în formular. */
      ]),
      actiuni: [
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Adaugă în gospodărie', tip: 'primary',
          onclick: function () {
            g.membri.push({ idnp: b.idnp, dataIntrare: '2026-08-20' });
            b.gospodarie = g.id;
            g.istoric.push({ data: UI.acum(), actiune: 'Membru adăugat',
              detaliu: b.nume + ' ' + b.prenume, user: App.rol().utilizator });
            m.close();
            UI.toast('Membru adăugat', b.nume + ' ' + b.prenume + ' face parte din gospodărie.', 'ok');
            rerender();
          } }
      ]
    });
  }

  /* Editarea membrului acoperă ambele straturi: cartela completă a
     beneficiarului — aceleași câmpuri ca ecranul „Editează utilizator", scrise
     înapoi pe cartelă, ca să rămână un singur adevăr — și câmpurile
     IDNP-ul rămâne blocat — e cheia persoanei; ajutorul social vine din modulul
     MAS și doar se afișează. */
  /* Doar câmpurile pe care managerul le poate schimba. Identitatea — nume,
     prenume, IDNP, data nașterii, sexul, cetățenia — vine din registrul de
     stat prin MConnect și rămâne blocată: se afișează, nu se editează. */
  var CAMPURI_CARTELA = [
    ['telefon', 'Telefon'], ['email', 'Email'],
    ['telefonContact', 'Telefonul persoanei de contact'],
    ['stareCivila', 'Stare civilă'],
    ['statutOcupational', 'Statut ocupațional'], ['gradDizabilitate', 'Gradul de dizabilitate'],
    ['nivelStudii', 'Studii'], ['cauzaDizabilitatii', 'Cauza dizabilității'],
    ['nrCertificatDiz', 'Numărul certificatului de dizabilitate'],
    ['dizDataDeLa', 'Data stabilirii gradului de dizabilitate'],
    ['persoanaReadmisa', 'Persoana readmisă'], ['pesteHotare', 'Aflat peste hotare'], ['etnie', 'Etnia'],
    ['raion', 'Raion/Municipiu'], ['localitate', 'Localitatea'], ['strada', 'Strada'],
    ['nrCasa', 'Nr.'], ['bloc', 'Bloc'], ['apartament', 'Apartament']
  ];

  /* câmpurile-bifă ale cartelei: lipsa valorii înseamnă „nu” */
  var BIFE = ['persoanaReadmisa', 'pesteHotare'];

  function editeazaMembru(g, membru, rerender) {
    var p = Household.persoana(membru);
    var b = membru.idnp ? DB.beneficiar(membru.idnp) : null;
    var s = b || p;
    var d = {};
    CAMPURI_CARTELA.forEach(function (c) { d[c[0]] = s[c[0]] || (BIFE.indexOf(c[0]) !== -1 ? false : ''); });
    d.statutOcupational = DB.ocupatii(s.statutOcupational);
    d.ajutorSocial = !!membru.ajutorSocial;
    var m;

    function actualizeaza() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Salvează', tip: 'primary',
          onclick: function () {
            var schimbate = [];
            if (b) {
              CAMPURI_CARTELA.forEach(function (c) {
                var vechi = BIFE.indexOf(c[0]) !== -1 ? !!b[c[0]] : (b[c[0]] || '');
                var schimbat = c[0] === 'statutOcupational'
                  ? DB.ocupatiiText(vechi) !== DB.ocupatiiText(d[c[0]])
                  : vechi !== d[c[0]];
                if (schimbat) { b[c[0]] = d[c[0]]; schimbate.push(c[1]); }
              });
              /* forma compusă a adresei se recompune din părți, ca peste tot */
              if (Household.adresaText(b)) {
                b.adresa = Household.adresaText(b);
                b.adresaResedinta = b.adresaResedinta || b.adresa;
              }
            }
            g.istoric.push({ data: UI.acum(), actiune: 'Membru modificat',
              detaliu: p.nume + ' ' + p.prenume +
                (schimbate.length ? ' — cartelă: ' + schimbate.join(', ') : ''),
              user: App.rol().utilizator });
            m.close();
            UI.toast('Membru actualizat', p.nume + ' ' + p.prenume +
              (schimbate.length ? ' — modificările de cartelă se văd în toate modulele.' : '.'), 'ok');
            rerender();
          } }
      ]);
    }

    function corpModal() { return el('div', [
        el('div.alert.alert--info', [ el('span.alert__ico', 'ℹ'),
          el('div', { html: 'Aici se editează <b>cartela beneficiarului</b> — telefon, stare civilă, ' +
            'studii, dizabilitate, adresă — plus datele apartenenței la gospodărie. ' +
            'Modificările de cartelă se văd în toate modulele.' }) ]),
        el('div.alert.alert--warn.mt-8', [ el('span.alert__ico', '🔒'),
          el('div', { html: '<b>Datele de identitate sunt blocate</b> — numele, IDNP-ul, data ' +
            'nașterii, sexul și cetățenia se sincronizează din registrul de stat prin ' +
            '<b>MConnect</b> și nu se editează manual.' }) ]),
        el('h3.mt-16', 'Informații personale'),
        el('div.formgrid', [
          UI.field({ label: 'Prenume', value: s.prenume || '', readonly: true }),
          UI.field({ label: 'Nume', value: s.nume || '', readonly: true }),
          UI.field({ label: 'IDNP', value: p.faraIdnp ? p.tempId : (membru.idnp || '—'),
            readonly: true }),
          UI.field({ label: 'Data nașterii',
            value: s.dataNasterii ? UI.dataRo(s.dataNasterii) : '—', readonly: true }),
          UI.field({ label: 'Sex',
            value: s.sex === 'F' ? 'Feminin' : s.sex === 'M' ? 'Masculin' : '—', readonly: true }),
          UI.field({ label: 'Cetățenie', value: s.cetatenie || '—', readonly: true }),
          UI.field({ label: 'Telefon', value: d.telefon, placeholder: '+373 …',
            oninput: function (e) { d.telefon = e.target.value; } }),
          UI.field({ label: 'Email', value: d.email, placeholder: 'nume@exemplu.md',
            oninput: function (e) { d.email = e.target.value; } }),
          UI.field({ label: 'Telefonul persoanei de contact', value: d.telefonContact,
            placeholder: '+373 …',
            oninput: function (e) { d.telefonContact = e.target.value; } }),
          UI.field({ label: 'Stare civilă', tip: 'select', value: d.stareCivila,
            placeholder: 'Selectați', optiuni: DB.nom.stareCivila,
            onchange: function (e) { d.stareCivila = e.target.value; } }),
          UI.multiField({ wide: true, label: 'Statut ocupațional', value: d.statutOcupational,
            optiuni: DB.nom.statutOcupational,
            onchange: function (lista) { d.statutOcupational = lista; } }),
          UI.field({ label: 'Studii', tip: 'select', value: d.nivelStudii,
            placeholder: 'Selectați', optiuni: DB.nom.nivelStudii,
            onchange: function (e) { d.nivelStudii = e.target.value; } }),
          null
        ]),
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

        el('h3.mt-16', 'Dizabilitate'),
        el('div.formgrid', [
          UI.field({ label: 'Gradul de dizabilitate', tip: 'select', value: d.gradDizabilitate,
            placeholder: 'Fără grad', optiuni: DB.nom.gradDizabilitate,
            onchange: function (e) { d.gradDizabilitate = e.target.value; } }),
          UI.field({ label: 'Cauza dizabilității', tip: 'select', value: d.cauzaDizabilitatii,
            placeholder: 'Selectați', optiuni: DB.nom.cauzaDizabilitate,
            onchange: function (e) { d.cauzaDizabilitatii = e.target.value; } }),
          UI.field({ label: 'Numărul certificatului de dizabilitate', value: d.nrCertificatDiz,
            oninput: function (e) { d.nrCertificatDiz = e.target.value; } }),
          UI.field({ label: 'Data stabilirii gradului de dizabilitate', tip: 'date',
            value: d.dizDataDeLa,
            onchange: function (e) { d.dizDataDeLa = e.target.value; } })
        ]),

        el('h3.mt-16', 'Adresa'),
        el('div.formgrid', [
          UI.field({ label: 'Raion/Municipiu', tip: 'select', value: d.raion,
            placeholder: 'Selectați Raion/Municipiu', optiuni: DB.nom.raion,
            onchange: function (e) { d.raion = e.target.value; d.localitate = ''; redeseneaza(); } }),
          UI.field({ label: 'Localitatea', tip: 'select', value: d.localitate,
            placeholder: 'Selectați Localitatea', optiuni: DB.nom.localitate[d.raion] || [],
            onchange: function (e) { d.localitate = e.target.value; } })
        ]),
        el('div.formgrid4.mt-12', [
          UI.field({ label: 'Strada', value: d.strada, oninput: function (e) { d.strada = e.target.value; } }),
          UI.field({ label: 'Nr.', value: d.nrCasa, oninput: function (e) { d.nrCasa = e.target.value; } }),
          UI.field({ label: 'Bloc', value: d.bloc, oninput: function (e) { d.bloc = e.target.value; } }),
          UI.field({ label: 'Apartament', value: d.apartament, oninput: function (e) { d.apartament = e.target.value; } })
        ]),
        b ? el('p.t-sm.t-mute.mt-8', { html:
              'Modificările de aici se scriu pe cartelă și se văd oriunde e folosită. ' +
              '<a href="#/utilizator-editare/' + membru.idnp + '">Deschide cartela completă →</a>' })
          : el('div.alert.alert--warn.mt-8', [ el('span.alert__ico', '⚠'),
              el('div', 'Membrul nu are cartelă de beneficiar — datele personale nu se pot salva.') ]),

      ]); }

    function redeseneaza() {
      var corp = m.root.querySelector('.modal__body');
      UI.clear(corp); corp.appendChild(corpModal());
      actualizeaza();
    }

    m = UI.modal({
      titlu: 'Editează cartela beneficiarului — ' + p.nume + ' ' + p.prenume,
      sub: 'Modificările se salvează pe cartelă și se văd în toate modulele',
      latime: 'lg', body: el('div')
    });
    redeseneaza();
  }

  /* Eliminarea stă în dreptul membrului. Motivul e obligatoriu, iar dacă
     gospodăria are ajutor social, plecarea unui membru îi schimbă componența,
     deci prestația se anulează și e nevoie de cerere nouă. */
  function eliminaMembru(g, membru, rerender) {
    var motiv = '';
    var p = Household.persoana(membru);
    var areAjutor = g.membri.some(function (x) { return x.ajutorSocial; });
    var m = UI.modal({
      titlu: 'Elimină din gospodărie',
      sub: String(p.nume + ' ' + p.prenume).toUpperCase() + ' — ' + g.id,
      body: el('div', [
        el('p.mt-0', { html: 'Confirmi eliminarea persoanei <b>' + p.nume + ' ' + p.prenume +
          '</b> din gospodăria ' + g.id + '?' }),
        areAjutor ? el('div.alert.alert--warn', [
          el('span.alert__ico', '⚠'),
          el('div', { html: '<b>' + g.id + ' beneficiază de ajutor social.</b> Eliminarea unui ' +
            'membru schimbă componența, deci prestația se anulează și gospodăria va trebui să ' +
            'depună o cerere nouă. Anunță asistentul social comunitar înainte de confirmare.' })
        ]) : null,
        el('div.formgrid.mt-12', [
          el('div.span-2', UI.field({ label: 'Motivul ieșirii', tip: 'select', obligatoriu: true,
            optiuni: DB.nom.motivIesire, wide: true,
            onchange: function (e) { motiv = e.target.value; } }))
        ])
      ]),
      actiuni: [
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Elimină membrul', tip: 'danger', onclick: function () {
            g.membri.splice(g.membri.indexOf(membru), 1);
            g.fosti.push({ idnp: membru.idnp, nume: p.nume, prenume: p.prenume,
              dataIntrare: membru.dataIntrare || '',
              dataIesire: '2026-07-29', motiv: motiv || 'Nespecificat' });
            g.istoric.push({ data: UI.acum(), actiune: 'Membru eliminat',
              detaliu: p.nume + ' ' + p.prenume + ' — ' + (motiv || 'motiv nespecificat'),
              user: App.rol().utilizator });
            Household.recalculeazaStatut(g, 'Membru eliminat din gospodărie.');
            var notificati = Household.notificaAjutorSocial(g, membru.idnp, 'fost eliminat din', areAjutor);
            m.close();
            if (areAjutor) {
              UI.toast('Ajutor social afectat', 'Componența ' + g.id + ' s-a schimbat — prestația se anulează.' +
                (notificati ? ' ' + UI.nr(notificati, 'manager notificat', 'manageri notificați') + '.' : ''), 'warn');
            }
            rerender();
          } }
      ]
    });
  }

  /* simuleazaAge nu are declanșator în interfață — se apelează din consolă:
       ScreenHousehold.simuleazaAge(DB.gospodarie('G-000481'), function () { location.reload(); }) */
  /* Modulul gospodăriei e comun: fluxurile de componență sunt expuse ca să poată
     fi apelate din alte module — managementul de caz le folosește în Anexa nr. 3,
     iar alte proiecte vor face la fel din ecranele lor. */
  return { render: render, renderLista: renderLista,
           adaugaMembru: adaugaMembru, editeazaMembru: editeazaMembru,
           editeazaGospodaria: editeazaGospodaria,
           simuleazaAge: simuleazaAge };
})();
