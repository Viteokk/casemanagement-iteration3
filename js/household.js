/* Gospodăria — logica de domeniu, separată de ecran. */

var Household = (function () {

  /* ---------------------------------------------------------------- roluri */
  /* ToR §3.1: „Schimbarea gospodăriei poate să fie făcută de către manager de caz,
     șef STAS, șef serviciu, manager de caz în serviciu."
     Lista e luată ca atare: cine nu e aici, consultă. */
  /* Regula de business: gospodăria se CREEAZĂ doar din Evaluarea inițială a
     cazului. Se EDITEAZĂ din Evaluarea inițială, apoi doar din registru, cu
     motiv și document confirmativ (cerereEditare); din caz se ajunge acolo
     prin butonul din cartelă și se revine cu „Înapoi la caz". */
  /* Registrul gospodăriilor e view + search pentru toate rolurile de caz:
     componența se completează din Evaluarea inițială. Excepție — super-rolul
     „Administrator registru gospodării", care operează actualizările de după
     evaluare (mutări, ieșiri, decese), când cazul nu mai e editabil. */
  /* Accesul e dat de permisiuni, nu de un rol anume: cine are permisiunea
     de operare pe componență, o poate opera din registru (Administrator
     registru gospodării, Ajutor social — sau orice rol viitor). */
  function poate(cod, rolId) {
    return DB.are(cod, rolId);
  }

  function poateModifica(rolId) {
    return poate('gosp.membru.adauga', rolId) ||
           poate('gosp.membru.editeaza', rolId) ||
           poate('gosp.membru.elimina', rolId);
  }

  function motivBlocare() {
    return 'Rolul „' + App.rol().den + '" are doar drept de vizualizare în registru. ' +
           'Componența se completează din Evaluarea inițială a cazului, iar ' +
           'actualizările ulterioare le operează rolurile cu permisiuni pe registru.';
  }

  /* ======================================================================
     Statutul gospodăriei e DERIVAT din numărul de membri, nu setat manual:
     ≥1 membru → Activă, 0 membri → Inactivă (scenarii STS-01…STS-04,
     DEL-02, MOV-02/03/04, EDG-07/09). O gospodărie nu se poate crea fără
     cel puțin un membru; când toți membrii pleacă, ea rămâne în registru cu
     statut Inactiv — nu se șterge.
     ====================================================================== */
  function statutGospodarie(g) {
    var vii = (g.membri || []).filter(function (m) { return !m.decedat; });
    return vii.length ? 'Activă' : 'Inactivă';
  }

  /* Recalculează statutul și scrie în istoric doar când chiar s-a schimbat
     (ACT-02: schimbarea de statut e o înregistrare separată, cu cauza). */
  function recalculeazaStatut(g, cauza) {
    var nou = statutGospodarie(g);
    var vechi = g.status || 'Activă';
    if (nou === vechi) return false;
    g.status = nou;
    g.istoric = g.istoric || [];
    g.istoric.push({ data: UI.acum(),
      actiune: 'Schimbare statut ' + vechi + '→' + nou,
      detaliu: cauza || (nou === 'Inactivă'
        ? 'Ultimul membru a ieșit din gospodărie.'
        : 'Gospodăria a primit din nou membri.'),
      user: App.rol().utilizator });
    return true;
  }

  /* ADD-03 / ADD-04: un beneficiar nu poate fi în două gospodării simultan,
     nici de două ori în aceeași. Întoarce null dacă e liber, altfel motivul. */
  function verificaApartenenta(idnp, gTinta) {
    if (!idnp) return null;
    var g = gospodariaLui(idnp);
    if (!g) return null;
    if (gTinta && g.id === gTinta.id) {
      return { tip: 'duplicat', gospodarie: g,
        mesaj: 'Persoana este deja membru al acestei gospodării.' };
    }
    return { tip: 'alta', gospodarie: g,
      mesaj: 'Persoana este membru activ în gospodăria ' + g.id + ' (' + g.adresa + '). ' +
             'Un beneficiar nu poate aparține simultan la două gospodării — adăugarea aici cere confirmarea mutării.' };
  }

  /* EDG-02: persoana decedată sau cu cartelă inactivă nu se adaugă/mută. */
  function verificaEligibilitate(b) {
    if (!b) return null;
    if (b.decedat) return 'Persoana figurează ca decedată — nu poate fi adăugată într-o gospodărie.';
    if (b.statut && b.statut !== 'Activ') {
      return 'Cartela beneficiarului are statutul „' + b.statut + '" — operațiunea e blocată.';
    }
    return null;
  }

  /* ------------------------------------------------------------ legături */
  function cazuri(g) {
    return DB.cazuri.filter(function (c) { return c.gospodarie === g.id; });
  }



  /* gospodăria în care persoana e membru activ (ipoteză: cel mult unul) */
  function gospodariaLui(idnp) {
    if (!idnp) return null;
    for (var i = 0; i < DB.gospodarii.length; i++) {
      var g = DB.gospodarii[i];
      for (var j = 0; j < g.membri.length; j++) {
        if (g.membri[j].idnp === idnp && !g.membri[j].decedat) return g;
      }
    }
    return null;
  }

  /* Statutul membrului, derivat — ToR §3.1: „evidența statutului membrilor gospodăriei
     (beneficiar principal, membru adult, copil, persoană cu dizabilitate etc.)".
     Nu e un câmp de completat, ci o consecință a datelor deja introduse. Membrii
     gospodăriei sunt egali: fără „beneficiar principal" și fără etichete de categorie
     (adult, copil, grad) — vârsta și gradul se văd în coloanele lor. Rămâne doar
     „Decedat", care e o stare, nu o categorie. */
  function statut(membru) {
    var m = persoana(membru);
    return m.decedat ? [{ den: 'Decedat', tip: 'err' }] : [];
  }

  /* ======================================================================
     Adresa gospodăriei are aceeași structură ca pe cartelă: raion/municipiu,
     localitate, stradă, număr, bloc, apartament. `adresa` rămâne forma compusă,
     folosită la afișare — nu se mai scrie de mână.
     ====================================================================== */
  /* Gradul de rudenie al unui membru față de beneficiarul cazului. Vine din
     apelul către registru, nu se completează manual; în machetă răspunsul
     apelului e simulat de DB.rudeniiApel (perechi membru → beneficiar). */
  function rudenie(idnpBeneficiar, idnpMembru) {
    if (!idnpBeneficiar || !idnpMembru || idnpBeneficiar === idnpMembru) return '';
    var r = (DB.rudeniiApel || []).filter(function (x) {
      return x.membru === idnpMembru && x.beneficiar === idnpBeneficiar;
    })[0];
    return r ? r.rudenie : '';
  }

  /* Rudele de gradul I ale beneficiarului, cum le întoarce apelul pe beneficiar
     (locuiesc sau nu în gospodăria lui): [{ idnp, rudenie }]. */
  function rudeApel(idnpBeneficiar) {
    if (!idnpBeneficiar) return [];
    return (DB.rudeniiApel || []).filter(function (x) {
      return x.beneficiar === idnpBeneficiar && x.membru !== idnpBeneficiar;
    }).map(function (x) { return { idnp: x.membru, rudenie: x.rudenie }; });
  }

  function adresaText(o) {
    var p = [];
    /* Raionul se scrie doar când aduce ceva: la „mun. Chișinău / Chișinău"
       ar fi o repetiție, la „r. Orhei / Peresecina" e informația care lipsește. */
    var raionScurt = String(o.raion || '').replace(/^(mun\.|r\.|UTA)\s*/, '');
    if (o.raion && raionScurt !== o.localitate) p.push(o.raion);
    if (o.localitate) p.push(o.localitate);
    else if (o.raion) p.push(o.raion);
    if (o.strada) p.push('str. ' + o.strada + (o.nrCasa ? ' ' + o.nrCasa : ''));
    if (o.bloc) p.push('bl. ' + o.bloc);
    if (o.apartament) p.push('ap. ' + o.apartament);
    return p.join(', ');
  }

  /* Gospodăriile vechi aveau adresa scrisă ca un singur șir. Le dăm părțile,
     ca formularele de editare să aibă ce completa. */
  var ADRESE_VECHI = {
    'G-000412': { raion: 'mun. Chișinău', localitate: 'Chișinău', strada: 'Sarmizegetusa', nrCasa: '12', bloc: '', apartament: '45' },
    'G-000455': { raion: 'mun. Bălți',    localitate: 'Bălți',    strada: 'Ștefan cel Mare', nrCasa: '88', bloc: '', apartament: '7' },
    'G-000478': { raion: 'mun. Chișinău', localitate: 'Chișinău', strada: 'Alba Iulia', nrCasa: '190', bloc: '', apartament: '12' }
  };

  function normalizeazaAdrese() {
    DB.gospodarii.forEach(function (g) {
      if (!g.raion) {
        var a = ADRESE_VECHI[g.id];
        if (a) { for (var k in a) g[k] = a[k]; }
        else { g.raion = ''; g.localitate = ''; g.strada = ''; g.nrCasa = ''; g.bloc = ''; g.apartament = ''; }
      }
      /* Forma afișată se recompune mereu din părți, ca să arate la fel peste tot. */
      if (adresaText(g)) g.adresa = adresaText(g);
    });
  }

  /* ======================================================================
     Un membru al gospodăriei ESTE o cartelă de beneficiar.

     Membrul ține doar legătura și datele proprii apartenenței — localizarea,
     comentariul narativ, ajutorul social. Identitatea, data nașterii,
     sexul, etnia și dizabilitatea stau pe cartelă și se citesc de acolo: altfel
     aceleași date ar exista în două locuri și ar putea diverge.
     ====================================================================== */
  function persoana(m) {
    var b = m.idnp ? DB.beneficiar(m.idnp) : null;
    if (!b) return m;                 /* membri vechi, fără cartelă */
    return {
      idnp: b.idnp, tempId: b.tempId, faraIdnp: b.faraIdnp,
      nume: b.nume, prenume: b.prenume, dataNasterii: b.dataNasterii,
      sex: b.sex, etnie: b.etnie || m.etnie || '',
      gradDizabilitate: b.gradDizabilitate,
      statutOcupational: b.statutOcupational || m.statutOcupational || '',
      statut: b.statut,
      /* câmpurile apartenenței rămân pe membru */
      localizare: m.localizare, comentariu: m.comentariu,
      ajutorSocial: m.ajutorSocial, dataIntrare: m.dataIntrare,
      decedat: m.decedat, dataDeces: m.dataDeces
    };
  }

  /* Membrii din datele de test au fost scriși inline, înainte ca modelul să fie
     „membru = cartelă". Îi promovăm în registrul de beneficiari, o singură dată. */
  var promovat = false;
  function promoveazaMembrii() {
    if (promovat) return;
    promovat = true;
    seedGospodarii();
    DB.gospodarii.forEach(function (g) {
      g.membri.forEach(function (m) {
        if (!m.idnp || DB.beneficiar(m.idnp)) return;
        DB.beneficiari.push({
          idnp: m.idnp, tempId: '', faraIdnp: false,
          nume: m.nume, prenume: m.prenume, patronimic: '',
          dataNasterii: m.dataNasterii, sex: m.sex, cetatenie: 'Republica Moldova',
          stareCivila: '', telefon: '', telefonContact: '', email: '',
          statut: 'Activ', statutOcupational: m.statutOcupational || '',
          gradDizabilitate: m.gradDizabilitate || '', tipDizabilitate: '',
          cauzaDizabilitatii: '', nrCertificatDiz: '', dizDataDeLa: '', dizDataPanaLa: '',
          nivelStudii: '', persoanaReadmisa: false, etnie: m.etnie || '',
          raion: '', localitate: '', strada: '', nrCasa: '', bloc: '', apartament: '',
          adresa: g.adresa, adresaResedinta: g.adresa,
          ultimaSincronizare: '', sincronizatDe: '',
          ad_venitLunar: '', ad_sursaVenit: '', ad_codDosarPIS: '',
          ad_nrContractServiciu: '', ad_observatiiClinice: '', gospodarie: g.id
        });
      });
    });
  }

  /* ======================================================================
     Gospodării de test.

     Forme diferite, ca fiecare ecran să aibă ce arăta: familie numeroasă cu copii,
     persoană singură vârstnică, gospodărie cu foști membri și un deces, gospodărie
     fără niciun caz, și una referențiată de două cazuri deodată.
     ====================================================================== */

  function persoanaNoua(p) {
    if (DB.beneficiar(p.idnp)) return DB.beneficiar(p.idnp);
    var b = {
      idnp: p.idnp, tempId: '', faraIdnp: false,
      nume: p.nume, prenume: p.prenume, patronimic: '',
      dataNasterii: p.dn, sex: p.sex, cetatenie: 'Republica Moldova',
      stareCivila: p.civil || 'Necăsătorit/ă',
      telefon: p.tel || '', telefonContact: '', email: p.email || '',
      statut: 'Activ', statutOcupational: p.ocup || '',
      gradDizabilitate: p.diz || '', tipDizabilitate: '',
      cauzaDizabilitatii: p.diz ? (p.cauza || 'Afecțiune generală') : '',
      nrCertificatDiz: p.diz ? 'CD-2026-' + p.idnp.slice(-4) : '',
      dizDataDeLa: p.diz ? '2021-06-15' : '', dizDataPanaLa: '',
      nivelStudii: p.studii || 'Medii generale', persoanaReadmisa: false,
      etnie: p.etnie || 'Moldovean/că',
      raion: p.raion || 'mun. Chișinău', localitate: p.loc || 'Chișinău',
      strada: p.strada || '', nrCasa: p.nr || '', bloc: '', apartament: p.ap || '',
      adresa: p.adresa, adresaResedinta: p.adresa,
      ultimaSincronizare: '', sincronizatDe: '',
      ad_venitLunar: '', ad_sursaVenit: '', ad_codDosarPIS: '',
      ad_nrContractServiciu: '', ad_observatiiClinice: '', gospodarie: p.gosp || ''
    };
    DB.beneficiari.push(b);
    return b;
  }

  function membru(idnp, localizare, comentariu, ajutorSocial, dataIntrare) {
    return { idnp: idnp, localizare: localizare || 'La adresă',
             comentariu: comentariu || '', ajutorSocial: !!ajutorSocial,
             dataIntrare: dataIntrare || '2025-01-15' };
  }

  var seedFacut = false;
  function seedGospodarii() {
    if (seedFacut) return;
    seedFacut = true;
    if (DB.gospodarii.some(function (g) { return g.id === 'G-000481'; })) return;

    /* --- 1. familie numeroasă, venit mic, trei copii ------------------- */
    var ad1 = 'mun. Chișinău, str. Mircea cel Bătrân 24, ap. 108';
    persoanaNoua({ idnp: '2007114455661', nume: 'Lungu', prenume: 'Veronica', dn: '1987-02-14',
      sex: 'F', civil: 'Căsătorit/ă', ocup: 'Casnic/Casnică', tel: '+373 79 410 220',
      strada: 'Mircea cel Bătrân', nr: '24', ap: '108', adresa: ad1, gosp: 'G-000481' });
    persoanaNoua({ idnp: '2006223344551', nume: 'Lungu', prenume: 'Andrei', dn: '1984-09-30',
      sex: 'M', civil: 'Căsătorit/ă', ocup: 'Șomer/Șomeră', strada: 'Mircea cel Bătrân',
      nr: '24', ap: '108', adresa: ad1, gosp: 'G-000481' });
    persoanaNoua({ idnp: '2016334455662', nume: 'Lungu', prenume: 'Cristina', dn: '2015-04-08',
      sex: 'F', ocup: 'Elev/Elevă', studii: 'Primare', adresa: ad1, gosp: 'G-000481' });
    persoanaNoua({ idnp: '2018445566773', nume: 'Lungu', prenume: 'Mihai', dn: '2018-11-22',
      sex: 'M', ocup: 'Copil până la vârsta de școlarizare', studii: 'Fără studii', adresa: ad1, gosp: 'G-000481' });
    persoanaNoua({ idnp: '2021556677884', nume: 'Lungu', prenume: 'Ana', dn: '2021-07-03',
      sex: 'F', ocup: 'Copil până la vârsta de școlarizare', studii: 'Fără studii', adresa: ad1, gosp: 'G-000481' });

    DB.gospodarii.push({
      id: 'G-000481', adresa: ad1, dataCreare: '2025-03-12', creatDe: 'u1',
      raion: 'mun. Chișinău', localitate: 'Chișinău', strada: 'Mircea cel Bătrân',
      nrCasa: '24', bloc: '', apartament: '108',
      documentConfirmativ: { den: 'Anchetă socială — 12.03.2025.pdf', tip: 'Anchetă socială' },
      fosti: [],
      membri: [
        membru('2007114455661', 'La adresă',
               'Se ocupă de creșterea celor trei copii.', true, '2025-03-12'),
        membru('2006223344551', 'La adresă', '', false, '2025-03-12'),
        membru('2016334455662', 'La adresă', '', false, '2025-03-12'),
        membru('2018445566773', 'La adresă', '', false, '2025-03-12'),
        membru('2021556677884', 'La adresă', 'Frecventează grădinița din cartier.', false, '2025-03-12')
      ],
      istoric: [
        { data: '2025-03-12 10:20', actiune: 'Gospodărie creată',
          detaliu: 'Creată din Anchetă socială, cazul B3RTY8WZCLFKQ', user: 'u1' },
        { data: '2025-03-12 10:35', actiune: 'Membru adăugat', detaliu: 'Lungu Veronica', user: 'u1' },
        { data: '2026-01-08 14:02', actiune: 'Membru modificat', detaliu: 'Lungu Andrei — statut ocupațional', user: 'u1' }
      ]
    });

    /* --- 2. persoană singură, vârstnică, dizabilitate severă ----------- */
    var ad2 = 'r. Orhei, s. Peresecina, str. Ștefan cel Mare 7';
    persoanaNoua({ idnp: '2004667788991', nume: 'Cojocaru', prenume: 'Elena', dn: '1946-05-19',
      sex: 'F', civil: 'Văduv/ă', ocup: 'Pensionar/Pensionară sau a atins de pensionare', diz: 'Sever',
      cauza: 'Afecțiune generală', tel: '+373 78 550 330',
      raion: 'r. Orhei', loc: 'Peresecina', strada: 'Ștefan cel Mare', nr: '7',
      adresa: ad2, gosp: 'G-000482' });

    DB.gospodarii.push({
      id: 'G-000482', adresa: ad2, dataCreare: '2026-02-04', creatDe: 'u3',
      raion: 'r. Orhei', localitate: 'Peresecina', strada: 'Ștefan cel Mare',
      nrCasa: '7', bloc: '', apartament: '',
      documentConfirmativ: { den: 'Evaluare inițială — 04.02.2026.pdf', tip: 'Evaluare inițială' },
      fosti: [],
      membri: [ membru('2004667788991', 'La adresă',
                       'Locuiește singură, mobilitate redusă, necesită însoțitor.', true, '2026-02-04') ],
      istoric: [
        { data: '2026-02-04 09:15', actiune: 'Gospodărie creată',
          detaliu: 'Creată din Evaluare inițială', user: 'u3' }
      ]
    });

    /* --- 3. cu foști membri: un deces și o plecare --------------------- */
    var ad3 = 'mun. Bălți, str. Kiev 15, ap. 22';
    persoanaNoua({ idnp: '2005778899002', nume: 'Munteanu', prenume: 'Ion', dn: '1962-08-27',
      sex: 'M', civil: 'Văduv/ă', ocup: 'Pensionar/Pensionară sau a atins de pensionare', diz: 'Accentuat',
      raion: 'mun. Bălți', loc: 'Bălți', strada: 'Kiev', nr: '15', ap: '22',
      adresa: ad3, gosp: 'G-000483' });
    persoanaNoua({ idnp: '2009889900113', nume: 'Munteanu', prenume: 'Dorina', dn: '1993-03-16',
      sex: 'F', ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', raion: 'mun. Bălți', loc: 'Bălți',
      strada: 'Kiev', nr: '15', ap: '22', adresa: ad3, gosp: 'G-000483' });
    persoanaNoua({ idnp: '2019990011224', nume: 'Munteanu', prenume: 'Ilie', dn: '2019-01-09',
      sex: 'M', ocup: 'Copil până la vârsta de școlarizare', studii: 'Fără studii', adresa: ad3, gosp: 'G-000483' });

    DB.gospodarii.push({
      id: 'G-000483', adresa: ad3, dataCreare: '2024-06-01', creatDe: 'u4',
      raion: 'mun. Bălți', localitate: 'Bălți', strada: 'Kiev',
      nrCasa: '15', bloc: '', apartament: '22',
      documentConfirmativ: { den: 'Anchetă socială — 01.06.2024.pdf', tip: 'Anchetă socială' },
      
      membri: [
        membru('2005778899002', 'La adresă', '', false, '2024-06-01'),
        membru('2009889900113', 'La adresă', '', false, '2024-06-01'),
        membru('2019990011224', 'La adresă', '', false, '2024-06-01')
      ],
      fosti: [
        { idnp: '2003112233440', nume: 'Munteanu', prenume: 'Maria',
          dataIesire: '2025-11-30', motiv: 'Deces' },
        { idnp: '2008223344551', nume: 'Munteanu', prenume: 'Sergiu',
          dataIesire: '2026-04-18', motiv: 'Plecare peste hotare' }
      ],
      istoric: [
        { data: '2024-06-01 11:00', actiune: 'Gospodărie creată', detaliu: 'Creată din Anchetă socială', user: 'u4' },
        { data: '2025-11-30 08:40', actiune: 'Deces confirmat prin AGE',
          detaliu: 'Munteanu Maria — data decesului 30.11.2025 (soție)', user: 'sistem (AGE)' },
        { data: '2026-04-18 16:12', actiune: 'Membru eliminat',
          detaliu: 'Munteanu Sergiu — plecare peste hotare', user: 'u4' }
      ]
    });

    /* --- 4. fără niciun caz: „nimeni nu depinde de ea" ----------------- */
    var ad4 = 'r. Ungheni, or. Ungheni, str. Națională 42, ap. 3';
    persoanaNoua({ idnp: '2010334455667', nume: 'Rusu', prenume: 'Tatiana', dn: '1979-10-05',
      sex: 'F', civil: 'Divorțat/ă', ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', tel: '+373 60 220 118',
      raion: 'r. Ungheni', loc: 'Ungheni', strada: 'Națională', nr: '42', ap: '3',
      adresa: ad4, gosp: 'G-000484' });
    persoanaNoua({ idnp: '2014445566778', nume: 'Rusu', prenume: 'Vlad', dn: '2011-12-12',
      sex: 'M', ocup: 'Elev/Elevă', studii: 'Gimnaziale', adresa: ad4, gosp: 'G-000484' });

    DB.gospodarii.push({
      id: 'G-000484', adresa: ad4, dataCreare: '2026-07-22', creatDe: 'u3',
      raion: 'r. Ungheni', localitate: 'Ungheni', strada: 'Națională',
      nrCasa: '42', bloc: '', apartament: '3',
      documentConfirmativ: { den: 'Evaluare inițială — 22.07.2026.pdf', tip: 'Evaluare inițială' },
      fosti: [],
      membri: [
        membru('2010334455667', 'La adresă', '', false, '2026-07-22'),
        membru('2014445566778', 'În altă localitate',
               'Locuiește la bunici în timpul anului școlar.', false, '2026-07-22')
      ],
      istoric: [
        { data: '2026-07-22 13:45', actiune: 'Gospodărie creată', detaliu: 'Creată din Evaluare inițială', user: 'u3' }
      ]
    });
  }

  /* ------------------------------------------------------------- fapte */
  function fapte(g) {
    var vii = g.membri.filter(function (m) { return !m.decedat; }).map(persoana);
    var copii = vii.filter(function (m) { return UI.varsta(m.dataNasterii) < 18; });
    var varstnici = vii.filter(function (m) { return UI.varsta(m.dataNasterii) >= 63; });
    var diz = vii.filter(function (m) {
      return m.gradDizabilitate === 'Accentuat' || m.gradDizabilitate === 'Sever';
    });
    return {
      nrMembri: vii.length,
      nrCopii: copii.length,
      nrAdulti: vii.length - copii.length,
      nrVarstnici: varstnici.length,
      nrDizabilitate: diz.length,
      areAjutorSocial: vii.some(function (m) { return m.ajutorSocial; })
    };
  }

  function deces(g, membru, dataDeces) {
    membru.decedat = true;
    membru.dataDeces = dataDeces || '2026-07-28';

    /* La deces, cartela beneficiarului se dezactivează, iar persoana iese din
       componență — nu rămâne membru marcat, iese de tot. */
    var b = membru.idnp ? DB.beneficiar(membru.idnp) : null;
    if (b) b.statut = 'Inactiv';

    var p = persoana(membru);
    g.fosti = g.fosti || [];
    g.fosti.push({ idnp: membru.idnp, nume: p.nume, prenume: p.prenume,
                   dataIesire: membru.dataDeces, motiv: 'Decesul membrului gospodăriei - stabilit automatizat de AGE' });
    g.membri = g.membri.filter(function (x) { return x !== membru; });

    var notificari = [];

    g.istoric.push({
      data: UI.acum(), user: 'sistem (AGE)', actiune: 'Deces confirmat prin AGE',
      detaliu: persoana(membru).nume + ' ' + persoana(membru).prenume +
               ' — data decesului ' + UI.dataRo(membru.dataDeces)
    });

    /* Regula 1 din UC-CASE3-04 e formulată per caz: „dacă persoana decedată este beneficiarul
       unui caz deschis". Se compară IDNP-ul persoanei cu beneficiarul fiecărui caz legat de
       gospodărie — membrii nu poartă niciun marcaj de rol, deci nu e nimic de citit de pe ei. */
    (function () {
      cazuri(g).forEach(function (c) {
        if (c.status === 'Închis') return;
        if (c.idnp !== membru.idnp) return;
        notificari.push({
          catre: 'ASC, Șef ASC, Șef STAS',
          text: 'Deces al beneficiarului cazului — ' + membru.nume + ' ' + membru.prenume +
                ', cazul ' + c.id + ', data decesului ' + UI.dataRo(membru.dataDeces),
          regula: 'Regula 1 + Regula 2'
        });
        notificari.push({
          catre: 'ASC',
          text: 'Cazul ' + c.id + ' rămâne deschis și trebuie închis manual. ' +
                'Dacă nu e închis în 24 de ore, se declanșează alertă critică către Șef ASC și Șef STAS.',
          regula: 'Regula 3 + Regula 4'
        });
        if (c.dataCreare > membru.dataDeces) {
          notificari.push({
            catre: 'Șef ASC, Șef STAS',
            text: 'ALERTĂ CRITICĂ — cazul ' + c.id + ' a fost deschis la ' + UI.dataRo(c.dataCreare) +
                  ', ulterior datei decesului. Posibilă inconsistență de date.',
            regula: 'Regula 5'
          });
        }
      });
    })();

    return { notificari: notificari };
  }

  /* ------------------------------------------------------------------------
     Beneficiari fără gospodărie — materie primă pentru crearea de gospodării.
     Grupați pe familii, cu adresă comună în interiorul grupului, ca adresa
     pre-completată din cartela beneficiarului principal să fie și adresa
     celorlalți membri. Ultimii doi sunt persoane singure.
     ====================================================================== */
  function seedBeneficiariLiberi() {
    if (DB.beneficiar('2019770011223')) return;

    /* Rusu — mamă singură cu doi copii mici, Durlești */
    var adRusu = 'Durlești, str. Cartușa 17';
    persoanaNoua({ idnp: '2019770011223', nume: 'Rusu', prenume: 'Elena', dn: '1992-06-18',
      sex: 'F', civil: 'Divorțat/ă', ocup: 'Casnic/Casnică', tel: '+373 68 210 340',
      studii: 'Profesional tehnic', raion: 'mun. Chișinău', loc: 'Durlești',
      strada: 'Cartușa', nr: '17', adresa: adRusu });
    persoanaNoua({ idnp: '2018770011224', nume: 'Rusu', prenume: 'Mihai', dn: '2018-02-09',
      sex: 'M', ocup: 'Elev/Elevă', studii: 'Primare', raion: 'mun. Chișinău', loc: 'Durlești',
      strada: 'Cartușa', nr: '17', adresa: adRusu });
    persoanaNoua({ idnp: '2021770011225', nume: 'Rusu', prenume: 'Ana', dn: '2021-11-30',
      sex: 'F', ocup: '', studii: 'Fără studii', raion: 'mun. Chișinău', loc: 'Durlești',
      strada: 'Cartușa', nr: '17', adresa: adRusu });

    /* Ciobanu — cuplu de vârstnici, unul cu dizabilitate accentuată, Peresecina */
    var adCiobanu = 'Peresecina, str. Ștefan cel Mare 88';
    persoanaNoua({ idnp: '2005880022331', nume: 'Ciobanu', prenume: 'Vasile', dn: '1955-04-02',
      sex: 'M', civil: 'Căsătorit/ă', ocup: 'Pensionar/Pensionară sau a atins de pensionare', diz: 'Accentuat',
      tel: '+373 69 118 902', raion: 'r. Orhei', loc: 'Peresecina',
      strada: 'Ștefan cel Mare', nr: '88', adresa: adCiobanu });
    persoanaNoua({ idnp: '2005880022332', nume: 'Ciobanu', prenume: 'Maria', dn: '1958-09-14',
      sex: 'F', civil: 'Căsătorit/ă', ocup: 'Pensionar/Pensionară sau a atins de pensionare', raion: 'r. Orhei', loc: 'Peresecina',
      strada: 'Ștefan cel Mare', nr: '88', adresa: adCiobanu });

    /* Bejan — familie cu adolescent, ambii părinți fără venit, Ungheni */
    var adBejan = 'Ungheni, str. Romană 4, ap. 21';
    persoanaNoua({ idnp: '2008990033441', nume: 'Bejan', prenume: 'Dorin', dn: '1984-01-27',
      sex: 'M', civil: 'Căsătorit/ă', ocup: 'Șomer/Șomeră', tel: '+373 79 550 118',
      raion: 'r. Ungheni', loc: 'Ungheni', strada: 'Romană', nr: '4', ap: '21', adresa: adBejan });
    persoanaNoua({ idnp: '2008990033442', nume: 'Bejan', prenume: 'Ludmila', dn: '1987-08-05',
      sex: 'F', civil: 'Căsătorit/ă', ocup: 'Casnic/Casnică', raion: 'r. Ungheni', loc: 'Ungheni',
      strada: 'Romană', nr: '4', ap: '21', adresa: adBejan });
    persoanaNoua({ idnp: '2010990033443', nume: 'Bejan', prenume: 'Alexandru', dn: '2010-03-22',
      sex: 'M', ocup: 'Elev/Elevă', studii: 'Gimnaziale', raion: 'r. Ungheni', loc: 'Ungheni',
      strada: 'Romană', nr: '4', ap: '21', adresa: adBejan });

    /* Cebotari — bunică și nepot, părinții plecați peste hotare, Comrat */
    var adCebotari = 'Comrat, str. Lenin 132';
    persoanaNoua({ idnp: '2003110044551', nume: 'Cebotari', prenume: 'Nadejda', dn: '1951-12-08',
      sex: 'F', civil: 'Văduv/ă', ocup: 'Pensionar/Pensionară sau a atins de pensionare', tel: '+373 69 774 201',
      etnie: 'Găgăuz/ă', raion: 'UTA Găgăuzia', loc: 'Comrat',
      strada: 'Lenin', nr: '132', adresa: adCebotari });
    persoanaNoua({ idnp: '2014110044552', nume: 'Cebotari', prenume: 'Denis', dn: '2014-07-16',
      sex: 'M', ocup: 'Elev/Elevă', studii: 'Primare', etnie: 'Găgăuz/ă',
      raion: 'UTA Găgăuzia', loc: 'Comrat', strada: 'Lenin', nr: '132', adresa: adCebotari });

    /* Persoane singure — gospodărie de un singur membru */
    persoanaNoua({ idnp: '2002220055661', nume: 'Munteanu', prenume: 'Grigore', dn: '1971-05-19',
      sex: 'M', civil: 'Necăsătorit/ă', ocup: 'Inapt de muncă în baza Consiliului Național pentru Determinarea Dizabilității și Capacității de Muncă', diz: 'Sever',
      tel: '+373 78 903 445', raion: 'r. Anenii Noi', loc: 'Varnița',
      strada: 'Tighina', nr: '9', adresa: 'Varnița, str. Tighina 9' });
    persoanaNoua({ idnp: '2016330066771', nume: 'Ursu', prenume: 'Tatiana', dn: '1997-10-03',
      sex: 'F', civil: 'Necăsătorit/ă', ocup: 'Angajat/Angajată (în baza contractului individual de muncă)', tel: '+373 60 445 990',
      studii: 'Superioare', raion: 'r. Cahul', loc: 'Cahul',
      strada: 'Independenței', nr: '61', ap: '7', adresa: 'Cahul, str. Independenței 61, ap. 7' });
  }

  /* Datele se pregătesc la încărcare, nu la prima afișare: modulul de cazuri
     referențiază gospodăriile de mai jos și se încarcă după acesta. */
  seedGospodarii();
  seedBeneficiariLiberi();
  normalizeazaAdrese();

  /* ------------------------------------------------------------------------
     Istoricul apartenenței unei persoane la gospodării.

     O persoană trece prin mai multe gospodării de-a lungul vieții: se mută la
     părinți, își face familie, se întoarce. Apartenența curentă stă în
     g.membri, cele încheiate în g.fosti. Funcția le adună într-o singură listă,
     cea mai recentă prima, ca să se vadă traseul din cartela beneficiarului.
     ====================================================================== */
  function istoricApartenente(idnp) {
    if (!idnp) return [];
    var linii = [];

    DB.gospodarii.forEach(function (g) {
      (g.membri || []).forEach(function (m) {
        if (m.idnp !== idnp) return;
        linii.push({ gospodarie: g, din: m.dataIntrare || '',
          pana: '', motiv: '', curenta: true });
      });
      (g.fosti || []).forEach(function (f) {
        if (f.idnp !== idnp) return;
        linii.push({ gospodarie: g, din: f.dataIntrare || '',
          pana: f.dataIesire || '', motiv: f.motiv || '', curenta: false });
      });
    });

    /* apartenența curentă stă sus, restul în ordinea ieșirii */
    linii.sort(function (a, b) {
      if (a.curenta !== b.curenta) return a.curenta ? -1 : 1;
      return String(b.pana || b.din).localeCompare(String(a.pana || a.din));
    });

    /* intrările din istoricul gospodăriei care privesc persoana — dau motivul
       și momentul chiar și acolo unde apartenența nu le-a păstrat */
    var p = persoana({ idnp: idnp }) || {};
    var nume = ((p.nume || '') + ' ' + (p.prenume || '')).trim();
    if (nume) {
      linii.forEach(function (l) {
        l.evenimente = (l.gospodarie.istoric || []).filter(function (e) {
          return String(e.detaliu || '').indexOf(nume) !== -1;
        });
      });
    }
    return linii;
  }

  /* US-013 / FR-013 — când un membru pleacă (eliminare sau mutare) dintr-o gospodărie
     cu ajutor social, managerii cazurilor active legate de membru sau de gospodărie
     (manager de caz ASC și manager de caz în serviciu) sunt notificați să oprească
     ajutorul social. Întoarce numărul de destinatari. */
  /* aveaAjutor se calculează înainte de scoaterea membrului: după plecare, marcajul
     de ajutor social nu mai e în componență. */
  function notificaAjutorSocial(g, idnp, actiune, aveaAjutor) {
    if (!g || !aveaAjutor) return 0;
    var p = DB.beneficiar(idnp) || {};
    var nume = ((p.nume || '') + ' ' + (p.prenume || '')).trim() || idnp;
    var destinatari = {};
    DB.cazuri.forEach(function (c) {
      if (/Închis/.test(c.status || '')) return;
      if (c.idnp !== idnp && c.gospodarie !== g.id) return;
      if (c.manager) destinatari[c.manager] = destinatari[c.manager] || c.id;
    });
    (DB.cazuriPis || []).forEach(function (cp) {
      if (/Închis|Neadmis/.test(cp.statutGeneral || '')) return;
      if (cp.idnp !== idnp && !(DB.caz(cp.caz) && DB.caz(cp.caz).gospodarie === g.id)) return;
      var ms = cp.referire && cp.referire.managerServiciu;
      if (ms) destinatari[ms] = destinatari[ms] || cp.id;
    });
    var ids = Object.keys(destinatari);
    ids.forEach(function (u) {
      DB.notificari.unshift({ id: 'n' + (DB.notificari.length + 1), catre: u, citita: false,
        tip: 'Oprirea ajutorului social', data: UI.acum(), link: '#/gospodarie/' + g.id,
        text: '<b>' + nume + '</b> a ' + actiune + ' gospodăria <b>' + g.id + '</b>, care beneficiază de ajutor social. ' +
              'Opriți ajutorul social — componența s-a schimbat și e nevoie de cerere nouă. Caz: ' + destinatari[u] + '.' });
    });
    if (ids.length) {
      g.istoric = g.istoric || [];
      g.istoric.push({ data: UI.acum(), user: 'sistem', actiune: 'Notificare ajutor social',
        detaliu: 'Notificați: ' + ids.map(function (u) { var x = DB.user(u); return x ? x.nume : u; }).join(', ') });
    }
    return ids.length;
  }

  /* propunere — motivele editării gospodăriei după evaluarea inițială. */
  var MOTIVE_EDITARE = [
    'Naștere sau înfiere',
    'Decesul unui membru',
    'Căsătorie sau divorț',
    'Schimbarea adresei de domiciliu',
    'Plecare peste hotare',
    'Mutare în altă gospodărie',
    'Corectarea datelor membrilor'
  ];

  /* După evaluarea inițială, în registru, editarea gospodăriei se deschide doar cu motiv (din nomenclator) și cu
     documentul care îl confirmă. Unde se păstrează documentul decide ecranul:
     opt.nota îl spune utilizatorului, opt.confirma({ motiv, comentariu, fisier })
     îl salvează și deschide editarea. */
  function cerereEditare(opt) {
    var el = UI.el;
    var d = { motiv: '', comentariu: '', fisier: null };
    var m;

    function act() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Continuă editarea', tip: 'primary', disabled: !(d.motiv && d.fisier),
          onclick: function () { m.close(); opt.confirma(d); } }
      ]);
    }

    var numeFisier = el('div.dropzone__x', 'Niciun fișier selectat');
    var input = el('input', { type: 'file', accept: '.pdf,.docx,.xlsx,.jpg,.jpeg,.png', hidden: true,
      onchange: function (e) {
        var f = e.target.files && e.target.files[0];
        d.fisier = f ? f.name : null;
        numeFisier.textContent = d.fisier || 'Niciun fișier selectat';
        act();
      } });

    m = UI.modal({
      titlu: opt.titlu || 'Editarea gospodăriei',
      sub: 'Motivul modificării și documentul care o confirmă',
      body: el('div', [
        UI.field({ label: 'Motivul editării', obligatoriu: true, tip: 'select', wide: true,
          optiuni: MOTIVE_EDITARE,
          onchange: function (e) { d.motiv = e.target.value; act(); } }),
        el('div.field.field--wide.mt-12', [
          el('label', [ 'Document confirmativ', el('span.req', '*') ]),
          el('div.dropzone', { onclick: function () { input.click(); } }, [
            el('div.dropzone__ico', '⇧'),
            el('div', 'Faceți clic pentru a selecta fișierul'),
            el('small.t-mute', '.pdf, .docx, .xlsx, .jpg, .jpeg, .png · până la 10 MB'),
            numeFisier
          ]),
          input
        ]),
        el('div.mt-12', UI.field({ label: 'Comentariu', tip: 'textarea', rows: 2, wide: true,
          oninput: function (e) { d.comentariu = e.target.value; } })),
        opt.nota ? el('p.t-sm.t-mute.mb-0', opt.nota) : null
      ])
    });
    act();
  }

  return {
    MOTIVE_EDITARE: MOTIVE_EDITARE, cerereEditare: cerereEditare,
    notificaAjutorSocial: notificaAjutorSocial,
    poateModifica: poateModifica, poate: poate, motivBlocare: motivBlocare,
    statutGospodarie: statutGospodarie, recalculeazaStatut: recalculeazaStatut,
    verificaApartenenta: verificaApartenenta, verificaEligibilitate: verificaEligibilitate,
    cazuri: cazuri,
    gospodariaLui: gospodariaLui, istoricApartenente: istoricApartenente,
    statut: statut, fapte: fapte,
    persoana: persoana, promoveazaMembrii: promoveazaMembrii,
    adresaText: adresaText, rudenie: rudenie, rudeApel: rudeApel,
    deces: deces
  };
})();
