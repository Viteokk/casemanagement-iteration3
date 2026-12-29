/* ============================================================================
   Date de test pentru suita „Scenarii — Registrul gospodăriilor".

   Fiecare gospodărie de aici e pregătită pentru una sau mai multe precondiții
   din fișierul de scenarii. ID-urile pornesc de la G-000601, ca să nu se
   amestece cu gospodăriile de demo (G-0004xx). Beneficiarii de test au IDNP-uri
   care încep cu 2999, tot pentru a fi ușor de recunoscut.

   Maparea completă scenariu → date e în tabelul din README-ul livrării.
   ========================================================================== */

var ScenariiSeed = (function () {

  var facut = false;

  /* Persoană de test — reia forma cartelei din registrul de beneficiari. */
  function pers(p) {
    if (DB.beneficiar(p.idnp)) return DB.beneficiar(p.idnp);
    var b = {
      idnp: p.idnp, tempId: '', faraIdnp: false,
      nume: p.nume, prenume: p.prenume, patronimic: '',
      dataNasterii: p.dn, sex: p.sex, cetatenie: 'Republica Moldova',
      stareCivila: 'Necăsătorit/ă', telefon: '', telefonContact: '', email: '',
      statut: p.statut || 'Activ', statutOcupational: p.ocup || '',
      gradDizabilitate: p.diz || '', tipDizabilitate: '', cauzaDizabilitatii: '',
      nrCertificatDiz: '', dizDataDeLa: '', dizDataPanaLa: '',
      nivelStudii: '', persoanaReadmisa: false, etnie: 'Moldovean/că',
      /* raion/localitate explicit goale rămân goale — pentru cazul „cartelă
         fără adresă"; altfel se aplică valorile implicite de test */
      raion: p.raion !== undefined ? p.raion : 'mun. Chișinău',
      localitate: p.loc !== undefined ? p.loc : 'Chișinău',
      strada: p.strada || '', nrCasa: p.nr || '', bloc: '', apartament: '',
      adresa: p.adresa || '', adresaResedinta: p.adresa || '',
      ultimaSincronizare: '', sincronizatDe: '',
      ad_venitLunar: '', ad_sursaVenit: '', ad_codDosarPIS: '',
      ad_nrContractServiciu: '', ad_observatiiClinice: '',
      gospodarie: p.gosp || '', decedat: !!p.decedat
    };
    DB.beneficiari.push(b);
    return b;
  }

  /* Membru al gospodăriei — legătura, plus datele apartenenței. */
  function mb(idnp, opt) {
    opt = opt || {};
    return {
      idnp: idnp, localizare: opt.resedinta || 'La adresă',
      comentariu: opt.comentariu || '',
      ajutorSocial: !!opt.ajutorSocial,
      dataIntrare: opt.dataIntrare || '2026-03-10',
      documentConfirmativ: opt.doc || { tip: 'Anchetă socială', den: 'ancheta_sociala_2026.pdf' }
    };
  }

  /* Gospodărie de test — statutul se derivă din numărul de membri. */
  function gosp(id, adresa, membri, opt) {
    opt = opt || {};
    var g = {
      id: id, adresa: adresa, dataCreare: opt.dataCreare || '2026-03-10',
      creatDe: 'u1',
      raion: opt.raion || 'mun. Chișinău', localitate: opt.loc || 'Chișinău',
      strada: opt.strada || '', nrCasa: opt.nr || '', bloc: '', apartament: '',
      documentConfirmativ: null,
      membri: membri || [], fosti: opt.fosti || [],
      istoric: opt.istoric || [
        { data: '2026-03-10 09:15', actiune: 'Gospodărie creată',
          detaliu: 'Creată din evaluarea inițială — date de test.', user: 'u1' }
      ],
      scenarii: opt.scenarii || ''
    };
    g.status = (g.membri.filter(function (m) { return !m.decedat; }).length) ? 'Activă' : 'Inactivă';
    DB.gospodarii.push(g);
    return g;
  }

  function aplica() {
    if (facut) return;
    facut = true;
    if (DB.gospodarii.some(function (g) { return g.id === 'G-000601'; })) return;

    /* ---------------------------------------------------------------------
       G-000601 — Activă, 3 membri. Baza pentru adăugare, eliminare, statut.
       ADD-01, ADD-02, ADD-07, ADD-08, DEL-01, STS-02, ACT-01, ACT-03
       --------------------------------------------------------------------- */
    var a601 = 'mun. Chișinău, str. Ismail 84, ap. 12';
    pers({ idnp: '2999000000101', nume: 'Bejan', prenume: 'Tudor', dn: '1979-04-02', sex: 'M',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', adresa: a601, strada: 'Ismail', nr: '84', gosp: 'G-000601' });
    pers({ idnp: '2999000000102', nume: 'Bejan', prenume: 'Aliona', dn: '1983-09-19', sex: 'F',
           ocup: 'Casnic/Casnică', adresa: a601, strada: 'Ismail', nr: '84', gosp: 'G-000601' });
    pers({ idnp: '2999000000103', nume: 'Bejan', prenume: 'Mihai', dn: '2013-05-27', sex: 'M',
           ocup: 'Elev/Elevă', adresa: a601, strada: 'Ismail', nr: '84', gosp: 'G-000601' });
    /* Tatăl lui Tudor: rudă de gradul I din apel, locuiește în altă parte (fără gospodărie). */
    pers({ idnp: '2999000000104', nume: 'Bejan', prenume: 'Ion', dn: '1951-02-11', sex: 'M',
           ocup: 'Pensionar/Pensionară sau a atins de pensionare', adresa: 'mun. Chișinău, str. Alba Iulia 12', strada: 'Alba Iulia', nr: '12' });
    gosp('G-000601', a601, [
      mb('2999000000101'),
      mb('2999000000102'),
      mb('2999000000103')
    ], { strada: 'Ismail', nr: '84',
         fosti: [ { idnp: '2999000000701', nume: 'Popescu', prenume: 'Sergiu',
                    dataIntrare: '2025-09-01', dataIesire: '2026-05-20',
                    motiv: 'S-a mutat în altă gospodărie' } ],
         scenarii: 'ADD-01, ADD-02, ADD-07, ADD-08, DEL-01, STS-02, ACT-01, ACT-03' });

    /* ---------------------------------------------------------------------
       G-000602 — Activă, 2 membri. Membrul Cojocaru e ținta pentru „deja
       membru în altă gospodărie" (ADD-04) și pentru mutare (MOV-01).
       ADD-03, ADD-04, DEL-04, DEL-06, MOV-01
       --------------------------------------------------------------------- */
    var a602 = 'mun. Chișinău, str. Vasile Lupu 17, ap. 3';
    pers({ idnp: '2999000000201', nume: 'Cojocaru', prenume: 'Vasile', dn: '1975-11-08', sex: 'M',
           ocup: 'Șomer/Șomeră', adresa: a602, strada: 'Vasile Lupu', nr: '17', gosp: 'G-000602' });
    pers({ idnp: '2999000000202', nume: 'Cojocaru', prenume: 'Natalia', dn: '1981-01-23', sex: 'F',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', adresa: a602, strada: 'Vasile Lupu', nr: '17', gosp: 'G-000602' });
    gosp('G-000602', a602, [
      mb('2999000000201'),
      mb('2999000000202')
    ], { strada: 'Vasile Lupu', nr: '17',
         fosti: [ { idnp: '2999000000701', nume: 'Popescu', prenume: 'Sergiu',
                    dataIntrare: '2026-05-20', dataIesire: '2026-07-15',
                    motiv: 'Schimbare de domiciliu' } ],
         scenarii: 'ADD-03, ADD-04, DEL-04, DEL-06' });

    /* ---------------------------------------------------------------------
       G-000603 — INACTIVĂ (0 membri, toți s-au mutat). Reactivare la adăugare.
       ADD-05, MOV-03, STS-03, STS-05, STS-06
       --------------------------------------------------------------------- */
    var a603 = 'mun. Bălți, str. Decebal 9, ap. 41';
    gosp('G-000603', a603, [], {
      raion: 'mun. Bălți', loc: 'Bălți', strada: 'Decebal', nr: '9',
      fosti: [ { idnp: '2999000000301', nume: 'Grosu', prenume: 'Ion', dataIesire: '2026-06-01', motiv: 'S-a mutat în altă gospodărie' } ],
      istoric: [
        { data: '2026-02-04 10:00', actiune: 'Gospodărie creată',
          detaliu: 'Creată din evaluarea inițială — date de test.', user: 'u1' },
        { data: '2026-06-01 14:20', actiune: 'Membru mutat',
          detaliu: 'Grosu Ion — s-a mutat în G-000604.', user: 'u1' },
        { data: '2026-06-01 14:20', actiune: 'Schimbare statut Activă→Inactivă',
          detaliu: 'Ultimul membru a ieșit din gospodărie.', user: 'u1' }
      ],
      scenarii: 'ADD-05, MOV-03, STS-03, STS-05, STS-06' });

    /* ---------------------------------------------------------------------
       G-000604 — Activă, EXACT 1 membru. Inactivare la eliminarea ultimului
       membru și mutare dus-întors.
       DEL-02, MOV-02, MOV-04, EDG-07, STS-06
       --------------------------------------------------------------------- */
    var a604 = 'mun. Bălți, str. Pușkin 33, ap. 7';
    pers({ idnp: '2999000000401', nume: 'Grosu', prenume: 'Ion', dn: '1968-07-14', sex: 'M',
           ocup: 'Pensionar/Pensionară sau a atins de pensionare', raion: 'mun. Bălți', loc: 'Bălți',
           adresa: a604, strada: 'Pușkin', nr: '33', gosp: 'G-000604' });
    gosp('G-000604', a604, [ mb('2999000000401', { dataIntrare: '2026-06-01' }) ], {
      raion: 'mun. Bălți', loc: 'Bălți', strada: 'Pușkin', nr: '33',
      scenarii: 'DEL-02, MOV-02, MOV-04, EDG-07' });

    /* ---------------------------------------------------------------------
       G-000605 — Activă, membru cu ajutor social activ (prestații legate de
       gospodărie) + persoană decedată în componență.
       DEL-05, EDG-02
       --------------------------------------------------------------------- */
    var a605 = 'r. Orhei, Peresecina, str. Ștefan cel Mare 21';
    pers({ idnp: '2999000000501', nume: 'Rusu', prenume: 'Elena', dn: '1959-03-30', sex: 'F',
           ocup: 'Pensionar/Pensionară sau a atins de pensionare', raion: 'r. Orhei', loc: 'Peresecina',
           adresa: a605, strada: 'Ștefan cel Mare', nr: '21', gosp: 'G-000605' });
    pers({ idnp: '2999000000502', nume: 'Rusu', prenume: 'Petru', dn: '1955-12-11', sex: 'M',
           ocup: 'Pensionar/Pensionară sau a atins de pensionare', statut: 'Inactiv', decedat: true,
           raion: 'r. Orhei', loc: 'Peresecina',
           adresa: a605, strada: 'Ștefan cel Mare', nr: '21' });
    gosp('G-000605', a605, [
      mb('2999000000501', { ajutorSocial: true,
          comentariu: 'Beneficiază de ajutor social calculat la nivel de gospodărie.' })
    ], { raion: 'r. Orhei', loc: 'Peresecina', strada: 'Ștefan cel Mare', nr: '21',
         scenarii: 'DEL-05, EDG-02' });

    /* ---------------------------------------------------------------------
       G-000606 — Activă, 5 membri. Desprinderea unei familii în gospodărie nouă.
       MOV-07, EDG-08, EDG-09
       --------------------------------------------------------------------- */
    var a606 = 'mun. Chișinău, str. Alba Iulia 202, ap. 55';
    ['Ana', 'Dorin', 'Cristina', 'Radu', 'Maria'].forEach(function (pren, i) {
      pers({ idnp: '299900000060' + (i + 1), nume: 'Ciobanu', prenume: pren,
             dn: i < 2 ? '1980-0' + (i + 3) + '-12' : '2011-0' + (i + 1) + '-08',
             sex: (i === 1 || i === 3) ? 'M' : 'F',
             ocup: i < 2 ? 'Angajat/Angajată (în baza contractului individual de muncă)' : 'Elev/Elevă',
             adresa: a606, strada: 'Alba Iulia', nr: '202', gosp: 'G-000606' });
    });
    gosp('G-000606', a606, [
      mb('2999000000601'), mb('2999000000602'),
      mb('2999000000603'), mb('2999000000604'),
      mb('2999000000605')
    ], { strada: 'Alba Iulia', nr: '202', scenarii: 'MOV-07, EDG-08, EDG-09' });

    /* ---------------------------------------------------------------------
       G-000607 — Activă, istoric bogat (mutări, ieșiri, schimbări de statut).
       Membrul Popescu a trecut prin G-000601 și G-000602 înainte.
       ACT-02, ACT-05, ACT-06, ACT-07, EDG-05
       --------------------------------------------------------------------- */
    var a607 = 'mun. Chișinău, str. Miorița 5, ap. 19';
    pers({ idnp: '2999000000701', nume: 'Popescu', prenume: 'Sergiu', dn: '1990-08-05', sex: 'M',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', adresa: a607, strada: 'Miorița', nr: '5', gosp: 'G-000607' });
    pers({ idnp: '2999000000702', nume: 'Popescu', prenume: 'Irina', dn: '1992-02-17', sex: 'F',
           ocup: 'Casnic/Casnică', adresa: a607, strada: 'Miorița', nr: '5', gosp: 'G-000607' });
    gosp('G-000607', a607, [
      mb('2999000000701', { dataIntrare: '2026-07-15' }),
      mb('2999000000702', { dataIntrare: '2026-07-15',
          doc: { tip: 'Anchetă socială', den: 'ancheta_anulata_2026.pdf' } })
    ], { strada: 'Miorița', nr: '5',
         istoric: [
           { data: '2026-01-12 08:40', actiune: 'Gospodărie creată',
             detaliu: 'Creată din evaluarea inițială a cazului de test.', user: 'u1' },
           { data: '2026-03-02 11:05', actiune: 'Membru adăugat',
             detaliu: 'Popescu Sergiu (Soț/Soție) — act: Anchetă socială.', user: 'u1' },
           { data: '2026-05-20 16:30', actiune: 'Membru mutat',
             detaliu: 'Popescu Sergiu — mutat din G-000601 în G-000602.', user: 'u1' },
           { data: '2026-07-15 09:50', actiune: 'Membru mutat',
             detaliu: 'Popescu Sergiu — mutat din G-000602 în G-000607.', user: 'u1' },
           { data: '2026-07-15 09:50', actiune: 'Membru adăugat',
             detaliu: 'Popescu Irina (Soț/Soție) — act: Anchetă socială (ulterior anulată).', user: 'u1' }
         ],
         scenarii: 'ACT-02, ACT-05, ACT-06, ACT-07, EDG-05' });

    /* ---------------------------------------------------------------------
       G-000608 — Activă, un singur membru MINOR (fără adult în gospodărie).
       EDG-03 (partea de minor; „cap de gospodărie" nu se aplică — concept
       eliminat din model)
       --------------------------------------------------------------------- */
    var a608 = 'r. Ungheni, Cornești, str. Independenței 3';
    pers({ idnp: '2999000000801', nume: 'Vasilache', prenume: 'Andrei', dn: '2012-10-04', sex: 'M',
           ocup: 'Elev/Elevă', raion: 'r. Ungheni', loc: 'Cornești',
           adresa: a608, strada: 'Independenței', nr: '3', gosp: 'G-000608' });
    gosp('G-000608', a608, [ mb('2999000000801') ], {
      raion: 'r. Ungheni', loc: 'Cornești', strada: 'Independenței', nr: '3',
      scenarii: 'EDG-03' });

    /* ---------------------------------------------------------------------
       Beneficiari LIBERI (fără gospodărie) — materia primă pentru adăugări.
       ADD-01, ADD-05, ADD-07
       --------------------------------------------------------------------- */
    pers({ idnp: '2999000000901', nume: 'Munteanu', prenume: 'Daniela', dn: '1994-06-21', sex: 'F',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', strada: 'Ismail', nr: '84',
           adresa: 'mun. Chișinău, str. Ismail 84, ap. 12' });
    pers({ idnp: '2999000000902', nume: 'Munteanu', prenume: 'Victor', dn: '1991-03-09', sex: 'M',
           ocup: 'Șomer/Șomeră', strada: 'Ismail', nr: '84',
           adresa: 'mun. Chișinău, str. Ismail 84, ap. 12' });
    pers({ idnp: '2999000000903', nume: 'Munteanu', prenume: 'Sofia', dn: '2016-11-30', sex: 'F',
           ocup: 'Copil până la vârsta de școlarizare', strada: 'Ismail', nr: '84',
           adresa: 'mun. Chișinău, str. Ismail 84, ap. 12' });

    /* ---------------------------------------------------------------------
       Două persoane libere pentru scenariul adresei la crearea gospodăriei:
       una cu adresa completă pe cartelă, alta fără nicio adresă.
       --------------------------------------------------------------------- */
    pers({ idnp: '2999000001001', nume: 'Rusu', prenume: 'Marina', dn: '1988-02-14', sex: 'F',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', raion: 'r. Ungheni', loc: 'Ungheni',
           strada: 'Națională', nr: '12',
           adresa: 'r. Ungheni, Ungheni, str. Națională 12' });
    pers({ idnp: '2999000001002', nume: 'Ciobanu', prenume: 'Igor', dn: '1979-10-03', sex: 'M',
           ocup: 'Șomer/Șomeră', raion: '', loc: '', adresa: '' });
    /* Persoană decedată, liberă — pentru blocarea adăugării (EDG-02). */
    pers({ idnp: '2999000000904', nume: 'Sîrbu', prenume: 'Gheorghe', dn: '1948-05-17', sex: 'M',
           ocup: 'Pensionar/Pensionară sau a atins de pensionare', statut: 'Inactiv', decedat: true,
           adresa: 'mun. Chișinău, str. Ismail 84, ap. 12' });

    /* ---------------------------------------------------------------------
       Cazuri de test legate de gospodăriile de mai sus.
       Cazul SCEN-EVAL e în Evaluare inițială (componența e editabilă acolo);
       cazul SCEN-POST a avansat, deci secțiunea e doar consultare.
       --------------------------------------------------------------------- */
    /* Un caz pentru fiecare gospodărie de test, ca fiecare scenariu să aibă
       propriul ID de caz. Toate stau în Evaluare inițială, adică pasul în care
       componența e editabilă. */
    function caz(id, idnp, gospodarie, etapa) {
      if (DB.caz(id)) return;
      var b = DB.beneficiar(idnp) || {};
      DB.cazuri.push({
        id: id, idnp: idnp,
        beneficiar: ((b.nume || '') + ' ' + (b.prenume || '')).trim(),
        org: 'ASC-CHI-B', manager: 'u1', localitateASC: 'ASC Botanica',
        etapa: etapa || 'InitialEvaluation', status: 'Activ', dataCreare: '2026-08-01',
        gospodarie: gospodarie || '', evalInit: { risks: [], membri: [] },
        jurnal: [], documente: [], sesizari: []
      });
    }

    caz('SCENADD00601', '2999000000101', 'G-000601');  /* ADD-01/02/07/08, DEL-01, STS-02, ACT-01/03 */
    caz('SCENADD00602', '2999000000201', 'G-000602');  /* ADD-03, ADD-04, DEL-04, DEL-06 */
    caz('SCENSTS00603', '2999000000901', 'G-000603');  /* ADD-05, STS-03/05/06 — gospodărie inactivă */
    caz('SCENDEL00604', '2999000000401', 'G-000604');  /* DEL-02, EDG-07 — exact un membru */
    caz('SCENAJS00605', '2999000000501', 'G-000605');  /* DEL-05, EDG-02 — ajutor social */
    caz('SCENFAM00606', '2999000000601', 'G-000606');  /* EDG-08, EDG-09 — cinci membri */
    caz('SCENIST00607', '2999000000701', 'G-000607');  /* ACT-02/05/06/07, EDG-05 — istoric bogat */
    caz('SCENMIN00608', '2999000000801', 'G-000608');  /* EDG-03 — un singur minor */

    /* Fără gospodărie: punctul de plecare pentru „Asociază gospodărie existentă"
       și pentru mutarea cerută la adăugarea unei persoane cu gospodărie. */
    caz('SCENLIBR00001', '2999000000902', '');
    caz('SCENLIBR00002', '2999000000903', '');

    /* Adresa la crearea gospodăriei: cu adresă pe cartelă vs. fără. */
    caz('SCENADRESA0001', '2999000001001', '');
    caz('SCENFARAADR001', '2999000001002', '');

    /* =====================================================================
       Câte un caz pentru fiecare flux al gospodăriei, cu punct de plecare
       curat. Gospodăriile G-0006xx de mai jos există doar pentru fluxurile
       care le consumă (mutare, eliminare, reactivare), ca testele să nu se
       încurce între ele.
       ===================================================================== */

    /* --- persoane libere, pentru fluxurile de creare --------------------- */
    pers({ idnp: '2999000001101', nume: 'Postică', prenume: 'Ionela', dn: '1990-05-11', sex: 'F',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', raion: 'r. Ialoveni', loc: 'Ialoveni',
           adresa: 'r. Ialoveni, Ialoveni' });                    /* doar raion + localitate */
    pers({ idnp: '2999000001102', nume: 'Gîscă', prenume: 'Vitalie', dn: '1983-07-22', sex: 'M',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', strada: 'Bucuriei', nr: '3',
           adresa: 'mun. Chișinău, str. Bucuriei 3' });
    pers({ idnp: '2999000001103', nume: 'Melnic', prenume: 'Diana', dn: '1996-09-14', sex: 'F',
           ocup: 'Șomer/Șomeră', strada: 'Florilor', nr: '21',
           adresa: 'mun. Chișinău, str. Florilor 21' });
    pers({ idnp: '2999000001104', nume: 'Botnaru', prenume: 'Sergiu', dn: '1987-04-02', sex: 'M',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', strada: 'Dacia', nr: '45',
           adresa: 'mun. Chișinău, str. Dacia 45' });

    /* --- G-000610: doi membri, unul cu ajutor social (mutare/eliminare) --- */
    var a610 = 'mun. Chișinău, str. Trandafirilor 8, ap. 4';
    pers({ idnp: '2999000001201', nume: 'Lupu', prenume: 'Vera', dn: '1962-02-18', sex: 'F',
           ocup: 'Pensionar/Pensionară sau a atins de pensionare', strada: 'Trandafirilor', nr: '8', adresa: a610, gosp: 'G-000610' });
    pers({ idnp: '2999000001202', nume: 'Lupu', prenume: 'Mihai', dn: '1989-11-30', sex: 'M',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', strada: 'Trandafirilor', nr: '8', adresa: a610, gosp: 'G-000610' });
    gosp('G-000610', a610, [
      mb('2999000001201', { ajutorSocial: true }),
      mb('2999000001202')
    ], { strada: 'Trandafirilor', nr: '8', scenarii: 'mutare și eliminare cu ajutor social' });

    /* --- G-000611: exact un membru (ultimul membru → Inactivă) ----------- */
    var a611 = 'r. Strășeni, Strășeni, str. Eminescu 14';
    pers({ idnp: '2999000001301', nume: 'Cazacu', prenume: 'Ludmila', dn: '1971-06-05', sex: 'F',
           ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', raion: 'r. Strășeni', loc: 'Strășeni',
           strada: 'Eminescu', nr: '14', adresa: a611, gosp: 'G-000611' });
    gosp('G-000611', a611, [ mb('2999000001301') ],
      { raion: 'r. Strășeni', loc: 'Strășeni', strada: 'Eminescu', nr: '14',
        scenarii: 'eliminarea ultimului membru' });

    /* --- G-000612: inactivă, pentru reactivare -------------------------- */
    var a612 = 'r. Cahul, Cahul, str. Independenței 30';
    gosp('G-000612', a612, [], {
      raion: 'r. Cahul', loc: 'Cahul', strada: 'Independenței', nr: '30',
      fosti: [ { idnp: '2999000001102', nume: 'Gîscă', prenume: 'Vitalie', dataIesire: '2026-05-10', motiv: 'Plecare peste hotare' } ],
      scenarii: 'reactivare la adăugarea unui membru' });

    /* --- G-000613: trei membri, gospodărie „a altcuiva" ----------------- */
    var a613 = 'mun. Bălți, str. Pușkin 62, ap. 11';
    ['Oleg', 'Svetlana', 'Nicolae'].forEach(function (pren, i) {
      pers({ idnp: '299900000140' + (i + 1), nume: 'Zaharia', prenume: pren,
             dn: (1978 + i * 6) + '-03-1' + (i + 1), sex: i === 1 ? 'F' : 'M',
             ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', raion: 'mun. Bălți', loc: 'Bălți',
             strada: 'Pușkin', nr: '62', adresa: a613, gosp: 'G-000613' });
    });
    gosp('G-000613', a613, [
      mb('2999000001401'), mb('2999000001402'), mb('2999000001403')
    ], { raion: 'mun. Bălți', loc: 'Bălți', strada: 'Pușkin', nr: '62',
         scenarii: 'apartenență preluată, confirmare sau desprindere' });

    /* ---------------------------- CREARE -------------------------------- */
    caz('F01-ADRESA-OK',    '2999000001001', '');  /* adresă completă pe cartelă */
    caz('F02-FARA-ADRESA',  '2999000001002', '');  /* cartelă fără adresă */
    caz('F03-ADRESA-PART',  '2999000001101', '');  /* doar raion + localitate */

    /* --------------------------- ASOCIERE ------------------------------- */
    caz('F04-ASOCIERE',     '2999000001103', '');  /* poate asocia o gospodărie existentă */
    caz('F05-ASOC-BLOCAT',  '2999000000101', 'G-000601');  /* are deja gospodărie */

    /* --------------------- APARTENENȚĂ PRELUATĂ ------------------------- */
    caz('F06-APART-NOU',    '2999000001403', '');  /* membru în G-000613, fără alt caz */
    caz('F07-APART-PART',   '2999000001402', '');  /* aceeași gospodărie, al doilea caz */
    caz('F08-DESPRINDERE',  '2999000001401', '');  /* pentru „Gospodărie separată" */

    /* --------------------------- ADĂUGARE ------------------------------- */
    caz('F09-ADD-NORMAL',   '2999000000101', 'G-000601');
    caz('F10-ADD-DUPLICAT', '2999000000201', 'G-000602');
    caz('F11-ADD-ALTA',     '2999000000101', 'G-000601');  /* adaugă pe cineva din altă gospodărie */
    caz('F12-ADD-DECEDAT',  '2999000000601', 'G-000606');  /* încearcă Sîrbu Gheorghe */
    caz('F13-ADD-BENEF',    '2999000001104', '');          /* beneficiarul ca prim membru */

    /* ---------------------------- MUTARE -------------------------------- */
    caz('F14-MUT-CONFIRM',  '2999000000701', 'G-000607');
    caz('F15-MUT-GOLESTE',  '2999000000101', 'G-000601');  /* adaugă din G-000611 → sursa rămâne goală */
    caz('F16-MUT-AJUTOR',   '2999000000101', 'G-000601');  /* adaugă din G-000610 → avertisment */

    /* -------------------------- ELIMINARE ------------------------------- */
    caz('F17-DEL-MOTIV',    '2999000000601', 'G-000606');
    caz('F18-DEL-ULTIMUL',  '2999000001301', 'G-000611');
    caz('F19-DEL-AJUTOR',   '2999000001201', 'G-000610');
    caz('F20-DEL-DUPA-MUT', '2999000000101', 'G-000601');  /* mută, apoi șterge */

    /* ---------------------------- STATUT -------------------------------- */
    caz('F21-REACTIVARE',   '2999000001102', 'G-000612');  /* inactivă → adaugi → Activă */

    /* ---------------------------- ISTORIC ------------------------------- */
    caz('F22-ISTORIC',      '2999000000702', 'G-000607');  /* istoric bogat, filtru pe membru */

    /* ---------------------------- CARTELĂ ------------------------------- */
    caz('F23-CARTELA',      '2999000000201', 'G-000602');  /* ✎ Editare pe panoul membrului */

    /* ---------------------- ETAPĂ AVANSATĂ ------------------------------ */
    caz('F24-DOAR-CITIRE',  '2999000000401', 'G-000604', 'ComplexEvaluation');

    /* =====================================================================
       Al doilea set: gospodării mari, situații mixte și persoane libere ca
       materie primă pentru adăugări.
       ===================================================================== */

    /* --- G-000614: șase membri, doi minori, unul decedat ---------------- */
    var a614 = 'mun. Chișinău, str. Grenoble 128, ap. 73';
    [['Tudor','1968-01-20','M','Pensionar/Pensionară sau a atins de pensionare',false],
     ['Elena','1972-08-03','F','Angajat/Angajată (în baza contractului individual de muncă)',false],
     ['Andrei','1998-04-17','M','Angajat/Angajată (în baza contractului individual de muncă)',false],
     ['Ion','2010-06-25','M','Elev/Elevă',false],
     ['Sofia','2015-12-09','F','Elev/Elevă',false],
     ['Vasile','1940-03-15','M','Pensionar/Pensionară sau a atins de pensionare',true]].forEach(function (x, i) {
      pers({ idnp: '299900000150' + (i + 1), nume: 'Damian', prenume: x[0], dn: x[1], sex: x[2],
             ocup: x[3], statut: x[4] ? 'Inactiv' : 'Activ', decedat: x[4],
             strada: 'Grenoble', nr: '128', adresa: a614, gosp: 'G-000614' });
    });
    gosp('G-000614', a614, [
      mb('2999000001501'), mb('2999000001502'),
      mb('2999000001503'),  mb('2999000001504'),
      mb('2999000001505'), mb('2999000001506')
    ], { strada: 'Grenoble', nr: '128',
         scenarii: 'gospodărie mare, minori, membru decedat' });

    /* --- G-000615: două persoane, ambele cu caz propriu ----------------- */
    var a615 = 'r. Orhei, Orhei, str. Vasile Lupu 3';
    pers({ idnp: '2999000001601', nume: 'Sandu', prenume: 'Marcel', dn: '1985-02-27', sex: 'M',
           ocup: 'Șomer/Șomeră', raion: 'r. Orhei', loc: 'Orhei',
           strada: 'Vasile Lupu', nr: '3', adresa: a615, gosp: 'G-000615' });
    pers({ idnp: '2999000001602', nume: 'Sandu', prenume: 'Aliona', dn: '1987-10-12', sex: 'F',
           ocup: 'Casnic/Casnică', raion: 'r. Orhei', loc: 'Orhei',
           strada: 'Vasile Lupu', nr: '3', adresa: a615, gosp: 'G-000615' });
    gosp('G-000615', a615, [
      mb('2999000001601'), mb('2999000001602')
    ], { raion: 'r. Orhei', loc: 'Orhei', strada: 'Vasile Lupu', nr: '3',
         scenarii: 'două cazuri pe aceeași gospodărie' });

    /* --- G-000616: gospodărie fără adresă completă --------------------- */
    var a616 = 'UTA Găgăuzia, Comrat';
    pers({ idnp: '2999000001701', nume: 'Chirilov', prenume: 'Petru', dn: '1966-09-30', sex: 'M',
           ocup: 'Pensionar/Pensionară sau a atins de pensionare', raion: 'UTA Găgăuzia', loc: 'Comrat',
           adresa: a616, gosp: 'G-000616' });
    gosp('G-000616', a616, [ mb('2999000001701') ],
      { raion: 'UTA Găgăuzia', loc: 'Comrat',
        scenarii: 'adresă fără stradă — editare din caz sau registru' });

    /* --- persoane libere, materie primă pentru adăugări ----------------- */
    [['Rotari','Nadejda','1993-03-08','F','Angajat/Angajată (în baza contractului individual de muncă)'],
     ['Rotari','Vlad','1991-07-19','M','Șomer/Șomeră'],
     ['Guțu','Cristina','2000-11-02','F','Student/Studentă'],
     ['Guțu','Alexandru','1998-05-23','M','Angajat/Angajată (în baza contractului individual de muncă)'],
     ['Moraru','Tatiana','1979-01-16','F','Casnic/Casnică'],
     ['Moraru','Ghenadie','1976-04-29','M','Angajat/Angajată (în baza contractului individual de muncă)'],
     ['Bejenaru','Olga','2012-02-11','F','Elev/Elevă'],
     ['Bejenaru','Emil','2009-08-07','M','Elev/Elevă']].forEach(function (x, i) {
      pers({ idnp: '299900000180' + (i + 1), nume: x[0], prenume: x[1], dn: x[2], sex: x[3],
             ocup: x[4], strada: 'Mihai Viteazul', nr: String(10 + i),
             adresa: 'mun. Chișinău, str. Mihai Viteazul ' + (10 + i) });
    });

    /* ------------------- CAZURI, SETUL AL DOILEA ------------------------ */
    caz('F25-GOSP-MARE',    '2999000001501', 'G-000614');  /* șase membri, minori, decedat */
    caz('F26-DECEDAT-IN',   '2999000001502', 'G-000614');  /* membru decedat în componență */
    caz('F27-DOUA-CAZURI-A','2999000001601', 'G-000615');  /* primul caz pe gospodărie */
    caz('F28-DOUA-CAZURI-B','2999000001602', 'G-000615');  /* al doilea caz, aceeași gospodărie */
    caz('F29-ADRESA-SCURTA','2999000001701', 'G-000616');  /* adresă fără stradă */

    /* Cazuri cu beneficiari liberi — fiecare își creează gospodăria lui */
    caz('F30-LIBER-01', '2999000001801', '');
    caz('F31-LIBER-02', '2999000001802', '');
    caz('F32-LIBER-03', '2999000001803', '');
    caz('F33-LIBER-04', '2999000001804', '');
    caz('F34-LIBER-05', '2999000001805', '');
    caz('F35-LIBER-06', '2999000001806', '');
    caz('F36-MINOR-01', '2999000001807', '');
    caz('F37-MINOR-02', '2999000001808', '');

    /* ------------------- SEMNĂTURA FORMULARULUI (UC-30) ------------------ */
    function semn(d, w) {
      return 'data:image/svg+xml;utf8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="520" height="220"><path d="' + d +
        '" fill="none" stroke="#111827" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    }
    var SEMN_A = semn('M40 150 C 80 60, 120 60, 140 140 S 200 190, 230 110 S 300 40, 320 130 S 400 170, 470 90');
    var SEMN_B = semn('M50 120 C 90 40, 130 180, 170 110 S 240 60, 260 140 L 300 90 C 330 60, 360 170, 420 120 L 480 130', 2.6);

    caz('S01-NESEMNAT', '2999000001201', '');                       /* semnare + finalizare */
    caz('S02-FINALIZAT', '2999000001202', '');                      /* blocat, versiune nouă */
    caz('S03-VERSIUNI', '2999000001301', '');                       /* v2 deschisă, v1 în istoric */
    caz('S04-COMPLEXA', '2999000001401', '', 'ComplexEvaluation');  /* semnare pe evaluarea complexă */

    /* ------------------- SUSPENDAREA CAZULUI (UC-CASE3-18) ------------------ */
    caz('SUS01-ACTIV', '2999000001501', '', 'PiaExecution');      /* suspendare, cu dosar PIS */
    caz('SUS02-SUSPENDAT', '2999000001502', '', 'PiaExecution');  /* suspendat, reactivare */
    function pisPentru(idCaz, idPis, statut) {
      if (!DB.cazuriPis || DB.cazPis(idPis) || !DB.cazuriPis.length) return;
      var p = JSON.parse(JSON.stringify(DB.cazuriPis[0]));
      var cz = DB.caz(idCaz);
      p.id = idPis; p.caz = idCaz; p.idnp = cz.idnp; p.beneficiar = cz.beneficiar; p.statutGeneral = statut;
      if (statut === 'Suspendat') { p.suspendare = { motiv: 'Spitalizare de lungă durată', comentariu: '', masura: p.masura }; p.masura = 'Suspendat'; }
      if (p.referire) p.referire.istoric = [];
      DB.cazuriPis.push(p);
    }
    pisPentru('SUS01-ACTIV', 'REF-2026-0901', 'Activ');
    pisPentru('SUS02-SUSPENDAT', 'REF-2026-0902', 'Suspendat');
    var sus2 = DB.caz('SUS02-SUSPENDAT');
    if (sus2 && sus2.status !== 'Suspendat') {
      sus2.status = 'Suspendat'; sus2.statusAnterior = 'Activ';
      sus2.suspendare = { motiv: 'Spitalizare de lungă durată', comentariu: 'Internat la IMSP Spitalul Clinic Republican.',
        data: '2026-07-22 11:40', user: 'u1', pis: [ { id: 'REF-2026-0902', statut: 'Activ', masura: 'În lucru' } ] };
      sus2.istoricSuspendari = [ { motiv: 'Imposibilitate de contact', comentariu: '', suspendatLa: '2026-03-02 09:15',
        suspendatDe: 'u5', reactivatLa: '2026-04-10 14:30', reactivatDe: 'u1', comentariuReactivare: 'Contact restabilit.', pis: [] } ];
    }

    /* Un membru EMD completat, ca exemplu de rând de semnătură EMD. */
    var s01 = DB.caz('S01-NESEMNAT');
    if (s01 && !(s01.evalInit.emd || []).length) {
      s01.evalInit.emd = [ { id: 'emd-s01-1', categoria: 'Asistență socială', functia: 'Asistent social comunitar',
        prenume: 'Victor', nume: 'Ursu', telefon: '79876548', email: 'victor.ursu@exemplu.md' } ];
    }

    var s02 = DB.caz('S02-FINALIZAT');
    if (s02 && !s02.evalInit.semnare) {
      s02.evalInit.data = '2026-07-20';
      s02.evalInit.semnare = { versiune: 1, finalizat: true, finalizatLa: '2026-07-20 11:42', finalizatDe: 'u1',
        semnaturi: [
          { calitate: 'Beneficiar', nume: s02.beneficiar, idnp: s02.idnp, semnatura: SEMN_A,
            data: '2026-07-20 11:35', facilitatDe: 'u1' },
          { calitate: 'Reprezentant legal', nume: 'Lupu Vera', idnp: '2999000001201', semnatura: SEMN_B,
            data: '2026-07-20 11:38', facilitatDe: 'u1' }
        ], istoric: [] };
    }

    var s03 = DB.caz('S03-VERSIUNI');
    if (s03 && !s03.evalInit.semnare) {
      s03.evalInit.data = '2026-07-25';
      s03.evalInit.semnare = { versiune: 2, finalizat: false, semnaturi: [], istoric: [
        { versiune: 1, finalizatLa: '2026-07-10 09:20', finalizatDe: 'u1', motiv: 'Riscul de violență în familie a fost omis la evaluare.',
          inlocuitLa: '2026-07-25 14:05', inlocuitDe: 'u2',
          semnaturi: [ { calitate: 'Beneficiar', nume: s03.beneficiar, idnp: s03.idnp, semnatura: SEMN_A,
                         data: '2026-07-10 09:15', facilitatDe: 'u1' } ] }
      ] };
    }

    /* Răspunsul simulat al apelului de rudenie: gradul membrului față de
       beneficiar, pentru gospodăriile G-000601 și G-000602. */
    DB.rudeniiApel = [
      { membru: '2999000000102', beneficiar: '2999000000101', rudenie: 'Soț/Soție' },
      { membru: '2999000000103', beneficiar: '2999000000101', rudenie: 'Fiu/Fiică' },
      { membru: '2999000000104', beneficiar: '2999000000101', rudenie: 'Tată' },
      { membru: '2999000000101', beneficiar: '2999000000102', rudenie: 'Soț/Soție' },
      { membru: '2999000000103', beneficiar: '2999000000102', rudenie: 'Fiu/Fiică' },
      { membru: '2999000000101', beneficiar: '2999000000103', rudenie: 'Tată' },
      { membru: '2999000000102', beneficiar: '2999000000103', rudenie: 'Mamă' },
      { membru: '2999000000202', beneficiar: '2999000000201', rudenie: 'Soț/Soție' },
      { membru: '2999000000201', beneficiar: '2999000000202', rudenie: 'Soț/Soție' }
    ];

    if (!DB.caz('SCENEVAL00001')) {
      DB.cazuri.push({
        id: 'SCENEVAL00001', idnp: '2999000000101', beneficiar: 'Bejan Tudor',
        org: 'ASC-CHI-B', manager: 'u1', localitateASC: 'ASC Botanica',
        etapa: 'InitialEvaluation', status: 'Activ', dataCreare: '2026-08-01',
        /* Rudele de gradul I (Aliona, Mihai, Ion) vin din apelul pe beneficiar. */
        gospodarie: 'G-000601', evalInit: { risks: [], membri: [] },
        jurnal: [], documente: [], sesizari: []
      });
      DB.cazuri.push({
        id: 'SCENPOST00001', idnp: '2999000000201', beneficiar: 'Cojocaru Vasile',
        org: 'ASC-CHI-B', manager: 'u1', localitateASC: 'ASC Botanica',
        etapa: 'ComplexEvaluation', status: 'Activ', dataCreare: '2026-04-11',
        gospodarie: 'G-000602', evalInit: { risks: [], membri: [] },
        jurnal: [], documente: [], sesizari: []
      });
    }
  }

  return { aplica: aplica };
})();
