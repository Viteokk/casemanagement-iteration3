/* Modulul Compensații — nomenclatoare, cereri mock și helperi.

   Structura cererii urmează formularul real „Cerere pentru acordarea compensației
   la energie" (capturi din platformă): solicitant → venituri → locuință →
   metode de plată → locatari → echipament electrocasnic → declarații.

   Stările sunt doar etichete pentru listă și badge — fluxul de procesare nu e
   machetat aici; scenariile se adaugă separat. */

var Compensatii = (function () {

  /* Modulul nu împrumută nimic din Managementul de caz: are rolul lui
     (Registrator), propriul registru de operatori și propriile nomenclatoare.
     Singurul lucru comun rămâne nomenclatorul de localități, care e național
     (CUATM), nu al vreunui modul. */
  var ROL = 'Registrator';

  var operatori = [
    { id: 'r1', nume: 'Veronica Dubinschi', birou: 'CUPS Strășeni' },
    { id: 'r2', nume: 'Corina Melnic',      birou: 'CUPS Bălți' },
    { id: 'r3', nume: 'Sergiu Focșa',       birou: 'CUPS Chișinău' }
  ];

  function operator(id) {
    for (var i = 0; i < operatori.length; i++) if (operatori[i].id === id) return operatori[i];
    return null;
  }

  /* Rolul e informativ — apare pe cerere și în jurnal, ca să se vadă cine
     operează modulul. Nu blochează nimic: permisiunile se definesc separat. */
  function operatorCurent() { return operatori[0]; }

  /* Iconițele din formular sunt contururi simple, ca în capturi — nu emoji. */
  var ICO = {
    bec: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
         '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.4 10.9c.5.4.9 1 .9 1.7v.4h5v-.4c0-.7.4-1.3.9-1.7A6 6 0 0 0 12 3Z"/></svg>',
    flacara: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
         '<path d="M12 22c3.3 0 6-2.5 6-5.7 0-1.7-.7-3.2-2-4.6-.4 1-1 1.7-1.8 2 .4-2.5-.7-5.2-3.6-8.1-.2 3-1.5 4.8-2.8 6.2-1.2 1.3-1.8 2.8-1.8 4.5C6 19.5 8.7 22 12 22Z"/></svg>',
    calorifer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
         '<path d="M4 7h16M4 17h16M7.5 7v10M12 7v10M16.5 7v10M6 20v1.5M18 20v1.5M6 4v-.5M18 4v-.5"/></svg>',
    frunza: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
         '<path d="M4 20c0-8.3 5-13 16-13 0 8.3-5 13-16 13Z"/><path d="M4.5 19.5c1.8-4 4.8-6.4 8.5-7.5"/></svg>'
  };

  var NOM = {
    sezoane: ['2025-2026', '2024-2025'],

    /* Singura stare vizibilă în capturi e „Anulată"; restul sunt etichete de
       listă, ca filtrul să aibă ce arăta. Fluxul real se definește în scenarii.
       „Invalidată" e starea care deschide secțiunea de anchete sociale pe cerere. */
    stari: ['Ciornă', 'Depusă', 'În examinare', 'Invalidată', 'Anchetă socială',
            'Acceptată', 'Aprobată', 'Respinsă', 'Anulată'],

    /* Perioada de venit declarată în formular: aprilie – septembrie. */
    luni: [
      { key: 'aprilie',    den: 'Aprilie' },
      { key: 'mai',        den: 'Mai' },
      { key: 'iunie',      den: 'Iunie' },
      { key: 'iulie',      den: 'Iulie' },
      { key: 'august',     den: 'August' },
      { key: 'septembrie', den: 'Septembrie' }
    ],

    tipTelefon: [
      { v: 'mobil', den: 'Telefon mobil' },
      { v: 'fix',   den: 'Telefon fix' }
    ],

    /* Actul cu care se identifică solicitantul și locatarii. BP și EC au
       același format — două litere de prefix și opt cifre: BP85746389,
       EC83625349. Se deosebesc doar prin prefix. */
    tipAct: [
      { v: 'idnp', den: 'IDNP',                    eticheta: 'IDNP',                                        prefix: '',   lungime: 13 },
      { v: 'bp',   den: 'Buletin provizoriu (BP)', eticheta: 'Specificați codul BP (ID temporar, 8 cifre)',  prefix: 'BP', lungime: 8 },
      { v: 'ec',   den: 'Act temporar (EC)',       eticheta: 'Specificați codul EC (act temporar, 8 cifre)', prefix: 'EC', lungime: 8 }
    ],

    proprietar: [
      { v: 'da', den: 'Da' },
      { v: 'nu', den: 'Nu, declar pe propria răspundere că locuiesc în acest imobil deși nu sunt proprietar' }
    ],

    credit: [
      { v: 'da', den: 'Da' },
      { v: 'nu', den: 'Nu am credit imobiliar pe acest imobil' }
    ],

    solicitCompensatie: [
      { v: 'da', den: 'Da, solicit să primesc compensație' },
      { v: 'nu', den: 'Nu solicit compensația' }
    ],

    /* O singură opțiune — se alege ca „tile", ca în formular. */
    surseIncalzire: [
      { v: 'electricitate', den: 'Electricitate',                   ico: 'bec' },
      { v: 'gaze',          den: 'Gaze naturale',                   ico: 'flacara' },
      { v: 'centralizata',  den: 'Încălzire centralizată',          ico: 'calorifer' },
      { v: 'solid',         den: 'Sobă/cazan pe combustibil solid',  ico: 'frunza' }
    ],

    /* Bifare multiplă. Lipsa oricărei conectări declanșează ancheta socială. */
    tipuriEnergie: [
      { v: 'electricitate', den: 'Electricitate',                  ico: 'bec' },
      { v: 'gaze',          den: 'Gaze naturale',                  ico: 'flacara' },
      { v: 'termica',       den: 'Încălzire centralizată (termică)', ico: 'calorifer', obligatoriu: true }
    ],

    /* Maximum 2 opțiuni prioritare; ultima se exclude reciproc cu celelalte. */
    /* nomenclator propriu — modulul nu citește din cel al managementului de caz */
    rudenie: ['Soț/Soție', 'Fiu', 'Fiică', 'Mamă', 'Tată', 'Frate', 'Soră',
              'Bunic/ă', 'Nepot/Nepoată', 'Altă rudă', 'Fără rudenie'],

    echipament: [
      { v: 'frigider',    den: 'Frigider' },
      { v: 'spalat',      den: 'Mașină de spălat rufe' },
      { v: 'aragaz',      den: 'Aragaz' },
      { v: 'boiler',      den: 'Instalații pentru încălzirea apei (boilere electrice)' },
      { v: 'climatizare', den: 'Aparate de climatizare (aparate de aer condiționat)' },
      { v: 'vase',        den: 'Mașină de spălat vase de uz casnic' },
      { v: 'niciunul',    den: 'Nu avem nevoie să instalăm sau să înlocuim niciun echipament' }
    ]
  };

  var MAX_ECHIPAMENT = 2;

  /* ---------------------------------------------------------- helperi */

  /* Sezonul 2025-2026 declară veniturile din aprilie–septembrie 2025. */
  function anVenituri(sezon) { return String(sezon || '').split('-')[0]; }

  function venituriGoale() {
    var v = {};
    NOM.luni.forEach(function (l) { v[l.key] = ''; });
    return v;
  }

  function venitTotal(p) {
    return NOM.luni.reduce(function (s, l) {
      var n = parseFloat((p.venituri || {})[l.key]);
      return s + (isNaN(n) ? 0 : n);
    }, 0);
  }

  function numeComplet(p) {
    return ((p.prenume || '') + ' ' + (p.nume || '')).trim();
  }

  function actul(p) {
    for (var i = 0; i < NOM.tipAct.length; i++) if (NOM.tipAct[i].v === p.tipAct) return NOM.tipAct[i];
    return NOM.tipAct[0];
  }

  /* Valoarea actului, indiferent de tip. */
  function codAct(p) {
    return p.tipAct === 'bp' ? p.bp : (p.tipAct === 'ec' ? p.ec : p.idnp);
  }

  /* Codul se scrie lipit de prefix: BP85746389, EC83625349. */
  function identificator(p) {
    var v = codAct(p);
    if (!v) return '';
    return actul(p).prefix + v;
  }

  /* Mascarea din listă: 20160****1453, BP*****34. Aceeași convenție ca în restul
     platformei, dar implementată în modul — nu se împrumută din alt modul. */
  function identificatorMascat(p) {
    var v = codAct(p);
    if (!v) return '—';
    if (p.tipAct !== 'idnp') return actul(p).prefix + '*****' + String(v).slice(-2);
    var s = String(v);
    return s.slice(0, 5) + '****' + s.slice(-4);
  }

  function adresaText(l) {
    var p = [];
    if (l.strada) p.push('str. ' + l.strada);
    if (l.nrCasa) p.push('nr. ' + l.nrCasa);
    if (l.bloc) p.push('bloc ' + l.bloc);
    if (l.apartament) p.push('ap. ' + l.apartament);
    var linie = p.join(', ');
    return [l.localitate, linie].filter(Boolean).join(', ') || '—';
  }

  /* Alerta din capul formularului: cine intră obligatoriu la anchetă socială. */
  function cereAncheta(c) {
    /* Deocamdată doar BP-ul declanșează ancheta. Dacă și EC intră în aceeași
       regulă, aici se adaugă — de confirmat. */
    if (c.solicitant.tipAct === 'bp') return 'cerere depusă cu BP (buletin provizoriu)';
    if (!(c.locuinta.conectare || []).length) return 'locuință neconectată la rețeaua de energie';
    if (c.locuinta.contorComun) return 'gospodărie cu contor comun';
    return null;
  }

  /* Anexa anchetei o stabilește sistemul, după ce a declanșat invalidarea:
     contor comun sau locuință neconectată → Anexa 2, BP → Anexa 3. Când cererea
     le întrunește pe amândouă, lista are ambele, iar registratorul alege una. */
  function anexeNecesare(c) {
    var out = [];
    if (!(c.locuinta.conectare || []).length || c.locuinta.contorComun) out.push('a2');
    if (c.solicitant.tipAct === 'bp') out.push('a3');
    return out;
  }

  /* Motivul invalidării care cere o anumită anexă. */
  function motivAnexa(c, tip) {
    if (tip === 'a3') return c.solicitant.tipAct === 'bp' ? 'cerere depusă cu BP (buletin provizoriu)' : null;
    if (tip === 'a2') {
      if (!(c.locuinta.conectare || []).length) return 'locuință neconectată la rețeaua de energie';
      if (c.locuinta.contorComun) return 'gospodărie cu contor comun';
    }
    return null;
  }

  /* Tipărirea cererii e permisă doar pe un formular complet. Lista întoarsă e
     ce lipsește, în ordinea secțiunilor din formular. */
  function lipsuri(c) {
    var s = c.solicitant, l = c.locuinta, out = [];
    if (!s.prenume) out.push('prenumele');
    if (!s.nume) out.push('numele');
    if (!codAct(s)) out.push(s.tipAct === 'idnp' ? 'IDNP-ul' : 'codul ' + actul(s).prefix);
    if (!s.telefon) out.push('telefonul');
    if (!s.email) out.push('emailul');
    if (NOM.luni.some(function (m) { return s.venituri[m.key] === '' || s.venituri[m.key] === undefined; }))
      out.push('veniturile pe toate cele 6 luni');
    if (!l.raion || !l.localitate) out.push('raionul și localitatea');
    if (!l.proprietar) out.push('răspunsul despre proprietate');
    if (!l.credit) out.push('răspunsul despre creditul imobiliar');
    if (!l.sursaIncalzire) out.push('sursa principală de încălzire');
    if (!l.solicitCompensatie) out.push('solicitarea compensației');
    if (c.plata.altCont && !c.plata.iban) out.push('codul IBAN');
    if (!c.confirmToti) out.push('confirmarea listei de locatari');
    if (!c.declaratii.cerere || !c.declaratii.date) out.push('declarațiile de la finalul cererii');
    return out;
  }

  function culoareStare(s) {
    return { 'Ciornă': 'mute', 'Depusă': 'info', 'În examinare': 'info',
             'Invalidată': 'err', 'Anchetă socială': 'warn', 'Acceptată': 'ok',
             'Aprobată': 'ok', 'Respinsă': 'err', 'Anulată': 'mute' }[s] || 'mute';
  }

  /* ---------------------------------------------------------- date mock */

  function persoana(o) {
    return {
      id: o.id || ('p' + Math.random().toString(36).slice(2, 8)),
      prenume: o.prenume || '', nume: o.nume || '',
      tipAct: o.tipAct || (o.ec ? 'ec' : (o.bp ? 'bp' : 'idnp')),
      idnp: o.idnp || '', bp: o.bp || '', ec: o.ec || '',
      rudenie: o.rudenie || '', student: !!o.student,
      venituri: o.venituri || venituriGoale()
    };
  }

  function cerereNoua(o) {
    o = o || {};
    var s = persoana(o);
    s.tipTelefon = o.tipTelefon || 'mobil';
    s.telefon = o.telefon || '';
    s.email = o.email || '';

    return {
      cod: o.cod,
      sezon: o.sezon || '2025-2026',
      stare: o.stare || 'Depusă',
      creatLa: o.creatLa,
      creatDe: o.creatDe || 'r1',
      depusDe: o.depusDe || 'Solicitant',
      solicitant: s,
      locuinta: {
        raion: o.raion || '', localitate: o.localitate || '', strada: o.strada || '',
        nrCasa: o.nrCasa || '', bloc: o.bloc || '', apartament: o.apartament || '',
        proprietar: o.proprietar || '', credit: o.credit || '',
        sursaIncalzire: o.sursaIncalzire || '',
        conectare: o.conectare || [],
        contorComun: !!o.contorComun,
        solicitCompensatie: o.solicitCompensatie || 'da'
      },
      plata: { altCont: !!o.altCont, iban: o.iban || '' },
      locatari: (o.locatari || []).map(persoana),
      confirmToti: !!o.confirmToti,
      echipament: o.echipament || [],
      declaratii: { cerere: !!o.declCerere, date: !!o.declDate },
      /* Anchetele sociale deschise pe cerere — vezi js/data-ancheta.js. */
      anchete: [],
      activitate: []
    };
  }

  /* Prima cerere reproduce exact captura de ecran (inclusiv valorile de test);
     restul sunt date inventate, cu aceleași coduri și date de creare din listă. */
  var cereri = [
    cerereNoua({
      cod: '3SB4PAI', creatLa: '2026-03-16', stare: 'Anulată',
      prenume: 'test', nume: 'compensatie', bp: '52353534',
      telefon: '60000001', email: 'v.istrati@exemplu.md',
      venituri: { aprilie: '1', mai: '23', iunie: '32', iulie: '432', august: '2', septembrie: '43' },
      raion: 'mun. Bălți', localitate: 'Bălți', strada: 'stefanm', nrCasa: '1', bloc: '2', apartament: '3',
      proprietar: 'da', credit: 'nu', sursaIncalzire: 'solid', conectare: [],
      confirmToti: true, echipament: ['boiler', 'climatizare'],
      declCerere: true, declDate: true
    }),
    cerereNoua({
      cod: 'QPRQS9S', creatLa: '2026-02-04', stare: 'Aprobată',
      prenume: 'Victor', nume: 'Istrati', idnp: '2016004291453',
      telefon: '69124417', email: 'v.istrati@exemplu.md',
      venituri: { aprilie: '4200', mai: '4200', iunie: '4200', iulie: '4500', august: '4500', septembrie: '4500' },
      raion: 'mun. Chișinău', localitate: 'Chișinău', strada: 'Alba Iulia', nrCasa: '75', bloc: '', apartament: '112',
      proprietar: 'da', credit: 'da', sursaIncalzire: 'centralizata',
      conectare: ['electricitate', 'gaze', 'termica'],
      confirmToti: true, echipament: ['frigider'],
      declCerere: true, declDate: true,
      locatari: [
        { prenume: 'Elena', nume: 'Istrati', idnp: '2003005118742', rudenie: 'Soț/Soție',
          venituri: { aprilie: '3100', mai: '3100', iunie: '3100', iulie: '3100', august: '0', septembrie: '3400' } },
        { prenume: 'Andrei', nume: 'Istrati', idnp: '2008009442310', rudenie: 'Fiu', student: true,
          venituri: { aprilie: '', mai: '', iunie: '', iulie: '', august: '', septembrie: '' } }
      ]
    }),
    cerereNoua({
      cod: 'MCEH6NY', creatLa: '2025-12-12', stare: 'În examinare',
      prenume: 'Mariana', nume: 'Ceban', idnp: '2016007731920',
      telefon: '78330145', email: 'm.ceban@exemplu.md',
      venituri: { aprilie: '2800', mai: '2800', iunie: '2800', iulie: '2800', august: '2800', septembrie: '2800' },
      raion: 'r. Ialoveni', localitate: 'Costești', strada: 'Ștefan cel Mare', nrCasa: '14',
      proprietar: 'da', credit: 'nu', sursaIncalzire: 'gaze', conectare: ['electricitate', 'gaze'],
      confirmToti: true, echipament: ['spalat', 'aragaz'], declCerere: true, declDate: true
    }),
    cerereNoua({
      cod: 'Y6NV7QB', creatLa: '2025-11-19', stare: 'Invalidată',
      prenume: 'Ion', nume: 'Vrabie', idnp: '2016003310028',
      telefon: '60114772', email: 'i.vrabie@exemplu.md',
      venituri: { aprilie: '1500', mai: '0', iunie: '0', iulie: '1200', august: '1200', septembrie: '1200' },
      raion: 'r. Orhei', localitate: 'Peresecina', strada: 'Renașterii', nrCasa: '3',
      proprietar: 'nu', credit: 'nu', sursaIncalzire: 'solid', conectare: [], contorComun: true,
      confirmToti: true, echipament: ['boiler'], declCerere: true, declDate: true
    }),
    cerereNoua({
      cod: 'AJFGX7Y', creatLa: '2025-11-14', stare: 'Depusă',
      prenume: 'Natalia', nume: 'Rusu', idnp: '2016008820114',
      telefon: '79002288', email: 'n.rusu@exemplu.md',
      venituri: { aprilie: '5200', mai: '5200', iunie: '5200', iulie: '5200', august: '5200', septembrie: '5200' },
      raion: 'mun. Chișinău', localitate: 'Durlești', strada: 'Cartușa', nrCasa: '22', apartament: '5',
      proprietar: 'da', credit: 'nu', sursaIncalzire: 'electricitate', conectare: ['electricitate'],
      confirmToti: true, echipament: ['climatizare'], declCerere: true, declDate: true
    }),
    cerereNoua({
      cod: 'GKITDSP', creatLa: '2025-11-14', stare: 'Respinsă',
      prenume: 'Vasile', nume: 'Munteanu', idnp: '2016002240876',
      telefon: '68551203', email: 'v.munteanu@exemplu.md',
      venituri: { aprilie: '11000', mai: '11000', iunie: '11000', iulie: '11000', august: '11000', septembrie: '11000' },
      raion: 'mun. Chișinău', localitate: 'Chișinău', strada: 'Dacia', nrCasa: '48', apartament: '203',
      proprietar: 'da', credit: 'nu', sursaIncalzire: 'centralizata', conectare: ['electricitate', 'termica'],
      confirmToti: true, echipament: ['niciunul'], declCerere: true, declDate: true
    }),
    cerereNoua({
      cod: 'AYGOIGV', creatLa: '2025-11-03', stare: 'Invalidată',
      prenume: 'Tatiana', nume: 'Lupu', bp: '41200316',
      telefon: '60778812', email: 't.lupu@exemplu.md',
      venituri: { aprilie: '0', mai: '0', iunie: '900', iulie: '900', august: '900', septembrie: '900' },
      raion: 'r. Cahul', localitate: 'Colibași', strada: 'Independenței', nrCasa: '9',
      proprietar: 'nu', credit: 'nu', sursaIncalzire: 'solid', conectare: ['electricitate'],
      confirmToti: true, echipament: ['frigider', 'spalat'], declCerere: true, declDate: true
    }),
    cerereNoua({
      cod: 'CORNFOF', creatLa: '2025-11-03', stare: 'Ciornă',
      prenume: 'Grigore', nume: 'Bejan', bp: '77340945',
      telefon: '69440021',
      raion: 'r. Ungheni', localitate: 'Cornești',
      solicitCompensatie: 'da'
    }),
    cerereNoua({
      cod: 'BYCXWHK', creatLa: '2025-11-02', stare: 'Aprobată',
      prenume: 'Ludmila', nume: 'Cojocaru', idnp: '2016001190334',
      telefon: '76220145', email: 'l.cojocaru@exemplu.md',
      venituri: { aprilie: '2100', mai: '2100', iunie: '2100', iulie: '2100', august: '2100', septembrie: '2100' },
      raion: 'mun. Bălți', localitate: 'Bălți', strada: 'Decebal', nrCasa: '17', bloc: 'A', apartament: '44',
      proprietar: 'da', credit: 'nu', sursaIncalzire: 'gaze', conectare: ['electricitate', 'gaze'],
      altCont: true, iban: 'MD24AG000225100013104168',
      confirmToti: true, echipament: ['boiler'], declCerere: true, declDate: true,
      locatari: [
        { prenume: 'Petru', nume: 'Cojocaru', idnp: '2016006552201', rudenie: 'Fiu',
          venituri: { aprilie: '0', mai: '0', iunie: '0', iulie: '0', august: '0', septembrie: '0' } }
      ]
    })
  ];

  function cerere(cod) {
    for (var i = 0; i < cereri.length; i++) if (cereri[i].cod === cod) return cereri[i];
    return null;
  }

  return {
    NOM: NOM, ICO: ICO, MAX_ECHIPAMENT: MAX_ECHIPAMENT,
    ROL: ROL, operatori: operatori, operator: operator, operatorCurent: operatorCurent,
    cereri: cereri, cerere: cerere, cerereNoua: cerereNoua, persoana: persoana,
    anVenituri: anVenituri, venituriGoale: venituriGoale, venitTotal: venitTotal,
    numeComplet: numeComplet, identificator: identificator, identificatorMascat: identificatorMascat,
    adresaText: adresaText, cereAncheta: cereAncheta, anexeNecesare: anexeNecesare, motivAnexa: motivAnexa,
    culoareStare: culoareStare,
    lipsuri: lipsuri, actul: actul, codAct: codAct
  };
})();
