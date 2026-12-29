/* ============================================================================
   Utilizatorii platformei — date de test.

   Un utilizator al platformei e o persoană cu cont în sistem (nu un beneficiar):
   are roluri pe module, aparține unei organizații și lasă în urmă un jurnal de
   activitate — autentificări, acțiuni pe module, modificări de date.
   ========================================================================== */

var DBPlatforma = (function () {

  /* Modulele platformei și rolurile disponibile în fiecare. */
  var module = [
    { cod: 'CM',   den: 'Case Management',       roluri: ['Manager de Caz', 'Șef de serviciu', 'Manager de Serviciu', 'Administrator'] },
    { cod: 'EVF',  den: 'EVF',                   roluri: ['Supervisor', 'Registrator', 'Administrator'] },
    { cod: 'REG',  den: 'Registry',              roluri: ['Administrator', 'Operator'] },
    { cod: 'ZIL',  den: 'Sistem Vouchere Zilieri', roluri: ['Module Administrator', 'Inspector'] },
    { cod: 'SYS',  den: 'System',                roluri: ['Sys Administrator'] }
  ];

  /* Permisiunile pe care le poartă un rol — afișate ca badge-uri pe cartelă. */
  var permisiuniRol = {
    'Manager de Caz': ['case:create', 'case:search', 'case:edit_mine', 'case:view_mine',
      'case:close_mine', 'case:monitoring_mine', 'case:revision_mine', 'case:view',
      'case:activity', 'users:search', 'beneficiaries:create', 'beneficiaries:view',
      'beneficiaries:edit', 'beneficiaries:search', 'beneficiary_cases',
      'case:attachments:full', 'attachments:full', 'reporting:full',
      'case:request_transfer', 'approval:search', 'organizations:assigned',
      'user_notifications:view'],
    'Șef de serviciu': ['case:search', 'case:view', 'case:activity', 'approval:full',
      'reporting:full', 'users:search', 'organizations:assigned'],
    'Manager de Serviciu': ['case:search', 'case:view', 'service:full', 'reporting:full',
      'users:search'],
    'Supervisor': ['evf:search', 'evf:view', 'evf:validate', 'reporting:full'],
    'Registrator': ['evf:create', 'evf:search', 'evf:view'],
    'Operator': ['registry:search', 'registry:view'],
    'Module Administrator': ['vouchers:full', 'workers:full', 'reporting:full'],
    'Inspector': ['vouchers:search', 'vouchers:view', 'workers:search'],
    'Administrator': ['module:admin', 'users:full', 'roles:full', 'constants:full'],
    'Sys Administrator': ['system:full', 'audit:view', 'integrations:manage']
  };

  var organizatii = [
    'ASC Botanica', 'STAS Strășeni', 'ASC Bălți nr.1', 'CNA', 'MMPS — aparatul central'
  ];

  var utilizatori = [
    {
      id: 'p1', idnp: '2001033022539', nume: 'Silvia Mămăligă',
      email: 'silvia.mamaliga@exemplu.md', telefon: '+373 69 112 233',
      titlu: 'Specialist protecția drepturilor copilului',
      adresa: 'r-nul Strășeni, sat. Găleștii Noi',
      dataNasterii: '1985-04-12', sex: 'F',
      organizatie: 'STAS Strășeni', areOrganizatie: true, statut: 'Activ',
      roluri: [ { modul: 'CM', rol: 'Manager de Caz' } ],
      ultimaAutentificare: '2026-08-26 09:12'
    },
    {
      id: 'p2', idnp: '2004056216921', nume: 'Nina Plugaru',
      email: 'nina.plugaru@exemplu.md', telefon: '+373 68 220 990',
      titlu: 'Șef serviciu asistență socială', adresa: 'mun. Chișinău, str. Alba Iulia 12',
      dataNasterii: '1978-11-03', sex: 'F',
      organizatie: 'ASC Botanica', areOrganizatie: true, statut: 'Activ',
      roluri: [ { modul: 'CM', rol: 'Șef de serviciu' }, { modul: 'CM', rol: 'Manager de Serviciu' } ],
      ultimaAutentificare: '2026-08-25 16:40'
    },
    {
      id: 'p3', idnp: '2002045670172', nume: 'Liudmila Donos',
      email: 'liudmila.donos@atas.gov.md', telefon: '',
      titlu: 'Manager serviciu', adresa: 'mun. Chișinău, str. Ismail 84',
      dataNasterii: '1982-07-19', sex: 'F',
      organizatie: 'ASC Botanica', areOrganizatie: true, statut: 'Activ',
      roluri: [ { modul: 'CM', rol: 'Manager de Serviciu' } ],
      ultimaAutentificare: '2026-08-24 11:05'
    },
    {
      id: 'p4', idnp: '2011034563027', nume: 'Pavel Lupu',
      email: 'pavel.lupu@cna.md', telefon: '+373 79 445 112',
      titlu: 'Supervizor EVF', adresa: 'mun. Chișinău, bd. Ștefan cel Mare 198',
      dataNasterii: '1975-02-28', sex: 'M',
      organizatie: 'CNA', areOrganizatie: false, statut: 'Activ',
      roluri: [ { modul: 'EVF', rol: 'Supervisor' } ],
      ultimaAutentificare: '2026-08-26 08:02'
    },
    {
      id: 'p5', idnp: '2002567891410', nume: 'Petru Bumbac',
      email: 'petru.bumbac@exemplu.md', telefon: '+373 60 700 122',
      titlu: 'Administrator platformă', adresa: 'mun. Chișinău, str. Vasile Alecsandri 1',
      dataNasterii: '1980-09-30', sex: 'M',
      organizatie: 'MMPS — aparatul central', areOrganizatie: false, statut: 'Activ',
      roluri: [
        { modul: 'CM', rol: 'Administrator' }, { modul: 'EVF', rol: 'Administrator' },
        { modul: 'REG', rol: 'Administrator' }, { modul: 'ZIL', rol: 'Module Administrator' },
        { modul: 'SYS', rol: 'Sys Administrator' }
      ],
      ultimaAutentificare: '2026-08-26 07:45'
    },
    {
      id: 'p6', idnp: '2002598769826', nume: 'Dumitru Andranovici',
      email: 'dumitru.andranovici@social.gov.md', telefon: '',
      titlu: 'Administrator platformă', adresa: 'mun. Chișinău, str. Bănulescu-Bodoni 57',
      dataNasterii: '1988-01-15', sex: 'M',
      organizatie: 'MMPS — aparatul central', areOrganizatie: false, statut: 'Blocat',
      roluri: [
        { modul: 'CM', rol: 'Administrator' }, { modul: 'REG', rol: 'Administrator' },
        { modul: 'SYS', rol: 'Sys Administrator' }
      ],
      ultimaAutentificare: '2026-07-30 13:22'
    },
    {
      /* creat de administrator: rămâne Inactiv până îl activează administratorul */
      id: 'p7', idnp: '2003041278155', nume: 'Ion Moraru',
      email: 'ion.moraru@exemplu.md', telefon: '+373 69 450 118',
      titlu: 'Manager de caz', adresa: 'mun. Bălți, str. Pușkin 12',
      dataNasterii: '1990-09-03', sex: 'M',
      organizatie: 'ASC Bălți nr.1', areOrganizatie: true, statut: 'Inactiv',
      roluri: [ { modul: 'CM', rol: 'Manager de Caz' } ],
      ultimaAutentificare: ''
    },
    /* managerii de caz din Case Management; `utilizator` = contul lor din DB.utilizatori */
    {
      id: 'p8', utilizator: 'u1', idnp: '2000000000018', nume: 'Ana Cebotari',
      email: 'ana.cebotari@exemplu.md', telefon: '+373 69 200 101',
      titlu: 'Asistent social', adresa: 'mun. Chișinău, str. Independenței 10',
      dataNasterii: '1986-03-21', sex: 'F',
      organizatie: 'ASC Botanica', areOrganizatie: true, statut: 'Activ',
      roluri: [ { modul: 'CM', rol: 'Manager de Caz' } ],
      ultimaAutentificare: '2026-08-26 08:30'
    },
    {
      id: 'p9', utilizator: 'u2', idnp: '2000000000029', nume: 'Igor Rusu',
      email: 'igor.rusu@exemplu.md', telefon: '+373 69 200 102',
      titlu: 'Specialist protecția drepturilor copilului', adresa: 'mun. Chișinău, bd. Dacia 25',
      dataNasterii: '1983-06-14', sex: 'M',
      organizatie: 'ASC Botanica', areOrganizatie: true, statut: 'Activ',
      roluri: [ { modul: 'CM', rol: 'Manager de Caz' } ],
      ultimaAutentificare: '2026-08-26 08:30'
    },
    {
      id: 'p10', utilizator: 'u3', idnp: '2000000000030', nume: 'Elena Bivol',
      email: 'elena.bivol@exemplu.md', telefon: '+373 69 200 103',
      titlu: 'Specialist protecția drepturilor copilului', adresa: 'mun. Chișinău, str. Kiev 7',
      dataNasterii: '1991-12-02', sex: 'F',
      organizatie: 'ASC Râșcani', areOrganizatie: true, statut: 'Activ',
      roluri: [ { modul: 'CM', rol: 'Manager de Caz' } ],
      ultimaAutentificare: '2026-08-26 08:30'
    },
    {
      id: 'p11', utilizator: 'u4', idnp: '2000000000041', nume: 'Vadim Ciobanu',
      email: 'vadim.ciobanu@exemplu.md', telefon: '+373 69 200 104',
      titlu: 'Asistent social', adresa: 'mun. Bălți, str. Independenței 33',
      dataNasterii: '1979-10-08', sex: 'M',
      organizatie: 'ASC Bălți nr.1', areOrganizatie: true, statut: 'Activ',
      roluri: [ { modul: 'CM', rol: 'Manager de Caz' } ],
      ultimaAutentificare: '2026-08-26 08:30'
    }
  ];

  /* ==========================================================================
     Jurnalul de activitate — inima modulului.

     Fiecare intrare spune CINE, CE a făcut, UNDE (modul + obiect), CÂND și DE
     UNDE (IP, dispozitiv, tip de sesiune). Modificările de date poartă și
     valoarea veche și cea nouă, ca să se vadă exact ce s-a schimbat.

     tip:  'autentificare' | 'iesire' | 'vizualizare' | 'modificare' |
           'creare' | 'stergere' | 'export' | 'acces_refuzat'
     ========================================================================== */
  var activitate = [
    { id: 'a1', user: 'p1', tip: 'autentificare', data: '2026-08-26 09:12',
      modul: 'CM', obiect: '', descriere: 'Autentificare cu succes (MPass)',
      ip: '178.168.44.12', dispozitiv: 'Chrome 129 · Windows 11', sesiune: 'MPass' },
    { id: 'a2', user: 'p1', tip: 'vizualizare', data: '2026-08-26 09:14',
      modul: 'CM', obiect: 'Caz ZNDA7TESTCAZ2', descriere: 'A deschis fișa cazului',
      ip: '178.168.44.12', dispozitiv: 'Chrome 129 · Windows 11', sesiune: 'MPass' },
    { id: 'a3', user: 'p1', tip: 'modificare', data: '2026-08-26 09:21',
      modul: 'CM', obiect: 'Caz ZNDA7TESTCAZ2 · Evaluare inițială',
      descriere: 'A modificat data completării',
      camp: 'Data completării', vechi: '01.08.2026', nou: '04.08.2026',
      ip: '178.168.44.12', dispozitiv: 'Chrome 129 · Windows 11', sesiune: 'MPass' },
    { id: 'a4', user: 'p1', tip: 'creare', data: '2026-08-26 09:26',
      modul: 'CM', obiect: 'Gospodăria G-000601',
      descriere: 'A adăugat membru în gospodărie: Munteanu Victor',
      ip: '178.168.44.12', dispozitiv: 'Chrome 129 · Windows 11', sesiune: 'MPass' },
    { id: 'a5', user: 'p1', tip: 'export', data: '2026-08-26 09:40',
      modul: 'CM', obiect: 'Raport cazuri active', descriere: 'A exportat raportul în XLSX',
      ip: '178.168.44.12', dispozitiv: 'Chrome 129 · Windows 11', sesiune: 'MPass' },
    { id: 'a6', user: 'p1', tip: 'iesire', data: '2026-08-26 12:05',
      modul: '', obiect: '', descriere: 'Deconectare',
      ip: '178.168.44.12', dispozitiv: 'Chrome 129 · Windows 11', sesiune: 'MPass' },

    { id: 'a7', user: 'p1', tip: 'autentificare', data: '2026-08-25 08:55',
      modul: 'CM', obiect: '', descriere: 'Autentificare cu succes (email + parolă)',
      ip: '86.124.9.201', dispozitiv: 'Safari 18 · iPhone', sesiune: 'Email' },
    { id: 'a8', user: 'p1', tip: 'acces_refuzat', data: '2026-08-25 09:03',
      modul: 'REG', obiect: 'Registrul gospodăriilor',
      descriere: 'Tentativă de editare fără permisiune (gosp.membru.editeaza)',
      ip: '86.124.9.201', dispozitiv: 'Safari 18 · iPhone', sesiune: 'Email' },
    { id: 'a9', user: 'p1', tip: 'modificare', data: '2026-08-25 10:30',
      modul: 'CM', obiect: 'Beneficiar CEBAN MARIA',
      descriere: 'A actualizat telefonul de contact',
      camp: 'Telefon contact', vechi: '+373 69 445 112', nou: '+373 69 445 990',
      ip: '86.124.9.201', dispozitiv: 'Safari 18 · iPhone', sesiune: 'Email' },

    { id: 'a10', user: 'p2', tip: 'autentificare', data: '2026-08-25 16:40',
      modul: 'CM', obiect: '', descriere: 'Autentificare cu succes (MPass)',
      ip: '178.168.50.7', dispozitiv: 'Edge 128 · Windows 10', sesiune: 'MPass' },
    { id: 'a11', user: 'p2', tip: 'modificare', data: '2026-08-25 16:52',
      modul: 'CM', obiect: 'Solicitare transfer TR-2026-0021',
      descriere: 'A aprobat solicitarea de transfer',
      camp: 'Statut', vechi: 'În așteptare', nou: 'Aprobat',
      ip: '178.168.50.7', dispozitiv: 'Edge 128 · Windows 10', sesiune: 'MPass' },

    { id: 'a12', user: 'p5', tip: 'autentificare', data: '2026-08-26 07:45',
      modul: 'SYS', obiect: '', descriere: 'Autentificare cu succes (email + parolă)',
      ip: '10.10.4.55', dispozitiv: 'Chrome 129 · macOS', sesiune: 'Email' },
    { id: 'a13', user: 'p5', tip: 'modificare', data: '2026-08-26 07:58',
      modul: 'SYS', obiect: 'Utilizator Dumitru Andranovici',
      descriere: 'A blocat contul utilizatorului',
      camp: 'Statut', vechi: 'Activ', nou: 'Blocat',
      ip: '10.10.4.55', dispozitiv: 'Chrome 129 · macOS', sesiune: 'Email' },
    { id: 'a14', user: 'p5', tip: 'modificare', data: '2026-08-26 08:04',
      modul: 'SYS', obiect: 'Constante — Prag minim orar',
      descriere: 'A modificat parametrul de sistem',
      camp: 'Prag minim orar', vechi: '35,00 MDL', nou: '38,50 MDL',
      ip: '10.10.4.55', dispozitiv: 'Chrome 129 · macOS', sesiune: 'Email' },
    { id: 'a15', user: 'p5', tip: 'creare', data: '2026-08-26 08:20',
      modul: 'SYS', obiect: 'Utilizator Liudmila Donos',
      descriere: 'A creat contul și a atribuit rolul Manager de Serviciu (Case Management)',
      ip: '10.10.4.55', dispozitiv: 'Chrome 129 · macOS', sesiune: 'Email' },

    { id: 'a16', user: 'p6', tip: 'autentificare', data: '2026-07-30 13:22',
      modul: 'SYS', obiect: '', descriere: 'Autentificare cu succes (email + parolă)',
      ip: '85.254.77.3', dispozitiv: 'Firefox 130 · Ubuntu', sesiune: 'Email' },
    { id: 'a17', user: 'p6', tip: 'autentificare', data: '2026-08-26 07:50',
      modul: '', obiect: '', descriere: 'Autentificare eșuată — cont blocat',
      ip: '85.254.77.3', dispozitiv: 'Firefox 130 · Ubuntu', sesiune: 'Email', esuat: true }
  ];

  function user(id) {
    for (var i = 0; i < utilizatori.length; i++) if (utilizatori[i].id === id) return utilizatori[i];
    return null;
  }
  function activitateaLui(id) {
    return activitate.filter(function (a) { return a.user === id; })
      .sort(function (x, y) { return x.data < y.data ? 1 : -1; });
  }
  /* changes made on the user's account by other users (the entry's object is the account) */
  function modificariAsupra(id) {
    var u = user(id);
    return activitate.filter(function (a) { return u && a.obiect === 'Utilizator ' + u.nume; })
      .sort(function (x, y) { return x.data < y.data ? 1 : -1; });
  }
  /* funcția din cartela unui manager de caz, după contul lui din DB.utilizatori ('' pentru celelalte roluri) */
  function functiaManagerului(utilizator) {
    var u = utilizatori.filter(function (x) {
      return x.utilizator === utilizator && x.roluri.some(function (r) { return r.modul === 'CM' && r.rol === 'Manager de Caz'; });
    })[0];
    return (u && u.titlu) || '';
  }
  function modul(cod) {
    for (var i = 0; i < module.length; i++) if (module[i].cod === cod) return module[i];
    return { cod: cod, den: cod, roluri: [] };
  }

  return {
    module: module, permisiuniRol: permisiuniRol, organizatii: organizatii,
    utilizatori: utilizatori, activitate: activitate,
    user: user, activitateaLui: activitateaLui, modificariAsupra: modificariAsupra, modul: modul,
    functiaManagerului: functiaManagerului
  };
})();
