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
      Promise.all([400, 600, 700].map(function (g) { return document.fonts.load(g + ' 12px Onest', 'aăș'); })).catch(function () {}),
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

  function piaBeneficiar(c, g) {
    var b = DB.beneficiar(c.idnp) || {}, pc = c.persoanaContact || {};
    var membri = ((g || {}).membri || []).map(function (m) { return nume(Household.persoana(m) || {}); });
    return caseta('Detalii despre beneficiar', [
      el('h3', 'Cartela beneficiarului'),
      grila([
        camp(6, 'Beneficiarul: nume, prenume', c.beneficiar), camp(3, 'Data nașterii', data(b.dataNasterii)), camp(3, 'Sex', sex(b.sex)),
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
      /* subsolul fiecărei pagini; Caz ID e al cazului tipărit */
      el('style', '@page { margin-bottom: 18mm; @bottom-left { content: ' + JSON.stringify('Plan individualizat de asistență (PIA)   Caz ID ' + c.id) +
        '; font: 7.5pt Onest, sans-serif; color: #555; } @bottom-right { content: "Pagina " counter(page) " din " counter(pages); font: 7.5pt Onest, sans-serif; color: #555; } }'),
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

  function caz(c, ctx) {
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
