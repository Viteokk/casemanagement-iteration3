/* Componentele de listă din back-office-ul eSocial (spartan/helm din owa):
   căutare, selector punctat (owa-multi-select), date picker, badge de contur,
   paginare (nex-pagination) și meniul „⋯" de pe rând. Stilurile sunt în
   css/app.css, cu prefixul es-.

   Un ecran de listă își leagă starea și funcția de re-desenare la fiecare
   randare: ES.leaga(st, rr, '#/cazuri'). Starea are câmpurile folosite aici:
   meniu (selectorul deschis), pagina, marimePagina. */

var ES = (function () {
  var el = UI.el;
  var legat = { st: null, rr: null, ruta: null };

  function leaga(st, rr, ruta) {
    legat = { st: st, rr: rr, ruta: ruta };
    asculta();
  }

  function peEcran() {
    return legat.rr && (location.hash || '#/').split('?')[0] === legat.ruta;
  }

  /* Re-desenarea completă nu scoate cursorul din căutare și pune focusul în
     căutarea selectorului deschis. */
  function randeaza(root, deseneaza) {
    var activ = document.activeElement;
    var id = activ && activ.classList && activ.classList.contains('es-input') ? activ.id : null;
    var caret = id ? activ.selectionStart : null;
    UI.clear(root);
    deseneaza();
    if (id) {
      var nou = document.getElementById(id);
      if (nou) { nou.focus(); nou.setSelectionRange(caret, caret); }
    }
    var cautareInMeniu = root.querySelector('.es-pop__search input');
    if (cautareInMeniu) cautareInMeniu.focus();
  }

  function badgeContur(text, varianta) {
    return el('span.es-obadge.es-obadge--' + (varianta || 'default'), [ el('i'), text ]);
  }

  /* owa-search-filter */
  function cautare(id, cheie, placeholder) {
    var st = legat.st, rr = legat.rr;
    return el('div.es-search', [
      Icons.el('search'),
      el('input.es-input#' + id, {
        type: 'text', value: st[cheie], placeholder: placeholder, 'aria-label': 'Căutare',
        oninput: function (e) { st[cheie] = e.target.value; st.pagina = 1; rr(); }
      })
    ]);
  }

  /* owa-date-picker: buton h-9 cu data (zz.ll.aaaa) și iconița de calendar.
     Data se alege în selectorul nativ al browserului, deschis din buton. */
  function campData(eticheta, cheie, limite) {
    var st = legat.st, rr = legat.rr;
    limite = limite || {};
    var nativ = el('input.es-date__native', {
      type: 'date', value: st[cheie], min: limite.min || null, max: limite.max || null,
      tabindex: '-1', 'aria-hidden': 'true',
      onchange: function (e) { st[cheie] = e.target.value; st.pagina = 1; rr(); }
    });
    var buton = el('button.es-date', {
      type: 'button',
      onclick: function () {
        try { nativ.showPicker(); } catch (err) { nativ.focus(); }
      }
    }, [ el('span.es-date__v', st[cheie] ? UI.dataRo(st[cheie]) : ''), Icons.el('calendarDays') ]);
    return el('label.es-label', [ eticheta, el('span.es-date-wrap', [ buton, nativ ]) ]);
  }

  function campSelector(eticheta, o) {
    o.idEticheta = 'es-et-' + o.cheie;
    return el('div.es-label' + (o.lat ? '.es-label--lat' : ''), [
      el('span', { id: o.idEticheta }, eticheta),
      selector(o)
    ]);
  }

  /* owa-multi-select, în cele două moduri din platformă:
     filtru — buton punctat „⊕ Statut", cu valorile alese ca badge-uri gri;
     implicit — câmp punctat „Selectează ...", cu valoarea aleasă ca badge.
     o: { cheie, filtru, titlu, max, unic, cautare, ales:[], optiuni:[{value,text,continut?}],
          schimba(lista) } */
  function selector(o) {
    var st = legat.st, rr = legat.rr;
    var deschis = st.meniu === o.cheie;
    var ales = o.ales;
    function text(v) {
      var g = o.optiuni.filter(function (x) { return x.value === v; })[0];
      return g ? (g.eticheta || g.text) : v;
    }
    function comuta() { st.meniu = deschis ? null : o.cheie; rr(); }
    function seteaza(lista) { st.pagina = 1; o.schimba(lista); rr(); }

    var continut;
    if (o.filtru) {
      continut = [
        el('span.es-ms__title', [ Icons.el('circlePlus'), o.titlu ]),
        ales.length ? el('span.es-ms__sep') : null,
        ales.length ? el('span.es-ms__vals', ales.length > (o.max || 2)
          ? el('span.es-chip', 'Selectate: ' + ales.length)
          : ales.map(function (v) { return el('span.es-chip', text(v)); })) : null
      ];
    } else if (ales.length) {
      continut = [
        el('span.es-ms__vals', ales.map(function (v) {
          return el('span.es-chip', [
            el('span.es-chip__t', text(v)),
            el('button.es-chip__x', {
              type: 'button', 'aria-label': 'Elimină ' + text(v),
              onclick: function (e) { e.stopPropagation(); seteaza(ales.filter(function (x) { return x !== v; })); }
            }, Icons.el('circleX'))
          ]);
        })),
        el('span.es-ms__end', [
          el('button.es-ms__clear', {
            type: 'button', 'aria-label': 'Șterge selecția',
            onclick: function (e) { e.stopPropagation(); seteaza([]); }
          }, Icons.el('x')),
          el('span.es-ms__sep'),
          Icons.el('chevronsUpDown')
        ])
      ];
    } else {
      continut = [ el('span.es-ms__ph', 'Selectează ...'), Icons.el('chevronsUpDown') ];
    }

    /* inactiv: selectorul nu se poate deschide (ex. filtrele care se exclud reciproc). */
    var declansator = el('div.es-ms' + (o.filtru ? '.es-ms--filter' : '') + (o.inactiv ? '.es-ms--disabled' : ''), {
      role: 'button', tabindex: o.inactiv ? '-1' : '0', 'aria-haspopup': 'listbox',
      'aria-expanded': deschis && !o.inactiv ? 'true' : 'false',
      'aria-disabled': o.inactiv ? 'true' : null,
      'aria-labelledby': o.idEticheta || null, 'aria-label': o.idEticheta ? null : o.titlu,
      onclick: o.inactiv ? null : comuta,
      onkeydown: o.inactiv ? null : function (e) {
        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); comuta(); }
      }
    }, continut);

    return el('div.es-ms-wrap', { 'data-meniu': o.cheie }, [
      declansator,
      deschis && !o.inactiv ? listaOptiuni(o, ales, seteaza) : null
    ]);
  }

  function listaOptiuni(o, ales, seteaza) {
    var st = legat.st;
    var lista = el('div.es-pop__list', { role: 'listbox', 'aria-multiselectable': o.unic ? null : 'true' },
      o.optiuni.map(function (opt) {
        var bifat = ales.indexOf(opt.value) !== -1;
        return el('button.es-pop__opt', {
          type: 'button', role: 'option', 'aria-selected': bifat ? 'true' : 'false',
          'data-text': opt.text.toLowerCase(),
          onclick: function () {
            var nou = o.unic
              ? (bifat ? [] : [ opt.value ])
              : (bifat ? ales.filter(function (x) { return x !== opt.value; }) : ales.concat([ opt.value ]));
            if (o.unic) st.meniu = null;
            seteaza(nou);
          }
        }, [
          el('span.es-pop__box' + (bifat ? '.is-on' : ''), Icons.el('check', 14)),
          opt.continut ? opt.continut() : el('span', opt.text)
        ]);
      }));
    var gol = el('div.es-pop__empty', { hidden: true }, 'Nu s-au găsit rezultate');

    return el('div.es-pop' + (o.latimePop ? '.es-pop--lat' : ''), [
      o.cautare ? el('div.es-pop__search', [
        Icons.el('search'),
        el('input', {
          type: 'text', placeholder: 'Caută', 'aria-label': 'Caută',
          oninput: function (e) {
            var t = e.target.value.trim().toLowerCase(), vizibile = 0;
            Array.prototype.forEach.call(lista.children, function (b) {
              var da = !t || b.getAttribute('data-text').indexOf(t) !== -1;
              b.hidden = !da;
              if (da) vizibile++;
            });
            gol.hidden = vizibile > 0;
          }
        })
      ]) : null,
      lista,
      gol,
      ales.length ? el('div.es-pop__sep') : null,
      ales.length ? el('button.es-pop__opt.es-pop__opt--center', {
        type: 'button', onclick: function () { seteaza([]); }
      }, 'Șterge') : null
    ]);
  }

  /* Butonul „Vizionare" (nex-column-settings): ascunde și reafișează coloane. */
  function setariColoane(coloane) {
    var st = legat.st, rr = legat.rr;
    var deschis = st.meniu === 'coloane';
    st.ascunse = st.ascunse || [];
    return el('div.es-ms-wrap', { 'data-meniu': 'coloane' }, [
      el('button.es-btn.es-btn--outline', {
        type: 'button', 'aria-expanded': deschis ? 'true' : 'false',
        onclick: function () { st.meniu = deschis ? null : 'coloane'; rr(); }
      }, [ Icons.el('slidersHorizontal'), 'Vizionare' ]),
      deschis ? el('div.es-pop.es-pop--end.es-pop--mic', coloane.map(function (c) {
        var vizibil = st.ascunse.indexOf(c.id) === -1;
        return el('button.es-pop__opt', {
          type: 'button', role: 'menuitemcheckbox', 'aria-checked': vizibil ? 'true' : 'false',
          onclick: function () {
            st.ascunse = vizibil ? st.ascunse.concat([ c.id ]) : st.ascunse.filter(function (x) { return x !== c.id; });
            rr();
          }
        }, [ el('span.es-pop__tick', vizibil ? Icons.el('check') : null), c.den ]);
      })) : null
    ]);
  }

  /* Pagina curentă dintr-o listă filtrată; corectează pagina ieșită din interval. */
  function pagineaza(lista) {
    var st = legat.st;
    var nrPagini = Math.max(1, Math.ceil(lista.length / st.marimePagina));
    if (st.pagina > nrPagini) st.pagina = nrPagini;
    var inceput = (st.pagina - 1) * st.marimePagina;
    return { vizibile: lista.slice(inceput, inceput + st.marimePagina), nrPagini: nrPagini };
  }

  /* nex-pagination: totalul în stânga; în dreapta mărimea paginii,
     „Pagina X din Y" și cele patru butoane de navigare. */
  function paginare(total, nrPagini, selectate) {
    var st = legat.st, rr = legat.rr;
    function buton(ico, eticheta, pagina, activ) {
      return el('button.es-btn.es-btn--outline.es-btn--sm', {
        type: 'button', 'aria-label': eticheta, title: eticheta, disabled: !activ,
        onclick: function () { st.pagina = pagina; inchideMeniuRand(); rr(); }
      }, Icons.el(ico));
    }
    return el('div.es-pager', [
      el('div.es-pager__info', [
        total ? el('span', 'Total: ' + total) : null,
        selectate ? el('span', 'Selectat: ' + selectate) : null
      ]),
      el('div.es-pager__right', [
        el('select.es-select', {
          'aria-label': 'Rânduri pe pagină',
          onchange: function (e) { st.marimePagina = +e.target.value; st.pagina = 1; rr(); }
        }, [ 5, 10, 20, 100 ].map(function (n) {
          return el('option', { value: n, selected: n === st.marimePagina }, String(n));
        })),
        total ? el('div.es-pager__page', 'Pagina ' + st.pagina + ' din ' + nrPagini) : null,
        el('div.es-pager__btns', [
          buton('chevronsLeft', 'Mergi la prima pagină', 1, st.pagina > 1),
          buton('chevronLeft', 'Mergi la pagina anterioară', st.pagina - 1, st.pagina > 1),
          buton('chevronRight', 'Mergi la pagina următoare', st.pagina + 1, st.pagina < nrPagini),
          buton('chevronsRight', 'Mergi la ultima pagină', nrPagini, st.pagina < nrPagini)
        ])
      ])
    ]);
  }

  /* hlm-checkbox într-un tabel */
  function bifa(bifat, eticheta, schimba) {
    return el('input.es-check', {
      type: 'checkbox', checked: bifat, 'aria-label': eticheta,
      onchange: function (e) { schimba(e.target.checked); }
    });
  }

  /* Butonul „⋯" de pe rând. articole: [{ ico, text, href } | { ico, text, onclick } | '-'] */
  function butonRand(id, eticheta, articole) {
    return el('button.es-btn.es-btn--ghost.es-btn--icon6.es-rowbtn', {
      type: 'button', 'aria-label': eticheta, 'aria-haspopup': 'menu',
      onclick: function (e) { deschideMeniuRand(e.currentTarget, id, articole()); }
    }, Icons.el('ellipsis'));
  }

  /* Meniul „⋯" (nex-default-table-entity-actions), deschis peste pagină ca să
     nu fie tăiat de marginea tabelului. */
  var meniuRand = null;

  function inchideMeniuRand() {
    if (meniuRand && meniuRand.parentNode) meniuRand.parentNode.removeChild(meniuRand);
    meniuRand = null;
  }

  function deschideMeniuRand(buton, id, articole) {
    var acelasi = meniuRand && meniuRand.getAttribute('data-rand') === id;
    inchideMeniuRand();
    if (acelasi) return;
    meniuRand = el('div.es-menu', { role: 'menu', 'data-rand': id }, [
      el('div.es-menu__label', 'Acțiuni'),
      el('div.es-menu__sep')
    ].concat(articole.map(function (a) {
      if (a === '-') return el('div.es-menu__sep');
      var continut = [ Icons.el(a.ico), el('span', a.text) ];
      return a.href
        ? el('a.es-menu__item', { href: a.href, role: 'menuitem' }, continut)
        : el('button.es-menu__item', {
            type: 'button', role: 'menuitem',
            onclick: function () { inchideMeniuRand(); a.onclick(); }
          }, continut);
    })));
    document.body.appendChild(meniuRand);
    var r = buton.getBoundingClientRect();
    var h = meniuRand.offsetHeight;
    var sus = r.bottom + 4 + h > window.innerHeight - 8;
    meniuRand.style.top = (sus ? r.top - 4 - h : r.bottom + 4) + 'px';
    meniuRand.style.left = Math.max(8, r.right - meniuRand.offsetWidth) + 'px';
    var primul = meniuRand.querySelector('.es-menu__item');
    if (primul) primul.focus({ preventScroll: true });
  }

  /* Un singur set de ascultători închide meniurile la clic în afară, la
     Escape, la derulare și la schimbarea ecranului. */
  var ascultatori = false;
  function asculta() {
    if (ascultatori) return;
    ascultatori = true;
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (meniuRand && !(t.closest && (t.closest('.es-menu') || t.closest('.es-rowbtn')))) inchideMeniuRand();
      var st = legat.st;
      if (st && st.meniu && peEcran() && !(t.closest && t.closest('[data-meniu="' + st.meniu + '"]'))) {
        st.meniu = null;
        legat.rr();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      inchideMeniuRand();
      var st = legat.st;
      if (st && st.meniu && peEcran()) { st.meniu = null; legat.rr(); }
    });
    window.addEventListener('scroll', inchideMeniuRand, true);
    window.addEventListener('resize', inchideMeniuRand);
    window.addEventListener('hashchange', function () {
      inchideMeniuRand();
      if (legat.st) legat.st.meniu = null;
    });
  }

  return {
    leaga: leaga, randeaza: randeaza, badgeContur: badgeContur, cautare: cautare,
    campData: campData, campSelector: campSelector, selector: selector,
    setariColoane: setariColoane, pagineaza: pagineaza, paginare: paginare, bifa: bifa,
    butonRand: butonRand, inchideMeniuRand: inchideMeniuRand
  };
})();
