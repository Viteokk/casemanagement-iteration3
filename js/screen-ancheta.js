/* Anchetele sociale ale cererii de compensație.

   Se ajunge la ele din meniul Acțiuni al cererii invalidate: acțiunea deschide
   tabul „Anchete sociale", cu două opțiuni — Anchetă (anexa o stabilește
   sistemul) sau Refuz (procesul-verbal); fiecare se completează într-o pagină
   proprie. Formularele reproduc anexele 2, 3 și 5 la
   ordinul MMPS nr. 204 din 22.10.2024, în aceeași ordine de secțiuni ca
   documentul tipărit. */

var ScreenAncheta = (function () {
  var el = UI.el;

  /* Ancheta nu se salvează pe parcurs: nu există ciornă. Cât se completează,
     trăiește doar aici; dacă se iese din formular, se pierde și se reia de la
     capăt. Pe cerere ajunge abia la finalizare. */
  var inLucru = { cod: null, tip: null, a: null };
  function renunta() { inLucru = { cod: null, tip: null, a: null }; }

  /* ============================== tabul cu lista anchetelor ============================== */

  function lista(c, rr) {
    /* Am ieșit din formular — ce era început se pierde. */
    renunta();

    /* „Anchete sociale" oferă două opțiuni: ancheta sau refuzul familiei.
       Anexa anchetei o stabilește sistemul după motivul invalidării; doar când
       cererea le întrunește pe amândouă (BP și contor comun / fără energie),
       registratorul alege între Anexa 2 și Anexa 3. Ancheta și procesul-verbal
       se exclud: după finalizarea uneia, opțiunea celeilalte dispare, iar pe
       listă rămâne doar documentul finalizat. */
    var ancheta = (c.anchete || []).filter(function (x) { return x.tip !== 'a5'; })[0] || null;
    var pv = Ancheta.anchetaDupaTip(c, 'a5');

    var carduri = [];
    if (ancheta) carduri.push(cardDocument(c, ancheta));
    if (pv) carduri.push(cardDocument(c, pv));
    if (!ancheta && !pv) carduri = carduriAncheta(c).concat([cardRefuz(c)]);

    return el('div.card', [
      el('div.card__head', [
        el('div', [
          el('h2', 'Anchete sociale'),
          el('div.sub', 'Cerere ' + c.cod + ' · ' + Compensatii.numeComplet(c.solicitant))
        ]),
        /* singura cale înapoi: bara de taburi nu mai există */
        el('button.btn', { onclick: function () { ScreenCompensatii.aratacererea(); rr(); } },
          '← Înapoi la cerere')
      ]),
      el('div.card__body', el('div.cmp-anc__list', carduri))
    ]);
  }

  function completeaza(c, tip, text) {
    return el('button.btn.btn--primary', {
      title: 'Se completează dintr-o singură ședință',
      onclick: function () { location.hash = '#/ancheta/' + c.cod + '?tip=' + tip; }
    }, text || 'Completează');
  }

  /* Opțiunea „Anchetă": apar doar anexele care corespund motivului
     invalidării. Cu ambele motive apar ambele, ca carduri separate; se
     completează una singură, iar după finalizare cealaltă nu mai apare. Fără
     motiv recunoscut (date vechi), apar amândouă. */
  function carduriAncheta(c) {
    var anexe = Compensatii.anexeNecesare(c);
    if (!anexe.length) anexe = ['a2', 'a3'];
    var ambele = anexe.length > 1;
    return anexe.map(function (tip) {
      var t = Ancheta.tip(tip);
      var motiv = Compensatii.motivAnexa(c, tip);
      return el('div.cmp-anc__card', [
        el('div.cmp-anc__main', [
          el('div.cmp-anc__anexa', t.anexa),
          el('div.cmp-anc__den', t.den),
          el('div.cmp-anc__sub', (motiv ? 'Motivul invalidării: ' + motiv + '.' : '') +
            (ambele ? ' Cererea întrunește ambele situații — se completează una singură.' : ''))
        ]),
        el('div.cmp-anc__act', completeaza(c, tip))
      ]);
    });
  }

  /* Opțiunea „Refuz": procesul-verbal, cât familia n-a fost încă anchetată. */
  function cardRefuz(c) {
    var t = Ancheta.tip('a5');
    return el('div.cmp-anc__card', [
      el('div.cmp-anc__main', [
        el('div.cmp-anc__anexa', t.anexa),
        el('div.cmp-anc__den', 'Refuz — proces-verbal'),
        el('div.cmp-anc__sub', 'Familia refuză efectuarea anchetei sociale. La finalizare cererea se anulează.')
      ]),
      el('div.cmp-anc__act', completeaza(c, 'a5'))
    ]);
  }

  /* O anchetă ajunge pe cerere doar finalizată, și atunci e document: nu se
     mai editează și nu se șterge, se deschide doar ca PDF. */
  function cardDocument(c, a) {
    var t = Ancheta.tip(a.tip);
    return el('div.cmp-anc__card', [
      el('div.cmp-anc__main', [
        el('div.cmp-anc__anexa', [
          t.anexa,
          el('span.badge.badge--mute', { style: 'margin-left:8px' }, 'Finalizată'),
          /* răspunsul la întrebarea finală se vede pe card, ca să nu fie
             nevoie de deschiderea documentului ca să afli ce s-a decis */
          a.confirmare
            ? el('span.badge.badge--' + (a.confirmare === 'Confirmat' ? 'ok' : 'err'),
                { style: 'margin-left:8px' }, a.confirmare) : null
        ]),
        el('div.cmp-anc__den', a.tip === 'a5' ? 'Refuz — proces-verbal' : t.den),
        el('div.cmp-anc__sub', { style: 'margin-top:6px' }, 'Nr. ' + a.nr)
      ]),
      el('div.cmp-anc__act', el('a.btn.btn--primary', {
        href: '#/ancheta-doc/' + c.cod + '?tip=' + a.tip,
        title: 'Deschide documentul, gata de tipărit sau salvat ca PDF' }, '🖨 PDF'))
    ]);
  }

  /* ============================== documentul, gata de tipărit ==============================
     Ancheta completată nu se mai deschide ca formular: se deschide ca document,
     exact cum iese la imprimantă, cu butonul de tipărire deasupra. */
  function renderDoc(root, params) {
    var c = Compensatii.cerere(params.id);
    UI.clear(root);
    if (!c) { root.appendChild(el('div.alert.alert--err', 'Cererea ' + params.id + ' nu există.')); return; }
    var a = Ancheta.anchetaDupaTip(c, params.tip);
    var t = Ancheta.tip(params.tip);
    if (!a || !t) {
      root.appendChild(el('div.alert.alert--err', 'Ancheta nu există pe cererea ' + c.cod + '.'));
      return;
    }

    root.appendChild(UI.crumbs([
      { text: 'Compensații', href: '#/compensatii' },
      { text: c.cod, href: '#/compensatie/' + c.cod },
      { text: t.anexa }
    ]));

    root.appendChild(el('div.caseheader__top.no-print', [
      el('div.hstack', [
        el('h1', t.anexa),
        a.stare === 'Finalizată' ? el('span.badge.badge--ok', 'Finalizată') : null
      ]),
      el('div.caseheader__act', [
        el('a.btn', { href: '#/compensatie/' + c.cod }, '← Înapoi la cerere'),
        el('button.btn.btn--primary', { onclick: function () { window.print(); } },
          '🖨 Tipărește / Salvează PDF')
      ])
    ]));

    root.appendChild(el('div.card.mt-16', el('div.card__body',
      el('div.cmp-anc.cmp-doc', el('fieldset.formlock', { disabled: true },
        t.tip === 'a5' ? procesVerbal(c, a, function () {}) : ancheta(c, a, t, function () {}))))));
  }

  /* ================================ formularul anchetei ================================ */

  function render(root, params) {
    var c = Compensatii.cerere(params.id);
    UI.clear(root);
    if (!c) { root.appendChild(el('div.alert.alert--err', 'Cererea ' + params.id + ' nu există.')); return; }
    var t = Ancheta.tip(params.tip);
    if (!t) { root.appendChild(el('div.alert.alert--err', 'Anexă necunoscută.')); return; }

    /* Ancheta finalizată nu se mai deschide ca formular — se vede ca document. */
    if (Ancheta.anchetaDupaTip(c, params.tip)) {
      location.replace('#/ancheta-doc/' + c.cod + '?tip=' + params.tip);
      return;
    }

    /* Aceleași reguli ca în listă, și pe link direct: ancheta și procesul-verbal
       se exclud, iar anexa anchetei e cea stabilită după motivul invalidării. */
    var blocaj = motivBlocaj(c, params.tip);
    if (blocaj) {
      root.appendChild(el('div.alert.alert--err', blocaj));
      return;
    }

    /* Prima intrare pe formular pornește o anchetă nouă; redesenările din timpul
       completării o păstrează. Ieșirea din formular o aruncă (vezi lista). */
    if (!inLucru.a || inLucru.cod !== c.cod || inLucru.tip !== params.tip) {
      inLucru = { cod: c.cod, tip: params.tip, a: Ancheta.creeaza(c, params.tip) };
    }
    var a = inLucru.a;
    var rr = function () { render(root, params); };

    root.appendChild(UI.crumbs([
      { text: 'Compensații', href: '#/compensatii' },
      { text: c.cod, href: '#/compensatie/' + c.cod },
      { text: t.anexa }
    ]));

    root.appendChild(el('div.caseheader__top.no-print', [
      el('div.hstack', [
        el('h1', 'Anchetă socială'),
        a.stare === 'Finalizată' ? el('span.badge.badge--ok', 'Finalizată') : null
      ]),
      el('div.caseheader__act', [
        el('a.btn', { href: '#/compensatie/' + c.cod }, '← Înapoi la cerere'),
        el('a.btn', { href: '#/ancheta-doc/' + c.cod + '?tip=' + t.tip,
          title: 'Vezi documentul așa cum iese la tipar' }, '🖨 PDF')
      ])
    ]));

    /* O anchetă finalizată nu se mai editează — documentul se blochează întreg.
       Finalizarea stă la sfârșitul formularului, sub ultima secțiune, ca să se
       apese după ce ancheta a fost parcursă până la capăt, nu din antet. */
    var document_ = el('fieldset.formlock', { disabled: a.stare === 'Finalizată' },
      params.tip === 'a5' ? procesVerbal(c, a, rr) : ancheta(c, a, t, rr));

    root.appendChild(el('div.card.mt-16', el('div.card__body', el('div.cmp-anc', [
      document_, subsol(c, a, t, rr)
    ]))));
  }

  function motivBlocaj(c, tip) {
    var ancheta = (c.anchete || []).filter(function (x) { return x.tip !== 'a5'; })[0] || null;
    var pv = Ancheta.anchetaDupaTip(c, 'a5');
    if (tip === 'a5')
      return ancheta ? 'Procesul-verbal nu mai poate fi întocmit: cererea ' + c.cod +
                       ' are deja o anchetă finalizată.' : null;
    if (pv) return 'Ancheta nu mai poate fi completată: cererea ' + c.cod +
                   ' a fost anulată prin procesul-verbal.';
    if (ancheta) return 'Cererea ' + c.cod + ' are deja ' + Ancheta.tip(ancheta.tip).anexa + '.';
    var anexe = Compensatii.anexeNecesare(c);
    if (anexe.length && anexe.indexOf(tip) === -1)
      return Ancheta.tip(tip).anexa + ' nu corespunde motivului invalidării cererii ' + c.cod + '.';
    return null;
  }

  function subsol(c, a, t, rr) {
    if (a.stare === 'Finalizată') {
      return el('div.cmp-foot', el('span.t-sm.t-mute',
        'Ancheta e finalizată: nu mai poate fi modificată sau ștearsă. Se poate doar consulta și tipări.'));
    }
    return el('div.cmp-foot', [
      el('span.t-sm.t-mute', { style: 'margin-right:auto' },
        'Ancheta nu se salvează pe parcurs: dacă ieși din formular, se reia de la capăt. ' +
        'Singurul răspuns obligatoriu e întrebarea finală, iar finalizarea închide ancheta ' +
        'definitiv.'),
      el('button.btn.btn--primary', { onclick: function () { finalizeaza(c, a, t, rr); } },
        'Finalizează ancheta')
    ]);
  }

  /* --------------------------------------------------------- antetul anexei */
  function antet(c, a, t) {
    return el('div', [
      el('div.cmp-anc__ordin', [
        el('div', t.anexa), el('div', Ancheta.ORDIN), el('div', { style: 'height:8px' }),
        el('div', [ 'ID: ', el('b', a.id) ]),
        el('div', [ 'Număr anchetă: ', el('b', a.nr) ]),
        el('div', [ 'Număr cerere: ', el('b', c.cod) ])
      ]),
      el('div.cmp-anc__head', [
        el('h2', 'Anchetă Socială'),
        el('p', 'de verificare a autenticității informațiilor prezentate în cererea pentru acordarea ' +
                'compensațiilor la energie sub formă de plată monetară'),
        el('p', '(' + t.sub + ')')
      ])
    ]);
  }

  /* Reședința se scrie ca în formularul tipărit: raion, localitate, apoi strada.
     Valorile din nomenclator poartă deja „r." / „mun.", nu se mai prefixează. */
  function adresaSolicitant(c) {
    var l = c.locuinta;
    return [ l.raion, l.localitate ? 'localitatea ' + l.localitate : null,
             l.strada ? 'str. ' + l.strada : null, l.nrCasa ? 'nr. ' + l.nrCasa : null,
             l.bloc ? 'bloc ' + l.bloc : null, l.apartament ? 'ap. ' + l.apartament : null ]
           .filter(Boolean).join(', ');
  }

  /* ------------------------------------------------------- anexele 2 și 3 */
  function ancheta(c, a, t, rr) {
    return el('div', [
      antet(c, a, t),
      el('p.cmp-anc__intro', [
        'Comisia verifică informația indicată în cererea, care a fost înregistrată în SIVE pentru ' +
        'acordarea compensațiilor la energie sub formă de plată monetară, cod cerere ',
        el('b', c.cod), ' din ', el('b', UI.dataRo(c.creatLa)), ' a solicitantului ',
        el('b', Compensatii.numeComplet(c.solicitant).toUpperCase()), ', la reședința curentă: ',
        el('b', adresaSolicitant(c) || '—'), '.'
      ]),
      el('p.cmp-anc__intro', el('b', 'Comisia a constatat următoarele:')),

      sectiuneAnc('I. Componența gospodăriei', componenta(a, rr)),
      sectiuneAnc('II. Date despre locuința pentru care se solicită compensații', locuinta(a, rr)),

      t.tip === 'a2'
        ? sectiuneAnc('III. Constatarea inexistenței energiei electrice', el('div.cmp-dn', [
            optDaNu('energ', a.inexistentaEnergie, function (v) { a.inexistentaEnergie = v; rr(); })
          ]))
        : null,

      sectiuneAnc((t.tip === 'a2' ? 'IV. ' : 'III. ') + t.titluCriterii, criterii(a, t, rr)),

      sectiuneAnc('Constatări', UI.field({ tip: 'textarea', rows: 5, value: a.constatari, wide: true,
        label: 'Constatările comisiei',
        oninput: function (e) { a.constatari = e.target.value; } })),

      sectiuneAnc('Membrii comisiei', comisie(a, rr)),
      sectiuneAnc('Semnătura membrului/membrilor familiei', semnaturi(a, rr)),

      /* Răspunsul la această întrebare decide starea cererii la finalizarea
         anchetei: Confirmat → Acceptată, Neconfirmat → rămâne Invalidată. */
      sectiuneAnc('Se confirmă autenticitatea informațiilor prezentate în cererea pentru acordarea ' +
                  'compensațiilor la energie sub formă de plată monetară?', [
        el('div.cmp-radios.cmp-radios--inline', ['Confirmat', 'Neconfirmat'].map(function (o) {
          return el('label.cmp-opt', [
            el('input', { type: 'radio', name: 'confirmare', checked: a.confirmare === o,
              onchange: function () { a.confirmare = o; rr(); } }),
            el('span', o)
          ]);
        })),
        el('div.cmp-hint.no-print', { style: 'margin-bottom:0' },
          a.confirmare === 'Confirmat'
            ? 'La finalizarea anchetei cererea ' + c.cod + ' trece în starea „Acceptată".'
            : a.confirmare === 'Neconfirmat'
              ? 'La finalizarea anchetei cererea ' + c.cod + ' rămâne în starea „Invalidată".'
              : 'Confirmat duce cererea în starea „Acceptată"; Neconfirmat o lasă „Invalidată".')
      ])
    ]);
  }

  function sectiuneAnc(titlu, continut) {
    return el('div.cmp-block', [ el('h3.cmp-h3', titlu), continut ]);
  }

  function optDaNu(nume, valoare, seteaza) {
    return el('span', ['DA', 'NU'].map(function (o) {
      return el('label', [
        el('input', { type: 'radio', name: nume, checked: valoare === o,
          onchange: function () { seteaza(o); } }),
        el('span', o)
      ]);
    }));
  }

  /* Rândurile adăugate de comisie se pot și scoate. Coloana de ștergere e
     doar pe ecran: pe document și la tipar dispare. */
  function celulaStergere(lista, m, rr, ce) {
    return el('td.cmp-c.no-print', el('button.btn.btn--sm.btn--danger', {
      title: 'Elimină ' + ce,
      onclick: function () {
        var i = lista.indexOf(m);
        if (i !== -1) lista.splice(i, 1);
        UI.toast('Rând eliminat', ce.charAt(0).toUpperCase() + ce.slice(1), 'ok');
        rr();
      }
    }, '✕'));
  }

  /* I. componența gospodăriei — preluată din cerere, confirmată de comisie */
  function componenta(a, rr) {
    return el('div', [
      el('div.tablewrap', el('table.tbl.tbl--anc', [
        el('thead', el('tr', [
          el('th', { style: 'width:48px' }, 'N/O'),
          el('th', 'Numele, Prenumele'),
          el('th', 'IDNP'),
          el('th', { style: 'width:150px' }, 'Declarat în cerere'),
          el('th', { style: 'width:190px' }, 'Date constatate de comisie'),
          el('th.no-print', { style: 'width:56px' }, '')
        ])),
        el('tbody', a.componenta.map(function (m, i) {
          return el('tr', [
            el('td', String(i + 1)),
            el('td', el('input.tinput', { value: m.nume, oninput: function (e) { m.nume = e.target.value; } })),
            el('td', el('input.tinput', { value: m.idnp, oninput: function (e) { m.idnp = e.target.value; } })),
            el('td.cmp-c', el('input', { type: 'checkbox', checked: m.declarat,
              onchange: function (e) { m.declarat = e.target.checked; } })),
            el('td.cmp-c', el('input', { type: 'checkbox', checked: m.constatat,
              onchange: function (e) { m.constatat = e.target.checked; } })),
            celulaStergere(a.componenta, m, rr, 'persoana din componență')
          ]);
        }))
      ])),
      el('button.btn.btn--sm.mt-12.no-print', { onclick: function () {
        a.componenta.push({ nume: '', idnp: '', declarat: false, constatat: true }); rr();
      } }, '＋ Adaugă persoană')
    ]);
  }

  /* II. locuința — două coloane: ce s-a declarat vs ce constată comisia */
  function locuinta(a, rr) {
    function grup(titlu, optiuni, cheieD, cheieC) {
      return el('tr', [
        el('td', { style: 'width:34%' }, el('b', titlu)),
        el('td', el('div.cmp-checks', optiuni.map(function (o) {
          return bifa(a.locuinta[cheieD], o, rr);
        }))),
        el('td', el('div.cmp-checks', optiuni.map(function (o) {
          return bifa(a.locuinta[cheieC], o, rr);
        })))
      ]);
    }
    return el('div.tablewrap', el('table.tbl.tbl--anc', [
      el('thead', el('tr', [
        el('th', ''), el('th', 'Date declarate în cerere'), el('th', 'Date constatate de Comisie')
      ])),
      el('tbody', [
        grup('Sursa principală de încălzire a locuinței în perioada rece a anului:',
          Ancheta.SURSA_INCALZIRE, 'sursaDeclarat', 'sursaConstatat'),
        grup('Locuința este conectată la următoarele tipuri de energie:',
          Ancheta.TIPURI_ENERGIE, 'conectareDeclarat', 'conectareConstatat'),
        grup('Locuința dispune de:',
          Ancheta.DISPUNE_DE, 'dispuneDeclarat', 'dispuneConstatat')
      ])
    ]));
  }

  function bifa(lista, valoare, rr) {
    var on = lista.indexOf(valoare) !== -1;
    return el('label.cmp-opt', [
      el('input', { type: 'checkbox', checked: on, onchange: function () {
        var i = lista.indexOf(valoare);
        if (i === -1) lista.push(valoare); else lista.splice(i, 1);
        rr();
      } }),
      el('span', valoare)
    ]);
  }

  /* criteriile de evaluare — DA/NU pe două coloane */
  function criterii(a, t, rr) {
    return el('div.tablewrap', el('table.tbl.tbl--anc.tbl--crit', [
      el('thead', el('tr', [
        el('th', { style: 'width:48px' }, 'Nr/o'),
        el('th', 'Criterii de evaluare'),
        el('th', { style: 'width:170px' }, 'Declarate în cerere (DA/NU)'),
        el('th', { style: 'width:190px' }, 'Date constatate de comisie (DA/NU)')
      ])),
      el('tbody', t.criterii.map(function (den, i) {
        var linie = a.criterii[i] || (a.criterii[i] = { declarat: '', constatat: '' });
        var ultimul = t.tip === 'a2' && i === t.criterii.length - 1;
        return el('tr', [
          el('td', String(i + 1)),
          el('td', ultimul ? el('b', den) : den),
          el('td.cmp-c', el('div.cmp-dn',
            optDaNu('cd' + i, linie.declarat, function (v) { linie.declarat = v; rr(); }))),
          el('td.cmp-c', el('div.cmp-dn',
            optDaNu('cc' + i, linie.constatat, function (v) { linie.constatat = v; rr(); })))
        ]);
      }))
    ]));
  }

  function comisie(a, rr) {
    return el('div', [
      el('div.tablewrap', el('table.tbl.tbl--anc', [
        el('thead', el('tr', [
          el('th', { style: 'width:48px' }, 'N/O'),
          el('th', 'Numele, Prenumele'), el('th', 'Funcția'), el('th', { style: 'width:130px' }, 'Semnătura'),
          el('th.no-print', { style: 'width:56px' }, '')
        ])),
        el('tbody', a.comisie.map(function (m, i) {
          return el('tr', [
            el('td', String(i + 1)),
            el('td', el('input.tinput', { value: m.nume, placeholder: 'Numele, prenumele',
              oninput: function (e) { m.nume = e.target.value; } })),
            el('td', el('input.tinput', { value: m.functie,
              oninput: function (e) { m.functie = e.target.value; } })),
            el('td', el('span.cmp-sig')),
            celulaStergere(a.comisie, m, rr, 'membrul comisiei')
          ]);
        }))
      ])),
      el('button.btn.btn--sm.mt-12.no-print', { onclick: function () {
        a.comisie.push({ nume: '', functie: '' }); rr();
      } }, '＋ Adaugă membru')
    ]);
  }

  /* Semnăturile se dau cu pixul pe formularul tipărit: rubrica rămâne goală,
     cu o linie de semnat care apare la tipărire. */
  function semnaturi(a, rr) {
    return el('div', [
      el('div.tablewrap', el('table.tbl.tbl--anc', [
        el('thead', el('tr', [
          el('th', { style: 'width:48px' }, 'N/O'), el('th', 'Numele, Prenumele'),
          el('th', { style: 'width:190px' }, 'Semnătura'),
          el('th.no-print', { style: 'width:56px' }, '')
        ])),
        el('tbody', a.semnaturi.map(function (m, i) {
          return el('tr', [
            el('td', String(i + 1)),
            el('td', el('input.tinput', { value: m.nume, placeholder: 'Numele, prenumele',
              oninput: function (e) { m.nume = e.target.value; } })),
            el('td', el('span.cmp-sig')),
            celulaStergere(a.semnaturi, m, rr, 'rândul de semnătură')
          ]);
        }))
      ])),
      el('button.btn.btn--sm.mt-12.no-print', { onclick: function () {
        a.semnaturi.push({ nume: '' }); rr();
      } }, '＋ Adaugă rând')
    ]);
  }

  /* ---------------------------------------------------- anexa 5: proces-verbal */
  function procesVerbal(c, a, rr) {
    return el('div', [
      el('div.cmp-anc__ordin', [
        el('div', 'Anexa nr. 5'), el('div', Ancheta.ORDIN), el('div', { style: 'height:8px' }),
        el('div', [ 'ID: ', el('b', a.id) ]),
        el('div', [ 'Număr cerere: ', el('b', c.cod) ])
      ]),
      el('div.cmp-anc__head', [ el('h2', 'Proces-verbal') ]),
      el('div.formgrid', [
        UI.field({ label: 'Nr. proces-verbal', obligatoriu: true, value: a.procesVerbalNr,
          oninput: function (e) { a.procesVerbalNr = e.target.value; } }),
        UI.field({ label: 'Din data', tip: 'date', value: a.data,
          onchange: function (e) { a.data = e.target.value; } })
      ]),
      /* Textul legal al procesului-verbal se compune din datele cererii și nu se
         completează de nimeni — apare doar pe documentul tipărit. */
      el('div.cmp-doar-print', [
        el('p.cmp-anc__intro', [
          'Comisia a solicitat întocmirea anchetei sociale pentru verificarea autenticității informațiilor ' +
          'prezentate în cererea pentru acordarea compensațiilor la energie sub formă de plată monetară ',
          el('b', c.cod), ' din ', el('b', UI.dataRo(c.creatLa)), ' a familiei solicitante/beneficiare ',
          el('b', Compensatii.numeComplet(c.solicitant).toUpperCase()), ', la reședința curentă ',
          el('b', adresaSolicitant(c) || '—'), ' și'
        ]),
        el('p.cmp-anc__intro', el('b', 'Constată:')),
        el('p.cmp-anc__intro', [
          'familia ', el('b', Compensatii.numeComplet(c.solicitant).toUpperCase()),
          ' a refuzat efectuarea anchetei sociale și în temeiul legislației în vigoare, plata compensației ' +
          'la energie sub formă de plată monetară în baza cererii ', el('b', c.cod), ' încetează.'
        ])
      ]),
      el('div.cmp-printnota.no-print',
        'Textul legal al procesului-verbal — datele cererii, solicitantul, reședința și constatarea ' +
        'încetării plății — se compune automat și apare pe documentul tipărit.'),
      sectiuneAnc('Motivul refuzului', UI.field({ tip: 'textarea', rows: 4, wide: true,
        label: 'Detalii consemnate de comisie', value: a.motivRefuz,
        oninput: function (e) { a.motivRefuz = e.target.value; } })),
      sectiuneAnc('Membrii comisiei', comisie(a, rr)),
      el('p.cmp-p.cmp-doar-print',
        'Prezentul proces-verbal este adus la cunoștință cel puțin unui membru adult al familiei.'),
      sectiuneAnc('Semnătura membrului/membrilor familiei', semnaturi(a, rr))
    ]);
  }

  /* --------------------------------------------------------------- finalizare */
  /* Ancheta nu validează datele culese: e un formular care strânge informație,
     completat cum e nevoie la fața locului. Singura condiție e răspunsul la
     întrebarea finală, fiindcă doar el are consecință — decide starea cererii.
     Procesul-verbal nu are o astfel de întrebare, deci nici condiție. */
  function finalizeaza(c, a, t, rr) {
    if (t.tip !== 'a5' && !a.confirmare) {
      UI.toast('Ancheta nu poate fi finalizată',
        'Răspundeți la întrebarea finală: Confirmat sau Neconfirmat.', 'warn');
      return;
    }
    /* Anexele 2 și 3 poartă decizia: „Confirmat" acceptă cererea, „Neconfirmat"
       o lasă invalidată; în ambele cazuri procesul-verbal nu mai e oferit. Finalizarea
       procesului-verbal (Anexa 5) anulează cererea. */
    var stareNoua = t.tip === 'a5'
      ? 'Anulată'
      : (a.confirmare === 'Confirmat' ? 'Acceptată' : 'Invalidată');

    var mesaj = t.anexa + ' se închide definitiv: după finalizare nu mai poate fi modificată sau ștearsă.';
    if (stareNoua && stareNoua !== c.stare) mesaj += ' Cererea ' + c.cod + ' trece în starea „' + stareNoua + '".';
    else if (stareNoua) mesaj += ' Cererea ' + c.cod + ' rămâne în starea „' + stareNoua + '".';

    UI.confirma('Finalizează ancheta', mesaj, function () {
      a.stare = 'Finalizată';
      /* abia acum ancheta ajunge pe cerere */
      if (c.anchete.indexOf(a) === -1) c.anchete.push(a);
      renunta();
      ScreenCompensatii.jurnal(c, 'modificare', 'Anchetă socială finalizată',
        [ { den: t.anexa, vechi: '', nou: 'Finalizată' } ]);

      if (stareNoua && stareNoua !== c.stare) {
        var veche = c.stare;
        c.stare = stareNoua;
        ScreenCompensatii.jurnal(c, 'modificare', 'Stare modificată din anchetă',
          [ { den: 'Stare cerere', vechi: veche, nou: stareNoua } ]);
        UI.toast('Anchetă finalizată', t.anexa + ' · cererea trece în „' + stareNoua + '"',
          stareNoua === 'Acceptată' ? 'ok' : stareNoua === 'Anulată' ? 'err' : 'warn');
      } else {
        UI.toast('Anchetă finalizată', t.anexa, 'ok');
      }
      /* Formularul nu se mai poate deschide: ne întoarcem la lista de anchete
         a cererii, de unde ancheta se deschide de acum doar ca document. */
      ScreenCompensatii.arataAnchetele();
      location.hash = '#/compensatie/' + c.cod;
    }, 'Finalizează', 'primary');
  }

  return { lista: lista, render: render, renderDoc: renderDoc };
})();
