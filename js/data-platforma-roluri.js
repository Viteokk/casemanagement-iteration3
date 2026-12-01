/* Rolurile platformei (Administrare → Roluri și permisiuni) și conturile de test
   pentru autentificarea cu e-mail + parolă. Primele 10 roluri sunt cele din
   capturile back-office; celelalte 10 completează „Total: 20" din listă. */

var DBRoluri = (function () {
  function rol(cheie, titlu, descriere, mpass) {
    return { cheie: cheie, titlu: titlu, descriere: descriere, mpass: !!mpass };
  }

  var roluri = [
    rol('utilizator_extern', 'Utilizator extern', 'Utilizator extern pentru vizualizare cereri evf', true),
    rol('head_directorate', 'Sef directie de profil', 'Face referire catre specialisst directie de profil'),
    rol('specialist_directorate', 'Specialist directie de profil', 'Verifica dosarul'),
    rol('inspector_isz', 'Inspector', 'Inspector'),
    rol('service_boss', 'Sef de serviciu', 'Sef de serviciu'),
    rol('service_manager', 'Manager de Serviciu', 'Manager de Serviciu'),
    rol('boss', 'Sef Stas', 'Sef Stas de Serviciu_boss', true),
    rol('asc_service_boss', 'Sef de serviciu ASC', 'Sef de serviciu ASC la Case Management'),
    rol('case_manager', 'Manager de Caz', 'Manager de Caz la Case Management'),
    rol('visualizer', 'Operator', 'Operator'),
    rol('evf_supervisor', 'Supervisor EVF', 'Supervizează cererile de compensații'),
    rol('evf_registrator', 'Registrator EVF', 'Înregistrează cererile de compensații'),
    rol('evf_administrator', 'Administrator EVF', 'Administrează modulul de compensații'),
    rol('registry_administrator', 'Administrator registru', 'Administrează registrele'),
    rol('registry_operator', 'Operator registru', 'Consultă registrele'),
    rol('vouchers_administrator', 'Administrator vouchere', 'Administrează Sistemul Vouchere Zilieri'),
    rol('vouchers_inspector', 'Inspector vouchere', 'Verifică voucherele de zilieri'),
    rol('household_administrator', 'Administrator registru gospodării', 'Operează în Registrul gospodăriilor'),
    rol('social_aid', 'Ajutor social', 'Operează pe gospodăriile din registru'),
    rol('sys_administrator', 'Administrator de sistem', 'Administrează platforma')
  ];

  /* Conturile de test: `user` e utilizatorul din DBPlatforma, unde apare și
     jurnalul; `rolMacheta` e rolul din banda de sus după autentificare. Contul nou n-are parolă
     până nu o setează din resetare. */
  var conturi = [
    { user: 'p2', parola: 'Test1234', roluri: [ 'service_boss', 'service_manager' ], rolMacheta: 'sef_srv' },
    { user: 'p1', parola: 'Test1234', roluri: [ 'case_manager' ], rolMacheta: 'mc_asc' },
    { user: 'p5', parola: 'Test1234', roluri: [ 'boss' ], rolMacheta: 'sef_stas' },
    { user: 'p7', parola: null, roluri: [ 'case_manager' ], rolMacheta: 'mc_asc' }
  ];

  function dupaCheie(cheie) {
    return roluri.filter(function (r) { return r.cheie === cheie; })[0] || null;
  }

  function contDupaEmail(email) {
    var e = String(email || '').trim().toLowerCase();
    return conturi.filter(function (c) {
      var u = DBPlatforma.user(c.user);
      return u && u.email.toLowerCase() === e;
    })[0] || null;
  }

  function roluriCont(cont) {
    return cont.roluri.map(dupaCheie).filter(Boolean);
  }

  return { roluri: roluri, conturi: conturi, dupaCheie: dupaCheie,
           contDupaEmail: contDupaEmail, roluriCont: roluriCont };
})();
