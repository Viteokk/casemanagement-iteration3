/* Cereri de compensație pregătite pentru testarea anchetelor sociale.

   Fiecare cerere acoperă o situație distinctă: ce declanșează ancheta, în ce
   stadiu e ancheta și ce s-a decis. Codurile sunt vorbitoare, ca scenariul să
   se recunoască din listă. Se aplică la pornirea aplicației, ca și celelalte
   seturi de scenarii (vezi js/data-scenarii.js). */

var CompensatiiScenarii = (function () {

  /* IDNP inventat, dar stabil și unic pe cod: 13 cifre, derivate din cod. */
  function idnpDin(cod) {
    var n = 0;
    for (var i = 0; i < String(cod).length; i++) n = (n * 31 + String(cod).charCodeAt(i)) % 1000000;
    return '2016' + String(1000000 + n).slice(-6) + String(100 + (n % 900)).slice(-3);
  }

  /* Cerere completă, ca să nu blocheze tipărirea din lipsa unui câmp. */
  function cerere(o) {
    var c = Compensatii.cerereNoua({
      cod: o.cod, sezon: o.sezon || '2025-2026', stare: o.stare || 'Invalidată',
      creatLa: o.creatLa, prenume: o.prenume, nume: o.nume,
      idnp: o.bp ? '' : (o.idnp || idnpDin(o.cod)),
      bp: o.bp || '',
      telefon: o.telefon || '69000000',
      email: o.email || 'test@exemplu.md',
      venituri: o.venituri || { aprilie: '2400', mai: '2400', iunie: '2400',
                                iulie: '2400', august: '2400', septembrie: '2400' },
      raion: o.raion || 'r. Strășeni', localitate: o.localitate || 'Bucovăț',
      strada: o.strada || 'Mihai Eminescu', nrCasa: o.nrCasa || '12',
      proprietar: 'da', credit: 'nu',
      sursaIncalzire: o.sursaIncalzire || 'solid',
      conectare: o.conectare === undefined ? ['electricitate'] : o.conectare,
      contorComun: !!o.contorComun,
      confirmToti: true, echipament: ['frigider'],
      declCerere: true, declDate: true,
      locatari: o.locatari || []
    });
    Compensatii.cereri.splice(1, 0, c);
    return c;
  }

  function locatar(prenume, nume, idnp, rudenie, venit) {
    var v = {};
    Compensatii.NOM.luni.forEach(function (l) { v[l.key] = String(venit); });
    return { prenume: prenume, nume: nume, idnp: idnp, rudenie: rudenie, venituri: v };
  }

  /* Ancheta pregătită în stadiul cerut: pornită, completată sau finalizată. */
  function ancheta(c, tip, o) {
    o = o || {};
    var a = Ancheta.creeaza(c, tip);

    if (tip === 'a5') {
      if (o.completa || o.finalizata) {
        a.procesVerbalNr = o.nr || '17';
        a.motivRefuz = o.motiv || 'Familia a refuzat accesul comisiei în locuință.';
        a.comisie[0].nume = 'Marina Vacarciuc';
      }
    } else if (o.completa || o.finalizata) {
      a.criterii.forEach(function (x) { x.declarat = o.criterii || 'NU'; x.constatat = o.criterii || 'NU'; });
      a.constatari = o.constatari || 'Comisia a verificat situația la fața locului.';
      a.comisie[0].nume = 'Marina Vacarciuc';
      a.comisie[1].nume = 'Natalia Stînca';
      a.comisie[2].nume = 'Diana Meaun';
      a.confirmare = o.confirmare || 'Confirmat';
    }
    if (o.finalizata) a.stare = 'Finalizată';
    c.anchete.push(a);
    return a;
  }


  /* Cererile de test se generează dintr-un tabel compact: cod, persoană,
     declanșator și câteva variații de conținut. Declanșatorul e ceea ce
     verificarea de sistem constată: BP, contor comun sau lipsa conectării. */
  function lotInvalidate() {
    var raioane = [
      ['mun. Chișinău', 'Chișinău', 'Alba Iulia'],
      ['mun. Bălți', 'Bălți', 'Decebal'],
      ['r. Anenii Noi', 'Varnița', 'Tighina'],
      ['r. Cahul', 'Slobozia Mare', 'Ștefan cel Mare'],
      ['r. Ialoveni', 'Bardar', 'Livezilor'],
      ['r. Orhei', 'Ivancea', 'Mihai Viteazul'],
      ['r. Strășeni', 'Codreanca', 'Păcii'],
      ['r. Ungheni', 'Sculeni', 'Prutului'],
      ['UTA Găgăuzia', 'Ceadîr-Lunga', 'Lenin']
    ];
    var surse = ['solid', 'gaze', 'electricitate', 'centralizata'];

    /* cod, prenume, nume, declanșator, nr. locatari, venit lunar aproximativ */
    var lot = [
      ['K2M7XQA', 'Valentina', 'Rusnac',    'bp',      0, 0],
      ['P8LRT3D', 'Gheorghe',  'Cazacu',    'contor',  2, 2400],
      ['W4NDY6C', 'Lidia',     'Grosu',     'neconect',1, 1800],
      ['Z9HFK2B', 'Anatolie',  'Ursu',      'bp',      3, 900],
      ['R5TQJ8M', 'Svetlana',  'Cojocari',  'contor',  1, 3100],
      ['D3XVN7P', 'Mihail',    'Ciobanu',   'neconect',0, 1200],
      ['B6YWC4L', 'Galina',    'Popa',      'bp',      2, 0],
      ['N1QZS9F', 'Vasile',    'Bodrug',    'contor',  4, 2800],
      ['T7JMD2K', 'Elena',     'Moraru',    'neconect',2, 1500],
      ['G4KPL8R', 'Igor',      'Pînzaru',   'bp',      1, 2100],
      ['V2BNX6H', 'Maria',     'Coșciug',   'contor',  0, 3400],
      ['Y8CWT3S', 'Nicolae',   'Balan',     'neconect',3, 1100],
      ['F6MHQ1D', 'Tamara',    'Guțu',      'bp',      2, 700],
      ['J9RVZ5N', 'Serghei',   'Andronic',  'contor',  1, 2600],
      ['L3DGB7T', 'Ana',       'Frunză',    'neconect',0, 1900],
      ['Q5SPK2W', 'Constantin','Zaharia',   'bp',      4, 1300],
      ['H7FLN9V', 'Veronica',  'Sîrbu',     'contor',  2, 2200],
      ['M1TXC4G', 'Dumitru',   'Racu',      'neconect',1, 1600],
      ['C8VJR6Y', 'Ecaterina', 'Damaschin', 'bp',      0, 2900],
      ['S2NBM5Q', 'Pavel',     'Chiriac',   'contor',  3, 2000]
    ];

    var rudenii = ['Soț/Soție', 'Fiu', 'Fiică', 'Mamă'];

    lot.forEach(function (r, i) {
      var cod = r[0], prenume = r[1], nume = r[2], motiv = r[3], nrLoc = r[4], venit = r[5];
      var loc = raioane[i % raioane.length];
      var zi = (i % 28) + 1;
      var locatari = [];
      for (var k = 0; k < nrLoc; k++) {
        locatari.push(locatar(
          ['Ion', 'Olga', 'Radu', 'Doina'][k],
          nume,
          '2016' + String(100000000 + i * 1000 + k).slice(0, 9),
          rudenii[k],
          k === 0 ? Math.round(venit * 0.8) : 0
        ));
      }
      cerere({
        cod: cod, creatLa: '2026-0' + (1 + (i % 3)) + '-' + (zi < 10 ? '0' + zi : zi),
        prenume: prenume, nume: nume,
        bp: motiv === 'bp' ? String(30000000 + i * 137) : '',
        contorComun: motiv === 'contor',
        conectare: motiv === 'neconect' ? []
          : (motiv === 'contor' ? ['electricitate', 'gaze'] : ['electricitate']),
        sursaIncalzire: surse[i % surse.length],
        raion: loc[0], localitate: loc[1], strada: loc[2],
        nrCasa: String(2 + i), apartament: i % 3 === 0 ? String(10 + i) : '',
        venituri: {
          aprilie: String(venit), mai: String(venit), iunie: String(venit),
          iulie: String(venit), august: String(venit), septembrie: String(venit)
        },
        altCont: i % 5 === 0, iban: i % 5 === 0 ? 'MD24AG0002251000131041' + (10 + i) : '',
        locatari: locatari
      });
    });
  }

  function aplica() {
    /* --- 1. declanșatoarele, fără nicio anchetă pornită ------------------ */

    /* doar contor comun: locuința e conectată, dar contorul e împărțit */
    cerere({ cod: 'CONT2AB', creatLa: '2026-01-12', prenume: 'Vasile', nume: 'Roșca',
             contorComun: true, conectare: ['electricitate', 'gaze'], sursaIncalzire: 'gaze' });

    /* doar lipsa conectării: nicio rețea de energie */
    cerere({ cod: 'NECON3C', creatLa: '2026-01-15', prenume: 'Aurelia', nume: 'Damian',
             conectare: [] });

    /* niciun declanșator: verificarea de sistem trece, cererea nu se invalidează,
       nu ajunge niciodată la anchetă și e acceptată direct */
    cerere({ cod: 'FARATRG', creatLa: '2026-01-20', stare: 'Acceptată',
             prenume: 'Mihai', nume: 'Bordian',
             conectare: ['electricitate', 'gaze'], sursaIncalzire: 'gaze' });

    /* două declanșatoare deodată: BP și contor comun — ambele anexe cerute,
       dar se poate completa una singură */
    cerere({ cod: 'BPCONT5', creatLa: '2026-01-22', prenume: 'Zinaida', nume: 'Cernei',
             bp: '30114577', contorComun: true, conectare: ['electricitate'] });

    /* alte cereri cu două declanșatoare, cu gospodării diferite: BP și contor
       comun, respectiv BP și locuință neconectată — apar ambele anexe */
    cerere({ cod: 'BPCONT6', creatLa: '2026-01-23', prenume: 'Oleg', nume: 'Lungu',
             bp: '30114588', contorComun: true, conectare: ['electricitate', 'gaze'],
             sursaIncalzire: 'gaze', raion: 'r. Ialoveni', localitate: 'Costești', locatari: [
               locatar('Irina', 'Lungu', '2004005226714', 'Soț/Soție', 1900)
             ] });
    cerere({ cod: 'BPCONT7', creatLa: '2026-01-24', prenume: 'Natalia', nume: 'Rotaru',
             bp: '30114599', contorComun: true, conectare: ['electricitate'],
             raion: 'r. Orhei', localitate: 'Peresecina', locatari: [
               locatar('Victor', 'Rotaru', '1979003118425', 'Soț/Soție', 2600),
               locatar('Daniela', 'Rotaru', '2011006447102', 'Fiică', 0),
               locatar('Cristian', 'Rotaru', '2015002873390', 'Fiu', 0)
             ] });
    cerere({ cod: 'BPCONT8', creatLa: '2026-01-25', prenume: 'Grigore', nume: 'Munteanu',
             bp: '30114601', contorComun: true, conectare: ['electricitate', 'termica'],
             sursaIncalzire: 'centralizata', raion: 'mun. Chișinău', localitate: 'Chișinău' });
    cerere({ cod: 'BPNECO1', creatLa: '2026-01-26', prenume: 'Eugenia', nume: 'Bivol',
             bp: '30114612', conectare: [], raion: 'r. Hîncești', localitate: 'Lăpușna', locatari: [
               locatar('Ion', 'Bivol', '1958004339817', 'Soț/Soție', 2200)
             ] });
    cerere({ cod: 'BPNECO2', creatLa: '2026-01-27', prenume: 'Dorin', nume: 'Ceban',
             bp: '30114623', conectare: [], raion: 'r. Cahul', localitate: 'Giurgiulești', locatari: [
               locatar('Aliona', 'Ceban', '2002007115634', 'Soț/Soție', 0),
               locatar('Marin', 'Ceban', '2019001246588', 'Fiu', 0)
             ] });
    cerere({ cod: 'BPNECO3', creatLa: '2026-01-28', prenume: 'Raisa', nume: 'Botnari',
             bp: '30114634', conectare: [], raion: 'r. Soroca', localitate: 'Vasilcău' });

    /* gospodărie numeroasă: componența anchetei are șase rânduri */
    cerere({ cod: 'GOSPMAR', creatLa: '2026-02-02', prenume: 'Petru', nume: 'Gîscă',
             conectare: [], locatari: [
               locatar('Maria', 'Gîscă', '2003004112876', 'Soț/Soție', 1800),
               locatar('Ana', 'Gîscă', '2012007553001', 'Fiică', 0),
               locatar('Ion', 'Gîscă', '2014003991244', 'Fiu', 0),
               locatar('Vera', 'Gîscă', '1948001220765', 'Mamă', 2100),
               locatar('Gheorghe', 'Gîscă', '1945006440319', 'Tată', 2300)
             ] });

    /* sezon anterior, ca filtrul pe sezoane să aibă ce arăta */
    cerere({ cod: 'SEZ2425', creatLa: '2025-01-18', sezon: '2024-2025',
             prenume: 'Elena', nume: 'Postolachi', bp: '20993145', conectare: [] });

    /* --- 2. anchete finalizate (singura formă în care ajung pe cerere) --- */

    /* contor comun pe o cerere cu locatari — componență de verificat la fața locului */
    cerere({ cod: 'LUCRU22', creatLa: '2026-02-09', prenume: 'Andrei', nume: 'Palii',
             contorComun: true, conectare: ['electricitate'], locatari: [
               locatar('Rodica', 'Palii', '2005002337841', 'Soț/Soție', 1600),
               locatar('Dan', 'Palii', '2016009114523', 'Fiu', 0)
             ] });

    /* Anexa 3 finalizată cu „Confirmat": cererea a trecut în Acceptată */
    var acc = cerere({ cod: 'CONFIRM', creatLa: '2026-02-11', prenume: 'Olga', nume: 'Zaharia',
                       bp: '41778230', conectare: ['electricitate'] });
    ancheta(acc, 'a3', { finalizata: true, confirmare: 'Confirmat', criterii: 'DA',
      constatari: 'Datele din cerere corespund situației constatate la fața locului.' });
    acc.stare = 'Acceptată';

    /* Anexa 2 finalizată cu „Neconfirmat": cererea rămâne Invalidată, procesul-verbal nu mai e oferit */
    ancheta(cerere({ cod: 'NECONF2', creatLa: '2026-02-14', prenume: 'Tudor', nume: 'Bejenaru',
                     contorComun: true, conectare: ['electricitate'] }),
            'a2', { finalizata: true, confirmare: 'Neconfirmat',
              constatari: 'Familiile folosesc aceeași bucătărie și același buget; contorul e comun.' });

    /* „Neconfirmat" pornit de lipsa conectării: nici aici procesul-verbal nu mai apare */
    var pvl = cerere({ cod: 'PVLUCRU', creatLa: '2026-02-17', prenume: 'Silvia', nume: 'Ungureanu',
                       conectare: [] });
    ancheta(pvl, 'a2', { finalizata: true, confirmare: 'Neconfirmat',
      constatari: 'Locuința nu este conectată la rețea; declarațiile nu se confirmă.' });

    /* procesul-verbal finalizat (fără anchetă înainte): cererea a fost anulată */
    var pvf = cerere({ cod: 'PVFINAL', creatLa: '2026-02-20', prenume: 'Nicolae', nume: 'Hîncu',
                       bp: '55010988', conectare: [] });
    ancheta(pvf, 'a5', { finalizata: true,
      motiv: 'Familia a refuzat semnarea anchetei și accesul comisiei la a doua vizită.' });
    pvf.stare = 'Anulată';

    /* --- 3. lot de cereri invalidate, pentru testarea anchetelor ---------
       Douăzeci de cereri curate, fără nicio anchetă pornită, ca fiecare tester
       să aibă pe ce lucra. Variază declanșatorul, componența gospodăriei,
       raionul, sursa de încălzire și metoda de plată. */
    lotInvalidate();

    /* refuz din start: proces-verbal fără nicio anchetă înainte */
    var refuz = cerere({ cod: 'REFUZ05', creatLa: '2026-02-24', prenume: 'Ecaterina', nume: 'Sandu',
                         bp: '61230477', conectare: [] });
    ancheta(refuz, 'a5', { finalizata: true, nr: '9',
      motiv: 'Familia a refuzat efectuarea anchetei sociale.' });
    refuz.stare = 'Anulată';
  }

  return { aplica: aplica };
})();
