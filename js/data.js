/* Date mock pentru machete. Nimic real — IDNP-uri și nume inventate. */

var DB = (function () {

  var organizatii = [
    { id: 'ATAS-CHI', nivel: 'ATAS', den: 'ATAS Chișinău' },
    { id: 'STAS-CHI', nivel: 'STAS', den: 'STAS Chișinău', parinte: 'ATAS-CHI' },
    { id: 'STAS-BAL', nivel: 'STAS', den: 'STAS Bălți',    parinte: 'ATAS-CHI' },
    { id: 'ASC-CHI-B', nivel: 'ASC', den: 'ASC Botanica',  parinte: 'STAS-CHI' },
    { id: 'ASC-CHI-R', nivel: 'ASC', den: 'ASC Râșcani',   parinte: 'STAS-CHI' },
    { id: 'ASC-BAL-1', nivel: 'ASC', den: 'ASC Bălți nr.1', parinte: 'STAS-BAL' }
  ];

  var utilizatori = [
    { id: 'u1', nume: 'Ana Cebotari',      rol: 'Manager de caz ASC',        org: 'ASC-CHI-B' },
    { id: 'u2', nume: 'Igor Rusu',         rol: 'Manager de caz ASC',        org: 'ASC-CHI-B' },
    { id: 'u3', nume: 'Elena Bivol',       rol: 'Manager de caz ASC',        org: 'ASC-CHI-R' },
    { id: 'u4', nume: 'Vadim Ciobanu',     rol: 'Manager de caz ASC',        org: 'ASC-BAL-1' },
    { id: 'u5', nume: 'Natalia Grosu',     rol: 'Șef ASC',                   org: 'ASC-CHI-B' },
    { id: 'u6', nume: 'Sergiu Popescu',    rol: 'Șef STAS',                  org: 'STAS-CHI' },
    { id: 'u7', nume: 'Mariana Lungu',     rol: 'Șef Serviciu',              org: 'STAS-CHI' },
    { id: 'u8', nume: 'Dumitru Andrieș',   rol: 'Manager de caz în serviciu', org: 'STAS-CHI' },
    { id: 'u9', nume: 'Cristina Melnic',   rol: 'Manager de caz în serviciu', org: 'STAS-BAL' },
    { id: 'u10', nume: 'Radu Sîrbu',       rol: 'Administrator',             org: 'ATAS-CHI' },
    { id: 'u11', nume: 'Tatiana Botnaru',  rol: 'Șef direcție de profil',        org: 'STAS-CHI' },
    { id: 'u12', nume: 'Andrei Moraru',    rol: 'Specialist direcție de profil', org: 'STAS-CHI' }
  ];

  /* Roluri selectabile în bara de sus. `module` decide ce câmpuri adiționale
     sunt vizibile în cartelă (UC-CASE3-13). */
  var roluri = [
    { id: 'mc_asc',  den: 'Manager de caz ASC',         module: ['MC'],                   utilizator: 'u1' },
    { id: 'sef_asc', den: 'Șef ASC',                    module: ['MC'],                   utilizator: 'u5' },
    { id: 'sef_stas',den: 'Șef STAS',                   module: ['MC', 'PIS', 'SERV'],    utilizator: 'u6' },
    { id: 'sef_dir', den: 'Șef direcție de profil',     module: ['PIS'],                  utilizator: 'u11' },
    { id: 'spec_dir', den: 'Specialist direcție de profil', module: ['PIS'],              utilizator: 'u12' },
    { id: 'sef_srv', den: 'Șef Serviciu',               module: ['PIS', 'SERV'],          utilizator: 'u7' },
    { id: 'mc_srv',  den: 'Manager de caz în serviciu', module: ['MC', 'PIS'],            utilizator: 'u8' },
    { id: 'admin',   den: 'Administrator',              module: ['MC', 'PIS', 'SERV', 'ADM'], utilizator: 'u10' },
    /* Super-rol: singurul care poate opera direct în Registrul gospodăriilor,
       după ce cazul a ieșit din Evaluarea inițială (mutări, ieșiri, decese). */
    { id: 'admin_gosp', den: 'Administrator registru gospodării', module: ['MC', 'ADM'], utilizator: 'u10' },
    /* Modulul Ajutor social operează pe aceleași gospodării — tot registrul îi
       este disponibil, cu aceleași permisiuni granulare. */
    { id: 'ajutor_social', den: 'Ajutor social', module: ['MC', 'ADM'], utilizator: 'u10' },
    /* Compensațiile la energie sunt un modul separat, fără legătură cu
       managementul de caz: au rolul lor și propriul registru de operatori
       (vezi js/data-compensatii.js). */
    { id: 'registrator', den: 'Registrator', module: ['COMP'], utilizator: null }
  ];

  var vulnerabilitati = [
    { id: 'v-sar', den: 'Sărăcie extremă',                 violenta: false },
    { id: 'v-viol', den: 'Violență în familie',            violenta: true },
    { id: 'v-viol2', den: 'Victimă a traficului de ființe umane', violenta: true },
    { id: 'v-diz', den: 'Dizabilitate',                    violenta: false },
    { id: 'v-cop', den: 'Copil în situație de risc',       violenta: false },
    { id: 'v-vst', den: 'Persoană vârstnică fără sprijin', violenta: false },
    { id: 'v-adi', den: 'Consum de substanțe',             violenta: false },
    { id: 'v-loc', den: 'Lipsa locuinței',                 violenta: false }
  ];

  var servicii = [
    { id: 's1', den: 'Centru de plasament temporar',        contraPlata: false },
    { id: 's2', den: 'Asistență personală',                 contraPlata: false },
    { id: 's3', den: 'Centru de zi pentru persoane vârstnice', contraPlata: true },
    { id: 's4', den: 'Serviciul de îngrijire socială la domiciliu', contraPlata: true },
    { id: 's5', den: 'Centru maternal',                     contraPlata: false }
  ];

  /* ---- Beneficiari (cartela) -------------------------------------------- */
  /* sursa: 'mconnect' = populat din registre (read-only, RB-04)
            'manual'   = introdus de operator                                */
  var beneficiari = [
    {
      idnp: '2003001234567', nume: 'Ceban', prenume: 'Maria', patronimic: 'Ion',
      dataNasterii: '1978-04-12', sex: 'F', cetatenie: 'Republica Moldova',
      stareCivila: 'Divorțat/ă', telefon: '+373 69 112 233', email: '',
      adresa: 'mun. Chișinău, str. Sarmizegetusa 12, ap. 45',
      adresaResedinta: 'mun. Chișinău, str. Sarmizegetusa 12, ap. 45',
      gradDizabilitate: 'Accentuat', tipDizabilitate: 'Fizică (locomotorie)',
      nrCertificatDiz: 'CD-114552', dizDataDeLa: '2021-03-01', dizDataPanaLa: '2027-03-01',
      nivelStudii: 'Medii generale',
      faraIdnp: false,
      statut: 'Activ', telefonContact: '+373 69 445 112', statutOcupational: 'Inapt de muncă în baza Consiliului Național pentru Determinarea Dizabilității și Capacității de Muncă',
      persoanaReadmisa: false, cauzaDizabilitatii: 'Afecțiune generală',
      raion: 'mun. Chișinău', localitate: 'Chișinău', strada: 'Sarmizegetusa', nrCasa: '12', bloc: '', apartament: '45',
      sincronizatDe: 'u1',
      ultimaSincronizare: '2026-07-14 09:22',
      // câmpuri adiționale (UC-CASE3-13) — vizibile pe modul
      ad_venitLunar: '1 850 MDL', ad_sursaVenit: 'Pensie de dizabilitate',
      ad_codDosarPIS: 'PIS-2026-0412', ad_nrContractServiciu: 'CS-2026-118',
      ad_observatiiClinice: 'Mobilitate redusă, necesită însoțitor la deplasări lungi.',
      gospodarie: 'G-000412'
    },
    {
      idnp: '2001007654321', nume: 'Ursu', prenume: 'Vasile', patronimic: 'Petru',
      dataNasterii: '1955-11-03', sex: 'M', cetatenie: 'Republica Moldova',
      stareCivila: 'Văduv/ă', telefon: '+373 78 445 001', email: '',
      adresa: 'mun. Bălți, str. Ștefan cel Mare 88, ap. 7',
      adresaResedinta: 'mun. Bălți, str. Ștefan cel Mare 88, ap. 7',
      gradDizabilitate: '', tipDizabilitate: '', nrCertificatDiz: '', dizDataDeLa: '', dizDataPanaLa: '',
      nivelStudii: 'Profesional tehnic',
      faraIdnp: false,
      statut: 'Activ', telefonContact: '', statutOcupational: 'Pensionar/Pensionară sau a atins de pensionare',
      persoanaReadmisa: false, cauzaDizabilitatii: '',
      raion: 'mun. Bălți', localitate: 'Bălți', strada: 'Ștefan cel Mare', nrCasa: '88', bloc: '', apartament: '7',
      sincronizatDe: 'u4',
      ultimaSincronizare: '2026-06-30 15:41',
      ad_venitLunar: '2 100 MDL', ad_sursaVenit: 'Pensie pentru limită de vârstă',
      ad_codDosarPIS: '', ad_nrContractServiciu: '', ad_observatiiClinice: '',
      gospodarie: 'G-000455'
    },
    {
      idnp: '2015003344556', nume: 'Rotaru', prenume: 'Alexandra', patronimic: 'Mihai',
      dataNasterii: '2014-09-21', sex: 'F', cetatenie: 'Republica Moldova',
      stareCivila: 'Necăsătorit/ă', telefon: '', email: '',
      adresa: 'mun. Chișinău, str. Alba Iulia 190, ap. 12',
      adresaResedinta: 'mun. Chișinău, str. Alba Iulia 190, ap. 12',
      gradDizabilitate: '', tipDizabilitate: '', nrCertificatDiz: '', dizDataDeLa: '', dizDataPanaLa: '',
      nivelStudii: 'În curs — învățământ primar',
      faraIdnp: false,
      statut: 'Activ', telefonContact: '+373 68 220 990', statutOcupational: 'Casnic/Casnică',
      persoanaReadmisa: false, cauzaDizabilitatii: '',
      raion: 'mun. Chișinău', localitate: 'Chișinău', strada: 'Alba Iulia', nrCasa: '190', bloc: 'B', apartament: '12',
      sincronizatDe: 'u3',
      ultimaSincronizare: '2026-07-02 11:08',
      ad_venitLunar: '', ad_sursaVenit: '', ad_codDosarPIS: '', ad_nrContractServiciu: '', ad_observatiiClinice: '',
      gospodarie: 'G-000478'
    },
    {
      idnp: '', nume: 'Necunoscut', prenume: 'Femeie', patronimic: '',
      dataNasterii: '', sex: 'F', cetatenie: '', stareCivila: '', telefon: '', email: '',
      adresa: 'Adăpost temporar, mun. Chișinău', adresaResedinta: '',
      gradDizabilitate: '', tipDizabilitate: '', nrCertificatDiz: '', dizDataDeLa: '', dizDataPanaLa: '',
      nivelStudii: '', faraIdnp: true, tipAct: 'bp', bp: '85746389', ec: '', tempId: 'BP85746389',
      statut: 'Inactiv', telefonContact: '', statutOcupational: '',
      persoanaReadmisa: true, cauzaDizabilitatii: '',
      raion: 'mun. Chișinău', localitate: 'Chișinău', strada: '', nrCasa: '', bloc: '', apartament: '',
      sincronizatDe: '',
      ultimaSincronizare: '',
      ad_venitLunar: '', ad_sursaVenit: '', ad_codDosarPIS: '', ad_nrContractServiciu: '', ad_observatiiClinice: '',
      gospodarie: ''
    },
    {
      idnp: '2008009988776', nume: 'Baciu', prenume: 'Ludmila', patronimic: 'Grigore',
      dataNasterii: '1990-01-30', sex: 'F', cetatenie: 'Republica Moldova',
      stareCivila: 'Căsătorit/ă', telefon: '+373 60 700 121', email: 'l.baciu@example.md',
      adresa: 'mun. Chișinău, str. Ismail 55, ap. 3', adresaResedinta: 'mun. Chișinău, str. Ismail 55, ap. 3',
      gradDizabilitate: '', tipDizabilitate: '', nrCertificatDiz: '', dizDataDeLa: '', dizDataPanaLa: '',
      nivelStudii: 'Superioare', faraIdnp: false,
      statut: 'Activ', telefonContact: '+373 60 700 122', statutOcupational: 'Angajat/Angajată (în baza contractului individual de muncă)',
      persoanaReadmisa: false, cauzaDizabilitatii: '',
      raion: 'mun. Chișinău', localitate: 'Chișinău', strada: 'Ismail', nrCasa: '55', bloc: '', apartament: '3',
      sincronizatDe: '',
      ultimaSincronizare: '',
      ad_venitLunar: '', ad_sursaVenit: '', ad_codDosarPIS: '', ad_nrContractServiciu: '', ad_observatiiClinice: '',
      gospodarie: 'G-000412'
    }
  ];

  /* Câmpuri sincronizate din MConnect (RB-04 → read-only).
     Excepțiile RB-05 rămân editabile manual. */
  var campuriSincronizate = [
    'nume', 'prenume', 'patronimic', 'dataNasterii', 'sex', 'cetatenie',
    'stareCivila', 'adresa'
  ];
  var campuriExceptie = [ // RB-05 — editabile chiar dacă vin din registru
    'gradDizabilitate', 'tipDizabilitate', 'nrCertificatDiz', 'dizDataDeLa', 'dizDataPanaLa', 'nivelStudii'
  ];

  /* Ce răspunde MConnect pentru fiecare IDNP (mock).
     IDNP-urile care lipsesc de aici → "persoană negăsită în registre". */
  var mconnect = {
    '2003001234567': {
      nume: 'Ceban', prenume: 'Maria', patronimic: 'Ion', dataNasterii: '1978-04-12',
      sex: 'F', cetatenie: 'Republica Moldova', stareCivila: 'Divorțat/ă',
      adresa: 'mun. Chișinău, str. Sarmizegetusa 12, ap. 45',
      gradDizabilitate: 'Accentuat', tipDizabilitate: 'Fizică (locomotorie)',
      nrCertificatDiz: 'CD-114552', dizDataDeLa: '2021-03-01', dizDataPanaLa: '2029-03-01',
      nivelStudii: 'Medii generale',
      statutOcupational: ['Inapt de muncă în baza Consiliului Național pentru Determinarea Dizabilității și Capacității de Muncă', 'Casnic/Casnică']
    },
    '2001007654321': {
      nume: 'Ursu', prenume: 'Vasile', patronimic: 'Petru', dataNasterii: '1955-11-03',
      sex: 'M', cetatenie: 'Republica Moldova', stareCivila: 'Văduv/ă',
      adresa: 'mun. Bălți, str. Ștefan cel Mare 88, ap. 7',
      // registrul nu returnează date de dizabilitate → RB-08: nu se suprascriu
      nivelStudii: 'Profesional tehnic',
      // pensionar care lucrează în continuare — registrele întorc ambele statute
      statutOcupational: ['Pensionar/Pensionară sau a atins de pensionare', 'Angajat/Angajată (în baza contractului individual de muncă)']
    },
    '2015003344556': {
      nume: 'Rotaru', prenume: 'Alexandra', patronimic: 'Mihai', dataNasterii: '2014-09-21',
      sex: 'F', cetatenie: 'Republica Moldova', stareCivila: 'Necăsătorit/ă',
      adresa: 'mun. Chișinău, str. Alba Iulia 190, ap. 12',
      statutOcupational: ['Elev/Elevă']
    },
    '2008009988776': {
      nume: 'Baciu', prenume: 'Ludmila', patronimic: 'Grigore', dataNasterii: '1990-01-30',
      sex: 'F', cetatenie: 'Republica Moldova', stareCivila: 'Căsătorit/ă',
      adresa: 'mun. Chișinău, str. Ismail 55, ap. 3',
      nivelStudii: 'Superioare',
      statutOcupational: ['Angajat/Angajată (în baza contractului individual de muncă)', 'Student/Studentă']
    },
    // persoane care apar doar ca membri de gospodărie
    '2005001112223': { nume: 'Ceban', prenume: 'Andrei', patronimic: 'Ion', dataNasterii: '2009-06-18', sex: 'M', cetatenie: 'Republica Moldova', stareCivila: 'Necăsătorit/ă', adresa: 'mun. Chișinău, str. Sarmizegetusa 12, ap. 45' },
    '2004004445556': { nume: 'Ceban', prenume: 'Ion', patronimic: 'Vasile', dataNasterii: '1974-02-09', sex: 'M', cetatenie: 'Republica Moldova', stareCivila: 'Divorțat/ă', adresa: 'mun. Chișinău, str. Sarmizegetusa 12, ap. 45' },
    '2009007778889': { nume: 'Ursu', prenume: 'Tatiana', patronimic: 'Vasile', dataNasterii: '1982-12-01', sex: 'F', cetatenie: 'Republica Moldova', stareCivila: 'Căsătorit/ă', adresa: 'mun. Bălți, str. Ștefan cel Mare 88, ap. 7' }
  };

  /* ---- Gospodării (UC-CASE3-02) ----------------------------------------- */
  var gospodarii = [
    {
      id: 'G-000412',
      adresa: 'mun. Chișinău, str. Sarmizegetusa 12, ap. 45',
      dataCreare: '2026-02-11', creatDe: 'u1',
      documentConfirmativ: { den: 'Evaluare inițială — 11.02.2026.pdf', tip: 'Evaluare inițială' },
      membri: [
        { idnp: '2003001234567', nume: 'Ceban', prenume: 'Maria', dataNasterii: '1978-04-12', sex: 'F', etnie: 'Moldoveancă', gradDizabilitate: 'Accentuat', statutOcupational: 'Inapt de muncă în baza Consiliului Național pentru Determinarea Dizabilității și Capacității de Muncă', localizare: 'La adresă', comentariu: 'Beneficiara cazului 7HQ2M4XKPVDNL.', ajutorSocial: true, dataIntrare: '2026-02-11' },
        { idnp: '2005001112223', nume: 'Ceban', prenume: 'Andrei', dataNasterii: '2009-06-18', sex: 'M', etnie: 'Moldovean', gradDizabilitate: '', statutOcupational: 'Elev/Elevă', localizare: 'La adresă', comentariu: '', ajutorSocial: false, dataIntrare: '2026-02-11' },
        { idnp: '2008009988776', nume: 'Baciu', prenume: 'Ludmila', dataNasterii: '1990-01-30', sex: 'F', etnie: 'Moldoveancă', gradDizabilitate: '', statutOcupational: 'Angajat/Angajată (în baza contractului individual de muncă)', localizare: 'La adresă', comentariu: 'Contribuie la bugetul comun.', ajutorSocial: false, dataIntrare: '2026-04-02' }
      ],
      istoric: [
        { data: '2026-02-11 10:04', actiune: 'Gospodărie creată', detaliu: 'Creată din Evaluare inițială, cazul 7HQ2M4XKPVDNL', user: 'u1' },
        { data: '2026-02-11 10:09', actiune: 'Membru adăugat', detaliu: 'Ceban Maria', user: 'u1' },
        { data: '2026-02-11 10:11', actiune: 'Membru adăugat', detaliu: 'Ceban Andrei', user: 'u1' },
        { data: '2026-03-18 16:30', actiune: 'Membru eliminat', detaliu: 'Ceban Ion (fost soț) — a părăsit locuința', user: 'u1' },
        { data: '2026-04-02 09:12', actiune: 'Membru adăugat', detaliu: 'Baciu Ludmila', user: 'u1' }
      ],
      /* Maria s-a întors în țară și a deschis gospodărie proprie — traseul ei
         complet se vede în cartela beneficiarului, tabul Gospodăria. */
      fosti: [
        { idnp: '2004004445556', nume: 'Ceban', prenume: 'Ion', dataIesire: '2026-03-18', motiv: 'A părăsit locuința' }
      ]
    },
    {
      id: 'G-000455',
      adresa: 'mun. Bălți, str. Ștefan cel Mare 88, ap. 7',
      dataCreare: '2026-01-20', creatDe: 'u4',
      documentConfirmativ: { den: 'Anchetă socială — 20.01.2026.pdf', tip: 'Anchetă socială' },
      membri: [
        { idnp: '2001007654321', nume: 'Ursu', prenume: 'Vasile', dataNasterii: '1955-11-03', sex: 'M', etnie: 'Moldovean', gradDizabilitate: '', statutOcupational: 'Pensionar/Pensionară sau a atins de pensionare', localizare: 'La adresă', comentariu: '', ajutorSocial: true, dataIntrare: '2026-01-20' },
        { idnp: '2009007778889', nume: 'Ursu', prenume: 'Tatiana', dataNasterii: '1982-12-01', sex: 'F', etnie: 'Moldoveancă', gradDizabilitate: '', statutOcupational: 'Angajat/Angajată (în baza contractului individual de muncă)', localizare: 'În altă localitate', comentariu: 'Locuiește temporar în Chișinău, contribuie financiar.', ajutorSocial: false, dataIntrare: '2026-01-20' }
      ],
      istoric: [
        { data: '2026-01-20 14:02', actiune: 'Gospodărie creată', detaliu: 'Creată din Anchetă socială, cazul B3RTY8WZCLFKQ', user: 'u4' },
        { data: '2026-01-20 14:07', actiune: 'Membru adăugat', detaliu: 'Ursu Vasile', user: 'u4' },
        { data: '2026-01-20 14:09', actiune: 'Membru adăugat', detaliu: 'Ursu Tatiana', user: 'u4' },
        { data: '2024-09-30 11:20', actiune: 'Membru eliminat', detaliu: 'Ceban Maria — plecare peste hotare', user: 'u4' }
      ],
      fosti: [
        { idnp: '2003001234567', nume: 'Ceban', prenume: 'Maria', dataIntrare: '2021-07-15', dataIesire: '2024-09-30', motiv: 'Plecare peste hotare' }
      ]
    },
    {
      id: 'G-000478',
      adresa: 'mun. Chișinău, str. Alba Iulia 190, ap. 12',
      dataCreare: '2026-05-06', creatDe: 'u3',
      documentConfirmativ: { den: 'Evaluare inițială — 06.05.2026.pdf', tip: 'Evaluare inițială' },
      membri: [
        { idnp: '2015003344556', nume: 'Rotaru', prenume: 'Alexandra', dataNasterii: '2014-09-21', sex: 'F', etnie: 'Moldoveancă', gradDizabilitate: '', statutOcupational: 'Elev/Elevă', localizare: 'La adresă', comentariu: 'Copil în situație de risc — supraveghere lunară.', ajutorSocial: false, dataIntrare: '2026-05-06' }
      ],
      istoric: [
        { data: '2018-03-01 09:15', actiune: 'Gospodărie creată', detaliu: 'Creată din Anchetă socială — gospodăria părintească', user: 'u3' },
        { data: '2018-03-01 09:22', actiune: 'Membru adăugat', detaliu: 'Ceban Maria', user: 'u3' },
        { data: '2021-07-15 15:40', actiune: 'Membru mutat', detaliu: 'Ceban Maria — mutată în G-000455', user: 'u3' },
        { data: '2026-05-06 08:40', actiune: 'Componență actualizată', detaliu: 'Cazul M5NGD1SVXJHTR referențiază gospodăria', user: 'u3' }
      ],
      fosti: [
        { idnp: '2003001234567', nume: 'Ceban', prenume: 'Maria', dataIntrare: '2018-03-01', dataIesire: '2021-07-15', motiv: 'S-a mutat în altă gospodărie' }
      ]
    }
  ];

  /* ---- Cazuri Nivel 1 (Management de caz general) ------------------------ */
  var cazuri = [
    { id: '7HQ2M4XKPVDNL', idnp: '2003001234567', beneficiar: 'Ceban Maria', org: 'ASC-CHI-B', manager: 'u1',
      status: 'Activ', etapa: 'Monitorizare și revizuire PIA', dataCreare: '2026-02-10',
      vulnerabilitati: [ {id:'v-diz', activ:true}, {id:'v-sar', activ:true}, {id:'v-loc', activ:false} ],
      ultimaMonitorizare: '2026-07-15', ultimaRevizuire: '2026-06-01', ultimaModificare: '2026-07-21 14:03',
      faraAcordDate: false, gospodarie: 'G-000412', serviciu: null },

    { id: 'B3RTY8WZCLFKQ', idnp: '2001007654321', beneficiar: 'Ursu Vasile', org: 'ASC-BAL-1', manager: 'u4',
      status: 'Activ', etapa: 'Implementare PIA', dataCreare: '2026-01-19',
      vulnerabilitati: [ {id:'v-vst', activ:true} ],
      ultimaMonitorizare: '2026-07-02', ultimaRevizuire: '2026-05-11', ultimaModificare: '2026-07-02 10:20',
      faraAcordDate: false, gospodarie: 'G-000455', serviciu: 's4' },

    { id: 'M5NGD1SVXJHTR', idnp: '2015003344556', beneficiar: 'Rotaru Alexandra', org: 'ASC-CHI-R', manager: 'u3',
      status: 'Activ', etapa: 'Elaborare PIA', dataCreare: '2026-05-05',
      vulnerabilitati: [ {id:'v-cop', activ:true} ],
      ultimaMonitorizare: '', ultimaRevizuire: '', ultimaModificare: '2026-05-28 09:15',
      faraAcordDate: false, gospodarie: 'G-000478', serviciu: null },

    { id: 'Z9KPLW6QYBFDC', idnp: 'TMP-000031', beneficiar: 'Necunoscut Femeie', org: 'ASC-CHI-B', manager: 'u2',
      status: 'Activ', etapa: 'Evaluare inițială', dataCreare: '2026-07-18',
      vulnerabilitati: [ {id:'v-viol', activ:true} ],
      ultimaMonitorizare: '', ultimaRevizuire: '', ultimaModificare: '2026-07-24 17:44',
      faraAcordDate: true, gospodarie: '', serviciu: null },

    { id: 'T4XVR7NMHCGZS', idnp: '2008009988776', beneficiar: 'Baciu Ludmila', org: 'ASC-CHI-B', manager: 'u1',
      status: 'Suspendat', etapa: 'Implementare PIA', dataCreare: '2025-11-04',
      vulnerabilitati: [ {id:'v-sar', activ:false} ],
      ultimaMonitorizare: '2026-03-10', ultimaRevizuire: '2026-03-10', ultimaModificare: '2026-04-01 12:00',
      faraAcordDate: false, gospodarie: 'G-000412', serviciu: null,
      suspendare: { motiv: 'Beneficiar plecat peste hotare', deLa: '2026-04-01', panaLa: '2026-10-01' } },

    { id: 'J8CWQ2LDKPNRV', idnp: '2001007654321', beneficiar: 'Ursu Vasile', org: 'ASC-BAL-1', manager: 'u4',
      status: 'Închis', etapa: 'Închidere planificată', dataCreare: '2025-08-22',
      vulnerabilitati: [ {id:'v-sar', activ:false} ],
      ultimaMonitorizare: '2025-12-15', ultimaRevizuire: '2025-12-15', ultimaModificare: '2026-01-08 11:31',
      faraAcordDate: false, gospodarie: 'G-000455', serviciu: null }
  ];

  /* ---- Cazuri Nivel 2 (Management de caz în serviciu) -------------------- */
  var cazuriServiciu = [
    { id: 'PIS-2026-0412', cazParinte: '7HQ2M4XKPVDNL', idnp: '2003001234567', beneficiar: 'Ceban Maria',
      org: 'STAS-CHI', serviciu: 's4', sefServiciu: 'u7', managerServiciu: 'u8',
      statusCaz: 'Activ', statusServiciu: 'În derulare', etapa: 'Monitorizare și revizuire PIS',
      dataCreare: '2026-03-02', ultimaMonitorizare: '2026-07-10', ultimaRevizuire: '2026-06-20',
      tipPlata: 'Plată parțială', vulnerabilitati: [ {id:'v-diz', activ:true} ] },

    { id: 'PIS-2026-0118', cazParinte: 'B3RTY8WZCLFKQ', idnp: '2001007654321', beneficiar: 'Ursu Vasile',
      org: 'STAS-BAL', serviciu: 's4', sefServiciu: 'u7', managerServiciu: 'u9',
      statusCaz: 'Activ', statusServiciu: 'În derulare', etapa: 'Implementare PIS',
      dataCreare: '2026-02-14', ultimaMonitorizare: '2026-06-28', ultimaRevizuire: '2026-05-14',
      tipPlata: 'Gratis', vulnerabilitati: [ {id:'v-vst', activ:true} ] },

    { id: 'PIS-2026-0530', cazParinte: 'M5NGD1SVXJHTR', idnp: '2015003344556', beneficiar: 'Rotaru Alexandra',
      org: 'STAS-CHI', serviciu: 's5', sefServiciu: 'u7', managerServiciu: 'u8',
      statusCaz: 'Activ', statusServiciu: 'Listă de așteptare', etapa: 'Evaluare în serviciu',
      dataCreare: '2026-06-01', ultimaMonitorizare: '', ultimaRevizuire: '',
      tipPlata: '', vulnerabilitati: [ {id:'v-cop', activ:true} ] },

    { id: 'PIS-2025-0904', cazParinte: 'J8CWQ2LDKPNRV', idnp: '2001007654321', beneficiar: 'Ursu Vasile',
      org: 'STAS-BAL', serviciu: 's3', sefServiciu: 'u7', managerServiciu: 'u9',
      statusCaz: 'Închis', statusServiciu: 'Închis planificat', etapa: 'Închidere',
      dataCreare: '2025-09-05', ultimaMonitorizare: '2025-12-10', ultimaRevizuire: '2025-12-10',
      tipPlata: 'Plată integrală', vulnerabilitati: [] }
  ];

  /* ---- Jurnal activități pe cartelă (UC-CASE3-32) ------------------------ */
  var activitatiCartela = [
    { idnp: '2003001234567', data: '2026-07-28 10:12', user: 'u1', tip: 'Gospodărie', camp: 'Gospodăria', vechi: '', nou: 'G-000412', sursa: 'Case Management', detaliu: 'Apartenența confirmată din Evaluarea inițială, cazul 7HQ2M4XKPVDNL' },
    { idnp: '2003001234567', data: '2026-07-25 15:30', user: 'u2', tip: 'Editare', camp: 'Adresa', vechi: 'mun. Chișinău, str. Florilor 12', nou: 'mun. Chișinău, bd. Dacia 27, ap. 14', sursa: 'Manual' },
    { idnp: '2003001234567', data: '2026-07-21 14:03', user: 'u1', tip: 'Editare', camp: 'Telefon', vechi: '+373 69 112 200', nou: '+373 69 112 233', sursa: 'Manual' },
    { idnp: '2003001234567', data: '2026-07-14 09:22', user: 'u1', tip: 'Sincronizare', camp: 'Adresă, Stare civilă', vechi: '—', nou: '—', sursa: 'MConnect' },
    { idnp: '2003001234567', data: '2026-07-14 09:21', user: 'u1', tip: 'Vizualizare', camp: '', vechi: '', nou: '', sursa: '' },
    { idnp: '2003001234567', data: '2026-05-02 16:40', user: 'u5', tip: 'Vizualizare', camp: '', vechi: '', nou: '', sursa: '' },
    { idnp: '2003001234567', data: '2026-03-18 11:15', user: 'u1', tip: 'Editare', camp: 'Grad dizabilitate', vechi: 'Mediu', nou: 'Accentuat', sursa: 'Manual' },
    { idnp: '2003001234567', data: '2026-02-10 08:55', user: 'u1', tip: 'Creare', camp: '', vechi: '', nou: '', sursa: 'MConnect' },
    { idnp: '2001007654321', data: '2026-06-30 15:41', user: 'u4', tip: 'Sincronizare', camp: 'Nivel studii', vechi: '—', nou: 'Profesional tehnic', sursa: 'MConnect' },
    { idnp: '2001007654321', data: '2026-01-19 09:00', user: 'u4', tip: 'Creare', camp: '', vechi: '', nou: '', sursa: 'MConnect' }
  ];

  /* ---- Nomenclatoare pentru formulare ----------------------------------- */
  /* Nomenclatoarele platformei. În sistemul real vin din modulul Nomenclatoare,
     care există separat — de acolo se leagă și se corelează. Aici stau inline ca
     macheta să funcționeze de una singură; nu construim modulul. */
  /* ======================================================================
     Permisiuni granulare pe Registrul gospodăriilor. Rolurile se compun din
     ele — nu există „super-rol" cablat în cod: cine primește permisiunea,
     poate opera. Rolurile de caz au doar vizualizare în registru; componența
     o completează din Evaluarea inițială a propriului caz.
     ====================================================================== */
  var PERMISIUNI_GOSP = [
    { cod: 'gosp.view',           den: 'Vizualizare și căutare în registru' },
    { cod: 'gosp.editeaza',       den: 'Editarea datelor gospodăriei (adresă)' },
    { cod: 'gosp.membru.adauga',  den: 'Adăugare membru' },
    { cod: 'gosp.membru.editeaza',den: 'Editarea datelor unui membru' },
    { cod: 'gosp.membru.elimina', den: 'Eliminare membru' }
  ];

  var TOATE_GOSP = PERMISIUNI_GOSP.map(function (p) { return p.cod; });

  var permisiuniRol = {
    mc_asc:        ['gosp.view'],
    sef_asc:       ['gosp.view'],
    sef_stas:      ['gosp.view'],
    sef_srv:       ['gosp.view'],
    mc_srv:        ['gosp.view'],
    admin:         ['gosp.view'],
    admin_gosp:    TOATE_GOSP,
    ajutor_social: TOATE_GOSP
  };

  function are(cod, rolId) {
    var lista = permisiuniRol[rolId || App.state.rolId] || [];
    return lista.indexOf(cod) !== -1;
  }

  var nom = {
    sex: ['F', 'M'],
    /* Plecat peste hotare (cartela beneficiarului) */
    pesteHotare: ['Da', 'Nu'],
    /* Actul cu care se identifică persoana. BP și EC au același format —
       două litere de prefix și opt cifre: BP85746389, EC83625349. */
    tipAct: [
      { v: 'idnp', den: 'IDNP',                    prefix: '',   lungime: 13 },
      { v: 'bp',   den: 'Buletin provizoriu (BP)', prefix: 'BP', lungime: 8 },
      { v: 'ec',   den: 'Act temporar (EC)',       prefix: 'EC', lungime: 8 }
    ],
    etnie: ['Moldovean/că', 'Român/că', 'Ucrainean/că', 'Rus/ă', 'Găgăuz/ă', 'Bulgar/ă', 'Rom/ă', 'Altă etnie'],
    gradDizabilitate: ['Ușor', 'Mediu', 'Accentuat', 'Sever'],
    tipDizabilitate: ['Fizică (locomotorie)', 'Senzorială (vizuală)', 'Senzorială (auditivă)', 'Mintală', 'Psihosocială', 'Asociată'],
    /* Nomenclatorul statutelor ocupaționale din platformă (selecție multiplă). */
    statutOcupational: [
      'Activități de antreprenoriat: Activități din prelucrarea terenului agricol/gospodărie țărănească/horticultor',
      'Activități de antreprenoriat: Comerciant',
      'Activități de antreprenoriat: Consultanți pe prestări servicii',
      'Activități de antreprenoriat: Deținător patentă',
      'Activități de antreprenoriat: Fondator de întreprindere',
      'Angajat/Angajată (în baza contractului individual de muncă)',
      'Casnic/Casnică',
      'Copil până la vârsta de școlarizare',
      'Elev/Elevă',
      'Fără statut: Adult',
      'Fără statut: Copil',
      'Inapt de muncă pentru o perioadă temporară (conform certificatul eliberat de Consiliul Medical Consultativ)',
      'Inapt de muncă în baza Consiliului Național pentru Determinarea Dizabilității și Capacității de Muncă',
      'Îngrijitor de membru familie/Îngrijitoare de membru familie: pentru copil',
      'Îngrijitor de membru familie/Îngrijitoare de membru familie: pentru persoană cu dizabilitate',
      'Îngrijitor de membru familie/Îngrijitoare de membru familie: pensionar/pensionară',
      'Muncă peste hotare',
      'Neîncadrat în câmpul muncii (care nu sunt înregistrați la STOFM)',
      'Pensionar/Pensionară sau a atins de pensionare',
      'Student/Studentă',
      'Șomer/Șomeră',
      'Zilier/Zilieră'
    ],
    /* Tipurile de act confirmativ acceptate la operarea componenței. Lista e
       nomenclator, nu constantă în cod: modulul Ajutor social își va adăuga
       propriul tip de act (denumirea încă neconfirmată). */
    /* Operațiunile pe componența gospodăriei cer doar motivul — actul
       confirmativ nu se mai atașează pe fiecare mișcare. */
    motivAdaugare: ['Nou în gospodărie – stabilit prin Ancheta socială',
                    'Nou în gospodărie – declarat de solicitant de AS',
                    'Migrat din altă gospodărie – stabilit de Ancheta socială',
                    'Migrat din altă gospodărie – declarat de solicitant de AS'],
    motivIesire: ['Migrat în altă gospodărie',
                  'Lipsa în gospodărie – stabilit prin Ancheta socială',
                  'Plecat din gospodărie – declarat de solicitant de AS',
                  'Decesul membrului gospodăriei - stabilit automatizat de AGE'],
    localizare: ['La adresă', 'În altă localitate', 'Peste hotare', 'Instituție rezidențială'],
    stareCivila: ['Necăsătorit/ă', 'Căsătorit/ă', 'Divorțat/ă', 'Văduv/ă'],
    nivelStudii: ['Fără studii', 'Primare', 'Gimnaziale', 'Medii generale', 'Profesional tehnic', 'Superioare'],
    statusCaz: ['Activ', 'Suspendat', 'Închis'],
    motivSuspendare: ['Beneficiar plecat peste hotare', 'Spitalizare de lungă durată', 'Refuz temporar al serviciilor', 'Imposibilitate de contact', 'Alt motiv'],
    /* ---- cerute de modulul Utilizatori din sistemul real ---- */
    cauzaDizabilitate: ['Afecțiune generală', 'Dizabilitate din copilărie', 'Accident de muncă',
                        'Boală profesională', 'Invaliditate de război'],
    raion: ['mun. Chișinău', 'mun. Bălți', 'r. Anenii Noi', 'r. Cahul', 'r. Ialoveni',
            'r. Orhei', 'r. Strășeni', 'r. Ungheni', 'UTA Găgăuzia'],
    localitate: {
      'mun. Chișinău': ['Chișinău', 'Durlești', 'Codru', 'Sîngera'],
      'mun. Bălți': ['Bălți', 'Elizaveta', 'Sadovoe'],
      'r. Anenii Noi': ['Anenii Noi', 'Bulboaca', 'Varnița'],
      'r. Cahul': ['Cahul', 'Colibași', 'Slobozia Mare'],
      'r. Ialoveni': ['Ialoveni', 'Costești', 'Bardar'],
      'r. Orhei': ['Orhei', 'Peresecina', 'Ivancea'],
      'r. Strășeni': ['Strășeni', 'Bucovăț', 'Codreanca'],
      'r. Ungheni': ['Ungheni', 'Cornești', 'Sculeni'],
      'UTA Găgăuzia': ['Comrat', 'Ceadîr-Lunga', 'Vulcănești']
    }
  };

  /* ---- Definiția câmpurilor adiționale din cartelă (UC-CASE3-13) --------- */
  var campuriAditionale = [
    { key: 'ad_venitLunar',       den: 'Venit lunar declarat',        modul: 'MC',   roluri: ['mc_asc','sef_asc','sef_stas','mc_srv','admin'] },
    { key: 'ad_sursaVenit',       den: 'Sursa principală de venit',   modul: 'MC',   roluri: ['mc_asc','sef_asc','sef_stas','mc_srv','admin'] },
    { key: 'ad_codDosarPIS',      den: 'Cod dosar PIS',               modul: 'PIS',  roluri: ['sef_stas','sef_srv','mc_srv','admin'] },
    { key: 'ad_nrContractServiciu', den: 'Nr. contract serviciu',     modul: 'SERV', roluri: ['sef_stas','sef_srv','admin'] },
    { key: 'ad_observatiiClinice', den: 'Observații clinice',         modul: 'SERV', roluri: ['sef_srv','admin'] }
  ];

  /* ---- Reguli de validare pe modul (UC-CASE3-14) ------------------------- */
  var validareModul = {
    MC:  { obligatorii: ['nume', 'prenume', 'dataNasterii', 'sex', 'adresa'],
           den: 'Management de caz general' },
    PIS: { obligatorii: ['nume', 'prenume', 'dataNasterii', 'sex', 'adresa', 'cetatenie', 'stareCivila', 'telefon', 'nivelStudii'],
           den: 'PIS / Caz în serviciu' }
  };

  /* Statutul ocupațional e listă: o persoană poate avea mai multe statute
     (ex. pensionar și angajat). Datele vechi îl țin ca text — le citim pe ambele. */
  function ocupatii(v) {
    if (Array.isArray(v)) return v.slice();
    return v ? [ v ] : [];
  }
  function ocupatiiText(v) { return ocupatii(v).join(', '); }

  return {
    ocupatii: ocupatii, ocupatiiText: ocupatiiText,
    organizatii: organizatii, utilizatori: utilizatori, roluri: roluri,
    vulnerabilitati: vulnerabilitati, servicii: servicii,
    beneficiari: beneficiari, mconnect: mconnect,
    campuriSincronizate: campuriSincronizate, campuriExceptie: campuriExceptie,
    gospodarii: gospodarii, cazuri: cazuri, cazuriServiciu: cazuriServiciu,
    activitatiCartela: activitatiCartela, nom: nom,
    campuriAditionale: campuriAditionale, validareModul: validareModul,
    permisiuniGospodarii: PERMISIUNI_GOSP, permisiuniRol: permisiuniRol, are: are,

    /* helpers de lookup */
    org: function (id) { for (var i=0;i<organizatii.length;i++) if (organizatii[i].id===id) return organizatii[i]; return null; },
    user: function (id) { for (var i=0;i<utilizatori.length;i++) if (utilizatori[i].id===id) return utilizatori[i]; return null; },
    vuln: function (id) { for (var i=0;i<vulnerabilitati.length;i++) if (vulnerabilitati[i].id===id) return vulnerabilitati[i]; return null; },
    serviciu: function (id) { for (var i=0;i<servicii.length;i++) if (servicii[i].id===id) return servicii[i]; return null; },
    beneficiar: function (idnp) { for (var i=0;i<beneficiari.length;i++) if (beneficiari[i].idnp===idnp) return beneficiari[i]; return null; },
    caz: function (id) { for (var i=0;i<cazuri.length;i++) if (cazuri[i].id===id) return cazuri[i]; return null; },
    cazServiciu: function (id) { for (var i=0;i<cazuriServiciu.length;i++) if (cazuriServiciu[i].id===id) return cazuriServiciu[i]; return null; },
    gospodarie: function (id) { for (var i=0;i<gospodarii.length;i++) if (gospodarii[i].id===id) return gospodarii[i]; return null; }
  };
})();
