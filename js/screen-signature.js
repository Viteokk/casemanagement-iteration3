/* Semnătură olografă electronică — UC-CASE3-30 (US-068/069, FR-068/069).
   Pad-ul de captură (canvas + pointer events) e portat din modulul Zilieri:
   - frontend/src/app/shared/ui/components/signature-pad.component.ts
   - frontend/src/app/domains/vouchers/ui/voucher-sign-overlay.component.ts
   Aici se aplică pe formularele de Evaluare inițială și Evaluare complexă.

   Modelul, pe obiectul evaluării (ev.semnare):
   { versiune, finalizat, finalizatLa, finalizatDe,
     semnaturi: [{ calitate, nume, idnp, semnatura, data, facilitatDe }],
     istoric:   [{ versiune, finalizatLa, finalizatDe, semnaturi, motiv, inlocuitLa, inlocuitDe }] }

   Reguli:
   - semnăturile se pot adăuga și elimina cât formularul nu e finalizat (AC7);
   - finalizarea cere semnătura din partea beneficiarului și blochează formularul (AC8);
   - membrii EMD semnează opțional, din componența EMD (calitatea „Membru EMD”);
   - o modificare după finalizare se face doar printr-o versiune nouă, cu motiv;
     versiunea anterioară rămâne în istoric cu semnăturile ei. */

