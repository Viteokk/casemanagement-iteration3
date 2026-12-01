/* Helperi DOM + componente comune (modal, toast, tabel sortabil). */

var UI = (function () {

  /* el('div.card', {onclick:fn}, [copii]) */
  function el(spec, attrs, children) {
    var m = /^([a-z0-9]+)?((?:[.#][^.#]+)*)$/i.exec(spec) || [];
    var tag = m[1] || 'div';
    var node = document.createElement(tag);
    var rest = m[2] || '';
    rest.replace(/([.#])([^.#]+)/g, function (_, k, v) {
      if (k === '.') node.classList.add(v); else node.id = v;
      return '';
    });
    if (attrs !== null && attrs !== undefined &&
        (attrs.nodeType || typeof attrs === 'string' || typeof attrs === 'number' || Array.isArray(attrs))) {
      children = attrs; attrs = null;
    }
    if (attrs) {
      for (var k in attrs) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === 'html') node.innerHTML = v;
        else if (k === 'text') node.textContent = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') node.addEventListener(k.slice(2), v);
        else if (k === 'value') node.value = v;
        else if (k === 'checked' || k === 'disabled' || k === 'hidden' || k === 'selected') node[k] = !!v;
        else node.setAttribute(k, v);
      }
    }
    append(node, children);
    return node;
  }

  function append(node, children) {
    if (children === null || children === undefined || children === false) return;
    if (Array.isArray(children)) { children.forEach(function (c) { append(node, c); }); return; }
    node.appendChild(children.nodeType ? children : document.createTextNode(String(children)));
  }

  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }

  /* ---------- formatare ---------- */
  function dt(s) { return s ? s : '—'; }

  function dataRo(iso) {
    if (!iso) return '—';
    var p = String(iso).slice(0, 10).split('-');
    return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : iso;
  }

  /* UC-CASE3-24 — vârsta calculată din data nașterii, format „X ani" */
  function varsta(iso, laData) {
    if (!iso) return null;
    var n = new Date(iso), azi = laData ? new Date(laData) : AZI;
    if (isNaN(n.getTime())) return null;
    var a = azi.getFullYear() - n.getFullYear();
    var m = azi.getMonth() - n.getMonth();
    if (m < 0 || (m === 0 && azi.getDate() < n.getDate())) a--;
    return a;
  }
  function varstaText(iso) {
    var v = varsta(iso);
    if (v === null) return '—';
    return v + (v === 1 ? ' an' : ' ani');
  }

  /* „azi" fixat, ca machetele să arate identic la fiecare deschidere.
     Intern lucrăm cu ISO (YYYY-MM-DD HH:MM) ca sortarea și filtrele să funcționeze;
     afișarea se face prin dataOra(). */
  var AZI = new Date('2026-07-29T10:00:00');
  function acum() { return '2026-07-29 10:00'; }

  function dataOra(s) {
    if (!s) return '—';
    var p = String(s).split(' ');
    return dataRo(p[0]) + (p[1] ? ' ' + p[1] : '');
  }

  /* Acord de număr în română: 1 câmp · 3 câmpuri · 21 de câmpuri */
  function nr(n, sg, pl) {
    if (n === 1) return '1 ' + sg;
    var ultimele2 = n % 100;
    var deArticulat = ultimele2 === 0 || (ultimele2 >= 20);
    return n + (deArticulat ? ' de ' : ' ') + pl;
  }

  /* ---------- badges ---------- */
  function statusBadge(s) {
    var map = { 'Activ': 'ok', 'Suspendat': 'warn', 'Închis': 'mute',
                'În derulare': 'ok', 'Listă de așteptare': 'warn',
                'Închis planificat': 'mute', 'Închis neplanificat': 'err' };
    return el('span.badge.badge--' + (map[s] || 'mute'), s);
  }

  /* ---------- toast ---------- */
  function toast(titlu, mesaj, tip) {
    var root = document.getElementById('toasts');
    var t = el('div.toast' + (tip ? '.toast--' + tip : ''), [
      el('b', titlu),
      mesaj ? el('small', mesaj) : null
    ]);
    root.appendChild(t);
    setTimeout(function () {
      t.style.transition = 'opacity .25s, transform .25s';
      t.style.opacity = '0'; t.style.transform = 'translateY(6px)';
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 260);
    }, 4200);
  }

  /* ---------- modal ----------
     UI.modal({ titlu, sub, body:Node, latime:'lg', actiuni:[{text,tip,onclick,disabled}] })
     returnează { close, setActiuni, root } */
  function modal(opt) {
    var root = document.getElementById('modal-root');
    clear(root); root.hidden = false;

    var footer = el('div.modal__foot');
    var box = el('div.modal' + (opt.latime === 'lg' ? '.modal--lg' : ''), [
      el('div.modal__head', [
        el('div', [ el('h3', opt.titlu), opt.sub ? el('div.sub', opt.sub) : null ]),
        el('button.modal__x', { onclick: close, title: 'Închide', 'aria-label': 'Închide' }, '×')
      ]),
      el('div.modal__body', opt.body),
      footer
    ]);
    root.appendChild(box);
    root.addEventListener('click', function (e) { if (e.target === root) close(); });

    function setActiuni(list) {
      clear(footer);
      (list || []).forEach(function (a) {
        footer.appendChild(el('button.btn' + (a.tip ? '.btn--' + a.tip : ''), {
          onclick: a.onclick, disabled: a.disabled
        }, a.text));
      });
    }
    setActiuni(opt.actiuni);

    function close() { root.hidden = true; clear(root); }
    return { close: close, setActiuni: setActiuni, root: box };
  }

  function confirma(titlu, mesaj, onDa, textDa, tipDa) {
    var m = modal({
      titlu: titlu,
      body: el('div', mesaj.nodeType ? mesaj : el('p.mt-0', mesaj)),
      actiuni: [
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: textDa || 'Confirmă', tip: tipDa || 'primary', onclick: function () { m.close(); onDa(); } }
      ]
    });
    return m;
  }

  /* ---------- câmpuri de formular ---------- */
  function field(opt) {
    // opt: {label, tip:'text|select|date|textarea|number', value, optiuni, obligatoriu,
    //       readonly, hint, eroare, onchange, sursa:'mc'|'man', width}
    var wrap = el('div.field' + (opt.wide ? '.field--wide' : '') + (opt.eroare ? '.is-invalid' : ''));
    var lbl = el('label', [
      opt.label,
      opt.obligatoriu ? el('span.req', { title: 'Câmp obligatoriu în contextul curent' }, '*') : null,
      opt.sursa === 'mc' ? el('span.src.src--mc', { title: 'Valoare preluată din MConnect' }, 'MConnect') : null,
      opt.readonly ? el('span.lock', { title: 'Câmp needitabil — populat din registre (RB-04)' }, '🔒') : null
    ]);
    wrap.appendChild(lbl);

    var input;
    if (opt.tip === 'select') {
      input = el('select', { disabled: opt.readonly });
      input.appendChild(el('option', { value: '' }, 'Selectează ...'));
      (opt.optiuni || []).forEach(function (o) {
        var val = typeof o === 'string' ? o : o.value;
        var txt = typeof o === 'string' ? o : o.text;
        input.appendChild(el('option', { value: val, selected: String(opt.value) === String(val) }, txt));
      });
    } else if (opt.tip === 'textarea') {
      input = el('textarea', { rows: opt.rows || 3, disabled: opt.readonly,
                               placeholder: opt.placeholder || '' }, opt.value || '');
    } else {
      input = el('input', { type: opt.tip || 'text', value: opt.value || '', disabled: opt.readonly,
                            placeholder: opt.placeholder || '', maxlength: opt.maxlength });
    }
    if (opt.onchange) { input.addEventListener('change', opt.onchange); input.addEventListener('input', opt.oninput || function(){}); }
    if (opt.oninput && !opt.onchange) input.addEventListener('input', opt.oninput);
    wrap.appendChild(input);
    if (opt.eroare) wrap.appendChild(el('div.field__err', opt.eroare));
    else if (opt.hint) wrap.appendChild(el('div.field__hint', opt.hint));
    wrap.input = input;
    return wrap;
  }

  /* ---------- câmp cu selecție multiplă ---------- */
  /* Același declanșator și aceeași listă ca owa-multi-select (es-ui), dar cu
     starea în câmp, ca să meargă în orice formular.
     opt: {label, value:[], optiuni:[], obligatoriu, readonly,
           eroare, hint, onchange(lista)} */
  function multiField(opt) {
    var ales = (opt.value || []).slice();
    var deschis = false;
    var cauta = '';
    /* `wide` întinde câmpul pe tot rândul grilei — valorile sunt lungi */
    var wrap = el('div.field' + (opt.wide ? '.field--wide.span-2' : '') + (opt.eroare ? '.is-invalid' : ''));
    wrap.appendChild(el('label', [
      opt.label,
      opt.obligatoriu ? el('span.req', { title: 'Câmp obligatoriu în contextul curent' }, '*') : null,
      opt.readonly ? el('span.lock', { title: 'Câmp needitabil — populat din registre (RB-04)' }, '🔒') : null
    ]));
    var box = el('div.es-ms-wrap.ms-field');
    wrap.appendChild(box);
    if (opt.eroare) wrap.appendChild(el('div.field__err', opt.eroare));
    else if (opt.hint) wrap.appendChild(el('div.field__hint', opt.hint));

    function seteaza(lista) {
      ales = opt.optiuni.filter(function (o) { return lista.indexOf(o) !== -1; })
        .concat(lista.filter(function (v) { return opt.optiuni.indexOf(v) === -1; }));
      if (opt.onchange) opt.onchange(ales.slice());
      deseneaza();
    }
    function inchide() {
      deschis = false;
      cauta = '';
      document.removeEventListener('mousedown', laClicAfara);
      deseneaza();
    }
    function laClicAfara(e) { if (!box.contains(e.target)) inchide(); }
    function comuta() {
      if (opt.readonly) return;
      if (deschis) { inchide(); return; }
      deschis = true;
      document.addEventListener('mousedown', laClicAfara);
      deseneaza();
    }

    function chip(v) {
      return el('span.es-chip', [
        el('span.es-chip__t', v),
        opt.readonly ? null : el('button.es-chip__x', {
          type: 'button', 'aria-label': 'Elimină ' + v,
          onclick: function (e) { e.stopPropagation(); seteaza(ales.filter(function (x) { return x !== v; })); }
        }, Icons.el('circleX'))
      ]);
    }

    function deseneaza() {
      /* la bifare lista se redesenează: păstrăm derularea și focusul pe căutare */
      var vechi = box.querySelector('.es-pop__list');
      var derulare = vechi ? vechi.scrollTop : 0;
      clear(box);
      var continut = ales.length
        ? [ el('span.es-ms__vals', ales.map(chip)),
            opt.readonly ? null : el('span.es-ms__end', [
              el('button.es-ms__clear', { type: 'button', 'aria-label': 'Șterge selecția',
                onclick: function (e) { e.stopPropagation(); seteaza([]); } }, Icons.el('x')),
              el('span.es-ms__sep'),
              Icons.el('chevronsUpDown')
            ]) ]
        : [ el('span.es-ms__ph', 'Selectează ...'), Icons.el('chevronsUpDown') ];
      box.appendChild(el('div.es-ms' + (opt.readonly ? '.is-readonly' : ''), {
        role: 'button', tabindex: opt.readonly ? '-1' : '0', 'aria-haspopup': 'listbox',
        'aria-expanded': deschis ? 'true' : 'false', 'aria-label': opt.label,
        onclick: comuta,
        onkeydown: function (e) {
          if (e.target !== e.currentTarget) return;
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); comuta(); }
          if (e.key === 'Escape' && deschis) inchide();
        }
      }, continut));

      if (deschis) {
        var lista = el('div.es-pop__list', { role: 'listbox', 'aria-multiselectable': 'true' },
            opt.optiuni.map(function (o) {
              var bifat = ales.indexOf(o) !== -1;
              return el('button.es-pop__opt', {
                type: 'button', role: 'option', 'aria-selected': bifat ? 'true' : 'false',
                'data-text': o.toLowerCase(),
                onclick: function () {
                  seteaza(bifat ? ales.filter(function (x) { return x !== o; }) : ales.concat([ o ]));
                }
              }, [
                el('span.es-pop__box' + (bifat ? '.is-on' : ''), Icons.el('check', 14)),
                el('span', o)
              ]);
            }));
        var gol = el('div.es-pop__empty', { hidden: true }, 'Nu s-au găsit rezultate');
        var filtreaza = function () {
          var t = cauta.trim().toLowerCase(), vizibile = 0;
          Array.prototype.forEach.call(lista.children, function (b) {
            b.hidden = !!t && b.getAttribute('data-text').indexOf(t) === -1;
            if (!b.hidden) vizibile++;
          });
          gol.hidden = vizibile > 0;
        };
        var inCautare = el('input', { type: 'text', placeholder: 'Caută', 'aria-label': 'Caută', value: cauta,
          oninput: function (e) { cauta = e.target.value; filtreaza(); },
          onkeydown: function (e) { if (e.key === 'Escape') inchide(); } });
        box.appendChild(el('div.es-pop', [
          el('div.es-pop__search', [ Icons.el('search'), inCautare ]),
          lista,
          gol,
          ales.length ? el('div.es-pop__sep') : null,
          ales.length ? el('button.es-pop__opt.es-pop__opt--center', {
            type: 'button', onclick: function () { seteaza([]); } }, 'Șterge') : null
        ]));
        filtreaza();
        inCautare.focus();
        lista.scrollTop = derulare;
      }

    }

    deseneaza();
    wrap.input = box;
    return wrap;
  }

  /* ---------- afișare read-only (dl) ---------- */
  function dlItem(k, v, opt) {
    opt = opt || {};
    return el('div.dl__item', [
      el('div.dl__k', [
        k,
        opt.obligatoriu ? el('span.req', '*') : null,
        opt.sursa === 'mc' ? el('span.src.src--mc', 'MConnect') : null,
        opt.sursa === 'man' ? el('span.src.src--man', 'Manual') : null,
        opt.readonly ? el('span.lock', { title: 'Needitabil (RB-04)' }, '🔒') : null
      ]),
      (v === '' || v === null || v === undefined)
        ? el('div.dl__v.dl__v--empty', 'necompletat')
        : el('div.dl__v', v)
    ]);
  }

  /* ---------- tabel sortabil ----------
     UI.tabel({ coloane:[{key,den,sortabil,align,render(row)}], randuri, sort:{key,dir},
                onSort(key), gol:'text', onRowClick(row), selectabile:bool,
                selectate:Set, onSelect(set) }) */
  function tabel(opt) {
    var t = el('table.tbl');
    var thead = el('thead'), trh = el('tr');

    if (opt.selectabile) {
      var allBox = el('input', {
        type: 'checkbox',
        checked: opt.randuri.length > 0 && opt.randuri.every(function (r) { return opt.selectate.has(opt.rowId(r)); }),
        onchange: function (e) {
          opt.randuri.forEach(function (r) {
            if (e.target.checked) opt.selectate.add(opt.rowId(r)); else opt.selectate.delete(opt.rowId(r));
          });
          opt.onSelect(opt.selectate);
        }
      });
      trh.appendChild(el('th', { style: 'width:34px' }, allBox));
    }

    opt.coloane.forEach(function (c) {
      var sorted = opt.sort && opt.sort.key === c.key;
      var th = el('th' + (c.sortabil ? '.sortable' : '') + (sorted ? '.is-sorted' : ''), {
        onclick: c.sortabil ? function () { opt.onSort(c.key); } : null,
        title: c.titlu || (c.sortabil ? 'Sortează după ' + c.den : null),
        style: c.width ? 'width:' + c.width : null
      }, [
        c.den,
        c.sortabil ? el('span.arrow', sorted ? (opt.sort.dir === 'asc' ? '▲' : '▼') : '↕') : null
      ]);
      trh.appendChild(th);
    });
    thead.appendChild(trh); t.appendChild(thead);

    var tbody = el('tbody');
    if (!opt.randuri.length) {
      tbody.appendChild(el('tr', el('td', { colspan: opt.coloane.length + (opt.selectabile ? 1 : 0) },
        el('div.empty', opt.gol || 'Nicio înregistrare care să corespundă filtrelor.'))));
    } else {
      opt.randuri.forEach(function (r) {
        var id = opt.rowId ? opt.rowId(r) : null;
        var selected = opt.selectabile && opt.selectate.has(id);
        var tr = el('tr' + (selected ? '.is-selected' : ''), {
          style: opt.onRowClick ? 'cursor:pointer' : null,
          onclick: opt.onRowClick ? function (e) {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.tagName === 'A') return;
            opt.onRowClick(r);
          } : null
        });
        if (opt.selectabile) {
          tr.appendChild(el('td', el('input', {
            type: 'checkbox', checked: selected,
            onchange: function (e) {
              if (e.target.checked) opt.selectate.add(id); else opt.selectate.delete(id);
              opt.onSelect(opt.selectate);
            }
          })));
        }
        opt.coloane.forEach(function (c) {
          tr.appendChild(el('td' + (c.align === 'right' ? '.num' : ''), c.render ? c.render(r) : (r[c.key] || '—')));
        });
        tbody.appendChild(tr);
      });
    }
    t.appendChild(tbody);
    return el('div.tablewrap', t);
  }

  /* sortare generică pe o listă */
  function sorteaza(list, key, dir, valoare) {
    var copie = list.slice();
    copie.sort(function (a, b) {
      var va = valoare ? valoare(a, key) : a[key];
      var vb = valoare ? valoare(b, key) : b[key];
      va = (va === null || va === undefined) ? '' : va;
      vb = (vb === null || vb === undefined) ? '' : vb;
      // gol întotdeauna la coadă, indiferent de direcție
      if (va === '' && vb !== '') return 1;
      if (vb === '' && va !== '') return -1;
      if (typeof va === 'number' && typeof vb === 'number') return dir === 'asc' ? va - vb : vb - va;
      var r = String(va).localeCompare(String(vb), 'ro', { numeric: true, sensitivity: 'base' });
      return dir === 'asc' ? r : -r;
    });
    return copie;
  }

  function pageHead(titlu, descriere, actiuni) {
    return el('div.page-head', [
      el('div', [ el('h1', titlu), descriere ? el('p', descriere) : null ]),
      actiuni ? el('div.page-actions', actiuni) : null
    ]);
  }

  function crumbs(items) {
    var kids = [];
    items.forEach(function (it, i) {
      if (i) kids.push(el('span.sep', '›'));
      kids.push(it.href ? el('a', { href: it.href }, it.text) : el('span', it.text));
    });
    return el('div.crumbs', kids);
  }

  return {
    el: el, clear: clear, append: append,
    dataRo: dataRo, dataOra: dataOra, nr: nr, varsta: varsta, varstaText: varstaText, acum: acum, AZI: AZI, dt: dt,
    statusBadge: statusBadge, toast: toast, modal: modal, confirma: confirma,
    field: field, multiField: multiField, dlItem: dlItem, tabel: tabel, sorteaza: sorteaza,
    pageHead: pageHead, crumbs: crumbs
  };
})();
