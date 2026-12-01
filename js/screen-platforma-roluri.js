/* Ecrane: Administrare → Roluri și permisiuni — lista rolurilor, crearea și
   editarea unui rol. */

var ScreenPlatformaRoluri = (function () {
  var el = UI.el;

  var stLista = { tab: 'roluri', q: '', ascunse: [], pagina: 1, marimePagina: 10, meniu: null };

  var COLOANE = [
    { id: 'cheie', den: 'Cheie' }, { id: 'titlu', den: 'Titlu' }, { id: 'descriere', den: 'Descriere' },
    { id: 'permisiuni', den: 'Permisiuni' }, { id: 'mpass', den: 'MPass' }
  ];

  /* ------------------------------------------------------------------ listă */
  function renderLista(root) {
    stLista.meniu = null;
    ES.inchideMeniuRand();
    deseneazaLista(root);
  }

  function deseneazaLista(root) {
    var st = stLista;
    var rr = function () { deseneazaLista(root); };
    ES.leaga(st, rr, '#/roluri');

    ES.randeaza(root, function () {
      var ecran = el('div.es-page');
      root.appendChild(ecran);

      ecran.appendChild(el('div.tabs', [
        el('button.tab' + (st.tab === 'roluri' ? '.is-active' : ''), { type: 'button',
          onclick: function () { st.tab = 'roluri'; st.pagina = 1; rr(); } }, 'Roluri'),
        el('button.tab' + (st.tab === 'permisiuni' ? '.is-active' : ''), { type: 'button',
          onclick: function () { st.tab = 'permisiuni'; st.pagina = 1; rr(); } }, 'Permisiuni')
      ]));

      if (st.tab === 'permisiuni') tabPermisiuni(ecran);
      else tabRoluri(ecran, rr);
    });
  }

  function tabPermisiuni(ecran) {
    var toate = [];
    Object.keys(DBPlatforma.permisiuniRol).forEach(function (rol) {
      DBPlatforma.permisiuniRol[rol].forEach(function (p) {
        if (toate.indexOf(p) === -1) toate.push(p);
      });
    });
    var q = stLista.q.toLowerCase();
    var randuri = toate.sort().filter(function (p) { return !q || p.toLowerCase().indexOf(q) !== -1; });
    var pag = ES.pagineaza(randuri);

    ecran.appendChild(el('div.es-toolbar', el('div.es-toolbar__filters',
      ES.cautare('rol-cautare-perm', 'q', 'Căutare'))));
    ecran.appendChild(el('div.es-table-wrap.es-table-wrap--flush', el('table.es-table', [
      el('thead', el('tr', el('th', 'Cheie'))),
      el('tbody', pag.vizibile.length
        ? pag.vizibile.map(function (p) { return el('tr', el('td', el('span.es-cell', p))); })
        : [ el('tr', el('td.es-table__empty', 'Nu sunt date')) ])
    ])));
    ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini));
  }

  function tabRoluri(ecran, rr) {
    var st = stLista;
    var q = st.q.toLowerCase();
    var randuri = DBRoluri.roluri.filter(function (r) {
      return !q || (r.cheie + ' ' + r.titlu + ' ' + r.descriere).toLowerCase().indexOf(q) !== -1;
    });
    var pag = ES.pagineaza(randuri);
    var col = COLOANE.filter(function (c) { return st.ascunse.indexOf(c.id) === -1; });
    var centrat = function (id) { return id === 'mpass'; };

    var celule = {
      cheie: function (r) { return el('a.es-cell.es-cell--link', { href: '#/roluri/' + r.cheie }, r.cheie); },
      titlu: function (r) { return el('span.es-cell', r.titlu); },
      descriere: function (r) { return el('span.es-cell', r.descriere); },
      permisiuni: function () { return ''; },
      mpass: function (r) {
        return el('input.es-check', { type: 'checkbox', checked: r.mpass, disabled: true,
          'aria-label': 'Logare doar cu MPass — ' + r.titlu });
      }
    };

    ecran.appendChild(el('div.es-head', [
      el('div.es-head__act', el('a.es-btn', { href: '#/roluri-nou' }, [ Icons.el('circlePlus'), 'Adaugă rol' ]))
    ]));
    ecran.appendChild(el('div.es-toolbar', [
      el('div.es-toolbar__filters', ES.cautare('rol-cautare', 'q', 'Căutare')),
      ES.setariColoane(COLOANE)
    ]));

    var corp = pag.vizibile.length
      ? pag.vizibile.map(function (r) {
          return el('tr', col.map(function (c) {
            return el('td' + (centrat(c.id) ? '.es-td--c' : ''), celule[c.id](r));
          }).concat([ el('td', ES.butonRand(r.cheie, 'Acțiuni pentru ' + r.titlu, function () {
            return [
              { ico: 'pencil', text: 'Editare', href: '#/roluri/' + r.cheie },
              '-',
              { ico: 'trash2', text: 'Ștergere', onclick: function () { sterge(r, rr); } }
            ];
          })) ]));
        })
      : [ el('tr', el('td.es-table__empty', { colspan: col.length + 1 }, 'Nu sunt date')) ];

    ecran.appendChild(el('div.es-table-wrap.es-table-wrap--flush', el('table.es-table.es-table--roluri', [
      el('thead', el('tr', col.map(function (c) {
        return el('th' + (centrat(c.id) ? '.es-td--c' : ''), { style: centrat(c.id) ? 'width:100px' : null }, c.den);
      }).concat([ el('th', { style: 'width:60px' }, '') ]))),
      el('tbody', corp)
    ])));
    ecran.appendChild(ES.paginare(randuri.length, pag.nrPagini));
  }

  function sterge(r, dupa) {
    UI.confirma('Șterge rolul', 'Rolul „' + r.titlu + '” se va șterge.', function () {
      DBRoluri.roluri.splice(DBRoluri.roluri.indexOf(r), 1);
      UI.toast('Rol șters', r.titlu, 'ok');
      dupa();
    }, 'Șterge', 'danger');
  }

  /* ------------------------------------------------------- creare / editare */
  function renderForm(root, cheie) {
    UI.clear(root);
    var existent = cheie ? DBRoluri.dupaCheie(cheie) : null;
    if (cheie && !existent) {
      root.appendChild(el('div.alert.alert--err', 'Rolul ' + cheie + ' nu există.'));
      return;
    }
    var d = existent
      ? { cheie: existent.cheie, titlu: existent.titlu, descriere: existent.descriere,
          mpass: existent.mpass }
      : { cheie: '', titlu: '', descriere: '', mpass: false };
    var erori = {};
    var formular;

    function deseneazaCampuri() {
      UI.clear(formular);
      formular.appendChild(UI.field({ label: 'Cheie', obligatoriu: true, value: d.cheie, placeholder: 'Cheie',
        readonly: !!existent, eroare: erori.cheie, oninput: function (e) { d.cheie = e.target.value; } }));
      formular.appendChild(UI.field({ label: 'Titlu', obligatoriu: true, value: d.titlu, placeholder: 'Titlu',
        eroare: erori.titlu, oninput: function (e) { d.titlu = e.target.value; } }));
      formular.appendChild(UI.field({ label: 'Descriere', value: d.descriere, placeholder: 'Descriere',
        oninput: function (e) { d.descriere = e.target.value; } }));
    }
    formular = el('div.formgrid3');
    deseneazaCampuri();

    function salveaza() {
      erori = {};
      var c = d.cheie.trim();
      if (!c) erori.cheie = 'Introduceți cheia.';
      else if (!existent && DBRoluri.dupaCheie(c)) erori.cheie = 'Există deja un rol cu această cheie.';
      if (!d.titlu.trim()) erori.titlu = 'Introduceți titlul.';
      if (erori.cheie || erori.titlu) { deseneazaCampuri(); return; }

      var r = existent || { cheie: c };
      r.titlu = d.titlu.trim();
      r.descriere = d.descriere.trim();
      r.mpass = d.mpass;
      if (!existent) DBRoluri.roluri.unshift(r);
      UI.toast('Rol salvat', r.titlu, 'ok');
      location.hash = '#/roluri';
    }

    root.appendChild(existent
      ? el('div.rolhead', [
          el('a.userhead__back', { href: '#/roluri', 'aria-label': 'Înapoi' }, Icons.el('arrowLeft', 24)),
          el('div.avatar.avatar--lg', existent.titlu.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase()),
          el('h1', existent.titlu),
          el('button.btn.rolhead__del', { type: 'button',
            onclick: function () { sterge(existent, function () { location.hash = '#/roluri'; }); } },
            [ Icons.el('trash2'), 'Ștergere' ])
        ])
      : el('div.pagehead-back', [
          el('a.userhead__back', { href: '#/roluri', 'aria-label': 'Înapoi' }, Icons.el('arrowLeft', 24)),
          el('h1', 'Creează rol')
        ]));

    root.appendChild(el('div.card', [
      el('div.card__head', el('div', [
        el('h2', 'Date rol'),
        el('p.t-sm.t-mute', 'Rolurile sunt folosite pentru a grupa permisiunile. Un utilizator poate avea mai multe roluri.')
      ])),
      el('div.card__body', [
        formular,
        el('label.check.mt-12', [
          el('input', { type: 'checkbox', checked: d.mpass,
            onchange: function (e) { d.mpass = e.target.checked; } }),
          el('span', 'Logare doar cu MPass')
        ])
      ])
    ]));

    root.appendChild(el('div.formactions', [
      el('button.btn.btn--primary', { type: 'button', onclick: salveaza }, 'Salvare'),
      el('a.btn', { href: '#/roluri' }, 'Anulare')
    ]));
  }

  return { renderLista: renderLista, renderForm: renderForm };
})();
