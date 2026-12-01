/* Structura reală a Managementului de caz Nivel 1 (`case-management`), extrasă din codul sursă
   eSocial aflat în producție (owa/domains/case-management — modele TS + i18n/ro.json).
   Terminologia, etapele, statusurile și acțiunile de mai jos reproduc exact platforma existentă.
   Ce NU există încă în cod e marcat explicit „propunere Iterația 3" în notele de trasabilitate,
   nu în datele de-aici. */

(function () {

  /* ---- nomenclatoare reale (owa/domains/case-management/data/models/case-management.ts) ---- */
  DB.nom.tipInitiereCaz = ['Autosesizare', 'Sesizare de la cetățean', 'Sesizare instituțională',
                           'Referire de la alt serviciu', 'Solicitare directă a beneficiarului'];
  /* MonitorizationChannel — exact cele 3 valori din enum, fără altele */
  DB.nom.canalMonitorizare = ['La domiciliu', 'În persoană (în afara domiciliului)', 'Prin telefon'];
  DB.nom.categorieSesizare = ['Violență în familie', 'Copil în situație de risc', 'Persoană vârstnică fără îngrijire',
                              'Lipsa mijloacelor de trai', 'Abuz sau neglijare', 'Consum de substanțe', 'Altă categorie'];
  /* documents.fields — Tip document */
  DB.nom.tipDocument = ['Buletin de identitate', 'Certificat de dizabilitate', 'Anchetă socială',
                        'Certificat medical', 'Acord de prelucrare a datelor', 'Plan Individual de Asistență',
                        'Decizie administrativă', 'Alt document'];
  /* MeasuresTypes: services / activity / payment / coordination / counseling */
  DB.nom.tipMasura = ['Referire la servicii sociale', 'Referire la alte servicii', 'Prestatii sociale',
                      'Coordonare intre institutii si servicii', 'Consiliere'];
  /* ManagementTypes: Personal / Family — doar acestea două */
  DB.nom.tipManagementCaz = ['Personal', 'Familial'];
  DB.nom.responsabilPIA = ['Manager de caz', 'Manager de caz în serviciu', 'Beneficiar', 'Membru al familiei', 'Prestator'];
  /* MeasureStatuses: None/OnHold/Referenced/Admitted/NotAdmitted/Completed/Cancelled/InWork/Suspended/Inactive */
  DB.nom.statusMasura = ['Nou', 'În așteptare', 'Referit', 'Admis', 'Neadmis', 'Realizat', 'Anulat', 'În lucru', 'Suspendat', 'Inactiv'];
  /* CaseManagementStatuses reale — NU există „Suspendat” la Nivel 1, doar la PIS (Nivel 2) */
  DB.nom.statusCaz = ['Activ', 'Închis planificat', 'Închise neplanificat'];

  DB.limitaFisier = '10.00 MB';
  DB.formateFisier = '.pdf, application/pdf, .docx, application/vnd.openxmlformats-officedocument.wordprocessingml.document, ' +
                     '.xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, .jpg, .jpeg, image/jpeg, .png, image/png';

  /* CaseManagementPhases — 6 etape, exact ca tab-urile din interfața reală (case-management-phase-navigation) */
  DB.etapeCaz = [
    { key: 'Initiation',       den: 'Inițiere caz' },
    { key: 'InitialEvaluation',den: 'Evaluare inițială' },
    { key: 'ComplexEvaluation',den: 'Evaluare complexă' },
    { key: 'PiaPreparation',   den: 'Elaborare PIA' },
    { key: 'PiaExecution',     den: 'Monitorizare și revizuire PIA' },
    { key: 'Execution',        den: 'Închiderea cazului' }
  ];

  /* IDNP mascat, ca în lista reală: 09716****2670 */
  DB.idnpMascat = function (idnp, bp) {
    if (!idnp) return bp ? 'BP*****' + String(bp).slice(-2) : '—';
    var s = String(idnp);
    return s.slice(0, 5) + '****' + s.slice(-4);
  };

  /* CaseManagementStatuses — culoarea reală din case-management-status.component.ts:
     Start=success(verde), Finished=tertiary(gri), Closed=destructive(roșu) */
  DB.culoareStatusCaz = function (status) {
    return { 'Activ': 'ok', 'Închis planificat': 'mute', 'Închise neplanificat': 'err' }[status] || 'mute';
  };

  /* culoarea bulinei de etapă în lista de cazuri — nu are corespondent explicit în cod,
     doar convenție vizuală de machetă */
  DB.culoareEtapa = function (key) {
    return { Initiation: 'ok', InitialEvaluation: 'warn', ComplexEvaluation: 'warn',
             PiaPreparation: 'info', PiaExecution: 'mute', Execution: 'mute' }[key] || 'mute';
  };

  /* ---- conținutul etapelor, pe caz — câmpurile respectă exact modelele TS reale
     (InitialCasePhase, InitialEvaluationPhase, ComplexEvaluationPhase, PiaPreparationPhase, PiaExecutionPhase) */
  var continut = {
    '7HQ2M4XKPVDNL': {
      initiere: { data: '2026-02-10', ora: '09:14', localitate: 'ASC Botanica', tip: 'Sesizare instituțională',
                  acordSemnat: true, restrictedAcord: false },
      evalInit: { data: '2026-02-14', risks: ['Dizabilitate și etate', 'Sărăcie extremă'], emd: [] },
      evalComplexa: { data: '2026-02-21',
        risks: [
          { den: 'Dizabilitate și etate', confirmed: true,
            interventionMeasures: [ { type: 'Referire la servicii sociale', locationName: 'STAS Chișinău' } ] },
          { den: 'Sărăcie extremă', confirmed: true,
            interventionMeasures: [ { type: 'Prestatii sociale', locationName: 'ASC Botanica' } ] }
        ], emd: [] },
      pia: { data: '2026-02-28', risks: [
        { den: 'Dizabilitate și etate', confirmed: true, interventionMeasures: [
          { name: 'Îngrijire socială la domiciliu', type: 'Referire la servicii sociale',
            managementType: 'Personal', isManagerResponsible: false, responsabilPIA: 'Manager de caz în serviciu',
            locationName: 'STAS Chișinău', from: '2026-03-05', to: '2027-03-05', isLifeTime: false,
            comment: 'Trei vizite pe săptămână, program stabilit cu beneficiarul.', status: 'Admis' }
        ]},
        { den: 'Sărăcie extremă', confirmed: true, interventionMeasures: [
          { name: 'Ajutor social lunar', type: 'Prestatii sociale', managementType: 'Personal',
            isManagerResponsible: true, responsabilPIA: 'Manager de caz',
            locationName: 'ASC Botanica', from: '2026-03-01', to: '2026-12-31', isLifeTime: false,
            comment: 'Reevaluare la fiecare 6 luni.', status: 'Admis' }
        ]}
      ]},
      monitorizare: { monitorizationVersion: 4, monitorizationDate: '2026-07-15', monitorizationChannel: 'La domiciliu',
        revisionVersion: 4, revisionDate: '2026-07-15', hasEmergencyIntervention: false,
        risks: [
          { den: 'Dizabilitate și etate', confirmed: true, hasAnyActiveMeasures: true, interventionMeasures: [
            { name: 'Îngrijire socială la domiciliu', type: 'Referire la servicii sociale',
              managementType: 'Personal', responsabilPIA: 'Manager de caz în serviciu',
              locationName: 'STAS Chișinău', from: '2026-03-05', to: '2027-03-05', status: 'Admis',
              revisionMeasureComment: 'Serviciu prestat conform planului, beneficiara mulțumită.',
              istoricComentarii: [
                { version: 3, author: 'Ana Cebotari', createdAt: '2026-06-01', body: 'Frecvența vizitelor a fost mărită la 3 pe săptămână.' },
                { version: 2, author: 'Ana Cebotari', createdAt: '2026-04-20', body: 'Beneficiara solicită schimbarea intervalului orar.' },
                { version: 'Elaborare PIA', author: 'Ana Cebotari', createdAt: '2026-02-28', body: 'Măsură inclusă în PIA.' }
              ] }
          ]},
          { den: 'Sărăcie extremă', confirmed: true, hasAnyActiveMeasures: true, interventionMeasures: [
            { name: 'Ajutor social lunar', type: 'Prestatii sociale', managementType: 'Personal',
              responsabilPIA: 'Manager de caz', locationName: 'ASC Botanica', from: '2026-03-01', to: '2026-12-31',
              status: 'Admis', revisionMeasureComment: 'Plată efectuată lunar, fără întreruperi.',
              istoricComentarii: [ { version: 'Elaborare PIA', author: 'Ana Cebotari', createdAt: '2026-02-28', body: 'Măsură inclusă în PIA.' } ] }
          ]}
        ] },
      sesizari: [
        { data: '2026-02-10', categorie: 'Persoană vârstnică fără îngrijire', autor: 'u1', faza: 'Inițiere caz' },
        { data: '2026-05-04', categorie: 'Lipsa mijloacelor de trai', autor: 'u1', faza: 'Monitorizare și revizuire PIA' }
      ],
      documente: [
        { data: '2026-02-10', tip: 'Acord de prelucrare a datelor', descriere: 'Acord semnat de beneficiar', fisier: 'acord_prelucrare_date.pdf', autor: 'u1' },
        { data: '2026-02-14', tip: 'Anchetă socială', descriere: 'Ancheta socială la domiciliu', fisier: 'ancheta_sociala_14022026.pdf', autor: 'u1' },
        { data: '2026-02-21', tip: 'Certificat de dizabilitate', descriere: 'Grad accentuat, valabil până în 2027', fisier: 'certificat_CD-114552.pdf', autor: 'u1' }
      ]
    },

    'B3RTY8WZCLFKQ': {
      initiere: { data: '2026-01-19', ora: '11:02', localitate: 'ASC Bălți nr.1', tip: 'Autosesizare', acordSemnat: true, restrictedAcord: false },
      evalInit: { data: '2026-01-24', risks: ['Persoană vârstnică fără sprijin'], emd: [] },
      evalComplexa: { data: '2026-02-02', risks: [
        { den: 'Persoană vârstnică fără sprijin', confirmed: true,
          interventionMeasures: [ { type: 'Referire la servicii sociale', locationName: 'STAS Bălți' } ] }
      ], emd: [] },
      pia: { data: '2026-02-10', risks: [
        { den: 'Persoană vârstnică fără sprijin', confirmed: true, interventionMeasures: [
          { name: 'Centru de zi', type: 'Referire la servicii sociale', managementType: 'Personal',
            isManagerResponsible: false, responsabilPIA: 'Manager de caz în serviciu', locationName: 'STAS Bălți',
            from: '2026-02-14', to: '2027-02-14', isLifeTime: false, comment: 'Participare de trei ori pe săptămână.', status: 'Referit' }
        ]}
      ]},
      monitorizare: { monitorizationVersion: 2, monitorizationDate: '2026-07-02', monitorizationChannel: 'În persoană (în afara domiciliului)',
        revisionVersion: 2, revisionDate: '2026-07-02', hasEmergencyIntervention: false,
        risks: [
          { den: 'Persoană vârstnică fără sprijin', confirmed: true, hasAnyActiveMeasures: true, interventionMeasures: [
            { name: 'Centru de zi', type: 'Referire la servicii sociale', managementType: 'Personal',
              responsabilPIA: 'Manager de caz în serviciu', locationName: 'STAS Bălți', from: '2026-02-14', to: '2027-02-14',
              status: 'Referit', revisionMeasureComment: 'Prezență constantă, stare generală ameliorată.',
              istoricComentarii: [
                { version: 1, author: 'Vadim Ciobanu', createdAt: '2026-05-14', body: 'Prima monitorizare — beneficiarul se adaptează bine.' },
                { version: 'Elaborare PIA', author: 'Vadim Ciobanu', createdAt: '2026-02-10', body: 'Măsură inclusă în PIA.' }
              ] }
          ]}
        ] },
      sesizari: [ { data: '2026-01-19', categorie: 'Persoană vârstnică fără îngrijire', autor: 'u4', faza: 'Inițiere caz' } ],
      documente: [
        { data: '2026-01-19', tip: 'Acord de prelucrare a datelor', descriere: '', fisier: 'acord_ursu.pdf', autor: 'u4' },
        { data: '2026-01-24', tip: 'Anchetă socială', descriere: 'Vizită la domiciliu', fisier: 'ancheta_ursu.pdf', autor: 'u4' }
      ]
    },

    'M5NGD1SVXJHTR': {
      initiere: { data: '2026-05-05', ora: '08:40', localitate: 'ASC Râșcani', tip: 'Sesizare de la cetățean', acordSemnat: true, restrictedAcord: false },
      evalInit: { data: '2026-05-11', risks: ['Copil în situație de risc'], emd: [] },
      evalComplexa: { data: '2026-05-20', risks: [
        { den: 'Copil în situație de risc', confirmed: true,
          interventionMeasures: [ { type: 'Referire la servicii sociale', locationName: 'STAS Chișinău' } ] }
      ], emd: [] },
      pia: { data: '2026-05-28', risks: [
        { den: 'Copil în situație de risc', confirmed: true, interventionMeasures: [
          { name: 'Plasament în centru maternal', type: 'Referire la servicii sociale', managementType: 'Personal',
            isManagerResponsible: false, responsabilPIA: 'Manager de caz în serviciu', locationName: 'STAS Chișinău',
            from: '2026-06-01', to: '2026-12-01', isLifeTime: false, comment: 'În așteptarea deciziei de admitere.', status: 'Referit' }
        ]}
      ]},
      monitorizare: null,
      sesizari: [ { data: '2026-05-05', categorie: 'Copil în situație de risc', autor: 'u3', faza: 'Inițiere caz' } ],
      documente: [ { data: '2026-05-05', tip: 'Acord de prelucrare a datelor', descriere: '', fisier: 'acord_rotaru.pdf', autor: 'u3' } ]
    },

    'Z9KPLW6QYBFDC': {
      initiere: { data: '2026-07-18', ora: '17:44', localitate: 'ASC Botanica', tip: 'Sesizare instituțională',
                  acordSemnat: false, restrictedAcord: true,
                  justificareRestricted: 'Victimă a violenței în familie, refuză semnarea acordului. Intervenție inițiată conform legislației.' },
      evalInit: { data: '2026-07-19', risks: ['Violență în familie'], emd: [] },
      evalComplexa: null, pia: null, monitorizare: null,
      sesizari: [ { data: '2026-07-18', categorie: 'Violență în familie', autor: 'u2', faza: 'Inițiere caz' } ],
      documente: [ { data: '2026-07-18', tip: 'Alt document', descriere: 'Proces-verbal de constatare, IP Botanica', fisier: 'proces_verbal.pdf', autor: 'u2' } ]
    },

    'T4XVR7NMHCGZS': {
      initiere: { data: '2025-11-04', ora: '10:20', localitate: 'ASC Botanica', tip: 'Solicitare directă a beneficiarului', acordSemnat: true, restrictedAcord: false },
      evalInit: { data: '2025-11-10', risks: ['Sărăcie extremă'], emd: [] },
      evalComplexa: { data: '2025-11-22', risks: [
        { den: 'Sărăcie extremă', confirmed: true, interventionMeasures: [ { type: 'Prestatii sociale', locationName: 'ASC Botanica' } ] } ], emd: [] },
      pia: { data: '2025-12-01', risks: [
        { den: 'Sărăcie extremă', confirmed: true, interventionMeasures: [
          { name: 'Ajutor social', type: 'Prestatii sociale', managementType: 'Personal', isManagerResponsible: true,
            responsabilPIA: 'Manager de caz', locationName: 'ASC Botanica', from: '2025-12-01', to: '2026-06-01',
            isLifeTime: false, comment: '', status: 'Neadmis' } ]}
      ]},
      monitorizare: { monitorizationVersion: 1, monitorizationDate: '2026-03-10', monitorizationChannel: 'Prin telefon',
        revisionVersion: 1, revisionDate: '2026-03-10', hasEmergencyIntervention: false, risks: [] },
      sesizari: [], documente: []
    },

    'J8CWQ2LDKPNRV': {
      initiere: { data: '2025-08-22', ora: '14:05', localitate: 'ASC Bălți nr.1', tip: 'Autosesizare', acordSemnat: true, restrictedAcord: false },
      evalInit: { data: '2025-08-28', risks: ['Sărăcie extremă'], emd: [] },
      evalComplexa: { data: '2025-09-05', risks: [ { den: 'Sărăcie extremă', confirmed: true, interventionMeasures: [] } ], emd: [] },
      pia: { data: '2025-09-12', risks: [] },
      monitorizare: { monitorizationVersion: 3, monitorizationDate: '2025-12-15', monitorizationChannel: 'La domiciliu',
        revisionVersion: 3, revisionDate: '2025-12-15', hasEmergencyIntervention: false, risks: [] },
      sesizari: [], documente: []
    }
  };

  /* atașează conținutul, localitatea ASC și tipul de inițiere la fiecare caz */
  DB.cazuri.forEach(function (c) {
    var ct = continut[c.id];
    if (ct) {
      c.initiere = ct.initiere; c.evalInit = ct.evalInit; c.evalComplexa = ct.evalComplexa;
      c.pia = ct.pia; c.monitorizare = ct.monitorizare;
      c.sesizari = ct.sesizari || []; c.documente = ct.documente || [];
    } else {
      c.initiere = { data: c.dataCreare, ora: '09:00', localitate: (DB.org(c.org) || {}).den,
                     tip: 'Autosesizare', acordSemnat: !c.faraAcordDate, restrictedAcord: !!c.faraAcordDate };
      c.evalInit = null; c.evalComplexa = null; c.pia = null; c.monitorizare = null;
      c.sesizari = []; c.documente = [];
    }
    /* realiniere statut la enum-ul real — Nivel 1 nu are „Suspendat” */
    if (c.status === 'Suspendat') c.status = 'Activ';
    if (c.status === 'Închis') c.status = 'Închis planificat';
    c.archiveMeasuresVisible = false;
    c.inTransfer = false;
  });

  /* etapa curentă a cazului — folosește deja cheile reale (Initiation / InitialEvaluation / ...) */
  DB.etapaKey = function (caz) { return caz.etapa || 'Initiation'; };
  DB.etapaDen = function (caz) {
    var k = DB.etapaKey(caz);
    for (var i = 0; i < DB.etapeCaz.length; i++) if (DB.etapeCaz[i].key === k) return DB.etapeCaz[i].den;
    return k;
  };
  DB.etapaIndex = function (key) {
    for (var i = 0; i < DB.etapeCaz.length; i++) if (DB.etapeCaz[i].key === key) return i;
    return 0;
  };

  /* realiniază `caz.etapa` de la denumirile vechi din machetă la cheile reale */
  var mapEtapaVeche = {
    'Înregistrare caz': 'Initiation', 'Evaluare inițială': 'InitialEvaluation',
    'Evaluare complexă': 'ComplexEvaluation', 'Elaborare PIA': 'PiaPreparation',
    'Implementare PIA': 'PiaExecution', 'Monitorizare și revizuire PIA': 'PiaExecution',
    'Închidere planificată': 'Execution', 'Închidere': 'Execution'
  };
  DB.cazuri.forEach(function (c) { if (mapEtapaVeche[c.etapa]) c.etapa = mapEtapaVeche[c.etapa]; });
})();
