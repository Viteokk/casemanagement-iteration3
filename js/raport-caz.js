/* Raportul tipărit al cazului (Nivel 1) și al dosarului PIS: aceleași secțiuni, câmpuri și etichete,
   în aceeași ordine, ca pe platformă (case-management-print, case-pis-print).
   - o etapă: câmpurile necompletate apar cu „—";
   - raportul complet: etapele parcurse, fără câmpurile necompletate.
   Câmpurile ascunse de o condiție lipsesc din ambele. */

var RaportCaz = (function () {
  var el = UI.el;
  var GOL = '—';

  function text(v) { return v === null || v === undefined ? '' : String(v).trim(); }
  function gol(v) { return Array.isArray(v) ? !v.length : text(v) === ''; }
  function data(v) { return v ? UI.dataRo(v) : ''; }
  function nume(p) { return (text((p || {}).nume) + ' ' + text((p || {}).prenume)).trim(); }
  function sex(s) { return s === 'F' ? 'Feminin' : s === 'M' ? 'Masculin' : ''; }
  function act(p) { return p.faraIdnp ? p.tempId : p.idnp; }

  /* ------------------------------------------------------------ piesele documentului */
  function valoare(v) {
    if (gol(v)) return GOL;
    return Array.isArray(v) ? v.map(function (x) { return el('div', x); }) : text(v);
  }
  /* [ [etichetă, valoare], … ] pe două coloane; null = câmp ascuns de o condiție */
  function perechi(complet, lista) {
    lista = lista.filter(function (p) { return p && !(complet && gol(p[1])); });
    return lista.length ? el('div', lista.map(function (p) {
      return el('div.raport__rand', [ el('div.raport__k', p[0]), el('div.raport__v', valoare(p[1])) ]);
    })) : null;
  }
  /* randuri: [ { celule: [...], nota: [etichetă, valoare] } ]; nota ocupă tot rândul de sub celule */
  function tabel(cap, randuri) {
    return el('table.raport__tabel', [ el('thead', el('tr', cap.map(function (x) { return el('th', x); }))) ].concat(randuri.map(function (r) {
      return el('tbody', [
        el('tr', r.celule.map(function (x) { return el('td', valoare(x)); })),
        r.nota ? el('tr', el('td', { colspan: cap.length }, r.nota[0] + ': ' + valoare(r.nota[1]))) : null
      ]);
    })));
  }
  function sectiune(titlu, blocuri) { return blocuri && el('section', [ el('h3', titlu) ].concat(blocuri)); }
  function element(titlu, stare, blocuri) {
    return el('div.raport__element', [ el('h4', [ titlu, stare ? el('span', stare) : null ]) ].concat(blocuri || []));
  }

  /* ------------------------------------------------------------ tipărirea */
  function tipareste(titlu, antet, etape) {
    curata();
    document.body.appendChild(el('div.raport', { id: 'raport-tiparit' }, [ el('h1', titlu) ].concat([ antet ].concat(etape).map(function (e) {
      return el('div', [ el('h2', e.den) ].concat(e.continut));
    }))));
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
  function persoana(complet, b, numele) {
    return perechi(complet, [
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

  function gospodarie(complet, g) {
    if (!g && complet) return null;
    return sectiune('Membrii gospodăriei', g ? [
      el('p', g.id + ' · ' + text(g.adresa)),
      tabel([ 'Nume, prenume', 'IDNP/BP/EC', 'Data nașterii', 'Sex', 'Statut ocupațional', 'În gospodărie din' ],
        (g.membri || []).map(function (m, i) {
          var p = Household.persoana(m) || {};
          return { celule: [ (i + 1) + '. ' + nume(p), act(p), data(p.dataNasterii), sex(p.sex),
                             DB.ocupatiiText(p.statutOcupational), data(m.dataIntrare) ] };
        }))
    ] : el('p', GOL));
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

  /* Un formular început își arată toate întrebările vizibile, cu „—" la cele fără răspuns. */
  function formulare(c) {
    var lista = FormularePas.raport(c, 'InitialEvaluation');
    return lista.length ? sectiune('Formulare', lista.map(function (f) {
      return el('div', [ el('h4', f.name) ].concat(f.completat ? f.sectiuni.map(function (s) {
        return el('div.raport__intrebari', [ el('h5', s.titlu), perechi(false, s.intrebari) ]);
      }) : el('p', 'Formularul nu a fost completat.')));
    })) : null;
  }

  function perioada(m) {
    return m.deLa ? data(m.deLa) + ' - ' + (m.nedeterminata ? 'pe durata vieții' : data(m.panaLa) || GOL) : '';
  }
  function numeMasura(m) { return m.name || m.locationName || m.serviciu || GOL; }
  function prestator(m, lipsa) {
    return m.type === 'Referire la servicii sociale' ? [ 'Prestator', m.locationName || lipsa ] : null;
  }

  /* Măsurile unui risc confirmat, grupate pe tip, în ordinea platformei. */
  function masuriPeTip(r) {
    if (r.confirmed === false) return null;
    return perechi(true, [ 'Referire la servicii sociale', 'Prestatii sociale', 'Referire la alte servicii',
      'Coordonare intre institutii si servicii', 'Consiliere' ].map(function (tip) {
      return [ tip, (r.interventionMeasures || []).filter(function (m) { return m.type === tip; }).map(function (m) {
        return m.name ? (m.name + ' ' + text(m.locationName)).trim() : numeMasura(m);
      }) ];
    }));
  }

  /* ctx: { etapa, gospodarie, rude, monitorizareNoua } */
  var ETAPE = {
    Initiation: function (x, c) {
      var ini = c.initiere || {}, b = DB.beneficiar(c.idnp), pc = c.persoanaContact || {};
      return [
        sectiune('Detalii inițiere', perechi(x, [
          [ 'Data inițierii cazului', data(c.dataCreare) ],
          [ 'Ora completării', ini.ora ],
          [ 'Tip inițiere caz', ini.tip ],
          [ 'Comentarii', ini.comentarii ]
        ])),
        sectiune(b ? 'Detalii despre beneficiar' : 'Persoană (anonimă)', persoana(x, b || { idnp: c.idnp }, c.beneficiar)),
        x && !nume(pc) ? null : sectiune('Persoana de contact în caz de urgență', perechi(x, [
          [ 'Nume, Prenume', nume(pc) ], [ 'Telefon', pc.telefon ], [ 'Email', pc.email ]
        ]))
      ];
    },
    InitialEvaluation: function (x, c, ctx) {
      var ei = c.evalInit || {};
      return [
        perechi(x, [
          [ 'Data completării', data(ei.data) ],
          [ 'Riscuri de vulnerabilitate', (ei.risks || []).join(', ') ],
          [ 'Comentarii', ei.comentarii ],
          [ 'Opinia beneficiarului', (ei.opinie || {}).text ]
        ]),
        rude(c, ctx.rude),
        gospodarie(x, ctx.gospodarie),
        formulare(c)
      ];
    },
    ComplexEvaluation: function (x, c) {
      var ec = c.evalComplexa || {};
      return [
        sectiune('Detaliile evaluării complexe', perechi(x, [ [ 'Data completării', data(ec.data) ], [ 'Comentarii', ec.comentarii ] ])),
        sectiune('Vulnerabilități', (ec.risks || []).map(function (r) {
          return element(r.den, r.confirmed === false ? 'Infirmat' : 'Confirmat', masuriPeTip(r));
        }))
      ];
    },
    PiaPreparation: function (x, c) {
      var pia = c.pia || {};
      return [
        sectiune('Detalii planului individualizat de asistență', perechi(x, [
          [ 'Data completării', data(pia.data) ],
          c.interventieCriza ? [ 'Intervenție de criză', pia.masuriIntreprinse ] : null
        ]))
      ].concat((pia.risks || []).map(function (r) {
        return sectiune(r.den, (r.interventionMeasures || []).map(function (m) {
          var infirmat = m.confirmed === false;
          return element(numeMasura(m), infirmat ? 'Infirmat' : null, perechi(x, [ [ 'Tip măsură', m.type ], prestator(m) ].concat(infirmat ? [] : [
            [ 'Tip Management de caz', m.tipManagement ],
            [ 'Perioada', perioada(m) ],
            [ 'Comentarii', m.comentarii ]
          ])));
        }));
      }));
    },
    PiaExecution: function (x, c, ctx) {
      var mon = c.monitorizare || {}, versiuni = mon.versiuni || [], v = versiuni[versiuni.length - 1];
      if (ctx.monitorizareNoua) v = Object.assign({ versiune: versiuni.length }, mon.nou);
      return [
        sectiune('Detalii Monitorizare și Revizuire', v ? perechi(x, [
          [ 'Versiunea', v.versiune ], [ 'Data completării', data(v.data) ], [ 'Canal de monitorizare', v.canal ]
        ]) : el('p', 'Nu s-a efectuat nicio monitorizare și revizuire'))
      ].concat((mon.risks || []).map(function (r) {
        return sectiune(r.den, (r.interventionMeasures || []).map(function (m) {
          return element(numeMasura(m), m.statut, perechi(x, [
            [ 'Tip măsură', m.type ],
            m.confirmed === false ? null : prestator(m, 'Nu a fost specificat'),
            [ 'Tip Management de caz', m.tipManagement || 'Familial' ],
            [ 'Perioada', perioada(m) ],
            [ 'Comentarii', m.comentarii ]
          ]));
        }));
      }), gospodarie(x, ctx.gospodarie));
    },
    Execution: function (x, c) {
      var inch = c.inchidere || c._inchidereNoua || {};
      return [ perechi(x, [ [ 'Data închiderii', data(inch.data) ], [ 'Motivul închiderii', inch.motiv ], [ 'Concluzii', inch.concluzii ] ]) ];
    }
  };

  /* Etapa cerută sau, la raportul complet, etapele parcurse fără cea exclusă: ca pe platformă,
     închiderea cazului (Nivel 1) și referirea (PIS) se tipăresc doar separat. */
  function alese(etape, curenta, ceruta, exclusa) {
    return etape.filter(function (e, i) { return ceruta ? e.key === ceruta : i <= curenta && e.key !== exclusa; });
  }

  function caz(c, ctx) {
    var x = !ctx.etapa, b = DB.beneficiar(c.idnp) || { idnp: c.idnp };
    var curenta = DB.etapeCaz.map(function (e) { return e.key; }).indexOf(DB.etapaKey(c));
    tipareste('Raport de caz', { den: 'Antetul Cazului', continut: perechi(x, [
      [ 'Caz ID', c.id ],
      [ 'Creat', data(c.dataCreare) ],
      [ 'Manager de Caz', (DB.user(c.manager) || {}).nume ],
      [ 'Persoană', c.beneficiar ],
      [ 'IDNP/BP/EC', act(b) ]
    ]) }, alese(DB.etapeCaz, curenta, ctx.etapa, 'Execution').map(function (e) {
      return { den: e.den, continut: ETAPE[e.key](x, c, ctx) };
    }));
  }

  /* ------------------------------------------------------------ dosarul PIS */
  var ETAPE_PIS = {
    Referral: function (x, p) {
      var r = p.referire;
      return [
        perechi(x, [
          [ 'Pasul referirii', (DB.pasiReferire[DB.pasReferireIndex(r.pas)] || {}).den ],
          [ 'Data completării', '' ],
          [ 'Statut verificare dosar', r.examinare ],
          [ 'Statut recomandat', r.recomandare ],
          (DB.serviciu(p.serviciu) || {}).contraPlata ? [ 'Tipul de plată', r.tipPlata ] : null,
          [ 'Detalii', r.decizieComentariu ]
        ]),
        sectiune('Istoric referire', r.istoric.length ? perechi(x, r.istoric.map(function (h) { return [ data(h.data), h.text ]; })) : el('p', GOL))
      ];
    },
    ServiceEvaluation: function (x, p) {
      return [ perechi(x, [
        [ 'Data completării', data(p.dataCreare) ],
        [ 'Detalii', '' ],
        [ 'Necesități', p.requirements.map(function (r) { return r.den; }).join(', ') ]
      ]) ];
    },
    PiasPreparation: function (x, p) {
      return [ perechi(x, [ [ 'Data completării', '' ] ]) ].concat(p.requirements.map(function (r) {
        return sectiune(r.den, r.confirmed === false ? el('p', 'Infirmat') : (r.activitati || []).map(function (a) {
          return element(a.name, null, perechi(x, [
            [ 'Data începerii', data(a.startDate) ],
            [ 'Data finalizării', data(a.endDate) ],
            [ 'Frecvența', a.frequencyCount ],
            [ 'Periodicitatea', a.frequencyPeriod ],
            [ 'Nume prenume executor', a.responsiblePerson ],
            [ 'Funcția', a.job ],
            [ 'Comentariu', '' ]
          ]));
        }));
      }));
    },
    PiasExecution: function (x, p) {
      return [ sectiune('Detalii Monitorizare și Revizuire', el('p', 'Fără revizuire')) ].concat(p.requirements.map(function (r) {
        return sectiune(r.den, (r.activitati || []).map(function (a) {
          return element(a.name, null, perechi(x, [
            [ 'Status', a.status ],
            [ 'Perioada de la', data(a.startDate) ],
            [ 'Perioada până la', data(a.endDate) ],
            [ 'Frecvența', a.frequencyCount ],
            [ 'Periodicitatea', a.frequencyPeriod ],
            [ 'Persoana responsabilă', a.responsiblePerson ],
            [ 'Comentarii', '' ]
          ]));
        }));
      }));
    },
    Execution: function (x) {
      return [ perechi(x, [ [ 'Data execuției', '' ], [ 'Motivul execuției', 'Obiective realizate' ], [ 'Detalii', '' ] ]) ];
    }
  };

  function pis(p, etapa) {
    var x = !etapa, b = DB.beneficiar(p.idnp) || {}, idnp = DB.idnpMascat(p.idnp), curenta = DB.etapaPisIndex(p.etapa);
    tipareste('Raport dosar PIS', { den: 'Informație generală', continut: [
      perechi(x, [ [ 'ID caz', p.id ], [ 'Data creării', data(p.dataCreare) ], [ 'Beneficiar', p.beneficiar ], [ 'IDNP/BP/EC', idnp ] ]),
      curenta > 0 ? sectiune('Detalii despre beneficiar', perechi(x, [
        [ 'Nume', b.nume ], [ 'Prenume', b.prenume ], [ 'IDNP/BP/EC', idnp ],
        [ 'Data nașterii', data(b.dataNasterii) ], [ 'Cetățenie', b.cetatenie ]
      ])) : null
    ] }, alese(DB.etapePis, curenta, etapa, 'Referral').map(function (e) {
      return { den: e.den, continut: ETAPE_PIS[e.key](x, p) };
    }));
  }

  return { caz: caz, pis: pis };
})();
