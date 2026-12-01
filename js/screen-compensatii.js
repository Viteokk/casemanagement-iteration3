/* Modulul Compensații — lista cererilor și formularul cererii.

   Formularul reproduce „Cerere pentru acordarea compensației la energie" din
   platformă, secțiune cu secțiune, cu aceleași etichete și aceeași ordine.
   Câmpurile scriu direct în obiectul cererii: prototipul nu are salvare
   separată, meniul Acțiuni doar jurnalizează. */

var ScreenCompensatii = (function () {
  var el = UI.el;
  var NOM = Compensatii.NOM;

  function ico(nume, cls) {
    return el('span.' + (cls || 'cmp-tile__ico'), { html: Compensatii.ICO[nume] || '' });
  }

  /* =========================================================== lista
     Reproduce compensation-list din platformă: căutarea cu comutatorul
     „Căutare și locatari" dedesubt, filtrele „⊕ Stări" / „⊕ Sezoane" (sezonul
     curent ales implicit), tabelul cu lățimile din columns.ts, starea ca
     owa-compensation-status și meniul „⋯" (Vizualizare; Editare doar pe
     cererile din sezonul curent, ca withEdit: isCurrentSeason). */

  var SEZON_CURENT = NOM.sezoane[0];

  var stL = { q: '', stari: [], sezoane: [ SEZON_CURENT ],
              cuLocatari: false, pagina: 1, marimePagina: 10, meniu: null };

  /* compensation-status.component.ts: Accepted → success, Draft → warning,
     Processing → default, Invalidated → destructive, Canceled → muted-foreground.
     Stările prototipului se așază pe cea mai apropiată stare reală. */
  var VARIANTA_STARE = {
    'Ciornă': 'warning',            /* Draft — „Incompletă" */
    'Depusă': 'default',            /* Processing */
    'În examinare': 'default',      /* Processing */
    'Anchetă socială': 'default',   /* Processing — ancheta e o etapă a procesării */
    'Invalidată': 'destructive',    /* Invalidated */
    'Respinsă': 'destructive',
    'Acceptată': 'success',         /* Accepted */
    'Aprobată': 'success',
    'Anulată': 'muted-foreground'   /* Canceled */
  };

  function badgeStare(s) {
    var v = VARIANTA_STARE[s] || 'default';
    var b = ES.badgeContur(s, v === 'muted-foreground' ? 'muted' : v);
    /* owa-outline-badge are și varianta muted-foreground (bg-muted-foreground) */
    if (v === 'muted-foreground') b.firstChild.style.background = 'var(--muted-foreground)';
    return b;
  }

  function potrivesteText(c, q) {
    q = q.toLowerCase();
    var hay = [c.cod, Compensatii.numeComplet(c.solicitant), c.solicitant.idnp, c.solicitant.bp,
               c.solicitant.ec, c.solicitant.telefon, c.solicitant.email].join(' ').toLowerCase();
    if (hay.indexOf(q) !== -1) return true;
    /* comutatorul extinde căutarea la locatari, dar doar după actul de identitate */
    if (stL.cuLocatari) {
      return (c.locatari || []).some(function (p) {
        return ((p.idnp || '') + ' ' + (p.bp || '') + ' ' + (p.ec || '')).toLowerCase().indexOf(q) !== -1;
      });
    }
    return false;
  }

  function filtreaza(c) {
    if (stL.q && !potrivesteText(c, stL.q)) return false;
    if (stL.stari.length && stL.stari.indexOf(c.stare) === -1) return false;
    if (stL.sezoane.length && stL.sezoane.indexOf(c.sezon) === -1) return false;
    return true;
  }

  function renderLista(root) {
    stL.meniu = null;
    ES.inchideMeniuRand();
    deseneazaLista(root);
  }

  function deseneazaLista(root) {
    var rr = function () { deseneazaLista(root); };
    ES.leaga(stL, rr, '#/compensatii');

    ES.randeaza(root, function () {
      var randuri = Compensatii.cereri.filter(filtreaza);
      var pag = ES.pagineaza(randuri);
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      /* butonul „Adăugare cerere" e comentat în platformă — antetul are doar titlul */
      ecran.appendChild(el('div.es-head', el('h1.es-h1', 'Compensații')));

      ecran.appendChild(el('div.es-toolbar', [
        el('div.es-toolbar__filters', { style: 'align-items:flex-start' }, [
          /* owa-search-filter (mb-2) cu hlm-switch dedesubt */
          el('div', [
            ES.cautare('cmp-cautare', 'q', stL.cuLocatari
              ? 'Caută după IDNP/BP/EC'
              : 'Caută după Cod, Nume, IDNP/BP/EC, Telefon, Email, NLC, ID'),
            el('label.toggle.toggle--left', { style: 'margin-top:8px' }, [
              el('input', { type: 'checkbox', role: 'switch', checked: stL.cuLocatari,
                onchange: function (e) { stL.cuLocatari = e.target.checked; stL.pagina = 1; rr(); } }),
              el('span', 'Căutare și locatari (doar după IDNP, BP sau EC)')
            ])
          ]),
          ES.selector({
            cheie: 'stari', filtru: true, titlu: 'Stări', max: 2, ales: stL.stari,
            optiuni: NOM.stari.map(function (s) {
              return { value: s, text: s, continut: function () { return badgeStare(s); } };
            }),
            schimba: function (v) { stL.stari = v; }
          }),
          ES.selector({
            cheie: 'sezoane', filtru: true, titlu: 'Sezoane', max: 2, cautare: true, ales: stL.sezoane,
            optiuni: NOM.sezoane.map(function (s) { return { value: s, text: s }; }),
            schimba: function (v) { stL.sezoane = v; }
          })
        ])
      ]));

      ecran.appendChild(tabelCereri(pag.vizibile));
      ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini));
    });
  }

  /* nex-table cu lățimile din columns.ts / column-helpers.ts */
  function tabelCereri(pagina) {
    var coloane = [
      { den: 'IDNP/BP/EC', w: 128 },
      { den: 'Nume' },
      { den: 'Cod', w: 160 },
      { den: 'Creat la', w: 128 },
      { den: 'Sezon', w: 160 },
      { den: 'Stare cerere', w: 160 },
      { den: '', w: 80 }
    ];

    var corp = !pagina.length
      ? [ el('tr', { style: 'height:' + stL.marimePagina * 42 + 'px' },
          el('td.es-table__empty', { colspan: coloane.length }, 'Nu sunt date')) ]
      : pagina.map(function (c) {
          var link = '#/compensatie/' + c.cod;
          var nume = Compensatii.numeComplet(c.solicitant);
          return el('tr', {
            style: 'cursor:pointer',
            /* clic pe rând deschide cererea, în afara linkurilor și a meniului „⋯" */
            onclick: function (e) {
              if (e.target.closest && e.target.closest('a, button')) return;
              location.hash = link;
            }
          }, [
            el('td', el('span.es-cell.es-mono', Compensatii.identificatorMascat(c.solicitant))),
            el('td', el('a.es-cell.es-cell--name.es-cell--link', { href: link }, nume || '—')),
            el('td', el('span.es-cell', c.cod)),
            el('td', el('span.es-cell', UI.dataRo(c.creatLa))),
            el('td', el('span.es-cell', c.sezon || '')),
            el('td', badgeStare(c.stare)),
            el('td', ES.butonRand(c.cod, 'Acțiuni pentru ' + c.cod, function () {
              var articole = [ { ico: 'eye', text: 'Vizualizare', href: link } ];
              if (c.sezon === SEZON_CURENT) articole.push({ ico: 'pencil', text: 'Editare', href: link });
              return articole;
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

  /* =========================================================== cererea */

  var stD = { activitate: false, meniuActiuni: false, tab: 'cerere' };

  function jurnal(c, tip, titlu, campuri) {
    var op = Compensatii.operatorCurent();
    c.activitate.push({ tip: tip, user: op ? op.nume : Compensatii.ROL, data: UI.acum(),
                        titlu: titlu, campuri: campuri || [] });
  }

  function render(root, params) {
    var c = Compensatii.cerere(params.id);
    UI.clear(root);
    if (!c) { root.appendChild(el('div.alert.alert--err', 'Cererea ' + params.id + ' nu există.')); return; }
    var rr = function () { render(root, params); };

    root.appendChild(UI.crumbs([ { text: 'Compensații', href: '#/compensatii' }, { text: c.cod } ]));

    root.appendChild(el('div.caseheader__top', [
      el('h1', 'Cerere pentru acordarea compensației la energie'),
      el('div.caseheader__act', el('div.acmenu', [
        el('button.btn', { onclick: function () { stD.meniuActiuni = !stD.meniuActiuni; rr(); } }, 'Acțiuni'),
        stD.meniuActiuni ? el('div.acmenu__list', actiuni(c).map(function (a) {
          return el('button.acmenu__item', { disabled: a.disabled, title: a.titlu,
            onclick: function () {
              stD.meniuActiuni = false; executa(a.key, c, rr);
            } }, [ el('span.acmenu__ico', a.ico), a.den ]);
        })) : null
      ]))
    ]));

    root.appendChild(el('div.cmp-toggleline.cmp-toggleline--head',
      el('label.toggle', [
        el('span', 'Activitate'),
        el('input', { type: 'checkbox', checked: stD.activitate,
          onchange: function (e) { stD.activitate = e.target.checked; rr(); } })
      ])));

    root.appendChild(el('div.cmp-note', [
      el('span.cmp-note__ico', 'ⓘ'),
      el('div', 'Cererile cu BP (buletin provizoriu), locatarii gospodăriilor cu contor comun, sau care ' +
                'nu sunt conectați la rețeaua de energie necesită efectuarea anchetei sociale')
    ]));

    var op = Compensatii.operator(c.creatDe);
    root.appendChild(el('div.cmp-meta', [
      el('span.cmp-meta__k', 'Cerere'), el('b', c.cod),
      el('span.cmp-meta__k', 'Creată de'),
      el('b', (op ? op.nume : c.creatDe) + ' (' + Compensatii.ROL + ')'),
      el('span.cmp-meta__rol', c.depusDe),
      el('span.badge.badge--' + Compensatii.culoareStare(c.stare), c.stare)
    ]));


    /* Cererea invalidată spune de ce: verificarea de sistem care a declanșat-o. */
    if (c.stare === 'Invalidată') {
      var motiv = Compensatii.cereAncheta(c);
      root.appendChild(el('div.cmp-note.cmp-note--warn', [
        el('span.cmp-note__ico', '⚠'),
        el('div', [
          el('b', 'Invalidată automat la verificarea datelor.'),
          motiv ? ' Motiv: ' + motiv + '. ' : ' ',
          'Se efectuează ancheta socială; cererea nu avansează până la finalizarea ei.'
        ])
      ]));
    }

    var corp = el('div.caselayout' + (stD.activitate ? '.caselayout--cu-activitate' : ''));
    var stanga = el('div.caselayout__main');

    /* Anchetele sociale se deschid doar din meniul Acțiuni, pe o cerere
       invalidată. Nu există bară de taburi: pagina arată fie cererea, fie
       anchetele, iar întoarcerea se face din capul listei. */
    var cuAnchete = c.stare === 'Invalidată' || (c.anchete || []).length > 0;
    if (!cuAnchete) stD.tab = 'cerere';

    if (stD.tab === 'anchete') {
      stanga.appendChild(ScreenAncheta.lista(c, rr));
    } else {
      var formular = el('fieldset.formlock');
      formular.appendChild(sectiuneSolicitant(c, rr));
      formular.appendChild(sectiuneLocuinta(c, rr));
      formular.appendChild(sectiuneLocatari(c, rr));
      formular.appendChild(sectiuneDeclaratii(c, rr));
      stanga.appendChild(formular);
    }

    corp.appendChild(stanga);
    if (stD.activitate) corp.appendChild(panouActivitate(c));
    root.appendChild(corp);
  }

  function sectiune(titlu, copii) {
    return el('div.cmp-sec', [
      el('div.cmp-sec__bar', titlu),
      el('div.cmp-sec__body', copii)
    ]);
  }

  /* Prefixul din câmp e chiar comutatorul: se apasă BP sau EC, ca un ON/OFF. */
  function comutatorAct(p, dupa) {
    return el('div.cmp-pre__sw', NOM.tipAct.filter(function (t) { return t.v !== 'idnp'; })
      .map(function (t) {
        return el('button' + (p.tipAct === t.v ? '.is-on' : ''), {
          type: 'button', title: t.den,
          onclick: function () { p.tipAct = t.v; dupa(); }
        }, t.prefix);
      }));
  }

  /* Câmpul actului de identitate: IDNP simplu, BP și EC cu prefix. */
  function campAct(p, rr, latime) {
    var t = Compensatii.actul(p);
    if (p.tipAct === 'idnp') {
      return UI.field({ label: t.eticheta, obligatoriu: true, value: p.idnp, maxlength: t.lungime,
        oninput: function (e) { p.idnp = e.target.value; } });
    }
    var cheie = p.tipAct;
    return el('div.field', [
      el('label', [ t.eticheta, el('span.req', '*') ]),
      el('div.cmp-pre', [
        comutatorAct(p, rr),
        el('input.cmp-pre__in', { value: p[cheie] || '', maxlength: t.lungime,
          oninput: function (e) { p[cheie] = e.target.value; } })
      ])
    ]);
  }

  /* ------------------------------------------- 1. informații solicitant */
  function sectiuneSolicitant(c, rr) {
    var s = c.solicitant;
    var an = Compensatii.anVenituri(c.sezon);

    return sectiune('Informații despre solicitant', [
      el('div.cmp-block', [
        el('h3.cmp-h3', 'Completați informațiile despre solicitant'),
        el('div.formgrid', [
          UI.field({ label: 'Prenume', obligatoriu: true, value: s.prenume,
            oninput: function (e) { s.prenume = e.target.value; } }),
          UI.field({ label: 'Nume', obligatoriu: true, value: s.nume,
            oninput: function (e) { s.nume = e.target.value; } }),
          campAct(s, rr)
        ]),
        el('label.cmp-opt.mt-16', [
          el('input', { type: 'checkbox', checked: s.tipAct !== 'idnp',
            onchange: function (e) { s.tipAct = e.target.checked ? 'bp' : 'idnp'; rr(); } }),
          el('span', 'Nu este IDNP')
        ]),
        s.tipAct !== 'idnp' ? el('div.cmp-hint', [
          'Dacă nu aveți IDNP puteți depune cererea doar prin intermediul asistentului social sau ' +
          'specialistului CUPS la următoarele ',
          el('a', { href: '#/compensatii', onclick: function (e) {
            e.preventDefault();
            UI.toast('Adresele CUPS', 'Lista punctelor de depunere — ecran separat, nemachetat.', 'info');
          } }, 'adrese')
        ]) : null,
        el('div.formgrid' + (s.tipAct !== 'idnp' ? '' : '.mt-16'), [
          el('div.field', [
            el('label', [ 'Numărul de telefon', el('span.req', '*') ]),
            el('div.cmp-radios.cmp-radios--inline', NOM.tipTelefon.map(function (t) {
              return el('label.cmp-opt', [
                el('input', { type: 'radio', name: 'tiptel', checked: s.tipTelefon === t.v,
                  onchange: function () { s.tipTelefon = t.v; rr(); } }),
                el('span', t.den)
              ]);
            }))
          ]),
          el('div.field', [
            el('label', [ 'Telefon', el('span.req', '*') ]),
            el('div.cmp-pre', [
              el('span.cmp-pre__k', '+373'),
              el('input.cmp-pre__in', { value: s.telefon, maxlength: 8,
                oninput: function (e) { s.telefon = e.target.value; } })
            ])
          ]),
          UI.field({ label: 'Email', obligatoriu: true, value: s.email,
            oninput: function (e) { s.email = e.target.value; } })
        ])
      ]),

      el('div.cmp-block', [
        el('h3.cmp-h3', 'Veniturile solicitantului'),
        el('p.cmp-p',
          'Indicați veniturile solicitantului pentru lunile aprilie - septembrie. În veniturile declarate ' +
          'se includ toate sursele indiferent de proveniența acestora, inclusiv salariile, pensiile, ' +
          'prestațiile sociale, prestațiile sociale acordate de alte țări, dividendele, încasările din ' +
          'activitatea de antreprenoriat, transferurile primite de peste hotare și alte surse de venit. ' +
          'În veniturile declarate nu se includ următoarele: indemnizația unică la nașterea copilului, ' +
          'ajutorul oferit la deces, plățile oferite la lichidarea consecințelor calamităților naturale ' +
          'sau situațiilor excepționale, alocațiile pentru îngrijire și supraveghere stabilite conform ' +
          'Legii nr. 499/1999. Puteți indica veniturile lunare obținute cu aproximare rezonabilă, în ' +
          'baza informațiilor de care dispuneți.'),
        el('h3.cmp-h3', 'Venitul obținut pentru lunile aprilie - septembrie ' + an),
        el('div.formgrid', NOM.luni.map(function (l) {
          return UI.field({ label: l.den, obligatoriu: true, value: s.venituri[l.key],
            oninput: function (e) { s.venituri[l.key] = e.target.value; } });
        })),
        el('label.cmp-opt.mt-16', [
          el('input', { type: 'checkbox', checked: s.student,
            onchange: function (e) { s.student = e.target.checked; } }),
          el('span', 'Bifați dacă locatarul este student cu frecvență la zi')
        ])
      ])
    ]);
  }

  /* ---------------------------------------------------- 2. locuința */
  function sectiuneLocuinta(c, rr) {
    var l = c.locuinta;

    function grupRadio(titlu, optiuni, cheie) {
      return el('div.cmp-block', [
        el('h3.cmp-h3', titlu),
        el('div.cmp-radios', optiuni.map(function (o) {
          return el('label.cmp-opt', [
            el('input', { type: 'radio', name: cheie, checked: l[cheie] === o.v,
              onchange: function () { l[cheie] = o.v; rr(); } }),
            el('span', o.den)
          ]);
        }))
      ]);
    }

    return sectiune('Date despre locuința pentru care se solicită compensație', [
      el('div.cmp-block', [
        el('h3.cmp-h3', 'Adresa gospodăriei pentru care se solicită compensație:'),
        el('div.formgrid', [
          /* Raionul și localitatea vin din nomenclatorul național CUATM, comun
             întregii platforme — nu din modulul de management de caz. */
          UI.field({ label: 'Raion/Municipiu', tip: 'select', value: l.raion, optiuni: DB.nom.raion,
            onchange: function (e) { l.raion = e.target.value; l.localitate = ''; rr(); } }),
          UI.field({ label: 'Localitatea', tip: 'select', value: l.localitate,
            optiuni: DB.nom.localitate[l.raion] || [],
            onchange: function (e) { l.localitate = e.target.value; rr(); } }),
          el('div')
        ]),
        el('div.formgrid4.mt-12', [
          UI.field({ label: 'Strada', value: l.strada, oninput: function (e) { l.strada = e.target.value; } }),
          UI.field({ label: 'Nr.', value: l.nrCasa, oninput: function (e) { l.nrCasa = e.target.value; } }),
          UI.field({ label: 'Bloc', value: l.bloc, oninput: function (e) { l.bloc = e.target.value; } }),
          UI.field({ label: 'Apartament', value: l.apartament, oninput: function (e) { l.apartament = e.target.value; } })
        ])
      ]),

      grupRadio('Sunteți proprietar al locuinței pentru care solicitați compensație?',
        NOM.proprietar, 'proprietar'),
      grupRadio('Aveți credit imobiliar pe acest imobil?', NOM.credit, 'credit'),

      el('div.cmp-block', [
        el('h3.cmp-h3', 'Indicați care este sursa principală de încălzire a locuinței în perioada rece ' +
                        'a anului (alegeți doar o opțiune):'),
        el('div.cmp-tiles', NOM.surseIncalzire.map(function (o) {
          return el('button.cmp-tile' + (l.sursaIncalzire === o.v ? '.is-on' : ''), {
            type: 'button', onclick: function () { l.sursaIncalzire = o.v; rr(); }
          }, [ ico(o.ico), el('span', o.den) ]);
        }))
      ]),

      el('div.cmp-block', [
        el('h3.cmp-h3', 'Locuința este conectată la următoarele tipuri de energie:'),
        el('div.cmp-rows', NOM.tipuriEnergie.map(function (o) {
          var on = l.conectare.indexOf(o.v) !== -1;
          return el('label.cmp-row' + (on ? '.is-on' : ''), [
            el('input', { type: 'checkbox', checked: on, onchange: function () {
              if (on) l.conectare = l.conectare.filter(function (x) { return x !== o.v; });
              else l.conectare = l.conectare.concat([o.v]);
              rr();
            } }),
            ico(o.ico, 'cmp-row__ico'),
            el('span', [ o.den, o.obligatoriu ? el('span.req', '*') : null ])
          ]);
        })),
        /* Contorul comun nu apare pe formularul solicitantului, dar decide
           ancheta socială — se bifează de back-office. */
        el('label.cmp-opt.mt-16', [
          el('input', { type: 'checkbox', checked: l.contorComun,
            onchange: function (e) { l.contorComun = e.target.checked; rr(); } }),
          el('span', [ 'Gospodărie cu contor comun ',
            el('small.t-mute', '(constatare de back-office — declanșează ancheta socială)') ])
        ])
      ]),

      el('div.cmp-block', [
        el('h3.cmp-h3', 'Solicit să mi se calculeze o compensație:'),
        el('div.cmp-radios', NOM.solicitCompensatie.map(function (o) {
          return el('label.cmp-opt', [
            el('input', { type: 'radio', name: 'solicit', checked: l.solicitCompensatie === o.v,
              onchange: function () { l.solicitCompensatie = o.v; rr(); } }),
            el('span', o.den)
          ]);
        }))
      ]),

      el('div.cmp-block.cmp-block--sep', [
        el('h3.cmp-h3', 'Metode de plată'),
        el('p.cmp-p', [
          'Plățile pentru compensații la energie sub formă de plată monetară se efectuează prin ' +
          'următoarele modalități de achitare:', el('br'),
          '• la orice oficiul poștal din Republica Moldova;', el('br'),
          '• pe contul bancar la care este atașat cardul social (dacă sunteți beneficiar al altor plăți ' +
          'de la Casa Națională de Asigurări Sociale).', el('br'),
          'În cazul în care doriți să primiți plata pe un alt cont bancar în MDL ',
          el('b', 'care vă aparține'),
          ', deschis la un prestator de servicii de plată din Republica Moldova, indicați codul IBAN al ' +
          'acestuia în tabelul de mai jos.'
        ]),
        el('label.cmp-opt', [
          el('input', { type: 'checkbox', checked: c.plata.altCont,
            onchange: function (e) { c.plata.altCont = e.target.checked; rr(); } }),
          el('span', [ 'Doresc să primesc compensația pe alt cont bancar* în MDL (IBAN) ',
            el('b', 'care îmi aparține'), ':' ])
        ]),
        c.plata.altCont ? el('div.formgrid.mt-12', [
          UI.field({ label: 'Cod IBAN', obligatoriu: true, value: c.plata.iban, maxlength: 24,
            placeholder: 'MD00XX0000000000000000000',
            oninput: function (e) { c.plata.iban = e.target.value; } })
        ]) : null
      ])
    ]);
  }

  /* --------------------------------------------------- 3. locatari */
  function sectiuneLocatari(c, rr) {
    return sectiune('Locatari', [
      el('div.cmp-block', [
        el('p.cmp-p',
          'Se consideră o gospodărie casnică una, două sau mai multe persoane care trăiesc în aceeași ' +
          'locuință (reședință) și se întrețin dintr-un buget comun. Indicați toți locatarii, care s-au ' +
          'aflat cel puțin 3 luni în ultimele 8 luni în Republica Moldova. În veniturile declarate se ' +
          'includ toate sursele, indiferent de proveniența acestora, inclusiv salariile, pensiile, ' +
          'prestațiile sociale, prestațiile sociale acordate de alte țări, dividendele, încasările din ' +
          'activitatea de antreprenoriat, transferurile primite de peste hotare și alte surse de venit. ' +
          'În veniturile declarate nu se includ următoarele: indemnizația unică la nașterea copilului, ' +
          'ajutorul oferit la deces, plățile oferite la lichidarea consecințelor calamităților naturale ' +
          'sau situațiilor excepționale, alocațiile pentru îngrijire și supraveghere stabilite conform ' +
          'Legii nr. 499/1999. Puteți indica cu aproximație rezonabilă veniturile lunare obținute, în ' +
          'baza informațiilor de care dispuneți.'),
        el('div.cmp-addbar', [
          el('span', 'Adaugă locatar'),
          el('button.btn', { onclick: function () { editeazaLocatar(c, null, rr); } }, '＋  Adaugă locatar')
        ]),
        (c.locatari || []).length ? el('div.mt-16', UI.tabel({
          coloane: [
            { key: 'nume', den: 'Nume, prenume', render: function (p) {
                return el('div.cellstack', [
                  el('span', Compensatii.numeComplet(p)),
                  p.student ? el('small', 'Student cu frecvență la zi') : null
                ]); } },
            { key: 'idnp', den: 'IDNP/BP/EC', render: function (p) {
                return el('span.t-mono', Compensatii.identificator(p) || '—'); } },
            { key: 'rudenie', den: 'Rudenie', render: function (p) { return p.rudenie || '—'; } },
            { key: 'venit', den: 'Venit total declarat', align: 'right', render: function (p) {
                return el('b', String(Compensatii.venitTotal(p)) + ' MDL'); } },
            { key: 'act', den: '', render: function (p) {
                return el('div.hstack', [
                  el('button.btn.btn--sm', { onclick: function () { editeazaLocatar(c, p, rr); } }, 'Editează'),
                  el('button.btn.btn--sm.btn--danger', { onclick: function () {
                    UI.confirma('Elimină locatarul', Compensatii.numeComplet(p) + ' va fi scos din cerere.',
                      function () {
                        c.locatari = c.locatari.filter(function (x) { return x !== p; });
                        jurnal(c, 'modificare', 'Locatar eliminat',
                          [ { den: 'Locatar', vechi: Compensatii.numeComplet(p), nou: '—' } ]);
                        UI.toast('Locatar eliminat', Compensatii.numeComplet(p), 'ok');
                        rr();
                      }, 'Elimină', 'danger');
                  } }, 'Elimină')
                ]); } }
          ],
          randuri: c.locatari
        })) : null
      ]),

      el('div.cmp-block.cmp-block--sep', [
        el('h3.cmp-h3', 'Confirmați că ați indicat toate persoanele care locuiesc la adresa indicată.'),
        el('label.cmp-opt', [
          el('input', { type: 'checkbox', checked: c.confirmToti,
            onchange: function (e) { c.confirmToti = e.target.checked; } }),
          el('span', [ 'Declar pe propria răspundere și ', el('b', 'îmi asum consecințele legale'),
            ' în caz de omisiune intenționată sau declarații false, că ', el('b', 'am indicat toate persoanele'),
            ' care locuiesc la adresa indicată în cerere.' ])
        ])
      ]),

      el('div.cmp-block.cmp-block--sep', [
        el('h3.cmp-h3', 'Bifați ce echipament electrocasnic din gospodăria dumneavoastră aveți nevoie ' +
                        'să instalați sau să înlocuiți cu unul mai eficient energetic (alegeți până la ' +
                        '2 opțiuni prioritare).'),
        el('div.cmp-checks', NOM.echipament.map(function (o) {
          var on = c.echipament.indexOf(o.v) !== -1;
          /* maximum 2 opțiuni; „niciunul" le exclude pe celelalte */
          var blocat = !on && (o.v === 'niciunul'
            ? false
            : (c.echipament.indexOf('niciunul') !== -1 || c.echipament.length >= Compensatii.MAX_ECHIPAMENT));
          return el('label.cmp-opt' + (blocat ? '.is-off' : ''), [
            el('input', { type: 'checkbox', checked: on, disabled: blocat, onchange: function () {
              if (on) c.echipament = c.echipament.filter(function (x) { return x !== o.v; });
              else if (o.v === 'niciunul') c.echipament = ['niciunul'];
              else c.echipament = c.echipament.filter(function (x) { return x !== 'niciunul'; }).concat([o.v]);
              rr();
            } }),
            el('span', o.den)
          ]);
        }))
      ])
    ]);
  }

  /* ------------------------------------------------- 4. declarații */
  function sectiuneDeclaratii(c, rr) {
    function termeni() {
      return el('a', { href: '#/compensatie/' + c.cod, onclick: function (e) {
        e.preventDefault();
        UI.toast('Termeni și condiții', 'Documentul se deschide în fereastră separată — nemachetat.', 'info');
      } }, 'Termeni și condiții');
    }

    return sectiune('Declarații privind completarea cererii', [
      el('div.cmp-block', [
        el('h3.cmp-h3', 'Confirm'),
        el('div.cmp-checks', [
          el('label.cmp-opt', [
            el('input', { type: 'checkbox', checked: c.declaratii.cerere,
              onchange: function (e) { c.declaratii.cerere = e.target.checked; } }),
            el('span', [ 'Am luat cunoștință și sunt de acord cu Declarația pentru cererea depusă din ', termeni() ])
          ]),
          el('label.cmp-opt', [
            el('input', { type: 'checkbox', checked: c.declaratii.date,
              onchange: function (e) { c.declaratii.date = e.target.checked; } }),
            el('span', [ 'Am luat cunoștință și sunt de acord cu faptul că datele cu caracter personal vor ' +
              'fi prelucrate conform procedurii descrise în ', termeni() ])
          ])
        ])
      ])
    ]);
  }

  /* ------------------------------------------------- locatar (modal) */
  function editeazaLocatar(c, existent, dupa) {
    var nou = !existent;
    var p = existent || Compensatii.persoana({});
    var d = {
      prenume: p.prenume, nume: p.nume, tipAct: p.tipAct || 'idnp',
      idnp: p.idnp, bp: p.bp, ec: p.ec || '',
      rudenie: p.rudenie, student: p.student,
      venituri: JSON.parse(JSON.stringify(p.venituri))
    };
    var m;

    function corp() {
      return el('div', [
        el('div.formgrid', [
          UI.field({ label: 'Prenume', obligatoriu: true, value: d.prenume,
            oninput: function (e) { d.prenume = e.target.value; act(); } }),
          UI.field({ label: 'Nume', obligatoriu: true, value: d.nume,
            oninput: function (e) { d.nume = e.target.value; act(); } }),
          campAct(d, redeseneaza)
        ]),
        el('label.cmp-opt.mt-12', [
          el('input', { type: 'checkbox', checked: d.tipAct !== 'idnp',
            onchange: function (e) { d.tipAct = e.target.checked ? 'bp' : 'idnp'; redeseneaza(); } }),
          el('span', 'Nu este IDNP')
        ]),
        el('div.formgrid.mt-16', [
          UI.field({ label: 'Rudenie față de solicitant', tip: 'select', value: d.rudenie,
            optiuni: NOM.rudenie, onchange: function (e) { d.rudenie = e.target.value; } })
        ]),
        el('h4.cmp-h4.mt-16', 'Venitul obținut pentru lunile aprilie - septembrie ' +
          Compensatii.anVenituri(c.sezon)),
        el('div.formgrid', NOM.luni.map(function (l) {
          return UI.field({ label: l.den, value: d.venituri[l.key],
            oninput: function (e) { d.venituri[l.key] = e.target.value; } });
        })),
        el('label.cmp-opt.mt-16', [
          el('input', { type: 'checkbox', checked: d.student,
            onchange: function (e) { d.student = e.target.checked; } }),
          el('span', 'Bifați dacă locatarul este student cu frecvență la zi')
        ])
      ]);
    }

    function act() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: nou ? 'Adaugă' : 'Salvează', tip: 'primary',
          disabled: !(d.prenume && d.nume && Compensatii.codAct(d)),
          onclick: function () {
            p.prenume = d.prenume; p.nume = d.nume; p.tipAct = d.tipAct;
            p.idnp = d.tipAct === 'idnp' ? d.idnp : '';
            p.bp = d.tipAct === 'bp' ? d.bp : '';
            p.ec = d.tipAct === 'ec' ? d.ec : '';
            p.rudenie = d.rudenie; p.student = d.student; p.venituri = d.venituri;
            if (nou) c.locatari.push(p);
            jurnal(c, nou ? 'creare' : 'modificare', nou ? 'Locatar adăugat' : 'Locatar modificat',
              [ { den: 'Locatar', vechi: '', nou: Compensatii.numeComplet(p) } ]);
            m.close();
            UI.toast(nou ? 'Locatar adăugat' : 'Locatar salvat', Compensatii.numeComplet(p), 'ok');
            if (dupa) dupa();
          } }
      ]);
    }

    function redeseneaza() {
      var b = m.root.querySelector('.modal__body');
      UI.clear(b); b.appendChild(corp()); act();
    }

    m = UI.modal({ titlu: nou ? 'Adaugă locatar' : 'Editează locatarul',
      sub: 'Cerere ' + c.cod, latime: 'lg', body: el('div') });
    m.root.classList.add('cmp-anc');
    redeseneaza();
  }

  /* ------------------------------------------------------ acțiuni */
  function actiuni(c) {
    var a = [];
    /* Anchetele stau primele în meniu: pe o cerere invalidată ele sunt lucrul
       de făcut, iar acțiunea deschide tabul cu lista lor. Rămân accesibile și
       după ce cererea a fost acceptată, ca anchetele să poată fi consultate. */
    if (c.stare === 'Invalidată' || (c.anchete || []).length)
      a.push({ key: 'anchete', ico: '🗒', den: 'Anchete sociale' });
    a.push({ key: 'salveaza', ico: '💾', den: 'Salvează modificările' });
    /* Tipărirea cere un formular complet — altfel iese un document cu goluri. */
    var lipsa = Compensatii.lipsuri(c);
    a.push({ key: 'tipar', ico: '🖨', den: 'Tipărește cererea', disabled: lipsa.length > 0,
             titlu: lipsa.length ? 'Formular incomplet: lipsesc ' + lipsa.join(', ') + '.'
                                 : 'Formularul e complet' });
    /* Invalidarea nu e o acțiune de operator: cererea trece în „Invalidată"
       automat, la verificarea datelor de către sistem. */
    if (c.stare !== 'Anulată') a.push({ key: 'anuleaza', ico: '✕', den: 'Anulează cererea' });
    return a;
  }

  function schimbaStarea(c, noua, rr) {
    var veche = c.stare;
    c.stare = noua;
    jurnal(c, 'modificare', 'Stare modificată', [ { den: 'Stare cerere', vechi: veche, nou: noua } ]);
    UI.toast('Stare modificată', veche + ' → ' + noua, noua === 'Invalidată' ? 'warn' : 'ok');
    rr();
  }

  function executa(key, c, rr) {
    if (key === 'anchete') {
      stD.tab = 'anchete';
      rr();
    } else if (key === 'salveaza') {
      jurnal(c, 'modificare', 'Cerere salvată', []);
      UI.toast('Cerere salvată', 'Modificările au fost înregistrate.', 'ok');
      rr();
    } else if (key === 'tipar') {
      var lipsa = Compensatii.lipsuri(c);
      if (lipsa.length) {
        UI.toast('Cererea nu poate fi tipărită', 'Formular incomplet: lipsesc ' + lipsa.join(', ') + '.', 'warn');
        return;
      }
      window.print();
    } else if (key === 'anuleaza') {
      UI.confirma('Anulează cererea', 'Cererea ' + c.cod + ' va trece în starea „Anulată".',
        function () { schimbaStarea(c, 'Anulată', rr); }, 'Anulează cererea', 'danger');
    }
  }

  /* ------------------------------------------------ panoul de activitate */
  function panouActivitate(c) {
    var ico2 = { creare: '🗎', modificare: '✎', vizualizare: '👁' };
    if (!c.activitate.length) {
      return el('div.activitypanel', el('div.empty', 'Nicio activitate înregistrată pe cerere.'));
    }
    return el('div.activitypanel', c.activitate.slice().reverse().map(function (a) {
      return el('div.actitem', [
        el('div.actitem__head', [
          el('span.actitem__ico', ico2[a.tip] || '•'),
          el('b', a.user), el('span', ' ' + a.titlu)
        ]),
        el('div.actitem__time', UI.dataOra(a.data)),
        el('div.actitem__fields', (a.campuri || []).map(function (f) {
          return el('div.actfield', [
            el('div.actfield__k', f.den),
            el('div.actfield__v', [
              f.vechi ? el('span.pill.pill--vechi', f.vechi) : null,
              f.vechi ? el('span.actfield__arrow', '→') : null,
              el('span.pill.pill--nou', f.nou)
            ])
          ]);
        }))
      ]);
    }));
  }

  return { renderLista: renderLista, render: render, sectiune: sectiune, jurnal: jurnal,
           aratacererea: function () { stD.tab = 'cerere'; },
           arataAnchetele: function () { stD.tab = 'anchete'; } };
})();
