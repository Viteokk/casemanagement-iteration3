/* Modulul „Gestionarea cazurilor" — replica funcționalului existent în eSocial.

   Etapă de inventar: reproducem ce face platforma azi, fără nimic din ToR.

   Ce e reprodus după capturi: lista cu filtrele ei, inițierea cazului, cele șase etape
   cu formularele lor, documentele, sesizările, meniul Acțiuni și panoul de activitate.

   Ce nu e copiat, fiind funcțional și nu structură: transferul propriu-zis, tipărirea,
   arhivarea măsurilor, paginarea listei, permisiunile fine pe rol. */

var ScreenCasesProd = (function () {
  var el = UI.el;

  /* ======================================================================
     Nomenclatoarele modulului.

     În platformă vin din modulul Nomenclatoare. Nu-l construim în machetă —
     n-are sens — deci valorile stau aici, lângă ecranele care le folosesc.
     Ca să adaugi valori: le lipești în lista corespunzătoare, nimic altceva.

     Fiecare listă spune de unde vine: din capturi, din enum-urile codului real, sau
     „DIN MODULUL NOMENCLATOARE" acolo unde valorile de aici sunt doar plauzibile
     și se vor lega la sursa reală.
     ====================================================================== */
  var NOM = {

    /* Componența EMD: Categoria și Funcția (funcțiile depind de categorie).
       Valori de test pentru prototip — nomenclatorul real e de verificat pe DEV. */
    categoriiEmd: [ 'Asistență socială', 'Sănătate', 'Educație', 'Ordine publică', 'Juridic', 'Autoritate publică locală' ],
    functiiEmd: {
      'Asistență socială': [ 'Asistent social comunitar', 'Asistent social', 'Specialist în protecția drepturilor copilului', 'Psiholog' ],
      'Sănătate': [ 'Medic de familie', 'Asistent medical comunitar', 'Medic psihiatru' ],
      'Educație': [ 'Cadru didactic', 'Director de instituție de învățământ', 'Psihopedagog' ],
      'Ordine publică': [ 'Ofițer de sector', 'Inspector pentru minori' ],
      'Juridic': [ 'Jurist', 'Avocat' ],
      'Autoritate publică locală': [ 'Primar', 'Secretar al consiliului local' ]
    },

    /* văzut integral în capturi — Evaluare inițială, „Riscuri de vulnerabilitate" */
    vulnerabilitate: [
      'Violență în familie', 'Dizabilitate și etate', 'Copil în situație de risc',
      'Venituri Mici', 'Refugiat', 'Copil cu dizabilități',
      'Copil în situație defavorizată', 'Victima infracțiunilor'
    ],

    /* Rudenia membrului de familie față de beneficiar (Componența familiei).
       Aceeași listă ca la compensații. */
    rudenie: [
      'Soț/Soție', 'Fiu/Fiică', 'Mamă', 'Tată', 'Frate', 'Soră',
      'Bunic/ă', 'Nepot/Nepoată', 'Altă rudă', 'Fără rudenie'
    ],

    /* văzut integral — „Adaugă măsuri de intervenție". Coincide cu enum-ul MeasuresTypes. */
    tipMasura: [
      'Referire la alte servicii', 'Referire la servicii sociale', 'Prestatii sociale',
      'Consiliere', 'Coordonare intre institutii si servicii'
    ],

    /* din enum-ul real MeasureStatuses. În captură dropdown-ul era derulat și se vedeau
       primele opt; ultimele două vin din enum. */
    statutMasura: [
      'Nou', 'Referit', 'Admis', 'Neadmis', 'În așteptare', 'Realizat', 'Anulat', 'În lucru',
      'Suspendat', 'Inactiv'
    ],

    /* văzut integral — Documente, „Tip document". Lista din capturi diferă de cea veche
       din machetă; capturile fiind mai actuale, ele decid. */
    tipDocument: [
      'Carnetul medical al copilului',
      'Certificatul de încadrare în grad de dizabilitate',
      'Avizul autorității tutelare locale cu privire la oportunitatea plasamentului planificat al copilului în Serviciu',
      'Formular de sesizare',
      'Evaluare inițială',
      'Evaluare complexă',
      'Plan individualizat de asistență (PIA)'
    ],

    /* motivele editării gospodăriei la monitorizare. Documentul încărcat odată
       cu motivul intră în Documente cu tipul egal cu motivul. */
    motivEditareGospodarie: Household.MOTIVE_EDITARE,

    /* din codul real — nu se vedea desfășurat în capturi */
    tipInitiereCaz: [
      'Autosesizare', 'Sesizare de la cetățean', 'Sesizare instituțională',
      'Referire de la alt serviciu', 'Solicitare directă a beneficiarului'
    ],

    /* din enum-ul real MonitorizationChannel — exact trei valori, nu mai multe */
    canalMonitorizare: ['La domiciliu', 'În persoană (în afara domiciliului)', 'Prin telefon'],

    /* din codul real */
    categorieSesizare: [
      'Violență în familie', 'Copil în situație de risc', 'Persoană vârstnică fără îngrijire',
      'Lipsa mijloacelor de trai', 'Abuz sau neglijare', 'Consum de substanțe', 'Altă categorie'
    ],

    /* din enum-ul real ManagementTypes — doar acestea două. Captura arată „Familial". */
    tipManagementCaz: ['Personal', 'Familial'],

    /* din codul real — pentru „Responsabil de activitatea PIA" */
    responsabilPIA: [
      'Manager de caz', 'Manager de caz în serviciu', 'Beneficiar', 'Membru al familiei', 'Prestator'
    ],

    /* organizațiile din machetă; în platformă vin din modulul Organizații.
       Capturile arată „STAS Ialoveni" și „STAS Strășeni", care lipseau de aici. */
    localitateASC: [
      'STAS Chișinău', 'STAS Bălți', 'ASC Botanica', 'ASC Râșcani', 'ASC Bălți nr.1',
      'STAS Ialoveni', 'STAS Strășeni'
    ],

    /* DIN MODULUL NOMENCLATOARE — din captură se vede doar „Obiective PIA realizare";
       restul valorilor de mai jos sunt plauzibile, nu confirmate. */
    motivInchidere: [
      'Obiective PIA realizare', 'Refuzul beneficiarului', 'Deces',
      'Schimbarea domiciliului', 'Transfer către alt serviciu', 'Alt motiv'
    ],

    /* DIN MODULUL NOMENCLATOARE — instituții pentru referire; din captură se vede
       doar prima valoare, restul sunt plauzibile. */
    serviciuReferire: [
      'ANA - Agenția Națională a Arhivelor/Servicii municipale sau raionale de arhivă',
      'ANOFM - Agenția Națională pentru Ocuparea Forței de Muncă',
      'CNAS - Casa Națională de Asigurări Sociale',
      'Centru de plasament temporar',
      'Serviciul de îngrijire socială la domiciliu',
      'Centru maternal'
    ]
  };

  /* Meniul „Acțiuni" de pe caz — văzut integral, desfășurat. */
  var ACTIUNI = [
    { key: 'monitorizare', den: 'Monitorizare și Revizuire', ico: '＋' },
    { key: 'arhivate',     den: 'Afișează măsurile arhivate', ico: '🗄' },
    { key: 'solicita',     den: 'Solicită transfer',          ico: '↤' },
    { key: 'transfera',    den: 'Transferă cazul',            ico: '⇄' },
    { key: 'inchide',      den: 'Închide caz neplanificat',   ico: '🗎' },
    { key: 'tiparire',     den: 'Tipărire',                   ico: '🖶' },
    { key: 'tiparireEtapa', den: 'Tipărire etapă',            ico: '🖶' }
  ];

  /* Culorile pastilei de etapă, citite din lista de cazuri. */
  function culoareEtapa(key) {
    return {
      Initiation: 'ok', InitialEvaluation: 'warn', ComplexEvaluation: 'info',
      PiaPreparation: 'mute', PiaExecution: 'mute', Execution: 'mute'
    }[key] || 'mute';
  }

  /* ======================================================================
     Cazuri de test.

     Acoperă fiecare dintre cele șase etape, ambele stări de închidere, cazul
     cu sesizant anonim, cazul cu refuz de acord, măsuri în statusuri diferite, documente
     și sesizări — ca fiecare ecran al modulului să aibă ce arăta.
     ====================================================================== */

  var PERSOANE_TEST = [
    { idnp: '2004112233445', nume: 'Grama',   prenume: 'Zinaida',    sex: 'F', dn: '1958-03-11',
      tel: '+373 69 300 111', statutOc: 'Pensionar/Pensionară sau a atins de pensionare', diz: '', raion: 'r. Ialoveni', localitate: 'Ialoveni' },
    { idnp: '0971410328148', nume: 'Caraman', prenume: 'Iuri',       sex: 'M', dn: '1966-12-16',
      tel: '+373 69 300 112', statutOc: 'Activități de antreprenoriat: Fondator de întreprindere', diz: 'Accentuat', raion: 'mun. Bălți', localitate: 'Bălți' },
    { idnp: '0971622667012', nume: 'Slav',    prenume: 'Constantin', sex: 'M', dn: '1971-07-04',
      tel: '+373 69 300 113', statutOc: 'Șomer/Șomeră', diz: '', raion: 'r. Strășeni', localitate: 'Strășeni' },
    { idnp: '2000035259874', nume: 'Adamciuc', prenume: 'Anatoli',   sex: 'M', dn: '1949-01-23',
      tel: '+373 69 300 114', statutOc: 'Pensionar/Pensionară sau a atins de pensionare', diz: 'Sever', raion: 'mun. Chișinău', localitate: 'Chișinău' },
    { idnp: '2012558877665', nume: 'Postolachi', prenume: 'Daniela', sex: 'F', dn: '2013-05-29',
      tel: '', statutOc: 'Elev/Elevă', diz: '', raion: 'mun. Chișinău', localitate: 'Chișinău' }
  ];

  /* Semnăturile demo ale unei versiuni de monitorizare: [cheie, calitate, nume sau id utilizator]. */
  function semnareDemo(data, randuri) {
    var img = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="520" height="220">' +
      '<path d="M40 150 C 80 60, 120 60, 140 140 S 200 190, 230 110 S 300 40, 320 130 S 400 170, 470 90" fill="none" ' +
      'stroke="#111827" stroke-width="3" stroke-linecap="round"/></svg>');
    return { versiune: 1, finalizat: false, istoric: [], semnaturi: randuri.map(function (r, i) {
      var u = DB.user ? DB.user(r[2]) : null;
      return { cheie: r[0], calitate: r[1], nume: u ? u.nume : r[2], idnp: '', semnatura: img,
               data: data + ' 1' + i + ':' + (10 + i * 7), facilitatDe: 'u6' };
    }) };
  }

  function masura(tip, serviciu, statut, deLa, panaLa, comentariu, nedet) {
    return {
      type: tip, locationName: serviciu, statut: statut, tipManagement: 'Familial',
      deLa: deLa, panaLa: panaLa || '', nedeterminata: !!nedet,
      comentarii: comentariu || '', responsabilManager: true, confirmed: true,
      istoricComentarii: comentariu
        ? [ { text: comentariu, data: deLa + ' 10:12' } ]
        : []
    };
  }

  function activ(tip, user, data, titlu, campuri) {
    return { tip: tip, user: user, data: data, titlu: titlu, campuri: campuri };
  }

  function seedTest() {
    if (DB.cazuri.some(function (c) { return c.id === 'ZNDA7TESTCAZ1'; })) return;

    PERSOANE_TEST.forEach(function (p) {
      if (DB.beneficiar(p.idnp)) return;
      DB.beneficiari.push({
        idnp: p.idnp, tempId: '', faraIdnp: false,
        nume: p.nume, prenume: p.prenume, patronimic: '',
        dataNasterii: p.dn, sex: p.sex, cetatenie: 'Republica Moldova',
        stareCivila: p.sex === 'F' ? 'Văduv/ă' : 'Necăsătorit/ă',
        telefon: p.tel, telefonContact: '', email: '',
        statut: 'Activ', statutOcupational: p.statutOc,
        gradDizabilitate: p.diz, tipDizabilitate: '', cauzaDizabilitatii: p.diz ? 'Afecțiune generală' : '',
        nrCertificatDiz: p.diz ? 'CD-2026-' + p.idnp.slice(-4) : '',
        dizDataDeLa: p.diz ? '2022-04-01' : '', dizDataPanaLa: '',
        nivelStudii: 'Medii generale', persoanaReadmisa: false,
        raion: p.raion, localitate: p.localitate, strada: 'Independenței',
        nrCasa: String(10 + PERSOANE_TEST.indexOf(p)), bloc: '', apartament: '',
        adresa: p.localitate + ', str. Independenței ' + (10 + PERSOANE_TEST.indexOf(p)),
        adresaResedinta: '', ultimaSincronizare: '', sincronizatDe: '',
        ad_venitLunar: '', ad_sursaVenit: '', ad_codDosarPIS: '',
        ad_nrContractServiciu: '', ad_observatiiClinice: '', gospodarie: ''
      });
    });

    var t = [];

    /* 1 — proaspăt inițiat, nimic completat mai departe */
    t.push({
      id: 'ZNDA7TESTCAZ1', idnp: '2004112233445', beneficiar: 'Grama Zinaida',
      manager: 'u1', localitateASC: 'STAS Ialoveni', etapa: 'Initiation', status: 'Activ',
      dataCreare: '2026-08-13', interventieCriza: false,
      initiere: { data: '2026-08-13', ora: '11:20', tip: 'Sesizare de la cetățean',
                  comentarii: 'Vecinii semnalează că persoana locuiește singură și nu mai iese din casă.' },
      activitate: [ activ('creare', 'u1', '2026-08-13 11:20', 'Creare',
        [ { den: 'Data inițierii', nou: '13.08.2026' }, { den: 'Ora inițierii', nou: '11:20' } ]) ]
    });

    /* 2 — evaluare inițială, cu intervenție de criză pornită */
    t.push({
      id: 'ZNDA7TESTCAZ2', idnp: '0971622667012', beneficiar: 'Slav Constantin',
      manager: 'u3', localitateASC: 'STAS Strășeni', etapa: 'InitialEvaluation', status: 'Activ',
      dataCreare: '2026-07-30', interventieCriza: true,
      initiere: { data: '2026-07-30', ora: '09:05', tip: 'Autosesizare', comentarii: '' },
      evalInit: { data: '2026-08-04', risks: ['Venituri Mici', 'Dizabilitate și etate'], emd: [] },
      activitate: [
        activ('creare', 'u3', '2026-07-30 09:05', 'Creare', [ { den: 'Data inițierii', nou: '30.07.2026' } ]),
        activ('modificare', 'u3', '2026-08-04 14:22', 'Modificare',
          [ { den: 'Etapa', vechi: 'Inițiere caz', nou: 'Evaluare inițială' } ])
      ]
    });

    /* 3 — evaluare complexă: o vulnerabilitate confirmată, una infirmată */
    t.push({
      id: 'ZNDA7TESTCAZ3', idnp: '2000035259874', beneficiar: 'Adamciuc Anatoli',
      manager: 'u1', localitateASC: 'STAS Chișinău', etapa: 'ComplexEvaluation', status: 'Activ',
      dataCreare: '2026-07-30', interventieCriza: false,
      initiere: { data: '2026-07-30', ora: '15:40', tip: 'Referire de la alt serviciu', comentarii: '' },
      evalInit: { data: '2026-08-02', risks: ['Dizabilitate și etate', 'Venituri Mici'], emd: [] },
      evalComplexa: { data: '2026-08-10', comentarii: 'Locuiește singur, mobilitate redusă.',
        risks: [
          { den: 'Dizabilitate și etate', confirmed: true, interventionMeasures: [
              masura('Referire la servicii sociale', 'Serviciul de îngrijire socială la domiciliu',
                     'Referit', '2026-08-10', '', 'Solicitat serviciul de îngrijire la domiciliu.', true) ] },
          { den: 'Venituri Mici', confirmed: false, interventionMeasures: [] }
        ],
        emd: [ { nume: 'Elena Bivol' }, { nume: 'Natalia Grosu' } ] },
      activitate: [
        activ('creare', 'u1', '2026-07-30 15:40', 'Creare', [ { den: 'Data inițierii', nou: '30.07.2026' } ]),
        activ('modificare', 'u1', '2026-08-10 10:03', 'Modificare',
          [ { den: 'Etapa', vechi: 'Evaluare inițială', nou: 'Evaluare complexă' } ])
      ]
    });

    /* 3b — evaluare complexă cu formularele VM, VF și CD */
    t.push({
      id: 'ZNDA7TESTCAZ13', idnp: '0971622667012', beneficiar: 'Slav Constantin',
      manager: 'u3', localitateASC: 'STAS Strășeni', etapa: 'ComplexEvaluation', status: 'Activ',
      dataCreare: '2026-08-03', interventieCriza: false,
      initiere: { data: '2026-08-03', ora: '09:10', tip: 'Autosesizare', comentarii: '' },
      evalInit: { data: '2026-08-05', risks: ['Venituri Mici'], emd: [] },
      evalComplexa: { data: '2026-08-12', comentarii: '',
        risks: [ { den: 'Venituri Mici', confirmed: true, interventionMeasures: [] } ], emd: [] },
      activitate: [
        activ('creare', 'u3', '2026-08-03 09:10', 'Creare', [ { den: 'Data inițierii', nou: '03.08.2026' } ]),
        activ('modificare', 'u3', '2026-08-12 10:00', 'Modificare',
          [ { den: 'Etapa', vechi: 'Evaluare inițială', nou: 'Evaluare complexă' } ])
      ]
    });
    t.push({
      id: 'ZNDA7TESTCAZ14', idnp: '2004112233445', beneficiar: 'Grama Zinaida',
      manager: 'u1', localitateASC: 'STAS Ialoveni', etapa: 'ComplexEvaluation', status: 'Activ',
      dataCreare: '2026-08-03', interventieCriza: false,
      initiere: { data: '2026-08-03', ora: '11:30', tip: 'Autosesizare', comentarii: '' },
      evalInit: { data: '2026-08-05', risks: ['Violență în familie'], emd: [] },
      evalComplexa: { data: '2026-08-12', comentarii: '',
        risks: [ { den: 'Violență în familie', confirmed: true, interventionMeasures: [] } ], emd: [] },
      activitate: [
        activ('creare', 'u1', '2026-08-03 11:30', 'Creare', [ { den: 'Data inițierii', nou: '03.08.2026' } ]),
        activ('modificare', 'u1', '2026-08-12 10:00', 'Modificare',
          [ { den: 'Etapa', vechi: 'Evaluare inițială', nou: 'Evaluare complexă' } ])
      ]
    });
    t.push({
      id: 'ZNDA7TESTCAZ15', idnp: '2012558877665', beneficiar: 'Postolachi Daniela',
      manager: 'u3', localitateASC: 'ASC Râșcani', etapa: 'ComplexEvaluation', status: 'Activ',
      dataCreare: '2026-08-03', interventieCriza: false,
      initiere: { data: '2026-08-03', ora: '14:45', tip: 'Autosesizare', comentarii: '' },
      evalInit: { data: '2026-08-05', risks: ['Copil cu dizabilități'], emd: [] },
      evalComplexa: { data: '2026-08-12', comentarii: '',
        risks: [ { den: 'Copil cu dizabilități', confirmed: true, interventionMeasures: [] } ], emd: [] },
      activitate: [
        activ('creare', 'u3', '2026-08-03 14:45', 'Creare', [ { den: 'Data inițierii', nou: '03.08.2026' } ]),
        activ('modificare', 'u3', '2026-08-12 10:00', 'Modificare',
          [ { den: 'Etapa', vechi: 'Evaluare inițială', nou: 'Evaluare complexă' } ])
      ]
    });

    /* 4 — elaborare PIA, măsuri de tipuri diferite */
    t.push({
      id: 'ZNDA7TESTCAZ4', idnp: '2012558877665', beneficiar: 'Postolachi Daniela',
      manager: 'u3', localitateASC: 'ASC Râșcani', etapa: 'PiaPreparation', status: 'Activ',
      dataCreare: '2026-06-15', interventieCriza: false,
      initiere: { data: '2026-06-15', ora: '08:30', tip: 'Sesizare instituțională',
                  comentarii: 'Sesizare de la instituția de învățământ.' },
      evalInit: { data: '2026-06-18', risks: ['Copil în situație de risc', 'Copil în situație defavorizată'], emd: [] },
      evalComplexa: { data: '2026-06-25', comentarii: '',
        risks: [ { den: 'Copil în situație de risc', confirmed: true, interventionMeasures: [] } ], emd: [] },
      pia: { data: '2026-07-01',
        risks: [ { den: 'Copil în situație de risc', confirmed: true, interventionMeasures: [
          masura('Consiliere', 'Centru de plasament temporar', 'Admis', '2026-07-01', '2026-12-31',
                 'Consiliere psihologică săptămânală.'),
          masura('Prestatii sociale', 'CNAS - Casa Națională de Asigurări Sociale', 'În lucru',
                 '2026-07-05', '', 'Depusă cererea pentru indemnizație.', true)
        ] } ] },
      activitate: [
        activ('creare', 'u3', '2026-06-15 08:30', 'Creare', [ { den: 'Data inițierii', nou: '15.06.2026' } ]),
        activ('modificare', 'u3', '2026-07-01 09:15', 'Modificare',
          [ { den: 'Etapa', vechi: 'Evaluare complexă', nou: 'Elaborare PIA' } ])
      ]
    });

    /* 5 — monitorizare cu două versiuni și măsuri în statusuri diferite */
    t.push({
      id: 'ZNDA7TESTCAZ5', idnp: '0971410328148', beneficiar: 'Caraman Iuri',
      manager: 'u6', localitateASC: 'STAS Strășeni', etapa: 'PiaExecution', status: 'Activ',
      dataCreare: '2026-05-12', ultimaMonitorizare: '2026-08-20', ultimaRevizuire: '2026-08-20',
      interventieCriza: false,
      initiere: { data: '2026-05-12', ora: '10:00', tip: 'Autosesizare', comentarii: '' },
      evalInit: { data: '2026-05-15', risks: ['Dizabilitate și etate'], emd: [] },
      evalComplexa: { data: '2026-05-22', comentarii: '',
        risks: [ { den: 'Dizabilitate și etate', confirmed: true, interventionMeasures: [] } ], emd: [] },
      pia: { data: '2026-06-01', risks: [] },
      monitorizare: {
        versiuni: [
          { versiune: 0, data: '2026-07-10', canal: 'La domiciliu',
            semnare: semnareDemo('2026-07-10', [ [ 'beneficiar', 'Beneficiar', 'Caraman Iuri' ], [ 'manager', 'Manager de caz', 'u6' ] ]) },
          { versiune: 1, data: '2026-08-20', canal: 'Prin telefon',
            emd: [ { id: 'emd-z5-1', categoria: 'Sănătate', functia: 'Medic de familie', prenume: 'Vera', nume: 'Munteanu',
                     telefon: '69112233', email: 'vera.munteanu@exemplu.md' } ],
            semnare: semnareDemo('2026-08-20', [ [ 'beneficiar', 'Beneficiar', 'Caraman Iuri' ], [ 'manager', 'Manager de caz', 'u6' ],
                                                 [ 'emd:emd-z5-1', 'Membru EMD', 'Vera Munteanu' ] ]),
            formulare: [ { id: 'anexa-15', raspunsuri: { q1: [ 'Planificată' ], q3: [ 'Prin mijloace de comunicare' ],
              q4: 'Beneficiarul primește îngrijire la domiciliu; actele au fost recuperate.', q6: 'Nu au fost intervenții de criză.',
              q7: '2026-10-20' } } ] }
        ],
        risks: [ { den: 'Dizabilitate și etate', confirmed: true, interventionMeasures: [
          masura('Referire la alte servicii',
                 'ANA - Agenția Națională a Arhivelor/Servicii municipale sau raionale de arhivă',
                 'Realizat', '2026-06-01', '2026-07-31', 'Actele au fost recuperate din arhivă.'),
          masura('Referire la servicii sociale', 'Serviciul de îngrijire socială la domiciliu',
                 'În lucru', '2026-06-15', '', 'Vizite de două ori pe săptămână.', true),
          masura('Coordonare intre institutii si servicii', 'ANOFM - Agenția Națională pentru Ocuparea Forței de Muncă',
                 'Neadmis', '2026-06-20', '2026-07-01', 'Nu întrunește criteriile de vârstă.')
        ] } ] },
      activitate: [
        activ('creare', 'u6', '2026-05-12 10:00', 'Creare', [ { den: 'Data inițierii', nou: '12.05.2026' } ]),
        activ('modificare', 'u6', '2026-06-01 09:46', 'Modificare',
          [ { den: 'Etapa', vechi: 'Elaborare PIA', nou: 'Monitorizare și revizuire PIA' } ]),
        activ('vizualizare', 'u6', '2026-08-20 09:47', 'Vizualizare', [ { den: 'Sesizări', nou: 'consultate' } ]),
        activ('creare', 'u6', '2026-08-20 09:46', 'Creare',
          [ { den: 'Data revizuirii', nou: '20/08/2026' }, { den: 'Versiune', nou: '1' } ])
      ],
      documente: [
        { data: '2026-05-15', tip: 'Evaluare inițială', fisier: 'evaluare_initiala_15052026.pdf',
          comentariu: '', user: 'u6' },
        { data: '2026-06-01', tip: 'Plan individualizat de asistență (PIA)', fisier: 'pia_01062026.pdf',
          comentariu: 'Versiunea semnată.', user: 'u6' }
      ],
      sesizari: [
        { data: '2026-05-12', categorie: 'Persoană vârstnică fără îngrijire', user: 'u6' }
      ]
    });

    /* 5b — cazuri legate de gospodăriile de test, ca panoul „Cine depinde de
       această gospodărie" să aibă ce arăta */
    t.push({
      id: 'ZNDA7TESTCAZ9', idnp: '2007114455661', beneficiar: 'Lungu Veronica',
      manager: 'u1', localitateASC: 'ASC Botanica', etapa: 'PiaExecution', status: 'Activ',
      dataCreare: '2025-03-10', ultimaMonitorizare: '2026-07-15', gospodarie: 'G-000481',
      initiere: { data: '2025-03-10', ora: '09:30', tip: 'Sesizare instituțională', comentarii: '' },
      evalInit: { data: '2025-03-14', risks: ['Venituri Mici', 'Copil în situație defavorizată'], emd: [] },
      activitate: [ activ('creare', 'u1', '2025-03-10 09:30', 'Creare',
        [ { den: 'Data inițierii', nou: '10.03.2025' } ]) ]
    });

    t.push({
      id: 'ZNDA7TESTCAZ10', idnp: '2004667788991', beneficiar: 'Cojocaru Elena',
      manager: 'u3', localitateASC: 'ASC Râșcani', etapa: 'ComplexEvaluation', status: 'Activ',
      dataCreare: '2026-02-04', gospodarie: 'G-000482',
      initiere: { data: '2026-02-04', ora: '09:15', tip: 'Autosesizare', comentarii: '' },
      evalInit: { data: '2026-02-08', risks: ['Dizabilitate și etate'], emd: [] },
      activitate: [ activ('creare', 'u3', '2026-02-04 09:15', 'Creare',
        [ { den: 'Data inițierii', nou: '04.02.2026' } ]) ]
    });

    /* două cazuri pe aceeași gospodărie — bunicul și fiica */
    t.push({
      id: 'ZNDA7TESTCAZ11', idnp: '2005778899002', beneficiar: 'Munteanu Ion',
      manager: 'u4', localitateASC: 'ASC Bălți nr.1', etapa: 'PiaExecution', status: 'Activ',
      dataCreare: '2024-06-01', ultimaMonitorizare: '2026-05-20', gospodarie: 'G-000483',
      initiere: { data: '2024-06-01', ora: '11:00', tip: 'Sesizare de la cetățean', comentarii: '' },
      evalInit: { data: '2024-06-06', risks: ['Dizabilitate și etate'], emd: [] },
      activitate: [ activ('creare', 'u4', '2024-06-01 11:00', 'Creare',
        [ { den: 'Data inițierii', nou: '01.06.2024' } ]) ]
    });

    t.push({
      id: 'ZNDA7TESTCAZ12', idnp: '2019990011224', beneficiar: 'Munteanu Ilie',
      manager: 'u4', localitateASC: 'ASC Bălți nr.1', etapa: 'InitialEvaluation', status: 'Activ',
      dataCreare: '2026-04-20', gospodarie: 'G-000483',
      initiere: { data: '2026-04-20', ora: '10:10', tip: 'Referire de la alt serviciu',
                  comentarii: 'Referire după plecarea tatălui peste hotare.' },
      evalInit: { data: '2026-04-25', risks: ['Copil în situație de risc'], emd: [] },
      activitate: [ activ('creare', 'u4', '2026-04-20 10:10', 'Creare',
        [ { den: 'Data inițierii', nou: '20.04.2026' } ]) ]
    });

    /* 6 — închis planificat, cu motiv și concluzii */
    t.push({
      id: 'ZNDA7TESTCAZ6', idnp: '2004112233445', beneficiar: 'Grama Zinaida',
      manager: 'u1', localitateASC: 'STAS Ialoveni', etapa: 'Execution', status: 'Închis planificat',
      dataCreare: '2025-11-04', ultimaMonitorizare: '2026-06-10', interventieCriza: false,
      initiere: { data: '2025-11-04', ora: '13:15', tip: 'Solicitare directă a beneficiarului', comentarii: '' },
      evalInit: { data: '2025-11-08', risks: ['Venituri Mici'], emd: [] },
      inchidere: { data: '2026-06-20', motiv: 'Obiective PIA realizare',
                   concluzii: 'Beneficiara a fost inclusă în serviciul de îngrijire la domiciliu; ' +
                              'obiectivele planului au fost atinse.' },
      activitate: [
        activ('creare', 'u1', '2025-11-04 13:15', 'Creare', [ { den: 'Data inițierii', nou: '04.11.2025' } ]),
        activ('modificare', 'u1', '2026-06-20 16:02', 'Modificare',
          [ { den: 'Etapa', vechi: 'Monitorizare și revizuire PIA', nou: 'Închiderea cazului' },
            { den: 'Statut', vechi: 'Activ', nou: 'Închis planificat' } ])
      ]
    });

    /* 7 — sesizant anonim, beneficiar identificat, cu refuz de acord (victima violenței) */
    t.push({
      id: 'ZNDA7TESTCAZ7', idnp: '2012558877665', beneficiar: 'Postolachi Daniela',
      manager: 'u3', localitateASC: 'ASC Botanica', etapa: 'InitialEvaluation', status: 'Activ',
      dataCreare: '2026-08-18', interventieCriza: true, sesizantAnonim: true, faraAcordDate: true,
      initiere: { data: '2026-08-18', ora: '19:40', tip: 'Sesizare de la cetățean',
                  comentarii: 'Apel la linia verde. Persoana care a sesizat refuză să se identifice.' },
      evalInit: { data: '2026-08-19', risks: ['Violență în familie', 'Victima infracțiunilor'], emd: [] },
      persoanaContact: { prenume: 'Maria', nume: 'Vasilachi', telefon: '+373 69 555 001', email: '' },
      activitate: [
        activ('creare', 'u3', '2026-08-18 19:40', 'Creare', [ { den: 'Data inițierii', nou: '18.08.2026' } ])
      ],
      sesizari: [ { data: '2026-08-18', categorie: 'Violență în familie', user: 'u3' } ]
    });

    /* 8 — închis neplanificat */
    t.push({
      id: 'ZNDA7TESTCAZ8', idnp: '2000035259874', beneficiar: 'Adamciuc Anatoli',
      manager: 'u4', localitateASC: 'ASC Bălți nr.1', etapa: 'Execution', status: 'Închise neplanificat',
      dataCreare: '2025-09-02', interventieCriza: false,
      initiere: { data: '2025-09-02', ora: '10:30', tip: 'Sesizare instituțională', comentarii: '' },
      inchidere: { data: '2026-02-14', motiv: 'Deces',
                   concluzii: 'Caz închis neplanificat, confirmat prin registrul de stare civilă.' },
      activitate: [
        activ('creare', 'u4', '2025-09-02 10:30', 'Creare', [ { den: 'Data inițierii', nou: '02.09.2025' } ]),
        activ('modificare', 'u4', '2026-02-14 08:50', 'Modificare',
          [ { den: 'Statut', vechi: 'Activ', nou: 'Închise neplanificat' } ])
      ]
    });

    t.forEach(function (c) {
      DB.cazuri.push(Object.assign({
        org: 'ASC-CHI-B', vulnerabilitati: [], ultimaMonitorizare: '', ultimaRevizuire: '',
        ultimaModificare: c.dataCreare + ' 12:00', faraAcordDate: false, gospodarie: '', serviciu: null,
        reprezentant: false, interventieCriza: false,
        persoanaContact: { prenume: '', nume: '', telefon: '', email: '' },
        documente: [], sesizari: [], inchidere: null,
        evalInit: null, evalComplexa: null, pia: null, monitorizare: null,
        archiveMeasuresVisible: false, inTransfer: false
      }, c));
    });
  }

  /* Câmpurile de producție care lipsesc de pe cazurile din datele de test.
     Se rulează o dată, la prima afișare a modulului. */
  var pregatit = false;
  function pregateste() {
    if (pregatit) return;
    pregatit = true;

    seedTest();

    var extra = {
      '7HQ2M4XKPVDNL': { localitateASC: 'ASC Botanica',  anonim: false, criza: false },
      'B3RTY8WZCLFKQ': { localitateASC: 'ASC Bălți',     anonim: false, criza: false },
      'M5NGD1SVXJHTR': { localitateASC: 'ASC Râșcani',   anonim: false, criza: true },
      'Z9KPLW6QYBFDC': { localitateASC: 'STAS Chișinău', anonim: true,  criza: true },
      'T4XVR7NMHCGZS': { localitateASC: 'ASC Botanica',  anonim: false, criza: false },
      'J8CWQ2LDKPNRV': { localitateASC: 'ASC Bălți',     anonim: false, criza: false }
    };

    /* Se completează doar ce lipsește: cazurile de test își aduc propriile valori
       și nu trebuie suprascrise. */
    DB.cazuri.forEach(function (c) {
      var e = extra[c.id] || {};
      if (!c.localitateASC) c.localitateASC = e.localitateASC || 'STAS Chișinău';
      if (c.sesizantAnonim === undefined) c.sesizantAnonim = !!e.anonim;
      if (c.interventieCriza === undefined) c.interventieCriza = !!e.criza;
      if (c.reprezentant === undefined) c.reprezentant = false;
      c.persoanaContact = c.persoanaContact || { prenume: '', nume: '', telefon: '', email: '' };
      c.documente = c.documente || [];
      c.sesizari = c.sesizari || [];
      c.inchidere = c.inchidere || null;

      if (!c.activitate || !c.activitate.length) {
        c.activitate = [
          { tip: 'creare', user: 'u1', data: c.dataCreare + ' 17:41', titlu: 'Creare',
            campuri: [ { den: 'Data inițierii', nou: UI.dataRo(c.dataCreare) },
                       { den: 'Ora inițierii', nou: '17:40' } ] },
          { tip: 'modificare', user: 'u1', data: c.ultimaModificare || (c.dataCreare + ' 09:45'),
            titlu: 'Modificare',
            campuri: [ { den: 'Etapa', vechi: 'Inițiere caz', nou: 'Evaluare inițială' } ] }
        ];
      }
    });
  }

  /* ------------------------------------------------------------------ lista
     Reproduce owa-case-management-list din platformă: titlul cu cele două
     butoane, filtrele pe două rânduri, tabelul nex-table cu paginare și meniul
     „⋯" de pe rând. Componentele (buton, input, selector punctat, date picker,
     badge de contur) urmează clasele spartan din owa — vezi css/app.css, „es-". */
  var stL = {
    q: '', deLa: '', panaLa: '',
    stari: ['Activ'], etape: [],
    localitate: '', manager: '', functii: [], risc: '',
    selectate: [],
    pagina: 1, marimePagina: 10,
    meniu: null            /* selectorul deschis: 'stari', 'etape', 'localitate'... */
  };

  /* Culoarea bulinei din owa-outline-badge, după hărțile din
     case-management-status și case-management-phase. „Suspendat" e o
     propunere a machetei, fără corespondent în platformă. */
  var BULINA_STARE = {
    'Activ': 'success', 'Închis planificat': 'tertiary',
    'Închise neplanificat': 'destructive', 'Închis neplanificat': 'destructive',
    'Suspendat': 'warning'
  };
  var BULINA_ETAPA = {
    Initiation: 'success', InitialEvaluation: 'warning', ComplexEvaluation: 'default',
    PiaPreparation: 'destructive', PiaExecution: 'tertiary', Execution: 'muted'
  };

  var badgeContur = ES.badgeContur;

  function renderLista(root) {
    stL.meniu = null;
    ES.inchideMeniuRand();
    deseneazaLista(root);
  }

  function deseneazaLista(root) {
    pregateste();
    var rr = function () { deseneazaLista(root); };
    ES.leaga(stL, rr, '#/cazuri');
    ES.randeaza(root, function () {
      var functii = functiileCuCazuri();
      stL.functii = stL.functii.filter(function (f) { return functii.indexOf(f) !== -1; });
      var randuri = DB.cazuri.filter(filtreaza);
      var pag = ES.pagineaza(randuri);
      var azi = UI.acum().slice(0, 10);
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      ecran.appendChild(el('div.es-head', [
        el('h1.es-h1', 'Gestionarea cazurilor'),
        el('div.es-head__act', [
          el('button.es-btn', { type: 'button', disabled: stL.selectate.length === 0 },
            'Transferă cazurile selectate (' + stL.selectate.length + ')'),
          el('a.es-btn', { href: '#/caz-nou' }, [ Icons.el('circlePlus'), 'Adaugă caz' ])
        ])
      ]));

      /* Primul rând de filtre: căutare, interval de date, stări, etape. */
      ecran.appendChild(el('div.es-filters', [
        ES.cautare('cz-cautare', 'q', 'Caută după Cod, IDNP/BP, Telefon, Email'),
        ES.campData('De la', 'deLa', { max: stL.panaLa || azi }),
        ES.campData('Până la', 'panaLa', { min: stL.deLa, max: azi }),
        ES.campSelector('Stări', {
          cheie: 'stari', filtru: true, titlu: 'Statut', max: 2, ales: stL.stari,
          optiuni: starileExistente().map(function (s) {
            return { value: s, text: s, continut: function () { return badgeContur(s, BULINA_STARE[s]); } };
          }),
          schimba: function (v) { stL.stari = v; }
        }),
        ES.campSelector('Etape', {
          cheie: 'etape', filtru: true, titlu: 'Etapa', max: 2, ales: stL.etape,
          optiuni: DB.etapeCaz.map(function (f) {
            return { value: f.den, text: f.den,
                     continut: function () { return badgeContur(f.den, BULINA_ETAPA[f.key]); } };
          }),
          schimba: function (v) { stL.etape = v; }
        })
      ]));

      /* Al doilea rând: localitate, manager, riscuri — câte o singură valoare. */
      ecran.appendChild(el('div.es-filters.es-filters--2', [
        ES.campSelector('Localitate (ASC)', {
          cheie: 'localitate', unic: true, cautare: true, lat: true,
          ales: stL.localitate ? [ stL.localitate ] : [],
          optiuni: NOM.localitateASC.map(function (x) { return { value: x, text: x }; }),
          schimba: function (v) { stL.localitate = v[0] || ''; }
        }),
        ES.campSelector('Manager de Caz', {
          cheie: 'manager', unic: true, cautare: true,
          ales: stL.manager ? [ stL.manager ] : [],
          optiuni: DB.utilizatori.map(function (u) { return { value: u.id, text: u.nume }; }),
          schimba: function (v) { stL.manager = v[0] || ''; }
        }),
        ES.campSelector('Funcția', {
          cheie: 'functii', cautare: true, ales: stL.functii,
          optiuni: functii.map(function (x) { return { value: x, text: x }; }),
          schimba: function (v) { stL.functii = v; }
        }),
        ES.campSelector('Riscuri de vulnerabilitate', {
          cheie: 'risc', unic: true,
          ales: stL.risc ? [ stL.risc ] : [],
          optiuni: NOM.vulnerabilitate.map(function (x) { return { value: x, text: x }; }),
          schimba: function (v) { stL.risc = v[0] || ''; }
        })
      ]));

      ecran.appendChild(tabelCazuri(randuri, pag.vizibile, rr));
      ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini, stL.selectate.length));
    });
  }

  /* nex-table: container cu bordură și colțuri rotunjite, antet fix, rânduri
     de 8px padding. Lățimile coloanelor sunt cele din columns.ts. */
  function tabelCazuri(randuri, pagina, rr) {
    var ids = randuri.map(function (c) { return c.id; });
    var alese = ids.filter(function (id) { return stL.selectate.indexOf(id) !== -1; }).length;
    var toate = ES.bifa(ids.length > 0 && alese === ids.length, 'Selectează tot', function (bifat) {
      stL.selectate = bifat
        ? stL.selectate.concat(ids.filter(function (id) { return stL.selectate.indexOf(id) === -1; }))
        : stL.selectate.filter(function (id) { return ids.indexOf(id) === -1; });
      rr();
    });
    toate.indeterminate = alese > 0 && alese < ids.length;

    var coloane = [
      { den: toate, w: 40 },
      { den: 'Cod', w: 160 },
      { den: 'Nume' },
      { den: 'IDNP/BP', w: 128 },
      { den: 'Manager de Caz', w: 208 },
      { den: 'Statut', w: 256 },
      { den: 'Etapa', w: 224 },
      { den: 'Data inițierii', w: 128 },
      { den: 'Data ultimei monitorizări și revizuire', w: 160 },
      { den: '', w: 80 }
    ];

    var corp = !pagina.length
      ? [ el('tr', { style: 'height:' + stL.marimePagina * 42 + 'px' },
          el('td.es-table__empty', { colspan: coloane.length }, 'Nu sunt date')) ]
      : pagina.map(function (c) {
          var ales = stL.selectate.indexOf(c.id) !== -1;
          var u = DB.user(c.manager);
          /* Meniul de pe rând, ca în columns.ts: Editare pe cazul activ, Vizualizare în rest. */
          var editare = c.status === 'Activ';
          return el('tr', { 'data-state': ales ? 'selected' : null }, [
            el('td', ES.bifa(ales, 'Selectează ' + c.id, function (bifat) {
              if (bifat) stL.selectate.push(c.id);
              else stL.selectate = stL.selectate.filter(function (x) { return x !== c.id; });
              rr();
            })),
            el('td', el('a.es-cell.es-cell--link', { href: '#/caz/' + c.id }, c.id)),
            el('td', el('span.es-cell.es-cell--name', c.beneficiar ? String(c.beneficiar).toUpperCase() : '')),
            el('td', el('span.es-cell', c.idnp ? mascheazaIdnp(c.idnp) : '')),
            el('td', u ? u.nume : ''),
            el('td', badgeContur(c.status, BULINA_STARE[c.status])),
            el('td', badgeContur(DB.etapaDen(c), BULINA_ETAPA[DB.etapaKey(c)])),
            el('td', el('span.es-cell', UI.dataRo(c.dataCreare))),
            el('td', c.ultimaMonitorizare ? UI.dataRo(c.ultimaMonitorizare) : ''),
            el('td', ES.butonRand(c.id, 'Acțiuni pentru ' + c.id, function () {
              return [ { ico: editare ? 'pencil' : 'eye', text: editare ? 'Editare' : 'Vizualizare',
                         href: '#/caz/' + c.id } ];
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

  /* Lista maschează IDNP-ul: 09716****2670. Codurile temporare, date persoanelor
     fără IDNP, se arată întregi — nu sunt date personale de protejat. */
  function mascheazaIdnp(idnp) {
    if (!idnp) return '—';
    if (String(idnp).indexOf('TMP-') === 0) return idnp;
    return DB.idnpMascat(idnp);
  }

  /* Filtrul de stări oferă doar stările chiar prezente în date. */
  function starileExistente() {
    var out = [];
    DB.cazuri.forEach(function (c) { if (out.indexOf(c.status) === -1) out.push(c.status); });
    return out;
  }

  /* Funcția managerului curent al cazului, din cartela lui de utilizator: la transfer, cazul trece
     la funcția noului manager. */
  function functiaCaz(c) { return DBPlatforma.functiaManagerului(c.manager); }

  /* Filtrul „Funcția" oferă doar funcțiile managerilor de caz care au cazuri. */
  function functiileCuCazuri() {
    var out = [];
    DB.cazuri.forEach(function (c) { var f = functiaCaz(c); if (f && out.indexOf(f) === -1) out.push(f); });
    return out.sort(function (a, b) { return a.localeCompare(b, 'ro'); });
  }

  function filtreaza(c) {
    if (stL.q) {
      var hay = [c.id, c.idnp, c.beneficiar].join(' ').toLowerCase();
      if (hay.indexOf(stL.q.toLowerCase()) === -1) return false;
    }
    if (stL.deLa && c.dataCreare < stL.deLa) return false;
    if (stL.panaLa && c.dataCreare > stL.panaLa) return false;
    if (stL.stari.length && stL.stari.indexOf(c.status) === -1) return false;
    if (stL.etape.length && stL.etape.indexOf(DB.etapaDen(c)) === -1) return false;
    if (stL.localitate && c.localitateASC !== stL.localitate) return false;
    if (stL.manager && c.manager !== stL.manager) return false;
    if (stL.functii.length && stL.functii.indexOf(functiaCaz(c)) === -1) return false;
    if (stL.risc) {
      var are = (c.vulnerabilitati || []).some(function (v) {
        var d = DB.vuln(v.id); return d && d.den === stL.risc;
      });
      if (!are) return false;
    }
    return true;
  }

  /* --------------------------------------------------- inițierea cazului */
  function renderCreare(root) {
    pregateste();
    var d = {
      data: '2026-08-20', ora: '09:40', localitateASC: '', tipInitiere: '', comentarii: '',
      sesizantAnonim: false, beneficiar: null, reprezentant: false,
      contact: { prenume: '', nume: '', telefon: '', email: '' },
      interventieCriza: false, acordSemnat: false, refuzVictima: false
    };

    deseneaza();

    function deseneaza() {
      UI.clear(root);

      root.appendChild(el('div.pagehead-back', [
        el('a.userhead__back', { href: '#/cazuri' }, '←'),
        el('h1', 'Inițierea cazului'),
        el('span.badge.badge--ok', [ el('span.dot.dot--ok'), ' Inițiere caz' ])
      ]));
      root.appendChild(el('p.t-sm.t-mute.mb-16',
        [ 'Manager de Caz ', el('b', (DB.user(App.rol().utilizator) || {}).nume || '—') ]));

      root.appendChild(el('div.card', [
        el('div.card__head', el('h2', 'Detalii inițiere')),
        el('div.card__body', [
          el('div.formgrid', [
            UI.field({ label: 'Data inițierii cazului', obligatoriu: true, tip: 'date', value: d.data,
              onchange: function (e) { d.data = e.target.value; act(); } }),
            UI.field({ label: 'Ora completării', obligatoriu: true, value: d.ora,
              oninput: function (e) { d.ora = e.target.value; act(); } })
          ]),
          el('div.formgrid.mt-12', [
            UI.field({ label: 'Localitate', obligatoriu: true, tip: 'select', value: d.localitateASC,
              optiuni: NOM.localitateASC,
              onchange: function (e) { d.localitateASC = e.target.value; act(); } })
          ]),
          el('div.formgrid.mt-12', [
            UI.field({ label: 'Tip inițiere caz', obligatoriu: true, tip: 'select', value: d.tipInitiere,
              optiuni: NOM.tipInitiereCaz,
              onchange: function (e) { d.tipInitiere = e.target.value; act(); } })
          ]),
          el('div.mt-12', UI.field({ label: 'Comentarii', tip: 'textarea', rows: 3, value: d.comentarii, wide: true,
            onchange: function (e) { d.comentarii = e.target.value; } }))
        ])
      ]));

      root.appendChild(el('div.card', [
        el('div.card__head', [
          el('h2', 'Detalii despre beneficiar'),
          /* Comutatorul e la persoana a doua — privește persoana care sesizează, nu
             beneficiarul. Beneficiarul rămâne obligatoriu: nu există caz fără el. */
          el('label.toggle', [
            el('span', 'Rămâneți anonim la momentul sesizării'),
            el('input', { type: 'checkbox', checked: d.sesizantAnonim,
              onchange: function (e) { d.sesizantAnonim = e.target.checked; deseneaza(); } })
          ])
        ]),
        el('div.card__body', [
          el('div', [
                d.sesizantAnonim
                  ? el('div.alert.alert--info.mb-8', [ el('span.alert__ico', 'ℹ'),
                      el('div', 'Persoana care a sesizat rămâne anonimă. Beneficiarul cazului se ' +
                        'alege în continuare — un caz nu poate exista fără el.') ])
                  : null,
                d.beneficiar
                  ? el('div.hstack.mb-8', [
                      el('b', String(d.beneficiar.nume + ' ' + d.beneficiar.prenume).toUpperCase()),
                      el('span.t-mono.t-mute', d.beneficiar.idnp || d.beneficiar.tempId),
                      el('button.btn.btn--sm', { onclick: function () { d.beneficiar = null; deseneaza(); } }, 'Schimbă')
                    ])
                  : el('button.btn', { onclick: function () {
                      ScreenUsers.alege({}, function (b) {
                        if (!b) return;
                        /* Un beneficiar are cel mult UN caz activ. Dacă are deja
                           unul deschis, cazul nou nu se poate iniția pe el. */
                        var activ = DB.cazuri.filter(function (cz) {
                          return cz.idnp === b.idnp && cz.status !== 'Închis';
                        })[0];
                        if (activ) {
                          UI.toast('Caz activ existent',
                            String(b.nume + ' ' + b.prenume).toUpperCase() + ' are deja cazul ' +
                            activ.id + ' (' + DB.etapaDen(activ) + '). Un beneficiar poate avea ' +
                            'un singur caz activ — continuați în cazul existent.', 'warn');
                          return;
                        }
                        d.beneficiar = b;
                        deseneaza();
                      });
                    } }, '⊕ Alegeți beneficiarul'),
                el('label.check.mt-12', [
                  el('input', { type: 'checkbox', checked: d.reprezentant,
                    onchange: function (e) { d.reprezentant = e.target.checked; } }),
                  el('span', 'Dacă persoana este reprezentantul beneficiarului bifați aici')
                ])
              ]),

          el('h3.mt-20', 'Persoana de contact în caz de urgență'),
          el('div.formgrid.mt-8', [
            UI.field({ label: 'Prenume', value: d.contact.prenume,
              oninput: function (e) { d.contact.prenume = e.target.value; } }),
            UI.field({ label: 'Nume', value: d.contact.nume,
              oninput: function (e) { d.contact.nume = e.target.value; } })
          ]),
          el('div.formgrid.mt-12', [
            campTelefon('Telefon', d.contact, 'telefon'),
            UI.field({ label: 'Email', value: d.contact.email,
              oninput: function (e) { d.contact.email = e.target.value; } })
          ])
        ])
      ]));

      root.appendChild(el('div.mt-16', [
        el('label.toggle.toggle--left', [
          el('span', 'Intervenție de criză'),
          el('input', { type: 'checkbox', checked: d.interventieCriza,
            onchange: function (e) { d.interventieCriza = e.target.checked; } })
        ]),
        el('label.check.mt-12', [
          el('input', { type: 'checkbox', checked: d.acordSemnat,
            onchange: function (e) { d.acordSemnat = e.target.checked; } }),
          el('span', 'Acordul de prelucrare a datelor cu caracter personal a fost semnat și este la manager de caz')
        ]),
        el('label.check.mt-8', [
          el('input', { type: 'checkbox', checked: d.refuzVictima,
            onchange: function (e) { d.refuzVictima = e.target.checked; } }),
          el('span', 'Subiectul datelor cu caracter personal este victima violenței sau infracțiunii ' +
            'și refuză să semneze acordul privind prelucrarea datelor cu caracter personal')
        ])
      ]));

      root.appendChild(el('div.formactions', [
        el('button.btn', { onclick: function () { salveaza(false); } }, 'Salvare'),
        el('button.btn.btn--primary', { id: 'btn-pas', disabled: !valid(),
          onclick: function () { salveaza(true); } }, 'Următorul pas')
      ]));
    }

    function valid() { return !!(d.data && d.ora && d.localitateASC && d.tipInitiere && d.beneficiar); }
    function act() { var b = document.getElementById('btn-pas'); if (b) b.disabled = !valid(); }

    function salveaza(inainte) {
      var cod = codNou();
      var caz = {
        id: cod, idnp: d.beneficiar ? d.beneficiar.idnp : '',
        beneficiar: d.beneficiar ? d.beneficiar.nume + ' ' + d.beneficiar.prenume : '',
        org: 'ASC-CHI-B', manager: App.rol().utilizator,
        status: 'Activ', etapa: inainte ? 'Evaluare inițială' : 'Inițiere caz',
        dataCreare: d.data, vulnerabilitati: [],
        ultimaMonitorizare: '', ultimaRevizuire: '', ultimaModificare: UI.acum(),
        faraAcordDate: d.refuzVictima, gospodarie: '', serviciu: null,
        localitateASC: d.localitateASC, sesizantAnonim: d.sesizantAnonim, reprezentant: d.reprezentant,
        interventieCriza: d.interventieCriza, persoanaContact: d.contact,
        documente: [], sesizari: [], inchidere: null,
        activitate: [ { tip: 'creare', user: App.rol().utilizator, data: UI.acum(), titlu: 'Creare',
          campuri: [ { den: 'Data inițierii', nou: UI.dataRo(d.data) }, { den: 'Ora inițierii', nou: d.ora } ] } ]
      };
      DB.cazuri.push(caz);
      UI.toast('Caz creat', 'Cod ' + cod, 'ok');
      location.hash = '#/caz/' + cod;
    }
  }

  function codNou() {
    var alfabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    var s = '';
    for (var i = 0; i < 13; i++) s += alfabet.charAt((i * 7 + DB.cazuri.length * 3) % alfabet.length);
    return s;
  }

  function campTelefon(eticheta, obiect, cheie) {
    return el('div.field', [
      el('label', eticheta),
      el('div.phone', [
        el('span.phone__pre', '+373'),
        el('input.phone__in', { value: obiect[cheie], placeholder: '79876548',
          oninput: function (e) { obiect[cheie] = e.target.value; } })
      ])
    ]);
  }

  /* Datele se pregătesc la încărcarea modulului, nu la prima afișare a unui ecran.
     Altfel cazurile de test și beneficiarii lor lipsesc din celelalte module până
     când cineva trece mai întâi prin Gestionarea cazurilor. */
  pregateste();

  return {
    renderLista: renderLista, renderCreare: renderCreare,
    /* folosite de ecranul de detaliu, care e a doua jumătate a aceluiași modul */
    NOM: NOM, ACTIUNI: ACTIUNI, culoareEtapa: culoareEtapa, pregateste: pregateste,
    BULINA_STARE: BULINA_STARE, BULINA_ETAPA: BULINA_ETAPA
  };
})();
