/* Ecran: autentificarea în back-office, cu e-mail + parolă și cod de verificare
   pe e-mail, obligatoriu la orice autentificare cu parolă (2FA, faza 1). Resetarea
   parolei are codul ei și nu cere 2FA; contul nou își setează parola tot de acolo.
   Macheta n-are backend: regulile stau aici, iar e-mailul se vede într-un inbox
   simulat, marcat ca atare pe ecran. */

var ScreenAutentificare = (function () {
  var el = UI.el;

  var VALABIL_MS = 5 * 60 * 1000;
  /* Pauza față de cererea anterioară; a 7-a cerere dezactivează contul. */
  var PAUZE_MIN = [ 1, 2, 4, 8, 16 ];
  var MAX_CERERI = 6;

  var TEXTE = {
    ro: {
      antet: 'Autentificare', titlu: 'Intră în cont', email: 'Poșta electronică', parola: 'Parolă', intra: 'Intră',
      uitat: 'Ai uitat parola?', intraCu: 'Intră cu', eroare: 'Datele de autentificare furnizate sunt invalide. Vă rugăm să verificați și să încercați din nou.',
      doarMpass: 'Acest cont se autentifică doar cu MPass.',
      titluCod: 'Cod de verificare',
      trimis: function (e) { return 'Am trimis un cod de verificare la adresa ' + e + '. Introduceți codul pentru a continua.'; },
      codLabel: 'Codul de 6 cifre', confirma: 'Confirmă', retrimite: 'Retrimite codul',
      retrimiteIn: function (t) { return 'Retrimite codul (' + t + ')'; },
      inapoi: 'Înapoi la autentificare', retrimis: 'Am trimis un cod nou. Codul anterior nu mai este valabil.',
      codLipsa: 'Introduceți cele 6 cifre ale codului.',
      codIncorect: 'Cod incorect.',
      gresit: 'Cod incorect. Codul nu mai este valabil. Solicitați un cod nou.',
      expirat: 'Codul a expirat. Solicitați un cod nou.',
      dezactivat: 'Contul a fost dezactivat. Contactați administratorul sistemului.',
      emailTitlu: 'Codul de verificare pentru autentificare în eSocial',
      emailCorp: function (n, c) { return n + ', codul dumneavoastră de verificare este ' + c + '. Codul este valabil 5 minute. Dacă nu ați încercat să vă autentificați, contactați administratorul sistemului.'; },
      titluReset: 'Resetare parolă', resetTrimite: 'Trimite codul',
      resetPas: 'Introduceți poșta electronică a contului. Vă trimitem un cod pentru setarea parolei.',
      resetNecunoscut: 'Dacă adresa aparține unui cont, am trimis un cod de resetare.',
      resetCodLabel: 'Codul din e-mail', parolaNoua: 'Parolă nouă', parolaRepeta: 'Repetă parola', resetSalveaza: 'Salvează parola',
      resetParolaLipsa: 'Introduceți parola nouă.', resetParolaDiferita: 'Parolele nu coincid.',
      resetEmailTitlu: 'Codul pentru resetarea parolei în eSocial',
      resetEmailCorp: function (n, c) { return n + ', codul pentru resetarea parolei este ' + c + '. Codul este valabil 5 minute.'; }
    },
    ru: {
      antet: 'Вход', titlu: 'Вход в учётную запись', email: 'Электронная почта', parola: 'Пароль', intra: 'Войти',
      uitat: 'Забыли пароль?', intraCu: 'Войти через', eroare: 'Указанные данные для входа недействительны. Пожалуйста, проверьте их и повторите попытку.',
      doarMpass: 'Для этой учётной записи вход возможен только через MPass.',
      titluCod: 'Код подтверждения',
      trimis: function (e) { return 'Мы отправили код подтверждения на адрес ' + e + '. Введите код, чтобы продолжить.'; },
      codLabel: 'Код из 6 цифр', confirma: 'Подтвердить', retrimite: 'Отправить код повторно',
      retrimiteIn: function (t) { return 'Отправить код повторно (' + t + ')'; },
      inapoi: 'Вернуться ко входу', retrimis: 'Мы отправили новый код. Предыдущий код больше не действует.',
      codLipsa: 'Введите все 6 цифр кода.',
      codIncorect: 'Неверный код.',
      gresit: 'Неверный код. Этот код больше не действует. Запросите новый код.',
      expirat: 'Срок действия кода истёк. Запросите новый код.',
      dezactivat: 'Учётная запись деактивирована. Обратитесь к администратору системы.',
      emailTitlu: 'Код подтверждения для входа в eSocial',
      emailCorp: function (n, c) { return n + ', ваш код подтверждения: ' + c + '. Код действителен 5 минут. Если вы не пытались войти, обратитесь к администратору системы.'; },
      titluReset: 'Сброс пароля', resetTrimite: 'Отправить код',
      resetPas: 'Введите электронную почту учётной записи. Мы отправим код для установки пароля.',
      resetNecunoscut: 'Если адрес принадлежит учётной записи, мы отправили код для сброса.',
      resetCodLabel: 'Код из письма', parolaNoua: 'Новый пароль', parolaRepeta: 'Повторите пароль', resetSalveaza: 'Сохранить пароль',
      resetParolaLipsa: 'Введите новый пароль.', resetParolaDiferita: 'Пароли не совпадают.',
      resetEmailTitlu: 'Код для сброса пароля в eSocial',
      resetEmailCorp: function (n, c) { return n + ', код для сброса пароля: ' + c + '. Код действителен 5 минут.'; }
    }
  };

  var limba = 'ro';
  var dif = 0;               /* timpul simulat din panoul machetei, adăugat la ceas */
  var stari = {};            /* starea pe cont: cod, cereri de cod, inbox */
  var ecran = { pas: 'parola', email: '', cont: null, eroare: '', info: '' };
  var ticker = null;

  function T() { return TEXTE[limba]; }
  function acum() { return Date.now() + dif; }

  /* În inbox apare codul, ca într-un e-mail; pe cont rămâne doar amprenta lui. */
  function amprenta(cod) {
    var h = 5381;
    String(cod).split('').forEach(function (ch) { h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0; });
    return h.toString(16);
  }

  function mascheaza(email) {
    var p = email.split('@');
    return p[0].charAt(0) + '***@' + p[1];
  }

  function stare(cont) {
    return stari[cont.user] || (stari[cont.user] = {
      hash: null, expira: 0, trimiteri: [], anulat: false, inbox: [],
      resetHash: null, resetExpira: 0
    });
  }

  /* Coduri respinse, trimise etc. — niciodată cu codul în jurnal. */
  function jurnal(cont, tip, descriere) {
    DBPlatforma.activitate.push({
      id: 'a' + (DBPlatforma.activitate.length + 1), user: cont.user, tip: tip,
      data: UI.acum(), modul: 'SYS', obiect: '', descriere: descriere,
      ip: '178.168.44.12', dispozitiv: 'Chrome 129 · macOS', sesiune: 'Email'
    });
  }

  /* Cât mai durează pauza până la următoarea cerere de cod. */
  function pauzaRamasa(s) {
    var n = s.trimiteri.length;
    if (!n || n > PAUZE_MIN.length) return 0;
    return PAUZE_MIN[n - 1] * 60000 - (acum() - s.trimiteri[n - 1]);
  }

  function formatTimer(ms) {
    var sec = Math.ceil(ms / 1000);
    if (sec <= 60) return sec + (limba === 'ru' ? ' с' : ' s');
    var r = sec % 60;
    return Math.floor(sec / 60) + ':' + (r < 10 ? '0' : '') + r;
  }

  /* A 7-a cerere: contul devine Inactiv și îl activează administratorul. Contorul
     pornește de la zero, altfel prima logare de după activare l-ar dezactiva iar. */
  function dezactiveaza(cont) {
    var s = stare(cont);
    var u = DBPlatforma.user(cont.user);
    u.statut = 'Inactiv';
    s.hash = null;
    s.trimiteri = [];
    s.inbox.forEach(function (m) { if (m.stare === 'valabil') m.stare = 'anulat'; });
    DBPlatforma.activitate.push({
      id: 'a' + (DBPlatforma.activitate.length + 1), user: cont.user, tip: 'modificare',
      data: UI.acum(), modul: 'SYS', obiect: 'Utilizator ' + u.nume,
      descriere: 'Cont dezactivat la a 7-a cerere de cod',
      camp: 'Statut', vechi: 'Activ', nou: 'Inactiv',
      ip: '178.168.44.12', dispozitiv: 'Chrome 129 · macOS', sesiune: 'Email'
    });
    ecran.pas = 'parola';
    ecran.cont = null;
    ecran.email = u.email;
    ecran.info = '';
    ecran.eroare = T().dezactivat;
  }

  /* Cerere de cod, la logare sau din „Retrimite codul”. Întoarce false dacă e a 7-a. */
  function cereCod(cont) {
    if (stare(cont).trimiteri.length >= MAX_CERERI) { dezactiveaza(cont); return false; }
    trimiteCod(cont);
    return true;
  }

  function trimiteCod(cont) {
    var s = stare(cont);
    var u = DBPlatforma.user(cont.user);
    var cod = String(100000 + Math.floor(Math.random() * 900000));
    s.inbox.forEach(function (m) { if (m.stare === 'valabil') m.stare = 'anulat'; });
    s.hash = amprenta(cod);
    s.anulat = false;
    s.expira = acum() + VALABIL_MS;
    s.trimiteri.push(acum());
    s.inbox.unshift({ tip: 'cod', catre: u.email, cod: cod, nume: u.nume, stare: 'valabil', expira: s.expira });
    jurnal(cont, 'autentificare', 'Cod de verificare trimis pe e-mail');
  }

  function porneste(cont) {
    var u = DBPlatforma.user(cont.user);
    App.state.rolId = cont.rolMacheta;
    var sel = document.getElementById('ctx-rol');
    if (sel) sel.value = cont.rolMacheta;
    UI.toast('Autentificare reușită', u.nume, 'ok');
    location.hash = '#/';
  }

  /* Mesajele stau sub card, ca text simplu, ca în platformă. */
  function mesaj(text, succes) {
    if (!text) return null;
    return el('p.auth__msg' + (succes ? '.auth__msg--ok' : ''), { role: succes ? 'status' : 'alert' }, text);
  }

  /* ---------------------------------------------------------- pasul 1: parola */
  function trimiteParola(d, rr) {
    var t = T();
    ecran.eroare = '';
    ecran.info = '';
    var cont = DBRoluri.contDupaEmail(d.email);
    var u = cont ? DBPlatforma.user(cont.user) : null;
    /* Parolă greșită: niciun cod, iar mesajul rămâne generic. Contul nou n-are încă
       parolă, deci ajunge tot aici până o setează din resetare. */
    if (!cont || !cont.parola || cont.parola !== d.parola || u.statut !== 'Activ') {
      ecran.eroare = t.eroare;
      ecran.email = d.email;
      rr();
      return;
    }
    if (DBRoluri.roluriCont(cont).some(function (r) { return r.mpass; })) {
      ecran.eroare = t.doarMpass;
      ecran.email = d.email;
      rr();
      return;
    }

    /* În timpul pauzei nu pleacă alt cod: se revine la ecranul de cod, cu timer. */
    if (pauzaRamasa(stare(cont)) <= 0 && !cereCod(cont)) {
      rr();
      return;
    }
    ecran.pas = 'cod';
    ecran.cont = cont;
    rr();
  }

  function pasParola(rr) {
    var t = T();
    var d = { email: ecran.email, parola: '' };
    return el('div.auth__bloc', [ el('form.auth__card', { novalidate: true,
      onsubmit: function (e) { e.preventDefault(); trimiteParola(d, rr); } }, [
      el('h1.auth__h', t.titlu),
      UI.field({ label: t.email, value: d.email, placeholder: 'ion.moraru@gov.md', tip: 'email', wide: true,
        oninput: function (e) { d.email = e.target.value; } }),
      UI.field({ label: t.parola, value: '', placeholder: t.parola, tip: 'password', wide: true,
        oninput: function (e) { d.parola = e.target.value; } }),
      el('button.es-btn.auth__main', { type: 'submit' }, t.intra),
      el('button.auth__link', { type: 'button',
        onclick: function () {
          ecran.pas = 'reset-email';
          ecran.email = d.email;
          ecran.eroare = '';
          ecran.info = '';
          rr();
        } }, t.uitat),
      el('hr.auth__sep'),
      el('button.es-btn.es-btn--outline.auth__main', { type: 'button',
        onclick: function () { UI.toast('MPass', 'Autentificarea cu MPass rămâne neschimbată în faza 1.'); location.hash = '#/'; } },
        [ t.intraCu, el('img.auth__mpass', { src: 'img/mpass-logo.png', alt: 'MPass' }) ])
    ]), mesaj(ecran.eroare), mesaj(ecran.info, true) ]);
  }

  /* ---------------------------------------------------- resetarea parolei: cod */
  function trimiteCodReset(cont) {
    var s = stare(cont);
    var u = DBPlatforma.user(cont.user);
    var cod = String(100000 + Math.floor(Math.random() * 900000));
    s.inbox.forEach(function (m) { if (m.tip === 'reset' && m.stare === 'valabil') m.stare = 'anulat'; });
    s.resetHash = amprenta(cod);
    s.resetExpira = acum() + VALABIL_MS;
    s.inbox.unshift({ tip: 'reset', catre: u.email, cod: cod, nume: u.nume, stare: 'valabil', expira: s.resetExpira });
    jurnal(cont, 'autentificare', 'Cod de resetare a parolei trimis pe e-mail');
  }

  function iesiDinReset(rr) {
    ecran.pas = 'parola';
    ecran.cont = null;
    ecran.eroare = '';
    ecran.info = '';
    rr();
  }

  function pasResetEmail(rr) {
    var t = T();
    var d = { email: ecran.email };
    function trimite() {
      ecran.email = d.email;
      ecran.eroare = '';
      ecran.info = '';
      var cont = DBRoluri.contDupaEmail(d.email);
      var u = cont ? DBPlatforma.user(cont.user) : null;
      /* Răspunsul nu spune dacă adresa există în sistem. */
      if (!cont || u.statut !== 'Activ' || DBRoluri.roluriCont(cont).some(function (r) { return r.mpass; })) {
        ecran.info = t.resetNecunoscut;
        rr();
        return;
      }
      trimiteCodReset(cont);
      ecran.pas = 'reset-cod';
      ecran.cont = cont;
      rr();
    }
    return el('div.auth__bloc', [ el('form.auth__card', { novalidate: true,
      onsubmit: function (e) { e.preventDefault(); trimite(); } }, [
      el('h1.auth__h', t.titluReset),
      el('p.auth__p', t.resetPas),
      UI.field({ label: t.email, value: d.email, placeholder: 'ion.moraru@gov.md', tip: 'email', wide: true,
        oninput: function (e) { d.email = e.target.value; } }),
      el('button.es-btn.auth__main', { type: 'submit' }, t.resetTrimite),
      el('hr.auth__sep'),
      el('button.auth__link', { type: 'button', onclick: function () { iesiDinReset(rr); } }, t.inapoi)
    ]), mesaj(ecran.info, true) ]);
  }

  function pasResetCod(rr) {
    var t = T();
    var cont = ecran.cont;
    var s = stare(cont);
    var u = DBPlatforma.user(cont.user);
    var d = { cod: '', parola: '', repeta: '' };

    function salveaza() {
      ecran.eroare = '';
      ecran.info = '';
      if (!/^\d{6}$/.test(d.cod)) ecran.eroare = t.codLipsa;
      else if (!s.resetHash || s.resetExpira <= acum()) {
        s.inbox.forEach(function (m) { if (m.tip === 'reset' && m.stare === 'valabil') m.stare = 'expirat'; });
        ecran.eroare = t.expirat;
      }
      else if (amprenta(d.cod) !== s.resetHash) ecran.eroare = t.codIncorect;
      else if (!d.parola) ecran.eroare = t.resetParolaLipsa;
      else if (d.parola !== d.repeta) ecran.eroare = t.resetParolaDiferita;
      if (ecran.eroare) { rr(); return; }

      s.resetHash = null;
      s.hash = null;   /* codul de autentificare în curs nu mai e valabil */
      s.inbox.forEach(function (m) { if (m.stare === 'valabil') m.stare = m.tip === 'reset' ? 'folosit' : 'anulat'; });
      cont.parola = d.parola;
      jurnal(cont, 'modificare', 'Parolă setată prin resetare');
      ecran.pas = 'parola';
      ecran.cont = null;
      /* Resetarea intră direct în cont; codul se cere de la următoarea logare. */
      s.trimiteri = [];
      ecran.email = '';
      jurnal(cont, 'autentificare', 'Intrare în cont după resetarea parolei, fără cod de verificare');
      porneste(cont);
    }

    return el('div.auth__bloc', [ el('form.auth__card', { novalidate: true,
      onsubmit: function (e) { e.preventDefault(); salveaza(); } }, [
      el('h1.auth__h', t.titluReset),
      el('p.auth__p', t.trimis(mascheaza(u.email))),
      UI.field({ label: t.resetCodLabel, value: '', placeholder: '000000', wide: true,
        oninput: function (e) { d.cod = e.target.value.replace(/\D/g, ''); } }),
      UI.field({ label: t.parolaNoua, value: '', placeholder: t.parolaNoua, tip: 'password', wide: true,
        oninput: function (e) { d.parola = e.target.value; } }),
      UI.field({ label: t.parolaRepeta, value: '', placeholder: t.parolaRepeta, tip: 'password', wide: true,
        oninput: function (e) { d.repeta = e.target.value; } }),
      el('button.es-btn.auth__main', { type: 'submit' }, t.resetSalveaza),
      el('button.auth__link', { type: 'button', onclick: function () {
        trimiteCodReset(cont);
        ecran.eroare = '';
        ecran.info = t.retrimis;
        rr();
      } }, t.retrimite),
      el('hr.auth__sep'),
      el('button.auth__link', { type: 'button', onclick: function () { iesiDinReset(rr); } }, t.inapoi)
    ]), mesaj(ecran.eroare), mesaj(ecran.info, true) ]);
  }

  /* ------------------------------------------------------------- pasul 2: cod */
  function verifica(valoare, rr) {
    var t = T();
    var cont = ecran.cont;
    var s = stare(cont);
    ecran.info = '';
    ecran.eroare = '';
    if (!/^\d{6}$/.test(valoare)) { ecran.eroare = t.codLipsa; rr(); return; }
    if (s.anulat) { ecran.eroare = t.gresit; rr(); return; }
    if (!s.hash || s.expira <= acum()) {
      s.inbox.forEach(function (m) { if (m.stare === 'valabil') m.stare = 'expirat'; });
      ecran.eroare = t.expirat;
      rr();
      return;
    }
    if (amprenta(valoare) === s.hash) {
      /* o singură folosire: codul dispare odată acceptat */
      s.hash = null;
      s.trimiteri = [];   /* logare reușită: contorul revine la zero */
      s.inbox.forEach(function (m) { if (m.stare === 'valabil') m.stare = 'folosit'; });
      jurnal(cont, 'autentificare', 'Cod de verificare acceptat — autentificare cu succes');
      ecran.pas = 'parola';
      ecran.cont = null;
      ecran.email = '';
      porneste(cont);
      return;
    }
    /* Codul greșit îl anulează pe cel trimis; altul se cere cu pauzele obișnuite. */
    jurnal(cont, 'acces_refuzat', 'Cod de verificare respins');
    s.hash = null;
    s.anulat = true;
    s.inbox.forEach(function (m) { if (m.stare === 'valabil') m.stare = 'anulat'; });
    ecran.eroare = t.gresit;
    rr();
  }

  function pasCod(rr) {
    var t = T();
    var cont = ecran.cont;
    var s = stare(cont);
    var u = DBPlatforma.user(cont.user);
    var cod = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'one-time-code',
      maxlength: 6, 'aria-label': t.codLabel, placeholder: '000000',
      oninput: function (e) { e.target.value = e.target.value.replace(/\D/g, ''); } });
    var retrimite = el('button.auth__link', { type: 'button', onclick: function () {
      if (retrimite.disabled) return;
      ecran.eroare = '';
      if (cereCod(cont)) ecran.info = T().retrimis;
      rr();
    } });

    function actualizeazaRetrimite() {
      var tt = T();
      var ramas = pauzaRamasa(s);
      retrimite.disabled = ramas > 0;
      retrimite.textContent = ramas > 0 ? tt.retrimiteIn(formatTimer(ramas)) : tt.retrimite;
    }
    actualizeazaRetrimite();
    clearInterval(ticker);
    ticker = setInterval(function () {
      if (document.body.contains(retrimite)) actualizeazaRetrimite();
      else clearInterval(ticker);
    }, 1000);

    var form = el('form.auth__card', { novalidate: true,
      onsubmit: function (e) { e.preventDefault(); verifica(cod.value, rr); } }, [
      el('h1.auth__h', t.titluCod),
      el('p.auth__p', t.trimis(mascheaza(u.email))),
      el('div.field.field--wide', [ el('label', t.codLabel), el('div.auth__cod', cod) ]),
      el('button.es-btn.auth__main', { type: 'submit' }, t.confirma),
      retrimite,
      el('hr.auth__sep'),
      el('button.auth__link', { type: 'button', onclick: function () {
        ecran.pas = 'parola';
        ecran.cont = null;
        ecran.eroare = '';
        ecran.info = '';
        clearInterval(ticker);
        rr();
      } }, t.inapoi)
    ]);
    setTimeout(function () { cod.focus(); }, 0);
    return el('div.auth__bloc', [ form,
      mesaj(ecran.eroare), mesaj(ecran.info, true) ]);
  }

  /* --------------------------------------------- panoul machetei, în afara UI */
  function panouMacheta(rr) {
    var cont = ecran.cont;
    var s = cont ? stare(cont) : null;
    return el('aside.auth__demo', [
      el('div.auth__demo-t', 'Doar în machetă'),
      !cont
        ? el('div', [
            el('p.t-sm.t-mute', 'Conturi de test, parola Test1234 (contul nou nu are parolă). Clic pentru completare:'),
            el('ul.auth__conturi', DBRoluri.conturi.map(function (c) {
              var u = DBPlatforma.user(c.user);
              var roluri = DBRoluri.roluriCont(c);
              var efect = roluri.some(function (r) { return r.mpass; }) ? 'refuzat, doar MPass'
                : u.statut === 'Inactiv' ? 'cont nou, îl activează administratorul'
                : !c.parola ? 'activat, începe cu „Ai uitat parola?”' : 'cere cod pe e-mail';
              return el('li', el('button.auth__link', { type: 'button', onclick: function () {
                ecran.email = u.email;
                ecran.eroare = '';
                rr();
                var parola = document.querySelector('.auth input[type=password]');
                if (parola) parola.focus();
              } }, u.email + ' — ' + efect));
            }))
          ])
        : el('div', [
            el('p.t-sm.t-mute', 'Inbox simulat:'),
            el('ul.auth__inbox', s.inbox.map(function (m) {
              var st = m.stare === 'valabil' && m.expira <= acum() ? 'expirat' : m.stare;
              return el('li', [
                el('div.auth__inbox-h', [ el('b', m.tip === 'reset' ? T().resetEmailTitlu : T().emailTitlu), el('span.badge.badge--' + (st === 'valabil' ? 'ok' : 'mute'), st) ]),
                el('div.t-sm', m.tip === 'reset' ? T().resetEmailCorp(m.nume, m.cod) : T().emailCorp(m.nume, m.cod))
              ]);
            }))
          ]),
      el('div.auth__timp', [
        el('span.t-sm.t-mute', 'Avansează timpul:'),
        [ [ '+60 s', 60 ], [ '+5 min', 300 ], [ '+15 min', 900 ] ].map(function (p) {
          return el('button.btn.btn--sm', { type: 'button',
            onclick: function () { dif += p[1] * 1000; rr(); } }, p[0]);
        })
      ])
    ]);
  }

  var PASI = { parola: pasParola, cod: pasCod, 'reset-email': pasResetEmail, 'reset-cod': pasResetCod };

  function render(root) {
    function rr() {
      UI.clear(root);
      root.appendChild(el('div.auth', [
        el('header.topbar.auth__bar', [
          el('span.topbar__logo', el('img', { src: 'img/esocial-logo.svg', width: 140, height: 40, alt: 'eSocial' })),
          el('div.topbar__right', [
            el('div.auth__lang', [ 'ro', 'ru' ].map(function (l) {
              return el('button' + (limba === l ? '.is-active' : ''), { type: 'button',
                'aria-pressed': limba === l ? 'true' : 'false',
                onclick: function () { limba = l; ecran.eroare = ''; ecran.info = ''; rr(); } },
                l === 'ro' ? 'Ro' : 'Ru');
            })),
            el('span.auth__titlubar', T().antet)
          ])
        ]),
        el('div.auth__zona', [ PASI[ecran.pas](rr), panouMacheta(rr) ]),
        el('div.auth__foot')
      ]));
    }
    clearInterval(ticker);
    rr();
  }

  return { render: render };
})();
