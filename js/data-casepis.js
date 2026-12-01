/* Date mock pentru „Caz PIS” (Nivel 2), extrase din codul sursă real
   (owa/domains/case-pis — modele TS + i18n/ro.json). Fluxul de referire, rolurile și
   statusurile de mai jos reproduc exact platforma existentă — NU cele 7 etape cu
   „Direcție de profil” / „Specialist” descrise în ToR RO (UC-CASE3-23), care nu au
   corespondent în cod. */

(function () {

  /* CasePiasPhases — 5 etape reale */
  DB.etapePis = [
    { key: 'Referral',        den: 'Referire' },
    { key: 'ServiceEvaluation',den: 'Evaluare în serviciu' },
    { key: 'PiasPreparation', den: 'Elaborare PIS' },
    { key: 'PiasExecution',   den: 'Monitorizare și revizuire PIS' },
    { key: 'Execution',       den: 'Închiderea cazului' }
  ];
  DB.etapaPisIndex = function (key) { for (var i = 0; i < DB.etapePis.length; i++) if (DB.etapePis[i].key === key) return i; return 0; };
  DB.etapaPisDen = function (key) { for (var i = 0; i < DB.etapePis.length; i++) if (DB.etapePis[i].key === key) return DB.etapePis[i].den; return key; };

  /* ReferralSteps — cei 5 pași reali ai sub-fluxului de Referire, cu rolul care acționează.
     Roluri reale: Boss / ServiceBoss / ServiceManager — mapate pe rolurile deja existente în
     machetă: sef_stas (Șef STAS) = Boss, sef_srv (Șef Serviciu) = ServiceBoss,
     mc_srv (Manager de caz în serviciu) = ServiceManager. */
  DB.pasiReferire = [
    { key: 'AssignServiceBoss',        den: 'Atribuire șef serviciu',              rol: 'sef_stas', ac: 'Boss' },
    { key: 'AssignServiceManager',     den: 'Atribuire manager de caz în serviciu', rol: 'sef_srv',  ac: 'ServiceBoss' },
    { key: 'ServiceManagerDecision',   den: 'Examinare dosar',                     rol: 'mc_srv',   ac: 'ServiceManager' },
    { key: 'ServiceBossRecommendation',den: 'Recomandare șef de serviciu',         rol: 'sef_srv',  ac: 'ServiceBoss' },
    { key: 'BossDecision',             den: 'Luare deciziei',                      rol: 'sef_stas', ac: 'Boss' }
  ];
  DB.pasReferireIndex = function (key) { for (var i = 0; i < DB.pasiReferire.length; i++) if (DB.pasiReferire[i].key === key) return i; return 0; };

  /* CasePiasStatuses (examinare/recomandare/decizie) și PiasDetailsStatuses (statutul general) */
  DB.culoareStatusPis = function (status) {
    return { 'Fără': 'mute', 'Incomplet': 'warn', 'Admis': 'ok', 'Neadmis': 'err', 'Complet': 'ok',
             'Închis neplanificat': 'err', 'Lista de așteptare': 'mute', 'Activ': 'warn',
             'Închis planificat': 'ok', 'În lucru': 'warn', 'Suspendat': 'err', 'În lista de așteptare': 'mute' }[status] || 'mute';
  };

  DB.motiveNeadmitere = [
    'Beneficiarul nu întrunește criteriile de eligibilitate ale serviciului',
    'Dosar incomplet după termenul de completare',
    'Serviciul nu corespunde nevoilor identificate în PIA',
    'Beneficiarul a refuzat serviciul'
  ];

  DB.motiveSuspendarePis = ['Beneficiar plecat peste hotare', 'Spitalizare de lungă durată',
    'Refuz temporar al serviciilor', 'Imposibilitate de contact', 'Alt motiv'];

  /* ---- dosare PIS ---- */
  DB.cazuriPis = [
    {
      id: 'REF-2026-0064', caz: '7HQ2M4XKPVDNL', idnp: '2003001234567', beneficiar: 'Ceban Maria',
      org: 'STAS-CHI', serviciu: 's4', dataCreare: '2026-02-20',
      etapa: 'PiasExecution', statutGeneral: 'Admis',
      /* stare sub-flow Referire — pas curent + statusuri intermediare + roluri atribuite */
      referire: {
        pas: 'BossDecision', finalizata: true,
        sefServiciu: 'u7', managerServiciu: 'u8',
        examinare: 'Complet', examinareComentariu: '',
        recomandare: 'Admis', recomandareComentariu: '',
        decizie: 'Admis', decizieComentariu: '', motivNeadmis: null,
        arePlata: true, tipPlata: 'Plată parțială',
        istoric: [
          { data: '2026-02-20 10:00', text: 'Referirea a fost actualizată cu succes — atribuit Șef Serviciu Mariana Lungu' },
          { data: '2026-02-24 09:15', text: 'Atribuit Manager de caz în serviciu: Dumitru Andrieș' },
          { data: '2026-02-27 16:20', text: 'Examinare dosar: Complet' },
          { data: '2026-03-01 10:10', text: 'Recomandare șef serviciu: Admis' },
          { data: '2026-03-02 09:00', text: 'Decizie: Admis · tip plată: Plată parțială' }
        ]
      },
      requirements: [
        { den: 'Îngrijire personală zilnică', confirmed: true, activitati: [
          { name: 'Vizite de îngrijire la domiciliu', status: 'Admis', startDate: '2026-03-05', endDate: '2027-03-05',
            frequencyCount: 3, frequencyPeriod: 'Săptămână', responsiblePerson: 'Ana Popescu', job: 'Asistent social' }
        ]}
      ],
      documente: [], sesizari: []
    },
    {
      id: 'REF-2026-0088', caz: 'B3RTY8WZCLFKQ', idnp: '2001007654321', beneficiar: 'Ursu Vasile',
      org: 'STAS-BAL', serviciu: 's3', dataCreare: '2026-07-10',
      etapa: 'Referral', statutGeneral: 'În lucru',
      referire: {
        pas: 'ServiceManagerDecision', finalizata: false,
        sefServiciu: 'u7', managerServiciu: 'u9',
        examinare: null, examinareComentariu: '',
        recomandare: null, recomandareComentariu: '',
        decizie: null, decizieComentariu: '', motivNeadmis: null,
        arePlata: true, tipPlata: null,
        istoric: [
          { data: '2026-07-10 11:02', text: 'Referirea a fost actualizată cu succes — atribuit Șef Serviciu Mariana Lungu' },
          { data: '2026-07-13 10:15', text: 'Atribuit Manager de caz în serviciu: Cristina Melnic' }
        ]
      },
      requirements: [], documente: [], sesizari: []
    },
    {
      id: 'REF-2026-0071', caz: 'M5NGD1SVXJHTR', idnp: '2015003344556', beneficiar: 'Rotaru Alexandra',
      org: 'STAS-CHI', serviciu: 's5', dataCreare: '2026-06-01',
      etapa: 'Referral', statutGeneral: 'Lista de așteptare',
      referire: {
        pas: 'BossDecision', finalizata: true,
        sefServiciu: 'u7', managerServiciu: 'u8',
        examinare: 'Complet', examinareComentariu: '',
        recomandare: 'Lista de așteptare', recomandareComentariu: 'Serviciul e la capacitate maximă în această perioadă.',
        decizie: 'Lista de așteptare', decizieComentariu: 'Va fi reevaluat la eliberarea unui loc.', motivNeadmis: null,
        arePlata: false, tipPlata: null,
        istoric: [
          { data: '2026-06-01 09:14', text: 'Referirea a fost actualizată cu succes — atribuit Șef Serviciu Mariana Lungu' },
          { data: '2026-06-03 08:22', text: 'Atribuit Manager de caz în serviciu: Dumitru Andrieș' },
          { data: '2026-06-10 14:00', text: 'Examinare dosar: Complet' },
          { data: '2026-06-12 10:00', text: 'Recomandare șef serviciu: Lista de așteptare' },
          { data: '2026-06-14 09:00', text: 'Decizie: Lista de așteptare' }
        ]
      },
      requirements: [], documente: [], sesizari: []
    },
    {
      id: 'REF-2026-0090', caz: 'Z9KPLW6QYBFDC', idnp: '', beneficiar: 'Necunoscut (TMP-000031)',
      org: 'STAS-CHI', serviciu: 's1', dataCreare: '2026-07-24',
      etapa: 'Referral', statutGeneral: 'În lucru',
      referire: {
        pas: 'AssignServiceManager', finalizata: false,
        sefServiciu: 'u7', managerServiciu: null,
        examinare: null, examinareComentariu: '',
        recomandare: null, recomandareComentariu: '',
        decizie: null, decizieComentariu: '', motivNeadmis: null,
        arePlata: false, tipPlata: null,
        istoric: [ { data: '2026-07-24 17:50', text: 'Referirea a fost actualizată cu succes — atribuit Șef Serviciu Mariana Lungu' } ]
      },
      requirements: [], documente: [], sesizari: []
    },
    {
      id: 'REF-2025-0904', caz: 'J8CWQ2LDKPNRV', idnp: '2001007654321', beneficiar: 'Ursu Vasile',
      org: 'STAS-BAL', serviciu: 's3', dataCreare: '2025-09-05',
      etapa: 'Execution', statutGeneral: 'Închis planificat',
      referire: {
        pas: 'BossDecision', finalizata: true,
        sefServiciu: 'u7', managerServiciu: 'u9',
        examinare: 'Complet', recomandare: 'Admis', decizie: 'Admis', motivNeadmis: null,
        arePlata: true, tipPlata: 'Plată integrală',
        istoric: [ { data: '2025-09-05 10:00', text: 'Caz PIS finalizat' } ]
      },
      requirements: [], documente: [], sesizari: []
    }
  ];

  DB.cazPis = function (id) { for (var i = 0; i < DB.cazuriPis.length; i++) if (DB.cazuriPis[i].id === id) return DB.cazuriPis[i]; return null; };
})();
