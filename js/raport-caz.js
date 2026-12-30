/* Raportul tipărit al cazului (Nivel 1) și al dosarului PIS: aceleași secțiuni, câmpuri și etichete,
   în aceeași ordine, ca pe platformă (case-management-print, case-pis-print).
   Raportul complet = etapele parcurse, una după alta, fiecare ca la tipărirea ei.
   Câmpurile necompletate au linii goale: asistentul social le completează cu pixul.
   Câmpurile ascunse de o condiție lipsesc.
   Excepție: tipărirea etapei Elaborare PIA e formularul „Plan individualizat de asistență (PIA)”. */

var RaportCaz = (function () {
  var el = UI.el;
  var LUNG = 3;   /* liniile goale ale unui câmp de text lung */

  function text(v) { return v === null || v === undefined ? '' : String(v).trim(); }
  function gol(v) { return Array.isArray(v) ? !v.length : text(v) === ''; }
  function data(v) { return v ? UI.dataRo(v) : ''; }
  function nume(p) { return (text((p || {}).nume) + ' ' + text((p || {}).prenume)).trim(); }
  function sex(s) { return s === 'F' ? 'Feminin' : s === 'M' ? 'Masculin' : ''; }
  function act(p) { return p.faraIdnp ? p.tempId : p.idnp; }

  /* ------------------------------------------------------------ piesele documentului */
  function linii(n) { return Array.from({ length: n || 1 }, function () { return el('div.raport__linie'); }); }
  /* { inceput } = o valoare începută, cu restul de completat pe același rând */
  function bucata(v) {
    if (v && v.inceput) return el('div.raport__inceput', [ el('span', v.inceput), el('div.raport__linie') ]);
    return gol(v) ? linii() : el('div', text(v));
  }
  /* [ [etichetă, valoare, LUNG], … ] pe două coloane; null = câmp ascuns de o condiție */
  function perechi(lista) {
    return el('div', lista.filter(Boolean).map(function (p) {
      var g = gol(p[1]);
      return el('div.raport__rand' + (!g ? '' : p[2] === LUNG ? '.raport__rand--lung' : '.raport__rand--gol'), [
        el('div.raport__k', p[0]), el('div.raport__v', g ? linii(p[2]) : [].concat(p[1]).map(bucata))
      ]);
    }));
  }
  /* randuri: [ { celule: [...], nota: [etichetă, valoare] } ]; nota ocupă tot rândul de sub celule */
  function tabel(cap, randuri) {
    function rand(celule, eticheta) {
      return el('tr' + (celule.some(gol) ? '.raport__rand--loc' : ''), celule.map(function (x) {
        return el('td', { colspan: eticheta && cap.length }, eticheta ? eticheta + ': ' + text(x) : text(x));
      }));
    }
    return el('table.raport__tabel', [ el('thead', el('tr', cap.map(function (x) { return el('th', x); }))) ].concat(randuri.map(function (r) {
      return el('tbody', [ rand(r.celule), r.nota ? rand([ r.nota[1] ], r.nota[0]) : null ]);
    })));
  }
  function sectiune(titlu, blocuri) { return el('section', [ el('h3', titlu) ].concat(blocuri)); }
  function element(titlu, stare, blocuri) {
    return el('div.raport__element', [ el('h4', [ text(titlu) || linii(), stare ? el('span', stare) : null ]) ].concat(blocuri || []));
  }

  /* ------------------------------------------------------------ tipărirea */
  function tipareste(titlu, antet, etape) {
    foaie([ el('h1', titlu) ].concat([ antet ].concat(etape).map(function (e) {
      return el('div', [ el('h2', e.den) ].concat(e.continut));
    })));
  }
  function foaie(continut) {
    curata();
    document.body.appendChild(el('div.raport', { id: 'raport-tiparit' }, continut));
    document.body.classList.add('is-raport');
    window.addEventListener('afterprint', curata, { once: true });
    /* Dialogul se deschide după ce fontul e gata, altfel ar lipsi de pe hârtie. */
    Promise.race([
      Promise.all([400, 600, 700].map(function (g) { return document.fonts.load(g + ' 12px Onest', 'aăș'); })
        .concat([].map.call(document.querySelectorAll('#raport-tiparit img'), function (i) { return i.decode(); }))).catch(function () {}),
      new Promise(function (r) { setTimeout(r, 1500); })
    ]).then(function () { window.print(); });
  }
  function curata() {
    var n = document.getElementById('raport-tiparit');
    if (n) n.remove();
    document.body.classList.remove('is-raport');
  }

  /* ------------------------------------------------------------ Nivel 1 */
  function persoana(b, numele) {
    return perechi([
      [ 'Nume, Prenume', numele ],
      [ 'IDNP/BP/EC', act(b) ],
      [ 'Data nașterii', data(b.dataNasterii) ],
      [ 'Sex', sex(b.sex) ],
      [ 'Telefon', b.telefon ],
      [ 'Telefonul persoanei de contact', b.telefonContact ],
      [ 'Email', b.email ],
      [ 'Cetățenie', b.cetatenie ],
      [ 'Stare civilă', b.stareCivila ],
      [ 'Statut ocupațional', DB.ocupatiiText(b.statutOcupational) ],
      [ 'Gradul de dizabilitate', b.gradDizabilitate ]
    ].concat(b.gradDizabilitate ? [
      [ 'Tipul dizabilității', b.tipDizabilitate ],
      [ 'Cauza dizabilității', b.cauzaDizabilitatii ],
      [ 'Data stabilirii gradului de dizabilitate', data(b.dizDataDeLa) ],
      [ 'Data expirării gradului de dizabilitate', data(b.dizDataPanaLa) ]
    ] : [], [
      [ 'Studii', b.nivelStudii ],
      [ 'Persoana readmisă', b.persoanaReadmisa === undefined ? '' : b.persoanaReadmisa ? 'Da' : 'Nu' ],
      [ 'Adresa', b.adresa ]
    ]));
  }

  function gospodarie(g) {
    return sectiune('Membrii gospodăriei', g ? [
      el('p', g.id + ' · ' + text(g.adresa)),
      tabel([ 'Nume, prenume', 'IDNP/BP/EC', 'Data nașterii', 'Sex', 'Statut ocupațional', 'În gospodărie din' ],
        (g.membri || []).map(function (m, i) {
          var p = Household.persoana(m) || {};
          return { celule: [ (i + 1) + '. ' + nume(p), act(p), data(p.dataNasterii), sex(p.sex),
                             DB.ocupatiiText(p.statutOcupational), data(m.dataIntrare) ] };
        }))
    ] : linii());
  }

  function rude(c, lista) {
    return sectiune('Rudele de gradul I ale beneficiarului', lista.length
      ? tabel([ 'Nume, prenume', 'IDNP', 'Rudenie față de beneficiar', 'Data nașterii', 'Sex', 'Etnia', 'Gradul de dizabilitate',
                'Statut ocupațional', 'Reședința' ],
          lista.map(function (m, i) {
            return { celule: [ (i + 1) + '. ' + nume(m), m.idnp, m.rudenie, data(m.dataNasterii), sex(m.sex), m.etnie,
                               m.gradDizabilitate, DB.ocupatiiText(m.statutOcupational), m.resedinta ],
                     nota: [ 'Comentariu narativ', m.comentariu ] };
          }))
      : el('p', (DB.beneficiar(c.idnp) || { faraIdnp: true }).faraIdnp
          ? 'Registrul nu a fost interogat: beneficiarul nu are IDNP.'
          : 'Registrul nu conține rude de gradul I ale beneficiarului.'));
  }

  function formulare(c) {
    var lista = FormularePas.raport(c, 'InitialEvaluation');
    return lista.length ? sectiune('Formulare', lista.map(function (f) {
      return el('div', [ el('h4', f.name) ].concat(f.sectiuni.map(function (s) {
        return el('div.raport__intrebari', [ el('h5', s.titlu), perechi(s.intrebari.map(function (q) {
          return [ q.text, q.valoare, q.lung ? LUNG : 1 ];
        })) ]);
      })));
    })) : null;
  }

  function perioada(m) {
    if (!m.deLa) return '';
    var sfarsit = m.nedeterminata ? 'pe durata vieții' : data(m.panaLa);
    return sfarsit ? data(m.deLa) + ' - ' + sfarsit : { inceput: data(m.deLa) + ' - ' };
  }
  function numeMasura(m) { return m.name || m.locationName || m.serviciu; }
  function prestator(m) {
    return m.type === 'Referire la servicii sociale' ? [ 'Prestator', m.locationName ] : null;
  }

  /* Măsurile unui risc confirmat, grupate pe tip, în ordinea platformei. */
  function masuriPeTip(r) {
    if (r.confirmed === false) return null;
    return perechi([ 'Referire la servicii sociale', 'Prestatii sociale', 'Referire la alte servicii',
      'Coordonare intre institutii si servicii', 'Consiliere' ].map(function (tip) {
      return [ tip, (r.interventionMeasures || []).filter(function (m) { return m.type === tip; }).map(function (m) {
        return m.name ? (m.name + ' ' + text(m.locationName)).trim() : numeMasura(m);
      }) ];
    }).filter(function (p) { return p[1].length; }));
  }

  /* ctx: { etapa, gospodarie, rude, monitorizareNoua } */
  var ETAPE = {
    Initiation: function (c) {
      var ini = c.initiere || {}, b = DB.beneficiar(c.idnp), pc = c.persoanaContact || {};
      return [
        sectiune('Detalii inițiere', perechi([
          [ 'Data inițierii cazului', data(c.dataCreare) ],
          [ 'Ora completării', ini.ora ],
          [ 'Tip inițiere caz', ini.tip ],
          [ 'Comentarii', ini.comentarii, LUNG ]
        ])),
        sectiune(b ? 'Detalii despre beneficiar' : 'Persoană (anonimă)', persoana(b || { idnp: c.idnp }, c.beneficiar)),
        sectiune('Persoana de contact în caz de urgență', perechi([
          [ 'Nume, Prenume', nume(pc) ], [ 'Telefon', pc.telefon ], [ 'Email', pc.email ]
        ]))
      ];
    },
    InitialEvaluation: function (c, ctx) {
      var ei = c.evalInit || {};
      return [
        perechi([
          [ 'Data completării', data(ei.data) ],
          [ 'Riscuri de vulnerabilitate', (ei.risks || []).join(', ') ],
          [ 'Comentarii', ei.comentarii, LUNG ],
          [ 'Opinia beneficiarului', (ei.opinie || {}).text, LUNG ]
        ]),
        rude(c, ctx.rude),
        gospodarie(ctx.gospodarie),
        formulare(c)
      ];
    },
    ComplexEvaluation: function (c) {
      var ec = c.evalComplexa || {};
      return [
        sectiune('Detaliile evaluării complexe', perechi([ [ 'Data completării', data(ec.data) ], [ 'Comentarii', ec.comentarii, LUNG ] ])),
        sectiune('Vulnerabilități', (ec.risks || []).map(function (r) {
          return element(r.den, r.confirmed === false ? 'Infirmat' : 'Confirmat', masuriPeTip(r));
        }))
      ];
    },
    PiaPreparation: function (c) {
      var pia = c.pia || {};
      return [
        sectiune('Detalii planului individualizat de asistență', perechi([
          [ 'Data completării', data(pia.data) ],
          c.interventieCriza ? [ 'Intervenție de criză', pia.masuriIntreprinse, LUNG ] : null
        ]))
      ].concat((pia.risks || []).map(function (r) {
        return sectiune(r.den, (r.interventionMeasures || []).map(function (m) {
          var infirmat = m.confirmed === false;
          return element(numeMasura(m), infirmat ? 'Infirmat' : null, perechi([ [ 'Tip măsură', m.type ], prestator(m) ].concat(infirmat ? [] : [
            [ 'Tip Management de caz', m.tipManagement ],
            [ 'Perioada', perioada(m) ],
            [ 'Comentarii', m.comentarii, LUNG ]
          ])));
        }));
      }));
    },
    PiaExecution: function (c, ctx) {
      var mon = c.monitorizare || {}, versiuni = mon.versiuni || [], v = versiuni[versiuni.length - 1];
      if (ctx.monitorizareNoua) v = Object.assign({ versiune: versiuni.length }, mon.nou);
      return [
        sectiune('Detalii Monitorizare și Revizuire', v ? perechi([
          [ 'Versiunea', v.versiune ], [ 'Data completării', data(v.data) ], [ 'Canal de monitorizare', v.canal ]
        ]) : el('p', 'Nu s-a efectuat nicio monitorizare și revizuire'))
      ].concat((mon.risks || []).map(function (r) {
        return sectiune(r.den, (r.interventionMeasures || []).map(function (m) {
          return element(numeMasura(m), m.statut, perechi([
            [ 'Tip măsură', m.type ],
            m.confirmed === false ? null : prestator(m),
            [ 'Tip Management de caz', m.tipManagement || 'Familial' ],
            [ 'Perioada', perioada(m) ],
            [ 'Comentarii', m.comentarii, LUNG ]
          ]));
        }));
      }), gospodarie(ctx.gospodarie));
    },
    Execution: function (c) {
      var inch = c.inchidere || c._inchidereNoua || {};
      return [ perechi([ [ 'Data închiderii', data(inch.data) ], [ 'Motivul închiderii', inch.motiv ], [ 'Concluzii', inch.concluzii, LUNG ] ]) ];
    }
  };

  /* Etapa cerută sau, la raportul complet, etapele parcurse fără cea exclusă: ca pe platformă,
     închiderea cazului (Nivel 1) și referirea (PIS) se tipăresc doar separat. */
  function alese(etape, curenta, ceruta, exclusa) {
    return etape.filter(function (e, i) { return ceruta ? e.key === ceruta : i <= curenta && e.key !== exclusa; });
  }

  /* ------------------------------------------------------------ formularul PIA
     Căsuțe cu eticheta deasupra, bife și locuri de semnat. Ce nu există în etapă rămâne gol, de completat cu pixul. */
  var VULNERABILITATI = [
    [ 'Venituri mici', 'Venituri Mici' ], [ 'Dizabilitate și/sau etate', 'Dizabilitate și etate' ], [ 'Copil cu dizabilități' ],
    [ 'Copil în situație defavorizată' ], [ 'Violență în familie' ], [ 'Victima infracțiunilor' ], [ 'Refugiat' ]
  ];
  var TIPURI = [
    [ 'Referire la servicii sociale' ], [ 'Prestații sociale', 'Prestatii sociale' ], [ 'Consiliere' ],
    [ 'Coordonare între instituții și servicii', 'Coordonare intre institutii si servicii' ], [ 'Referire la alte servicii' ]
  ];
  /* lat = câte coloane din 12 ocupă; lung = loc pentru câteva rânduri */
  function camp(lat, eticheta, valoare, lung) {
    return el('div.pia__camp' + (lung ? '.pia__camp--lung' : ''), { style: 'grid-column: span ' + lat }, [
      el('div.pia__k', eticheta), el('div.pia__v', text(valoare))
    ]);
  }
  function bifa(eticheta, da) {
    return el('span.pia__bifa' + (da ? '.is-da' : ''), [ el('i', da ? '×' : ''), el('span', eticheta) ]);
  }
  /* optiuni: [ [eticheta, valoarea din platformă], … ]; o valoare din afara listei apare la sfârșit, bifată */
  function bife(optiuni, valoare) {
    var lista = optiuni.map(function (o) { return [ o[0], !gol(valoare) && (o[1] || o[0]) === valoare ]; });
    if (!gol(valoare) && !lista.some(function (o) { return o[1]; })) lista.push([ valoare, true ]);
    return lista.map(function (o) { return bifa(o[0], o[1]); });
  }
  function rand(eticheta, continut) {
    return el('div.pia__rand', [ eticheta ? el('b', eticheta) : null ].concat(continut));
  }
  function grila(campuri) { return el('div.pia__grila', campuri); }
  function caseta(titlu, continut) { return el('section.pia__caseta', [ el('h2', titlu) ].concat(continut)); }
  function goale(lista, n) { return lista.concat(Array.from({ length: Math.max(0, n - lista.length) }, function () { return {}; })); }

  /* subsolul fiecărei pagini a formularului */
  function subsol(titlu, c) {
    return el('style', '@page { margin-bottom: 18mm; @bottom-left { content: ' + JSON.stringify(titlu + '   Caz ID ' + c.id) +
      '; font: 7.5pt Onest, sans-serif; color: #555; } @bottom-right { content: "Pagina " counter(page) " din " counter(pages); font: 7.5pt Onest, sans-serif; color: #555; } }');
  }

  function piaBeneficiar(c, g, nota, copil) {
    var b = DB.beneficiar(c.idnp) || {}, pc = c.persoanaContact || {};
    var membri = ((g || {}).membri || []).map(function (m) { return nume(Household.persoana(m) || {}); });
    return caseta('Detalii despre beneficiar', [
      el('h3', [ 'Cartela beneficiarului', nota ? el('span.pia__nota', nota) : null ]),
      grila([
        camp(6, (copil ? 'Copilul' : 'Beneficiarul') + ': nume, prenume', c.beneficiar), camp(3, 'Data nașterii', data(b.dataNasterii)), camp(3, 'Sex', sex(b.sex)),
        camp(6, 'IDNP sau alt identificator', act(b)), camp(3, 'Cetățenie', b.cetatenie), camp(3, 'Starea civilă', b.stareCivila)
      ]),
      rand('', [ bifa('Nu are IDNP', b.faraIdnp), bifa('Persoană readmisă', b.persoanaReadmisa) ]),
      grila([
        camp(6, 'Adresa: Raion/Municipiu', b.raion), camp(6, 'Localitatea', b.localitate),
        camp(6, 'Strada', b.strada), camp(2, 'nr.', b.nrCasa), camp(2, 'Bloc', b.bloc), camp(2, 'Ap.', b.apartament),
        camp(4, 'Telefon de contact al beneficiarului', b.telefon), camp(4, 'Telefonul persoanei de contact', b.telefonContact), camp(4, 'Email', b.email),
        camp(8, 'Statutul ocupațional', DB.ocupatiiText(b.statutOcupational)), camp(4, 'Studii', b.nivelStudii)
      ]),
      rand('Gradul de dizabilitate:', bife([ [ 'Sever' ], [ 'Accentuat' ], [ 'Mediu' ], [ 'Nu are' ] ], b.gradDizabilitate)),
      grila([
        camp(3, 'Numărul certificatului', b.nrCertificatDiz), camp(3, 'Cauza dizabilității', b.cauzaDizabilitatii),
        camp(3, 'Data stabilirii gradului', data(b.dizDataDeLa)), camp(3, 'Data expirării gradului', data(b.dizDataPanaLa)),
        camp(3, 'Gospodăria: cod', (g || {}).id), camp(7, 'Adresa gospodăriei', (g || {}).adresa), camp(2, 'Număr de membri', membri.length || ''),
        camp(12, 'Membri', membri.join(', '))
      ]),
      el('div.pia__doua', [
        el('div', [ el('h3', 'Reprezentant legal (dacă este aplicabil)'),
          grila([ camp(7, 'Nume, prenume'), camp(5, 'IDNP/BP/EC') ]), rand('', bifa('Persoană readmisă')) ]),
        el('div', [ el('h3', 'Contact de urgență (dacă este aplicabil)'),
          grila([ camp(7, 'Nume, prenume', nume(pc)), camp(5, 'Telefon', pc.telefon) ]), rand('', bifa('Persoană readmisă')) ])
      ])
    ]);
  }

  function piaMasura(m, nr) {
    var infirmat = m.confirmed === false;
    return el('div.pia__masura', [
      el('div.pia__cap', [
        el('b', 'Măsura ' + nr + ':'), el('span.pia__nume', text(numeMasura(m))), infirmat ? el('b', 'Infirmat') : null,
        el('b', 'Obiectivul:'), bifa('O1'), bifa('O2'), bifa('O3')
      ]),
      rand('Tip măsură:', bife(TIPURI, m.type)),
      rand('Tip Management de caz:', bife([ [ 'Personal' ], [ 'Familial' ] ], infirmat ? '' : m.tipManagement)),
      grila([
        camp(6, 'Prestator', m.type === 'Referire la servicii sociale' ? m.locationName : ''),
        camp(6, 'Responsabil de activitatea PIA', infirmat || !m.type ? '' : m.responsabilManager === false ? m.responsabil : 'Manager de caz'),
        camp(4, 'Perioada de la', infirmat ? '' : data(m.deLa)), camp(4, 'Perioada până la', infirmat || m.nedeterminata ? '' : data(m.panaLa)),
        el('div.pia__langa', { style: 'grid-column: span 4' }, bifa('Pe durata vieții', !infirmat && m.nedeterminata)),
        camp(12, 'Comentarii', infirmat ? '' : m.comentarii, true)
      ])
    ]);
  }

  function piaFormular(c, ctx) {
    var pia = c.pia || {};
    return [
      subsol('Plan individualizat de asistență (PIA)', c),
      el('div.pia__antet', [ el('div', [ 'Caz ID ', el('b', c.id), el('span.pia__etapa', 'Elaborare PIA') ]), el('h1', 'Plan individualizat de asistență (PIA)') ]),
      piaBeneficiar(c, ctx.gospodarie),
      caseta('Detalii planului individualizat de asistență', grila([
        camp(6, 'Data completării', data(pia.data)), camp(6, 'Data următoarei monitorizări'),
        c.interventieCriza ? camp(12, 'Intervenție de criză', pia.masuriIntreprinse, true) : null
      ]))
    ].concat(goale(pia.risks || [], 1).map(function (r, i) {
      var masuri = r.interventionMeasures || [];
      return caseta('Vulnerabilitatea ' + (i + 1), [
        rand('', bife(VULNERABILITATI, r.den)),
        el('h3', 'Obiective'),
        el('div.pia__obiective', [ 'O1', 'O2', 'O3' ].map(function (o) { return el('div', [ el('b', o), el('div.pia__v') ]); }))
      ].concat((masuri.length ? masuri : goale([], 3)).map(function (m, k) { return piaMasura(m, (i + 1) + '.' + (k + 1)); })));
    }), [
      caseta('Monitorizarea și revizuirea', [
        grila([ camp(6, 'Frecvența monitorizării (pct. 140, 147, 153 și 158)'), camp(3, 'Data următoarei monitorizări'), camp(3, 'Data revizuirii planificate (pct. 160.1)') ]),
        rand('Modalitatea:', [ 'Vizită la domiciliu', 'Întâlnire la sediu', 'Telefonic sau online', 'Informații de la prestatorii de servicii' ].map(function (x) { return bifa(x); })),
        grila([ camp(12, 'Rezultatul final urmărit, care permite evaluarea finală și, după caz, închiderea cazului', '', true) ])
      ]),
      caseta('Echipa multidisciplinară (după caz)', el('table.raport__tabel', [
        el('thead', el('tr', [ 'Nr.', 'Nume, prenume', 'Funcția', 'Instituția', 'Date de contact (după caz)', 'Semnătura' ].map(function (x) { return el('th', x); }))),
        el('tbody', [ '1.', '2.', '3.' ].map(function (nr) {
          return el('tr.raport__rand--loc', [ nr, '', '', '', '', '' ].map(function (x) { return el('td', x); }));
        }))
      ])),
      caseta('Concluzia managerului de caz', [
        el('h3', 'Implementarea PIA'),
        el('div.pia__lista', [ 'Prin măsuri realizate la nivel comunitar (Nivelul I)', 'Cu referire în servicii sociale (Nivelul II) (pct. 8.2 și 134)', 'Cu coordonare interinstituțională prin EMD' ].map(function (x) { return bifa(x); })),
        grila([ camp(12, 'Argumentarea (prioritățile, durata estimată, riscurile pentru implementare și modul în care s-a ținut cont de opinia beneficiarului)', '', true) ])
      ]),
      caseta('Opinia beneficiarului și semnături', [
        grila([ camp(12, 'Opinia beneficiarului/reprezentantului legal (pentru copil – și opinia copilului, în funcție de vârstă și maturitate – Legea nr. 370/2023)', '', true) ]),
        el('div.pia__doua', [
          el('div', [ el('h3', 'Beneficiarul/reprezentantul legal') ].concat(el('div.pia__lista', [
            'A luat cunoștință de PIA și este de acord cu el', 'A luat cunoștință de PIA, cu observații (consemnate mai sus – pct. 124)',
            'Refuză anumite măsuri (consemnate mai sus) (refuzul nu limitează accesul la celelalte măsuri – pct. 119.2 și 126)',
            'Refuză sau nu poate semna (pct. 14.8 și 125)', 'Confirm că am participat la elaborarea PIA și cunosc conținutul lui'
          ].map(function (x) { return bifa(x); })))),
          el('div', [ el('h3', 'Copia PIA') ].concat(el('div.pia__lista', [
            'A fost înmânată beneficiarului', 'Nu se înmânează din motive de siguranță; informațiile se păstrează în dosar și în eSocial (pct. 123)',
            'A fost transmisă printr-o modalitate electronică sigură, convenită cu beneficiarul', 'Beneficiarul a refuzat primirea copiei'
          ].map(function (x) { return bifa(x); }))))
        ]),
        el('div.pia__semnaturi', grila([
          camp(6, 'Beneficiarul/reprezentantul legal/persoana împuternicită'), camp(6, 'Semnătura'),
          camp(6, 'Managerul de caz', (DB.user(c.manager) || {}).nume), camp(3, 'Semnătura'), camp(3, 'Data')
        ]))
      ])
    ]);
  }

  /* ------------------------------------------------------------ formularele nr. 6–10 și 12, Evaluare complexă
     Întrebările și opțiunile vin din șablonul formularului (DB.formulareOrdin); aici stă doar ce e numai pe hârtie. */
  var EC = {
    'ec-de': { nr: 6, den: 'Dizabilitate și/sau etate', reguli: '14.' },
    'ec-cd': { nr: 7, den: 'Copil cu dizabilități', copil: true, reguli: '14. Capacitățile se evaluează în raport cu vârsta și dezvoltarea copilului.' },
    'ec-csd': { nr: 8, den: 'Copil în situație defavorizată', titlu: 'copilului în situație defavorizată', copil: true, reguli: '14.',
      nota: 'Notă: Indicatorii bifați în domeniile de bunăstare au scopul de a constata dificultățile potențiale cu care se confruntă copilul și de a fundamenta măsurile din PIA și referirea către servicii. Aceștia nu substituie evaluarea aprofundată a situației copilului și a familiei, care se realizează în cadrul serviciului social către care este referit cazul, conform instrumentelor de lucru ale acestuia, inclusiv celor aprobate prin Ordinul ministrului muncii și protecției sociale nr. 34/2026 pentru Serviciul social de sprijin pentru familiile cu copii. Formularele nr. 3 și 8 se transmit serviciului odată cu referirea, în condițiile pct. 182.3 și 187.' },
    'ec-vm': { nr: 9, den: 'Venituri mici', reguli: '14.', etichete: { 'Numărul membrilor familiei': 'Numărul membrilor familiei (componența – conform Formularului nr. 3)' } },
    'ec-vf': { nr: 10, den: 'Violență în familie', reguli: '14, 86.1 și 87.1.', cartela: 'Adresa locului sigur nu se consemnează', emd: 'Echipa multidisciplinară teritorială (după caz)' },
    'ec-ref': { nr: 12, den: 'Refugiat', reguli: '14 și 86.3.' }
  };
  function mic(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  /* loc de scris în rând; mai lung pentru un text decât pentru un număr */
  function loc(v, lung) { return el('span.ec__loc' + (lung ? '.ec__loc--lung' : ''), text(v)); }
  function esteDa(q) { return q.options.map(function (o) { return o.text; }).join('|') === 'Da|Nu|Nu este aplicabil'; }
  function esteAlegere(q) { return q.options.length > 0; }

  /* Formularele riscurilor din etapă, în ordinea lor; un formular comun la două riscuri apare o dată. */
  function ecFormulare(c) {
    var lista = [];
    ((c.evalComplexa || {}).risks || []).forEach(function (r) {
      var t = (DB.formulareOrdin || []).filter(function (x) {
        return EC[x.id] && x.display.rule.any.indexOf(r.den) !== -1;
      })[0];
      if (!t) return;
      var F = lista.filter(function (x) { return x.t === t; })[0];
      if (F) { F.riscuri.push(r); return; }
      var R = ((c.formulare || {})[t.id] || {}).raspunsuri || {};
      lista.push({ t: t, m: EC[t.id], riscuri: [ r ],
        /* răspunsul unei întrebări care nu se mai vede pe ecran nu se tipărește */
        val: function (q) { return q && FormularePas.vizibila(t, q, R) ? R[q.id] : undefined; } });
    });
    return lista;
  }
  function ecTitlu(F) { return 'Evaluare complexă a vulnerabilității ' + (F.m.titlu || F.m.den); }

  /* Întrebările care depind de un răspuns (sau de orice răspuns) al întrebării q. */
  function ecSub(F, q, raspuns) {
    return F.t.sections.reduce(function (a, s) { return a.concat(s.questions); }, []).filter(function (x) {
      return x.dependsOn === q.id && (!raspuns || x.dependsValue === raspuns);
    });
  }

  /* Măsurile alese în etapă pentru riscurile formularului. Modelul are pentru ele rândul „Alte măsuri”. */
  function ecMasuri(F) {
    return F.riscuri.filter(function (r) { return r.confirmed !== false; }).reduce(function (a, r) {
      return a.concat((r.interventionMeasures || []).map(function (m) { return [ m.type, text(numeMasura(m)) ].filter(Boolean).join(' – '); }));
    }, []);
  }

  /* Textul unei opțiuni, cu locurile de completat din ea. */
  function ecOptiune(F, q, o) {
    if (o.text === 'Alte măsuri') return [ 'Alte măsuri: ', loc([ text(F.val(ecSub(F, q, o.text)[0])) ].concat(ecMasuri(F)).filter(Boolean).join('; '), true) ];
    var sub = ecSub(F, q, o.text).filter(function (x) { return !esteAlegere(x); });
    if (!sub.length) return o.text;
    var ultima = sub[sub.length - 1], v = loc(F.val(ultima), ultima.type === 'Text deschis');
    if (/altele\)$/.test(o.text)) return [ o.text.slice(0, -1) + ': ', v, ')' ];
    if (sub[0].text === 'Numărul copiilor minori') return [ o.text + ' (număr: ', v, ')' ];
    return [ o.text ].concat(sub.length > 1 ? [ ' (denumirea: ', loc(F.val(sub[0]), true), ')' ] : [], ': ', v);
  }
  function ecBife(F, q, clasa) {
    var v = [].concat(F.val(q) || []);
    return el('div.' + clasa, q.options.map(function (o) {
      return bifa(esteDa(q) ? o.text : ecOptiune(F, q, o), v.indexOf(o.text) !== -1 || (o.text === 'Alte măsuri' && ecMasuri(F).length > 0));
    }));
  }

  /* O întrebare cu ce ține de ea: numărul cerut în text și opțiunile de sub „Da” / „Nu”. */
  function ecIntrebare(F, q) {
    if (!esteDa(q)) {
      return el('div.ec__q', [ el('div', q.text), ecBife(F, q, 'pia__rand') ]);
    }
    var sub = ecSub(F, q).filter(function (x) { return !esteAlegere(x) || !esteDa(x); });
    var numar = sub.filter(function (x) { return !esteAlegere(x); })[0], liste = sub.filter(esteAlegere);
    var titlu = numar ? [ q.text.replace(/\?$/, '') + ' (' + mic(numar.text) + ': ', loc(F.val(numar), numar.type === 'Text deschis'), ')?' ] : [ q.text ];
    if (q.conditional) titlu.push(' (se completează dacă răspunsul la întrebarea anterioară este „' + q.dependsValue.toUpperCase() + '”)');
    if (q.tooltip) titlu.push(' (' + mic(q.tooltip) + ')');
    if (liste.length && !/^Există /.test(q.text)) titlu.push(' Dacă ' + liste[0].dependsValue.toUpperCase() + ', ' + mic(liste[0].text) + ':');
    return el('div.ec__q', [
      el('div.ec__da', [ el('div', titlu), ecBife(F, q, 'ec__raspuns') ])
    ].concat(liste.map(function (x) { return ecBife(F, x, 'pia__rand'); })));
  }

  var EC_BIFE = { 'Necesități': 1, 'Se bifează': 1, 'Se propune': 1 };
  var EC_TITLURI = {
    'Necesități identificate': 'Necesități identificate (se bifează necesitățile identificate)',
    'Măsuri de asistență recomandate': 'Măsuri de asistență recomandate (se bifează măsurile recomandate)',
    'Măsuri recomandate': 'Măsuri recomandate (se bifează măsurile recomandate)'
  };
  function ecIntrebari(F, lista) {
    var randuri = [], campuri = [];
    function inchide() {
      if (campuri.length) randuri.push(grila(campuri.map(function (q) {
        return camp(12 / campuri.length, (F.m.etichete || {})[q.text] || q.text, F.val(q));
      })));
      campuri = [];
    }
    lista.forEach(function (q) {
      /* ce depinde de o altă întrebare se tipărește la ea; „Da / Nu” condiționat are rândul lui */
      if (q.conditional && !esteDa(q)) return;
      if (!esteAlegere(q)) { campuri.push(q); return; }
      inchide();
      randuri.push(EC_BIFE[q.text] ? ecBife(F, q, 'ec__doua') : ecIntrebare(F, q));
    });
    inchide();
    return randuri;
  }

  function ecSectiune(F, s) {
    var cont = ecIntrebari(F, s.questions);
    if (s.part) {
      var i = s.questions.map(function (q) { return q.text; }).indexOf('Necesități');
      if (i !== -1) cont = ecIntrebari(F, s.questions.slice(0, i)).concat(el('h3', 'Necesități:'), ecIntrebari(F, s.questions.slice(i)));
    }
    return caseta(EC_TITLURI[s.title] || s.title, cont);
  }

  function ecAlteVulnerabilitati(F, s) {
    var v = F.val(s.questions[0]), alese = F.val(s.questions[1]) || [];
    return caseta('Alte vulnerabilități identificate (pct. 69 și 92)', rand('', [ bifa('Nu', v === 'Nu'), bifa('Da:', v === 'Da') ].concat(
      s.questions[1].options.map(function (o) {
        return bifa(o.text + (o.text === 'Copil în situație de risc' ? ' (se sesizează autoritatea tutelară locală)' : ''), alese.indexOf(o.text) !== -1);
      }))));
  }

  /* Blocul unui formular: de la prima secțiune proprie până la „Alte vulnerabilități identificate”. */
  function ecBloc(F, titlu) {
    var sectiuni = F.t.sections.slice(0, -2).filter(function (s) { return s.title !== 'Detalii evaluare complexă'; });
    var bloc = [ titlu ? el('div.ec__titlu', [ el('span', 'Formular nr. ' + F.m.nr), el('h2', ecTitlu(F)) ]) : null ];
    sectiuni.forEach(function (s, i) {
      if (s.part && !(sectiuni[i - 1] || {}).part) {
        bloc.push(el('div.ec__parte', [ el('h2', s.part), el('span', 'Se completează potrivit regulilor de la pct. ' + F.m.reguli) ]));
      }
      if (F.m.nota && /^Măsuri/.test(s.title)) bloc.push(el('p.ec__nota', F.m.nota));
      bloc.push(ecSectiune(F, s));
    });
    bloc.push(ecAlteVulnerabilitati(F, F.t.sections[F.t.sections.length - 2]));
    return el('div.ec__bloc', bloc);
  }

  /* „Infirmat” pe risc = nu se confirmă. „Confirmat” e valoarea implicită a platformei, deci se bifează
     doar dacă etapa e completată (are dată) sau dacă formularul o spune. */
  function ecConfirmat(F, r, ev, conf) {
    var v = F.val(conf);
    if (r.confirmed === false || v === 'Infirmat') return false;
    return v === 'Confirmat' || !!ev.data ? true : null;
  }
  function ecStare(v) { return el('span.ec__stare', [ bifa('Se confirmă', v === true), bifa('Nu se confirmă', v === false) ]); }

  function ecConcluzii(forme, ev) {
    var randuri = [], sinteza = [ text(ev.comentarii) ], opinii = {}, dupaOpinie = [];
    forme.forEach(function (F) {
      var q = F.t.sections[F.t.sections.length - 1].questions, n = q.length;
      F.riscuri.forEach(function (r) {
        var den = F.riscuri.length > 1 || r.den === 'Copil în situație de risc' ? r.den : F.m.den;
        randuri.push(rand('Vulnerabilitatea „' + den + '”:', ecStare(ecConfirmat(F, r, ev, q[0]))));
      });
      q.slice(1, n - 2).filter(function (x) { return !x.conditional || x.dependsOn === q[0].id; }).forEach(function (x) {
        if (F.t.id === 'ec-vf') {
          var v = F.val(x);
          randuri.push(rand(x.text + ':', ecStare(v ? v === 'Confirmat' : null)));
        } else if (F.t.id === 'ec-csd') {
          randuri.push(el('div.ec__q', [ el('div', 'Dacă se confirmă, se bifează circumstanțele constatate (pct. 86.2)'), ecBife(F, x, 'pia__rand') ]));
        } else {
          dupaOpinie.push(rand('', bifa(x.options[0].text + '. Refuzul nu este, prin sine, temei pentru încetarea managementului de caz și nu limitează accesul la alte măsuri de asistență socială (pct. 119.2).',
            (F.val(x) || []).length > 0)));
        }
      });
      sinteza.push(text(F.val(q[n - 2])));
      var eticheta = F.m.copil
        ? 'Opinia copilului și a părintelui/reprezentantului legal privind constatările evaluării și măsurile propuse (opinia copilului se solicită și se ia în considerare în funcție de vârstă și maturitate – Legea nr. 370/2023)'
        : 'Opinia beneficiarului și, după caz, a reprezentantului legal/persoanei împuternicite/îngrijitorului privind constatările evaluării și măsurile propuse';
      (opinii[eticheta] = opinii[eticheta] || []).push(text(F.val(q[n - 1])));
    });
    function lung(eticheta, valori) { return grila([ camp(12, eticheta, valori.filter(Boolean).join('\n'), true) ]); }
    return caseta('Concluziile evaluării complexe', randuri.concat(
      lung('Sinteza evaluării (necesitățile identificate și prioritare, factorii de risc și de protecție, resursele disponibile)', sinteza),
      lung('Recomandările membrilor EMD (după caz)', []),
      Object.keys(opinii).map(function (k) { return lung(k, opinii[k]); }), dupaOpinie,
      el('h3', 'Concluzia managerului de caz'),
      el('div.ec__doua', [ 'Elaborarea Planului individualizat de asistență (PIA);', 'Revizuirea PIA existent;', 'Continuarea măsurilor urgente de protecție și suport;',
        'Referirea către autoritățile, instituțiile sau serviciile competente;',
        'Începerea procedurii de închidere a cazului, dacă vulnerabilitatea nu se confirmă și nu există alta (pct. 103).' ].map(function (x) { return bifa(x); })),
      lung('Argumentarea (inclusiv modul în care s-a ținut cont de opinia exprimată)', [])
    ));
  }

  /* Semnătura dată pe ecran; confirmarea electronică a managerului ține loc de semnătură. */
  function ecSemnatura(ev, cheie) {
    return ((ev.semnare || {}).semnaturi || []).filter(function (x) { return x.cheie === cheie; })[0] || {};
  }
  function ecImagine(x) { return x.semnatura ? el('img', { src: x.semnatura, alt: '' }) : x.confirmare ? 'Confirmat electronic' : ''; }
  function campSemnatura(lat, x) {
    return el('div.pia__camp', { style: 'grid-column: span ' + lat }, [ el('div.pia__k', 'Semnătura'), el('div.pia__v', ecImagine(x)) ]);
  }

  function ecFormular(c, ctx, forme) {
    var ev = c.evalComplexa, unul = forme.length === 1;
    var emd = (ev.emd || []).filter(function (m) { return m && typeof m === 'object'; });
    var fara = (ev.risks || []).filter(function (r) { return !forme.some(function (F) { return F.riscuri.indexOf(r) !== -1; }); });
    var din = function (k) { return forme.map(function (F) { return F.m[k]; }).filter(Boolean)[0]; };
    var copii = [];
    forme.forEach(function (F) {
      F.t.sections.filter(function (s) { return s.title === 'Detalii evaluare complexă'; }).forEach(function (s) {
        s.questions.forEach(function (q) { copii.push(camp(4, q.text, F.val(q))); });
      });
    });
    var manager = ecSemnatura(ev, 'manager'), beneficiar = ecSemnatura(ev, 'beneficiar');
    var semneaza = [ 'Beneficiarul/reprezentantul legal', 'Părintele/reprezentantul legal' ].filter(function (x, i) {
      return forme.some(function (F) { return !!F.m.copil === !!i; });
    });
    return [
      subsol(unul ? 'Formular nr. ' + forme[0].m.nr + ' · Evaluare complexă – ' + forme[0].m.den + ' ·'
        : 'Formularele nr. ' + forme.map(function (F) { return F.m.nr; }).join(', ') + ' · Evaluare complexă ·', c),
      el('div.pia__antet.ec__antet', el('div', [ 'Caz ID ', el('b', c.id), el('span.pia__etapa', 'Evaluare complexă') ]))
    ].concat(forme.map(function (F) {
      return el('div.ec__titlu', [ el('span', 'Formular nr. ' + F.m.nr), el('h1', ecTitlu(F)) ]);
    }), [
      piaBeneficiar(c, ctx.gospodarie, din('cartela'), forme.every(function (F) { return F.m.copil; })),
      caseta('Detalii evaluare complexă', grila([
        camp(copii.length ? 4 : 6, 'Data evaluării complexe', data(ev.data)), camp(copii.length ? 4 : 6, 'Nr. documentului (generat de eSocial)')
      ].concat(copii)))
    ], forme.map(function (F) { return ecBloc(F, !unul); }), [
      fara.length ? sectiune('Vulnerabilități', fara.map(function (r) {
        return element(r.den, r.confirmed === false ? 'Infirmat' : 'Confirmat', masuriPeTip(r));
      })) : null,
      caseta(din('emd') || 'Echipa multidisciplinară (după caz)', el('table.raport__tabel', [
        el('thead', el('tr', [ 'Nr.', 'Nume, prenume', 'Funcția', 'Instituția', 'Date de contact (după caz)', 'Semnătura' ].map(function (x) { return el('th', x); }))),
        el('tbody', goale(emd, 3).map(function (m, i) {
          return el('tr.raport__rand--loc', [ (i + 1) + '.', nume(m), text(m.functia), '', [ m.telefon, m.email ].filter(Boolean).join(', '),
            ecImagine(m.id ? ecSemnatura(ev, 'emd:' + m.id) : {}) ].map(function (x) { return el('td', x); }));
        }))
      ])),
      /* semnăturile stau pe aceeași pagină cu concluziile */
      el('div.ec__final', [ ecConcluzii(forme, ev), caseta('Semnături', el('div.pia__semnaturi', [
        grila([ camp(5, 'Managerul de caz', manager.nume || (DB.user(c.manager) || {}).nume), campSemnatura(4, manager), camp(3, 'Data', data(text(manager.data).slice(0, 10))) ])
      ].concat(semneaza.map(function (x) {
        return grila([ camp(5, x, beneficiar.nume), campSemnatura(7, beneficiar) ]);
      }), grila([ camp(12, 'Refuzul sau imposibilitatea semnării, motivul') ])))) ])
    ]);
  }

  function caz(c, ctx) {
    var forme = ctx.etapa === 'ComplexEvaluation' ? ecFormulare(c) : [];
    if (forme.length) return foaie(ecFormular(c, ctx, forme));
    if (ctx.etapa === 'PiaPreparation') return foaie(piaFormular(c, ctx));
    var b = DB.beneficiar(c.idnp) || { idnp: c.idnp };
    var curenta = DB.etapeCaz.map(function (e) { return e.key; }).indexOf(DB.etapaKey(c));
    tipareste('Raport de caz', { den: 'Antetul Cazului', continut: perechi([
      [ 'Caz ID', c.id ],
      [ 'Creat', data(c.dataCreare) ],
      [ 'Manager de Caz', (DB.user(c.manager) || {}).nume ],
      [ 'Persoană', c.beneficiar ],
      [ 'IDNP/BP/EC', act(b) ]
    ]) }, alese(DB.etapeCaz, curenta, ctx.etapa, 'Execution').map(function (e) {
      return { den: e.den, continut: ETAPE[e.key](c, ctx) };
    }));
  }

  /* ------------------------------------------------------------ dosarul PIS */
  function criza(e) { return e.criza ? [ 'Intervenție de urgență', e.masuri, LUNG ] : null; }
  function confirmat(x) { return x.confirmed !== false; }
  var ETAPE_PIS = {
    Referral: function (p) {
      var r = p.referire;
      return [
        perechi([
          [ 'Pasul referirii', (DB.pasReferire(r.pas) || {}).den ],
          [ 'Data completării', data(r.data) ],
          [ 'Statut verificare dosar', r.examinare ],
          [ 'Statut recomandat', r.recomandare ],
          (DB.serviciu(p.serviciu) || {}).contraPlata ? [ 'Tipul de plată', r.tipPlata ] : null,
          [ 'Detalii', r.comentariu, LUNG ]
        ]),
        sectiune('Istoric referire', r.istoric.length ? perechi(r.istoric.map(function (h) { return [ data(h.data), h.text ]; })) : linii())
      ];
    },
    ServiceEvaluation: function (p) {
      var e = p.evaluare;
      return [ perechi([
        [ 'Data completării', data(e.data) ],
        [ 'Detalii', e.comentariu, LUNG ],
        [ 'Necesități', (e.necesitati || []).join(', ') ],
        criza(e)
      ]) ];
    },
    PiasPreparation: function (p) {
      return [ perechi([ [ 'Data completării', data(p.elaborare.data) ], criza(p.elaborare) ]) ].concat(p.requirements.map(function (r) {
        return sectiune(r.den, r.confirmed === false ? el('p', 'Infirmat') : (r.activitati || []).map(function (a) {
          return a.confirmed === false ? element(a.name, 'Infirmat') : element(a.name, null, perechi([
            [ 'Data începerii', data(a.startDate) ],
            [ 'Data finalizării', data(a.endDate) ],
            [ 'Frecvența', a.frequencyCount ],
            [ 'Periodicitatea', a.frequencyPeriod ],
            [ 'Nume prenume executor', a.responsiblePerson ],
            [ 'Funcția', a.job ],
            [ 'Comentariu', a.comentariu, LUNG ]
          ]));
        }));
      }));
    },
    PiasExecution: function (p) {
      var v = p.revizuiri[p.revizuiri.length - 1];
      return [
        sectiune('Detalii Monitorizare și Revizuire', v
          ? perechi([ [ 'Versiune', v.versiune ], [ 'Data completării', data(v.data) ], [ 'Canal de comunicare', v.canal ] ])
          : el('p', 'Fără revizuire')),
        p.monitorizare.criza ? perechi([ criza(p.monitorizare) ]) : null
      ].concat(p.requirements.filter(confirmat).map(function (r) {
        return sectiune(r.den, (r.activitati || []).filter(confirmat).map(function (a) {
          return element(a.name, null, perechi([
            [ 'Status', a.status ],
            [ 'Perioada de la', data(a.startDate) ],
            [ 'Perioada până la', data(a.endDate) ],
            [ 'Frecvența', a.frequencyCount ],
            [ 'Periodicitatea', a.frequencyPeriod ],
            [ 'Persoana responsabilă', a.responsiblePerson ],
            [ 'Comentarii', a.comentariuRevizie, LUNG ]
          ]));
        }));
      }));
    },
    Execution: function (p) {
      var i = p.inchidere || {};
      return [ perechi([ [ 'Data execuției', data(i.data) ], [ 'Motivul execuției', i.motiv ], [ 'Detalii', i.concluzii, LUNG ] ]) ];
    }
  };

  function pis(p, etapa) {
    var b = DB.beneficiar(p.idnp) || {}, idnp = DB.idnpMascat(p.idnp), curenta = DB.etapaPisIndex(p.etapa);
    tipareste('Raport dosar PIS', { den: 'Informație generală', continut: [
      perechi([ [ 'ID caz', p.id ], [ 'Data creării', data(p.dataCreare) ], [ 'Beneficiar', p.beneficiar ], [ 'IDNP/BP/EC', idnp ] ]),
      curenta > 0 ? sectiune('Detalii despre beneficiar', perechi([
        [ 'Nume', b.nume ], [ 'Prenume', b.prenume ], [ 'IDNP/BP/EC', idnp ],
        [ 'Data nașterii', data(b.dataNasterii) ], [ 'Cetățenie', b.cetatenie ]
      ])) : null
    ] }, alese(DB.etapePis, curenta, etapa, 'Referral').map(function (e) {
      return { den: e.den, continut: ETAPE_PIS[e.key](p) };
    }));
  }

  return { caz: caz, pis: pis };
})();
