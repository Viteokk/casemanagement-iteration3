/* Date mock pentru „Caz PIS” (Nivel 2), după codul de pe DEV (owa: domains/case-pis;
   owa.backend: Handlers/PiasDetails).

   Referirea are două fluxuri, ambele active pe DEV:
     - nou, prin direcția de profil: orice referire nouă începe cu el;
     - vechi, prin serviciu: îl termină referirile începute înainte.
   Nomenclatoarele (necesități, activități, funcții, motive, tip de plată) vin pe DEV din
   DataHub; valorile de aici sunt de test, de verificat. */

(function () {

  /* CasePiasPhases */
  DB.etapePis = [
    { key: 'Referral',         den: 'Referire' },
    { key: 'ServiceEvaluation',den: 'Evaluare în serviciu' },
    { key: 'PiasPreparation',  den: 'Elaborare PIS' },
    { key: 'PiasExecution',    den: 'Monitorizare și revizuire PIS' },
    { key: 'Execution',        den: 'Închiderea cazului' }
  ];
  DB.etapaPisIndex = function (key) { for (var i = 0; i < DB.etapePis.length; i++) if (DB.etapePis[i].key === key) return i; return 0; };
  DB.etapaPisDen = function (key) { return DB.etapePis[DB.etapaPisIndex(key)].den; };

  /* ReferralSteps.
       den       numele pasului (referralSteps); titlu = titlul formularului
       rol       rolul care lucrează la pas; detinator = câmpul din referire cu persoana atribuită
       atribuie  câmpul completat de pas, cu persoane având rolul `alege`; urm = pasul următor
       examinare / recomandare / decizie / acceptare = tipul formularului */
  DB.pasiReferire = [
    /* fluxul nou */
    { key: 'AssignHeadProfileDirectorate', den: 'Asignare direcție de profil', rol: 'sef_stas',
      atribuie: 'sefDirectie', alege: 'Șef direcție de profil', eticheta: 'Alege șeful direcției de profil',
      gol: 'Selectează un șef de direcție', atribuit: 'Șeful direcției de profil atribuit', urm: 'AssignSpecialistProfileDirectorate' },
    { key: 'AssignSpecialistProfileDirectorate', den: 'Asignare specialist', rol: 'sef_dir', detinator: 'sefDirectie',
      atribuie: 'specialist', alege: 'Specialist direcție de profil', eticheta: 'Alege specialistul direcției de profil',
      gol: 'Selectează un specialist', atribuit: 'Specialistul direcției de profil atribuit', urm: 'SpecialistProfileDirectorateDecision' },
    { key: 'SpecialistProfileDirectorateDecision', den: 'Verificare dosar', rol: 'spec_dir', detinator: 'specialist',
      tip: 'examinare', urm: 'HeadProfileDirectorateRecommendation' },
    { key: 'HeadProfileDirectorateRecommendation', den: 'Recomandare de decizie', rol: 'sef_dir', detinator: 'sefDirectie',
      tip: 'recomandare', urm: 'BossDecision' },
    { key: 'AppointServiceBoss', den: 'Numire șef serviciu', titlu: 'Atribuire șef serviciu', rol: 'sef_stas',
      atribuie: 'sefServiciu', alege: 'Șef Serviciu', eticheta: 'Alege șef serviciu',
      gol: 'Selectează un șef de serviciu', atribuit: 'Sef serviciu atribuit', urm: 'AppointServiceManager' },
    { key: 'AppointServiceManager', den: 'Numire manager de caz în serviciu', titlu: 'Atribuire manager de caz în serviciu',
      rol: 'sef_srv', detinator: 'sefServiciu',
      atribuie: 'managerServiciu', alege: 'Manager de caz în serviciu', eticheta: 'Alege manager de caz în serviciu',
      gol: 'Selectează un manager de caz în serviciu', atribuit: 'Manager de caz în serviciu atribuit', urm: 'ServiceManagerAcceptance' },
    { key: 'ServiceManagerAcceptance', den: 'Acceptare caz', rol: 'mc_srv', detinator: 'managerServiciu', tip: 'acceptare' },
    /* fluxul vechi */
    { key: 'AssignServiceBoss', den: 'Atribuire șef serviciu', rol: 'sef_stas',
      atribuie: 'sefServiciu', alege: 'Șef Serviciu', eticheta: 'Alege șef serviciu',
      gol: 'Selectează un șef de serviciu', atribuit: 'Sef serviciu atribuit', urm: 'AssignServiceManager' },
    { key: 'AssignServiceManager', den: 'Atribuire manager de caz în serviciu', rol: 'sef_srv', detinator: 'sefServiciu',
      atribuie: 'managerServiciu', alege: 'Manager de caz în serviciu', eticheta: 'Alege manager de caz în serviciu',
      gol: 'Selectează un manager de caz în serviciu', atribuit: 'Manager de caz în serviciu atribuit', urm: 'ServiceManagerDecision' },
    { key: 'ServiceManagerDecision', den: 'Examinare dosar', rol: 'mc_srv', detinator: 'managerServiciu',
      tip: 'examinare', urm: 'ServiceBossRecommendation' },
    { key: 'ServiceBossRecommendation', den: 'Recomandare șef de serviciu', rol: 'sef_srv', detinator: 'sefServiciu',
      tip: 'recomandare', urm: 'BossDecision' },
    /* comun */
    { key: 'BossDecision', den: 'Luare deciziei', rol: 'sef_stas', tip: 'decizie' }
  ];
  DB.pasReferire = function (key) {
    return DB.pasiReferire.filter(function (p) { return p.key === key; })[0] || null;
  };
  /* Pasul care a făcut atribuirea curentă; la el se revine prin „Anulare / Refuz atribuire”. */
  DB.pasAtribuire = function (key) {
    return DB.pasiReferire.filter(function (p) { return p.atribuie && p.urm === key; })[0] || null;
  };

  DB.motiveNeadmitere = [
    'Beneficiarul nu întrunește criteriile de eligibilitate ale serviciului',
    'Dosar incomplet după termenul de completare',
    'Serviciul nu corespunde nevoilor identificate în PIA',
    'Beneficiarul a refuzat serviciul'
  ];
  DB.motiveSuspendarePis = ['Beneficiar plecat peste hotare', 'Spitalizare de lungă durată',
    'Refuz temporar al serviciilor', 'Imposibilitate de contact', 'Alt motiv'];
  DB.motiveInchiderePis = ['Obiective realizate', 'Refuzul beneficiarului', 'Deces', 'Schimbarea domiciliului',
    'Transfer către alt serviciu', 'Alt motiv'];
  DB.tipuriPlataPis = ['Gratis', 'Plată parțială', 'Plată integrală'];
  DB.functiiPis = ['Asistent social', 'Lucrător social', 'Psiholog', 'Asistent medical comunitar'];
  DB.canalePis = ['În persoană (în afara domiciliului)', 'La domiciliu', 'Prin telefon'];
  DB.periodicitatiPis = ['O dată', 'Zi', 'Săptămână', 'Lună', 'Trimestru', 'Semestru'];
  DB.statuturiActivitatePis = ['Nou', 'În lucru', 'Realizat', 'Anulat'];

  /* Necesitățile fiecărui serviciu, cu activitățile lor. */
  DB.necesitatiPis = {
    s1: { 'Plasament temporar': ['Asigurarea locului de cazare', 'Asigurarea alimentației'],
          'Consiliere psihosocială': ['Ședințe de consiliere individuală'] },
    s2: { 'Asistență la activitățile zilnice': ['Ajutor la igiena personală', 'Însoțire la deplasări'],
          'Incluziune în comunitate': ['Însoțire la activități comunitare'] },
    s3: { 'Socializare': ['Activități ocupaționale de grup', 'Activități de petrecere a timpului liber'],
          'Supraveghere medicală': ['Monitorizarea stării de sănătate'] },
    s4: { 'Îngrijire personală zilnică': ['Vizite de îngrijire la domiciliu', 'Ajutor la igiena personală'],
          'Asigurarea hranei': ['Livrarea produselor alimentare', 'Prepararea hranei'] },
    s5: { 'Plasament mamă și copil': ['Asigurarea locului de cazare'],
          'Dezvoltarea abilităților parentale': ['Ședințe de instruire parentală'] }
  };

  /* ---- dosare PIS ----
     statutGeneral = PiasStatus: Activ, În lista de așteptare, Neadmis, Suspendat, Închis planificat, Închis neplanificat
     masura        = statutul măsurii de intervenție din cazul general
     date          = datele etapelor parcurse */
  function dosar(d) {
    var r = { pas: '', sefDirectie: null, specialist: null, sefServiciu: null, managerServiciu: null,
              data: '', examinare: null, recomandare: null, decizie: null, motivNeadmis: null, comentariu: '', tipPlata: null, istoric: [] };
    Object.keys(d.referire).forEach(function (k) { r[k] = d.referire[k]; });
    d.referire = r;
    d.date = d.date || {};
    d.evaluare = d.evaluare || {};
    d.requirements = d.requirements || [];
    d.elaborare = d.elaborare || {};
    d.monitorizare = d.monitorizare || {};
    d.revizuiri = d.revizuiri || [];
    d.activitate = d.activitate || [];
    d.documente = []; d.sesizari = [];
    return d;
  }

  DB.cazuriPis = [
    {
      id: 'REF-2026-0064', caz: '7HQ2M4XKPVDNL', idnp: '2003001234567', beneficiar: 'Ceban Maria',
      org: 'STAS-CHI', serviciu: 's4', dataCreare: '2026-02-20',
      etapa: 'PiasExecution', statutGeneral: 'Activ', masura: 'În lucru',
      date: { Referral: '2026-03-02', ServiceEvaluation: '2026-03-03', PiasPreparation: '2026-03-04' },
      referire: {
        pas: 'BossDecision', sefServiciu: 'u7', managerServiciu: 'u8', data: '2026-02-27',
        examinare: 'Complet', recomandare: 'Admis', decizie: 'Admis', tipPlata: 'Plată parțială',
        istoric: [
          { data: '2026-02-20 10:00', text: 'Șef stas Sergiu Popescu a repartizat dosarul către șef serviciu Mariana Lungu' },
          { data: '2026-02-24 09:15', text: 'Șef serviciu Mariana Lungu a repartizat la manager de caz în serviciu Dumitru Andrieș' },
          { data: '2026-02-27 16:20', text: 'Manager de caz în serviciu Dumitru Andrieș a setat statutul Completat' },
          { data: '2026-03-01 10:10', text: 'Șef serviciu Mariana Lungu a setat statutul recomandat Admis' },
          { data: '2026-03-02 09:00', text: 'Șef stas Sergiu Popescu a setat statutul deciziei Admis' }
        ]
      },
      evaluare: { data: '2026-03-03', necesitati: ['Îngrijire personală zilnică'],
        comentariu: 'Beneficiara are nevoie de sprijin la igiena personală și la pregătirea hranei.',
        emd: [ { id: 'emdpis1', categoria: 'Sănătate', functia: 'Medic de familie', prenume: 'Elena', nume: 'Munteanu', telefon: '69123456', email: '' } ] },
      elaborare: { data: '2026-03-04' },
      requirements: [
        { den: 'Îngrijire personală zilnică', confirmed: true, activitati: [
          { name: 'Vizite de îngrijire la domiciliu', confirmed: true, status: 'În lucru', startDate: '2026-03-05', endDate: '2027-03-05',
            frequencyCount: 3, frequencyPeriod: 'Săptămână', responsiblePerson: 'Ana Popescu', job: 'Asistent social',
            comentariu: 'Vizitele au loc dimineața.', comentariuRevizie: 'Vizitele se fac conform planului.',
            istoric: [
              { versiune: 'Elaborare PIS', autor: 'Dumitru Andrieș', data: '2026-03-04', text: 'Vizitele au loc dimineața.' },
              { versiune: '1', autor: 'Dumitru Andrieș', data: '2026-06-05', text: 'Vizitele se fac conform planului.' }
            ] }
        ]}
      ],
      revizuiri: [ { versiune: 1, data: '2026-06-05', canal: 'La domiciliu' } ],
      activitate: [ { tip: 'modificare', user: 'u8', data: '2026-06-05 11:30', titlu: 'Revizuire PIS',
        campuri: [ { den: 'Versiune', nou: '1' }, { den: 'Canal de comunicare', nou: 'La domiciliu' } ] } ]
    },
    {
      id: 'REF-2026-0088', caz: 'B3RTY8WZCLFKQ', idnp: '2001007654321', beneficiar: 'Ursu Vasile',
      org: 'STAS-BAL', serviciu: 's3', dataCreare: '2026-07-10',
      etapa: 'Referral', statutGeneral: 'Activ', masura: 'Referit',
      referire: {
        pas: 'ServiceManagerDecision', sefServiciu: 'u7', managerServiciu: 'u8',
        istoric: [
          { data: '2026-07-10 11:02', text: 'Șef stas Sergiu Popescu a repartizat dosarul către șef serviciu Mariana Lungu' },
          { data: '2026-07-13 10:15', text: 'Șef serviciu Mariana Lungu a repartizat la manager de caz în serviciu Dumitru Andrieș' }
        ]
      }
    },
    {
      id: 'REF-2026-0071', caz: 'M5NGD1SVXJHTR', idnp: '2015003344556', beneficiar: 'Rotaru Alexandra',
      org: 'STAS-CHI', serviciu: 's5', dataCreare: '2026-06-01',
      etapa: 'Referral', statutGeneral: 'În lista de așteptare', masura: 'În așteptare',
      date: { Referral: '2026-06-14' },
      referire: {
        pas: 'BossDecision', sefServiciu: 'u7', managerServiciu: 'u8', data: '2026-06-10',
        examinare: 'Complet', recomandare: 'Lista de așteptare', decizie: 'Lista de așteptare',
        comentariu: 'Va fi reevaluat la eliberarea unui loc.',
        istoric: [
          { data: '2026-06-01 09:14', text: 'Șef stas Sergiu Popescu a repartizat dosarul către șef serviciu Mariana Lungu' },
          { data: '2026-06-03 08:22', text: 'Șef serviciu Mariana Lungu a repartizat la manager de caz în serviciu Dumitru Andrieș' },
          { data: '2026-06-10 14:00', text: 'Manager de caz în serviciu Dumitru Andrieș a setat statutul Completat' },
          { data: '2026-06-12 10:00', text: 'Șef serviciu Mariana Lungu a setat statutul recomandat Lista de așteptare cu comentariul: Serviciul e la capacitate maximă în această perioadă.' },
          { data: '2026-06-14 09:00', text: 'Șef stas Sergiu Popescu a setat statutul deciziei Lista de așteptare, cu comentariul: Va fi reevaluat la eliberarea unui loc.' }
        ]
      }
    },
    {
      id: 'REF-2026-0090', caz: 'Z9KPLW6QYBFDC', idnp: '', beneficiar: 'Necunoscut (TMP-000031)',
      org: 'STAS-CHI', serviciu: 's1', dataCreare: '2026-07-24',
      etapa: 'Referral', statutGeneral: 'Activ', masura: 'Referit',
      referire: {
        pas: 'AssignServiceManager', sefServiciu: 'u7',
        istoric: [ { data: '2026-07-24 17:50', text: 'Șef stas Sergiu Popescu a repartizat dosarul către șef serviciu Mariana Lungu' } ]
      }
    },
    /* fluxul nou, la primul pas */
    {
      id: 'REF-2026-0095', caz: 'B3RTY8WZCLFKQ', idnp: '2001007654321', beneficiar: 'Ursu Vasile',
      org: 'STAS-BAL', serviciu: 's4', dataCreare: '2026-07-27',
      etapa: 'Referral', statutGeneral: 'Activ', masura: 'Referit',
      referire: { pas: 'AssignHeadProfileDirectorate' }
    },
    /* fluxul nou, acceptat de managerul de caz în serviciu */
    {
      id: 'REF-2026-0092', caz: 'M5NGD1SVXJHTR', idnp: '2015003344556', beneficiar: 'Rotaru Alexandra',
      org: 'STAS-CHI', serviciu: 's2', dataCreare: '2026-07-14',
      etapa: 'ServiceEvaluation', statutGeneral: 'Activ', masura: 'Admis',
      date: { Referral: '2026-07-14' },
      referire: {
        pas: 'ServiceManagerAcceptance', sefDirectie: 'u11', specialist: 'u12', sefServiciu: 'u7', managerServiciu: 'u8',
        data: '2026-07-20', examinare: 'Complet', recomandare: 'Admis', decizie: 'Admis',
        istoric: [
          { data: '2026-07-15 09:10', text: 'Șef stas Sergiu Popescu a repartizat dosarul către Șeful direcției de profil Tatiana Botnaru' },
          { data: '2026-07-16 11:25', text: 'Șeful direcției de profil Tatiana Botnaru a repartizat la Specialistul direcției de profil Andrei Moraru' },
          { data: '2026-07-20 15:40', text: 'Specialistul direcției de profil Andrei Moraru a setat statutul Completat' },
          { data: '2026-07-21 10:05', text: 'Șeful direcției de profil Tatiana Botnaru a setat statutul recomandat Admis' },
          { data: '2026-07-22 09:30', text: 'Șef stas Sergiu Popescu a setat statutul deciziei Admis' },
          { data: '2026-07-22 09:45', text: 'Șef stas Sergiu Popescu a repartizat dosarul către șef serviciu Mariana Lungu' },
          { data: '2026-07-23 14:00', text: 'Șef serviciu Mariana Lungu a repartizat la manager de caz în serviciu Dumitru Andrieș' }
        ]
      }
    },
    {
      id: 'REF-2025-0904', caz: 'J8CWQ2LDKPNRV', idnp: '2001007654321', beneficiar: 'Ursu Vasile',
      org: 'STAS-BAL', serviciu: 's3', dataCreare: '2025-09-05',
      etapa: 'Execution', statutGeneral: 'Închis planificat', masura: 'Realizat',
      date: { Referral: '2025-09-12', ServiceEvaluation: '2025-09-15', PiasPreparation: '2025-09-18', PiasExecution: '2025-09-18' },
      referire: {
        pas: 'BossDecision', sefServiciu: 'u7', managerServiciu: 'u9', data: '2025-09-10',
        examinare: 'Complet', recomandare: 'Admis', decizie: 'Admis', tipPlata: 'Plată integrală',
        istoric: [ { data: '2025-09-12 10:00', text: 'Șef stas Sergiu Popescu a setat statutul deciziei Admis' } ]
      },
      evaluare: { data: '2025-09-15', necesitati: ['Socializare'], comentariu: '' },
      elaborare: { data: '2025-09-18' },
      requirements: [
        { den: 'Socializare', confirmed: true, activitati: [
          { name: 'Activități ocupaționale de grup', confirmed: true, status: 'Realizat', startDate: '2025-09-22', endDate: '2026-02-27',
            frequencyCount: 2, frequencyPeriod: 'Săptămână', responsiblePerson: 'Ion Rusu', job: 'Asistent social',
            comentariu: 'Participă la atelierul de lucru manual.', comentariuRevizie: 'Activitate încheiată.',
            istoric: [
              { versiune: 'Elaborare PIS', autor: 'Cristina Melnic', data: '2025-09-18', text: 'Participă la atelierul de lucru manual.' },
              { versiune: '1', autor: 'Cristina Melnic', data: '2026-02-27', text: 'Activitate încheiată.' }
            ] }
        ]}
      ],
      revizuiri: [ { versiune: 1, data: '2026-02-27', canal: 'În persoană (în afara domiciliului)' } ],
      inchidere: { data: '2026-03-02', motiv: 'Obiective realizate', concluzii: 'Beneficiarul participă de sine stătător la activitățile din comunitate.' }
    }
  ].map(dosar);

  DB.cazPis = function (id) { for (var i = 0; i < DB.cazuriPis.length; i++) if (DB.cazuriPis[i].id === id) return DB.cazuriPis[i]; return null; };
})();
