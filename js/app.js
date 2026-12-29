/* Router + shell. Prototip static — fără build, fără dependențe. */

var App = (function () {
  var el = UI.el;

  var state = { rolId: 'mc_asc', modul: 'MC', mconnectOk: true };

  function rol() {
    for (var i = 0; i < DB.roluri.length; i++) if (DB.roluri[i].id === state.rolId) return DB.roluri[i];
    return DB.roluri[0];
  }

  /* jurnal activități pe cartelă (UC-CASE3-32) */
  function logActivitate(idnp, tip, camp, sursa, detaliu) {
    DB.activitatiCartela.unshift({
      idnp: idnp, data: UI.acum(), user: rol().utilizator,
      tip: tip, camp: camp || '', vechi: '', nou: '', sursa: sursa || '', detaliu: detaliu || ''
    });
  }

  /* ---------------- navigație ---------------- */
  /* Meniul listează module, nu înregistrări. Scurtăturile către un caz sau o cartelă
     anume au fost scoase: se ajunge la ele din interiorul modulului, prin listă. */
  /* Ordinea, denumirile și grupurile sunt cele din back-office-ul eSocial
     (bo.esocial.tracker.md, noiembrie 2026); grupul principal nu are titlu.
     Modulele fără machetă apar inactive. „Caz PIS (Nivel 2)” nu e încă în
     platformă și rămâne în meniu doar pentru machetă. */
  var NAV = [
    { grup: '', items: [
      { href: '#/notificari', den: 'Notificări', ico: 'messageCircleWarning' },
      { href: '#/aprobari', den: 'Flux de aprobări', ico: 'userCheck' },
      { href: '#/utilizatori', den: 'Utilizatori', ico: 'users' },
      { href: '#/gospodarii', den: 'Registrul gospodăriilor', ico: 'house' },
      { href: '#/cazuri', den: 'Gestionarea cazurilor', ico: 'fileUser' },
      { href: '#/casepis', den: 'Caz PIS (Nivel 2)', ico: 'clipboardList' },
      { off: true, den: 'Consultații', ico: 'calendarClock' },
      { off: true, den: 'Ajutor social', ico: 'shieldCheck' },
      { href: '#/compensatii', den: 'Compensații', ico: 'handCoins' },
      { off: true, den: 'Utilizatori cu vouchere', ico: 'ticket' },
      { off: true, den: 'Plăți', ico: 'creditCard' },
      { off: true, den: 'Acces la servicii', ico: 'landmark' },
      { off: true, den: 'Rapoarte', ico: 'chartLine' },
      { off: true, den: 'Statistici', ico: 'chartColumn' }
    ]},
    { grup: 'Administrare', items: [
      { off: true, den: 'Module', ico: 'layoutGrid' },
      { href: '#/roluri', den: 'Accese', ico: 'keyRound' },
      { off: true, den: 'Organizații', ico: 'building' },
      { off: true, den: 'Calculații', ico: 'calculator' },
      { href: '#/platforma', den: 'Utilizatori platformei', ico: 'users' },
      { off: true, den: 'Constante', ico: 'settings' },
      { off: true, den: 'Șabloane de notificări', ico: 'mail' },
      { off: true, den: 'Gestionarea registrelor', ico: 'listChecks' },
      { href: '#/formulare', den: 'Constructor formular', ico: 'layoutGrid' }
    ]},
    { grup: 'Import', items: [
      { off: true, den: 'Import utilizatori', ico: 'import' },
      { off: true, den: 'Import registre', ico: 'import' }
    ]}
  ];

  function renderNav() {
    var nav = document.getElementById('sidenav');
    UI.clear(nav);
    var restrans = !!state.navRestrans;
    nav.classList.toggle('is-collapsed', restrans);
    var h = location.hash || '#/';

    nav.appendChild(el('button.sidenav__toggle', {
      type: 'button', 'aria-label': restrans ? 'Extinde meniul' : 'Restrânge meniul',
      title: restrans ? 'Extinde meniul' : 'Restrânge meniul',
      onclick: function () { state.navRestrans = !restrans; renderNav(); }
    }, Icons.el(restrans ? 'arrowRightToLine' : 'arrowLeftToLine', 24)));

    nav.appendChild(el('div.sidenav__groups', NAV.map(function (g) {
      return el('div.navgroup', [
        g.grup ? el('h2.navgroup__t', g.grup) : null,
        el('div.navgroup__links', g.items.map(function (it) {
          if (it.off) {
            return el('div.navlink', { style: 'opacity:.45;cursor:not-allowed',
              title: 'Modul fără machetă în prototip' },
              [ Icons.el(it.ico), el('span', it.den), it.uc ? el('span.navlink__uc', it.uc) : null ]);
          }
          var activ = h === it.href || (it.href !== '#/' && h.indexOf(it.href) === 0);
          return el('a.navlink' + (activ ? '.is-active' : ''), {
            href: it.href, title: restrans ? it.den : null, 'aria-current': activ ? 'page' : null
          }, [ Icons.el(it.ico), el('span', it.den), it.uc ? el('span.navlink__uc', it.uc) : null ]);
        }))
      ]);
    })));

    nav.appendChild(el('div.sidenav__foot', el('button.navlink', {
      type: 'button', title: restrans ? 'Ieșire' : null,
      onclick: function () { location.hash = '#/autentificare'; }
    }, [ Icons.el('logOut'), el('span', 'Ieșire') ])));
  }

  /* Contul din antet (owa-user-account-bar): avatar cu inițiale pe o culoare
     derivată din nume, ca în AvatarComponent, și numele utilizatorului
     rolului curent. Clopoțelul numără notificările necitite ale acestuia. */
  function renderAntet() {
    var r = rol();
    var u = r.utilizator ? DB.user(r.utilizator) : null;
    var nume = u ? u.nume : r.den;
    var cont = document.getElementById('topbar-user');
    if (cont) {
      var suma = nume.split('').reduce(function (s, ch) { return s + ch.charCodeAt(0); }, 0);
      var initiale = nume.split(' ').map(function (p) { return p.charAt(0); }).join('').slice(0, 2).toUpperCase();
      UI.clear(cont);
      cont.appendChild(el('span.topbar__avatar', {
        style: 'background:hsl(' + (suma % 360) + ', 100%, 20%)', 'aria-hidden': 'true'
      }, initiale));
      cont.appendChild(el('span.topbar__name', nume));
    }
    var necitite = (DB.notificari || []).filter(function (n) {
      return n.catre === r.utilizator && !n.citita;
    }).length;
    var badge = document.getElementById('topbar-bell-n');
    if (badge) {
      badge.hidden = !necitite;
      badge.textContent = necitite > 99 ? '99+' : String(necitite);
    }
  }

  /* ---------------- ecran: pornire ---------------- */
  var MODULE = [
    { den: 'Gestionarea cazurilor', href: '#/cazuri',
      desc: 'Lista cazurilor, filtre și sortare, cele șase etape ale cazului, meniul de acțiuni.' },
    { den: 'Utilizatori', href: '#/utilizatori',
      desc: 'Registrul de utilizatori și cartela beneficiarului, cu sincronizare MConnect.' },
    { den: 'Registrul gospodăriilor', href: '#/gospodarii',
      desc: 'Gospodăria ca entitate proprie: componență, istoric, referențiată de cazuri.' },
    { den: 'Caz PIS (Nivel 2)', href: '#/casepis',
      desc: 'Fluxul de referire în serviciu: atribuire, examinare dosar, recomandare, decizie.' },
    { den: 'Compensații', href: '#/compensatii',
      desc: 'Cererile de compensație la energie, formularul complet și anchetele sociale pe cerere.' },
    { den: 'Flux de aprobări', href: '#/aprobari',
      desc: 'Transferul cazului între manageri și coada de aprobare a Șefului STAS.' },
    { den: 'Chestionare', href: '#/formulare',
      desc: 'Biblioteca de șabloane aplicabile unui caz, cu scor și nivel de risc.' }
  ];

  function renderHome(root) {
    UI.clear(root);
    root.appendChild(UI.pageHead('Management de Caz',
      'Alege modulul cu care vrei să lucrezi.'));

    root.appendChild(el('div.card', [
      UI.tabel({
        coloane: [
          { key: 'den', den: 'Modul', render: function (z) {
              return el('div.cellstack', [
                el('a', { href: z.href }, z.den),
                el('small', z.desc)
              ]); } }
        ],
        randuri: MODULE,
        onRowClick: function (z) { location.hash = z.href; }
      })
    ]));
  }

  /* ---------------- router ---------------- */
  function parseHash() {
    var h = (location.hash || '#/').slice(1);
    var qs = {};
    var qi = h.indexOf('?');
    if (qi !== -1) {
      h.slice(qi + 1).split('&').forEach(function (p) {
        var kv = p.split('=');
        qs[kv[0]] = decodeURIComponent(kv[1] || '');
      });
      h = h.slice(0, qi);
    }
    var parts = h.split('/').filter(Boolean);
    return { ruta: parts[0] || '', id: parts[1] || '', q: qs };
  }

  function route() {
    var r = parseHash();
    var root = document.getElementById('main');
    var params = { id: r.id, ret: r.q.ret, tip: r.q.tip, mod: r.q.mod };
    window.scrollTo(0, 0);
    document.body.classList.toggle('is-auth', r.ruta === 'autentificare');

    switch (r.ruta) {
      case 'autentificare': ScreenAutentificare.render(root); return;
      case '':             renderHome(root); break;
      case 'cazuri':       ScreenCasesProd.renderLista(root); break;
      case 'caz-nou':      ScreenCasesProd.renderCreare(root); break;
      case 'caz-documente': ScreenCaseProd.renderDocumente(root, params); break;
      case 'caz-sesizari': ScreenCaseProd.renderSesizari(root, params); break;
      case 'caz':          ScreenCaseProd.render(root, params); break;
      case 'utilizatori':  ScreenUsers.renderLista(root); break;
      case 'platforma':      r.id ? ScreenPlatforma.renderCartela(root, params)
                                   : ScreenPlatforma.renderLista(root); break;
      case 'platforma-nou':  ScreenPlatforma.renderCreare(root); break;
      case 'roluri':         r.id ? ScreenPlatformaRoluri.renderForm(root, r.id)
                                   : ScreenPlatformaRoluri.renderLista(root); break;
      case 'roluri-nou':     ScreenPlatformaRoluri.renderForm(root); break;
      case 'utilizator-nou': ScreenUsers.renderCreare(root); break;
      case 'utilizator-editare': ScreenUsers.renderEditare(root, params); break;
      case 'utilizator':   ScreenUsers.render(root, params); break;
      /* Cartela veche a fost eliminată — modulul Utilizatori i-a luat locul.
         Rutele vechi redirecționează, ca linkurile deja împărțite să nu se rupă. */
      case 'beneficiari':  location.hash = '#/utilizatori'; return;
      case 'beneficiar':   location.hash = '#/utilizator/' + (r.id || ''); return;
      case 'compensatii':  ScreenCompensatii.renderLista(root); break;
      case 'compensatie':  ScreenCompensatii.render(root, params); break;
      case 'ancheta':      ScreenAncheta.render(root, params); break;
      case 'ancheta-doc':  ScreenAncheta.renderDoc(root, params); break;
      case 'gospodarii':   ScreenHousehold.renderLista(root); break;
      case 'gospodarie':   ScreenHousehold.render(root, params); break;
      case 'casepis':      r.id ? ScreenCasePis.render(root, params) : ScreenCasePis.renderLista(root); break;
      case 'formulare':    FormBuilder.renderLista(root); break;
      case 'aprobari':     CaseActions.renderAprobari(root); break;
      case 'notificari':   CaseActions.renderNotificari(root); break;
      default:
        UI.clear(root);
        root.appendChild(el('div.alert.alert--warn', 'Ecran inexistent: ' + r.ruta));
    }
    renderNav();
    renderAntet();
  }

  /* ---------------- topbar ---------------- */
  function initTopbar() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-ico]'), function (n) {
      n.parentNode.replaceChild(Icons.el(n.getAttribute('data-ico'), +n.getAttribute('data-size') || 16), n);
    });

    var selRol = document.getElementById('ctx-rol');
    DB.roluri.forEach(function (r) {
      selRol.appendChild(el('option', { value: r.id, selected: r.id === state.rolId }, r.den));
    });
    selRol.addEventListener('change', function (e) { state.rolId = e.target.value; route(); });

    var selMod = document.getElementById('ctx-modul');
    selMod.value = state.modul;
    selMod.addEventListener('change', function (e) { state.modul = e.target.value; route(); });

    var btn = document.getElementById('btn-mconnect-state');
    btn.addEventListener('click', function () {
      state.mconnectOk = !state.mconnectOk;
      UI.clear(btn);
      btn.appendChild(el('span.dot.dot--' + (state.mconnectOk ? 'ok' : 'err')));
      btn.appendChild(document.createTextNode(' MConnect: ' + (state.mconnectOk ? 'disponibil' : 'indisponibil')));
      UI.toast('MConnect ' + (state.mconnectOk ? 'disponibil' : 'indisponibil'),
        state.mconnectOk ? 'Sincronizarea funcționează normal.' : 'Sincronizările vor eșua controlat (US-08).',
        state.mconnectOk ? 'ok' : 'warn');
    });
  }

  function init() {
    /* Date de test pentru suita de scenarii — gospodării în stările cerute
       de precondiții (vezi js/data-scenarii.js). */
    if (window.ScenariiSeed) ScenariiSeed.aplica();
    /* Cereri de compensație pentru testarea anchetelor sociale. */
    if (window.CompensatiiScenarii) CompensatiiScenarii.aplica();
    initTopbar();
    Icons.urmareste([ document.getElementById('main'), document.getElementById('modal-root'),
                      document.getElementById('toasts') ]);
    window.addEventListener('hashchange', route);
    route();
  }

  return { init: init, state: state, rol: rol, logActivitate: logActivitate, route: route,
           renderAntet: renderAntet };
})();

document.addEventListener('DOMContentLoaded', App.init);