var Semnatura = (function () {
  var el = UI.el;
  var CALITATI = ['Beneficiar', 'Reprezentant legal', 'Altă persoană autorizată'];
  /* Membrii EMD semnează pe același pad, din componența EMD a evaluării.
     Semnătura lor e opțională: finalizarea cere doar semnătura din partea beneficiarului. */
  var MEMBRU_EMD = 'Membru EMD';

  /* ---------- pad-ul de semnătură ---------- */
  function padSemnatura(onChanged) {
    var wrap = el('div', { style: 'display:flex;flex-direction:column;gap:8px' });
    var container = el('div', { style: 'position:relative;background:#fff;border-radius:var(--r-lg);' +
      'border:1px dashed var(--line);overflow:hidden;height:220px' });
    var canvas = el('canvas', { style: 'position:absolute;inset:0;width:100%;height:100%;' +
      'touch-action:none;cursor:crosshair' });
    var placeholder = el('div', { style: 'position:absolute;inset:0;display:flex;align-items:center;' +
      'justify-content:center;pointer-events:none' },
      el('span.t-sm.t-mute', 'Semnați aici cu degetul, mouse-ul sau stylus-ul'));
    container.appendChild(canvas); container.appendChild(placeholder);

    var btnSterge = el('button.btn.btn--sm', { type: 'button' }, 'Șterge');
    var statusEl = el('span.t-sm.t-mute', 'Nesemnat');
    wrap.appendChild(container);
    wrap.appendChild(el('div', { style: 'display:flex;justify-content:space-between;align-items:center' },
      [ btnSterge, statusEl ]));

    var ctx, drawing = false, lastX = 0, lastY = 0, empty = true, cw = 0, ch = 0;

    function resize() {
      var dpr = window.devicePixelRatio || 1;
      var w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      var tmp = null;
      if (!empty && canvas.width > 0) {
        tmp = document.createElement('canvas'); tmp.width = canvas.width; tmp.height = canvas.height;
        tmp.getContext('2d').drawImage(canvas, 0, 0);
      }
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      cw = w; ch = h;
      ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = '#111827'; ctx.fillStyle = '#111827';
      if (tmp) ctx.drawImage(tmp, 0, 0, w, h);
    }

    function punct(e) {
      var r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function setEmpty(v) {
      empty = v; placeholder.hidden = !v;
      statusEl.textContent = v ? 'Nesemnat' : 'Semnat';
      statusEl.style.color = v ? '' : 'var(--ok-fg)';
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (!ctx) resize();
      if (!ctx) return;
      e.preventDefault(); canvas.setPointerCapture(e.pointerId);
      var p = punct(e); drawing = true; lastX = p.x; lastY = p.y;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2); ctx.fill();
      if (empty) setEmpty(false);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!drawing || !ctx) return; e.preventDefault();
      var p = punct(e);
      ctx.beginPath(); ctx.moveTo(lastX, lastY); ctx.lineTo(p.x, p.y); ctx.stroke();
      lastX = p.x; lastY = p.y;
    });
    function sfarsit(e) {
      if (!drawing) return; drawing = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
      onChanged(empty ? null : canvas.toDataURL('image/png'));
    }
    canvas.addEventListener('pointerup', sfarsit);
    canvas.addEventListener('pointerleave', sfarsit);
    canvas.addEventListener('pointercancel', sfarsit);
    btnSterge.addEventListener('click', function () {
      if (ctx) ctx.clearRect(0, 0, cw, ch);
      setEmpty(true); onChanged(null);
    });

    window.addEventListener('resize', resize);
    /* init se cheamă sincron după inserarea în DOM, ca în original (ngAfterViewInit). */
    return { el: wrap, init: resize };
  }

  /* ---------- fereastra de semnare ---------- */
  function semneaza(opt) {
    // opt: { formular, beneficiar: { nume, idnp }, membruEmd?: nume, onConfirmat }
    var emd = !!opt.membruEmd;
    var stare = { semnatura: null, declaratie: false, calitate: emd ? MEMBRU_EMD : CALITATI[0],
                  nume: emd ? opt.membruEmd : (opt.beneficiar.nume || ''),
                  idnp: emd ? '' : (opt.beneficiar.idnp || '') };
    var m;

    function poateConfirma() {
      return !!(stare.semnatura && stare.declaratie && stare.nume.trim());
    }
    function actiuni() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Confirmă semnătura', tip: 'primary', disabled: !poateConfirma(), onclick: function () {
          if (!poateConfirma()) return;
          opt.onConfirmat({ calitate: stare.calitate, nume: stare.nume.trim(), idnp: stare.idnp.trim(),
                            semnatura: stare.semnatura, data: UI.acum(), facilitatDe: App.rol().utilizator });
          m.close();
        } }
      ]);
    }

    var campNume = UI.field({ label: 'Numele și prenumele', obligatoriu: true, value: stare.nume,
      readonly: true, oninput: function (e) { stare.nume = e.target.value; actiuni(); } });
    var campIdnp = UI.field({ label: 'IDNP', value: stare.idnp, readonly: true, maxlength: 13,
      oninput: function (e) { stare.idnp = e.target.value; } });

    /* Beneficiarul vine din cartelă; pentru ceilalți semnatari datele se introduc. */
    var campCalitate = emd
      ? UI.field({ label: 'Calitatea semnatarului', obligatoriu: true, value: MEMBRU_EMD, readonly: true })
      : UI.field({ label: 'Calitatea semnatarului', obligatoriu: true, tip: 'select',
      optiuni: CALITATI, value: stare.calitate, onchange: function (e) {
        stare.calitate = e.target.value || CALITATI[0];
        var eBenef = stare.calitate === 'Beneficiar';
        stare.nume = eBenef ? (opt.beneficiar.nume || '') : '';
        stare.idnp = eBenef ? (opt.beneficiar.idnp || '') : '';
        campNume.input.value = stare.nume; campNume.input.disabled = eBenef;
        campIdnp.input.value = stare.idnp; campIdnp.input.disabled = eBenef;
        var lock = campNume.querySelector('.lock'); if (lock) lock.hidden = !eBenef;
        lock = campIdnp.querySelector('.lock'); if (lock) lock.hidden = !eBenef;
        actiuni();
      } });

    var chk = el('input', { type: 'checkbox' });
    var pad = padSemnatura(function (dataUrl) {
      stare.semnatura = dataUrl;
      if (!dataUrl) { stare.declaratie = false; chk.checked = false; }
      actiuni();
    });
    chk.addEventListener('change', function (e) { stare.declaratie = e.target.checked; actiuni(); });

    var body = el('div', { style: 'display:flex;flex-direction:column;gap:14px' }, [
      el('div.formgrid', emd ? [ campCalitate, campNume ] : [ campCalitate, campNume, campIdnp ]),
      pad.el,
      el('label.check', [
        chk,
        el('span', [
          'Confirm că semnătura a fost aplicată de persoana indicată, în prezența mea.',
          el('small', 'După finalizarea formularului semnătura nu mai poate fi modificată.')
        ])
      ])
    ]);

    m = UI.modal({ titlu: 'Semnează formularul', sub: opt.formular + ' · ' + (opt.beneficiar.nume || ''),
                   body: body, latime: 'lg' });
    pad.init();
    actiuni();
  }

  /* ---------- vizualizarea unei semnături aplicate ---------- */
  function vezi(s, formular) {
    var u = DB.user(s.facilitatDe);
    var m = UI.modal({
      titlu: 'Semnătură aplicată', sub: formular,
      body: el('div', [
        el('div.dl.mb-16', [
          UI.dlItem('Semnatar', s.nume),
          UI.dlItem('Calitatea', s.calitate),
          UI.dlItem('IDNP', s.idnp),
          UI.dlItem('Data și ora', UI.dataOra(s.data)),
          UI.dlItem('Facilitat de', u ? u.nume : s.facilitatDe)
        ]),
        el('div', { style: 'border:1px solid var(--line);border-radius:var(--r-lg);background:#fff;padding:8px' },
          el('img', { src: s.semnatura, alt: 'Semnătura', style: 'width:100%;display:block' }))
      ]),
      actiuni: [ { text: 'Închide', onclick: function () { m.close(); } } ]
    });
  }

  /* ---------- starea semnării pe o evaluare ---------- */
  function stareSemnare(ev) {
    return ev.semnare || (ev.semnare = { versiune: 1, finalizat: false, semnaturi: [], istoric: [] });
  }
  function blocat(ev) { return !!(ev && ev.semnare && ev.semnare.finalizat); }
  function eEmd(x) { return x.calitate === MEMBRU_EMD; }
  function areSemnaturaBeneficiar(s) { return s.semnaturi.some(function (x) { return !eEmd(x); }); }

  /* Semnătura unui membru EMD pe versiunea curentă a formularului. */
  function semnaturaMembru(ev, nume) {
    var s = ev && ev.semnare;
    if (!s) return null;
    for (var i = 0; i < s.semnaturi.length; i++) if (eEmd(s.semnaturi[i]) && s.semnaturi[i].nume === nume) return s.semnaturi[i];
    return null;
  }

  /* Rândul unui membru din „Componența EMD ...": semnat (Vezi) sau butonul Semnează. */
  function membruEmd(opt) {
    // opt: { caz, ev, formular, nume, rr, jurnal }
    var s = stareSemnare(opt.ev);
    var x = semnaturaMembru(opt.ev, opt.nume);
    if (x) {
      return el('div.hstack', [
        el('span.badge.badge--ok', 'Semnat'),
        el('span.t-sm.t-mute', UI.dataOra(x.data)),
        el('button.btn.btn--sm', { type: 'button', onclick: function () { vezi(x, opt.formular); } }, 'Vezi')
      ]);
    }
    return el('button.btn.btn--sm', { type: 'button', disabled: s.finalizat, onclick: function () {
      semneaza({ formular: opt.formular, beneficiar: { nume: opt.caz.beneficiar, idnp: opt.caz.idnp },
        membruEmd: opt.nume,
        onConfirmat: function (y) {
          s.semnaturi.push(y);
          opt.jurnal('creare', 'Semnare formular', [
            { den: 'Formular', nou: opt.formular + ' · v' + s.versiune },
            { den: 'Semnatar', nou: y.nume + ' (' + y.calitate + ')' }
          ]);
          UI.toast('Semnătură aplicată', y.nume, 'ok');
          opt.rr();
        } });
    } }, 'Semnează');
  }

  function numeUser(id) { var u = DB.user(id); return u ? u.nume : (id || '—'); }

  function tabelSemnaturi(lista, formular, onElimina) {
    return el('div.tablewrap', el('table.tbl', [
      el('thead', el('tr', [ el('th', 'Semnatar'), el('th', 'Calitatea'), el('th', 'Data și ora'),
                             el('th', 'Facilitat de'), el('th', '') ])),
      el('tbody', lista.map(function (s, i) {
        return el('tr', [
          el('td', [ el('div', s.nume), s.idnp ? el('div.t-sm.t-mute', s.idnp) : null ]),
          el('td', s.calitate),
          el('td', UI.dataOra(s.data)),
          el('td', numeUser(s.facilitatDe)),
          el('td', { style: 'text-align:right;white-space:nowrap' }, [
            el('button.btn.btn--sm', { type: 'button', onclick: function () { vezi(s, formular); } }, 'Vezi'),
            onElimina ? el('button.btn.btn--sm', { type: 'button', style: 'margin-left:6px',
              onclick: function () { onElimina(i); } }, 'Elimină') : null
          ])
        ]);
      }))
    ]));
  }

  /* ---------- previzualizarea documentului generat (AC5) ---------- */
  function previzualizare(c, ev, formular) {
    var s = stareSemnare(ev);
    var bloc = el('div', { style: 'background:#fff;border:1px solid var(--line);border-radius:var(--r);' +
      'padding:32px 36px;color:#111827;font-size:13px;line-height:1.55' }, [
      el('div', { style: 'display:flex;justify-content:space-between;gap:16px;margin-bottom:18px' }, [
        el('div', [
          el('div', { style: 'font-size:16px;font-weight:700' }, 'Formular de ' + formular.toLowerCase()),
          el('div.t-mute', 'Caz ID ' + c.id + ' · versiunea ' + s.versiune)
        ]),
        s.finalizat ? null : el('span.badge.badge--warn', 'Nefinalizat')
      ]),
      el('div.dl.dl--tight', { style: 'margin-bottom:18px' }, [
        UI.dlItem('Beneficiar', c.beneficiar),
        UI.dlItem('IDNP', c.idnp),
        UI.dlItem(formular === 'Evaluare inițială' ? 'Data efectuării evaluării inițiale' : 'Data completării',
          ev.data ? UI.dataRo(ev.data) : ''),
        UI.dlItem('Manager de caz', numeUser(c.manager))
      ]),
      el('div.t-mute', { style: 'border-top:1px solid var(--line-2);border-bottom:1px solid var(--line-2);' +
        'padding:14px 0;margin-bottom:18px' }, 'Conținutul formularului, secțiune cu secțiune.'),
      el('div', { style: 'font-weight:700;margin-bottom:10px' }, 'Semnături'),
      s.semnaturi.length
        ? el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px' },
            s.semnaturi.map(function (x) {
              return el('div', [
                el('img', { src: x.semnatura, alt: 'Semnătura', style: 'width:100%;height:90px;object-fit:contain;' +
                  'border-bottom:1px solid #111827' }),
                el('div', { style: 'font-weight:600;margin-top:6px' }, x.nume),
                el('div.t-sm.t-mute', x.calitate + ' · ' + UI.dataOra(x.data)),
                el('div.t-sm.t-mute', 'Facilitat de ' + numeUser(x.facilitatDe))
              ]);
            }))
        : el('div.t-mute', 'Formularul nu a fost semnat.')
    ]);
    var m = UI.modal({ titlu: 'Previzualizare document', sub: formular + ' · versiunea ' + s.versiune,
      latime: 'lg', body: bloc,
      actiuni: [ { text: 'Închide', onclick: function () { m.close(); } } ] });
  }

  /* ---------- secțiunea de semnare de la finalul etapei ---------- */
  function sectiune(opt) {
    // opt: { caz, ev, formular, rr, jurnal(tip, titlu, campuri) }
    var c = opt.caz, ev = opt.ev, formular = opt.formular, rr = opt.rr;
    var s = stareSemnare(ev);

    function adauga() {
      semneaza({ formular: formular, beneficiar: { nume: c.beneficiar, idnp: c.idnp },
        onConfirmat: function (x) {
          s.semnaturi.push(x);
          opt.jurnal('creare', 'Semnare formular', [
            { den: 'Formular', nou: formular + ' · v' + s.versiune },
            { den: 'Semnatar', nou: x.nume + ' (' + x.calitate + ')' }
          ]);
          UI.toast('Semnătură aplicată', x.nume, 'ok');
          rr();
        } });
    }

    function elimina(i) {
      var x = s.semnaturi[i];
      UI.confirma('Elimină semnătura', 'Semnătura persoanei ' + x.nume + ' va fi eliminată din formular.',
        function () {
          s.semnaturi.splice(i, 1);
          opt.jurnal('modificare', 'Eliminare semnătură', [
            { den: 'Formular', nou: formular + ' · v' + s.versiune },
            { den: 'Semnatar', vechi: x.nume + ' (' + x.calitate + ')', nou: 'eliminat' }
          ]);
          rr();
        }, 'Elimină', 'danger');
    }

    function finalizeaza() {
      UI.confirma('Finalizează formularul',
        'După finalizare formularul și semnăturile nu mai pot fi modificate. O modificare ulterioară cere o versiune nouă.',
        function () {
          s.finalizat = true; s.finalizatLa = UI.acum(); s.finalizatDe = App.rol().utilizator;
          opt.jurnal('modificare', 'Finalizare formular', [
            { den: 'Formular', nou: formular + ' · v' + s.versiune },
            { den: 'Semnatari', nou: s.semnaturi.map(function (x) { return x.nume; }).join(', ') }
          ]);
          UI.toast('Formular finalizat', formular + ' · versiunea ' + s.versiune, 'ok');
          rr();
        }, 'Finalizează');
    }

    function versiuneNoua() {
      var motiv = '';
      var camp = UI.field({ label: 'Motivul', obligatoriu: true, tip: 'textarea', rows: 3, wide: true,
        oninput: function (e) { motiv = e.target.value; setA(); } });
      var m = UI.modal({ titlu: 'Versiune nouă', sub: formular,
        body: el('div', [
          el('p.mt-0', 'Versiunea ' + s.versiune + ' rămâne în istoric cu semnăturile ei. ' +
            'Versiunea ' + (s.versiune + 1) + ' se deschide pentru editare și trebuie semnată din nou.'),
          camp
        ]) });
      function setA() {
        m.setActiuni([
          { text: 'Anulează', onclick: function () { m.close(); } },
          { text: 'Creează versiunea ' + (s.versiune + 1), tip: 'primary', disabled: !motiv.trim(),
            onclick: function () {
              if (!motiv.trim()) return;
              s.istoric.push({ versiune: s.versiune, finalizatLa: s.finalizatLa, finalizatDe: s.finalizatDe,
                semnaturi: s.semnaturi, motiv: motiv.trim(), inlocuitLa: UI.acum(),
                inlocuitDe: App.rol().utilizator });
              opt.jurnal('creare', 'Versiune nouă a formularului', [
                { den: 'Formular', vechi: formular + ' · v' + s.versiune, nou: formular + ' · v' + (s.versiune + 1) },
                { den: 'Motiv', nou: motiv.trim() }
              ]);
              s.versiune += 1; s.finalizat = false; s.finalizatLa = null; s.finalizatDe = null; s.semnaturi = [];
              m.close(); rr();
            } }
        ]);
      }
      setA();
    }

    var badge = s.finalizat ? el('span.badge.badge--ok', 'Finalizat')
      : s.semnaturi.length ? el('span.badge.badge--info', 'Semnat, nefinalizat')
      : el('span.badge.badge--mute', 'Nesemnat');

    var body = el('div.card__body');
    if (s.finalizat) {
      body.appendChild(el('div.dl.dl--tight.mb-16', [
        UI.dlItem('Finalizat la', UI.dataOra(s.finalizatLa)),
        UI.dlItem('Finalizat de', numeUser(s.finalizatDe))
      ]));
    }
    body.appendChild(s.semnaturi.length
      ? tabelSemnaturi(s.semnaturi, formular, s.finalizat ? null : elimina)
      : el('div.t-mute', 'Formularul nu a fost semnat.'));

    body.appendChild(el('div.formactions', s.finalizat ? [
      el('button.btn', { type: 'button', onclick: function () { previzualizare(c, ev, formular); } }, 'Previzualizare document'),
      el('span.spacer'),
      el('button.btn', { type: 'button', onclick: versiuneNoua }, 'Versiune nouă')
    ] : [
      el('button.btn', { type: 'button', onclick: adauga }, 'Semnează formularul'),
      el('button.btn', { type: 'button', onclick: function () { previzualizare(c, ev, formular); } }, 'Previzualizare document'),
      el('span.spacer'),
      el('button.btn.btn--primary', { type: 'button', disabled: !areSemnaturaBeneficiar(s),
        title: areSemnaturaBeneficiar(s) ? '' : 'Este necesară semnătura beneficiarului', onclick: finalizeaza },
        'Finalizează formularul')
    ]));

    if (s.istoric.length) {
      body.appendChild(el('div.mt-16', [
        el('label.toggle.toggle--left', [
          el('span', 'Istoric versiuni'),
          el('input', { type: 'checkbox', checked: !!ev._istoricSemnare,
            onchange: function (e) { ev._istoricSemnare = e.target.checked; rr(); } })
        ])
      ]));
      if (ev._istoricSemnare) {
        body.appendChild(el('div.mt-12', s.istoric.slice().reverse().map(function (v) {
          return el('div.semn-versiune', [
            el('div.hstack', [
              el('b', 'Versiunea ' + v.versiune),
              el('span.badge.badge--mute', 'Înlocuită'),
              el('span.t-sm.t-mute', 'finalizată ' + UI.dataOra(v.finalizatLa) + ' de ' + numeUser(v.finalizatDe))
            ]),
            el('div.t-sm.mt-8', [ el('span.t-mute', 'Motivul versiunii noi: '), v.motiv ]),
            el('div.t-sm.t-mute', 'Înlocuită ' + UI.dataOra(v.inlocuitLa) + ' de ' + numeUser(v.inlocuitDe)),
            el('div.mt-8', tabelSemnaturi(v.semnaturi, formular + ' · versiunea ' + v.versiune, null))
          ]);
        })));
      }
    }

    return el('div.card', [
      el('div.card__head', [
        el('div', [ el('h2', 'Semnătura formularului'), el('div.sub', 'Versiunea ' + s.versiune) ]),
        badge
      ]),
      body
    ]);
  }

  /* Banda de sus a unui formular finalizat. */
  function bandaBlocat(ev) {
    var s = ev.semnare;
    return el('div.alert.alert--info.mb-12', [
      el('div', [ el('b', 'Versiunea ' + s.versiune + ' finalizată'),
        ' la ' + UI.dataOra(s.finalizatLa) + '. Formularul nu mai poate fi modificat.' ])
    ]);
  }

  return { semneaza: semneaza, vezi: vezi, sectiune: sectiune, blocat: blocat, bandaBlocat: bandaBlocat,
           membruEmd: membruEmd };
})();
