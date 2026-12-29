/* Semnătură olografă electronică — UC-CASE3-30 (US-068/069, FR-068/069).
   Pad-ul de captură (canvas + pointer events) e portat din modulul Zilieri:
   - frontend/src/app/shared/ui/components/signature-pad.component.ts
   - frontend/src/app/domains/vouchers/ui/voucher-sign-overlay.component.ts
   Aici se aplică pe formularele pașilor unui caz.

   Modelul, pe obiectul evaluării (ev.semnare):
   { versiune, finalizat, finalizatLa, finalizatDe,
     semnaturi: [{ calitate, nume, idnp, semnatura, data, facilitatDe }
                 sau, pentru manager, { cheie: 'manager', confirmare: true, calitate, nume, utilizator, data }],
     istoric:   [{ versiune, finalizatLa, finalizatDe, semnaturi, motiv, inlocuitLa, inlocuitDe }] }

   Reguli:
   - semnăturile se adaugă cât formularul nu e finalizat (AC7);
   - fiecare pas are rânduri de semnătură pentru beneficiar, managerul de caz și
     membrii EMD cu prenume și nume completate (la închiderea cazului, doar beneficiarul);
   - la evaluarea inițială, evaluarea complexă și monitorizare managerul nu desenează semnătura:
     acțiunea care încheie pasul îi înregistrează confirmarea electronică, pe numele celui care a făcut-o;
   - finalizarea cere toate semnăturile și blochează formularul (AC8);
   - o modificare după finalizare se face doar printr-o versiune nouă, cu motiv;
     versiunea anterioară rămâne în istoric cu semnăturile ei. */

var Semnatura = (function () {
  var el = UI.el;
  var CALITATI = ['Beneficiar', 'Reprezentant legal', 'Altă persoană autorizată'];
  var MANAGER = 'Manager de caz', MEMBRU_EMD = 'Membru EMD';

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
    // opt: { formular, beneficiar: { nume, idnp }, fix?: { calitate, nume }, onConfirmat }
    var emd = !!opt.fix;
    var stare = { semnatura: null, declaratie: false, calitate: emd ? opt.fix.calitate : CALITATI[0],
                  nume: emd ? opt.fix.nume : (opt.beneficiar.nume || ''),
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
      ? UI.field({ label: 'Calitatea semnatarului', obligatoriu: true, value: stare.calitate, readonly: true })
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
    var m = UI.modal({
      titlu: 'Semnătură aplicată', sub: formular,
      body: el('div', [
        el('div.dl.mb-16', [
          UI.dlItem('Semnatar', s.nume),
          UI.dlItem('Calitatea', s.calitate),
          UI.dlItem('IDNP', s.idnp),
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

  /* ---------- confirmarea electronică a managerului ----------
     Se înregistrează utilizatorul autentificat care a încheiat pasul, nu managerul atribuit cazului. */
  function confirma(ev, randuri) {
    var rand = randuri.filter(function (r) { return r.confirmare; })[0];
    if (!rand) return null;
    var s = stareSemnare(ev), rol = App.rol(), u = DB.user(rol.utilizator);
    var x = { cheie: rand.cheie, confirmare: true, calitate: u ? u.rol : rol.den, nume: u ? u.nume : rol.den,
              utilizator: rol.utilizator, data: UI.acum() };
    s.semnaturi = s.semnaturi.filter(function (y) { return cheieSemnatura(y) !== rand.cheie; });
    var i = randuri.slice(0, randuri.indexOf(rand)).filter(function (r) { return semnaturaPentru(s, r.cheie); }).length;
    s.semnaturi.splice(i, 0, x);
    return x;
  }
  function dataConfirmarii(x) { return UI.dataOra(x.data).replace(' ', ', '); }
  /* „Ana Cebotari, manager de caz ASC, 29.07.2026, 10:00” */
  function textConfirmare(x) {
    return [ x.nume, x.calitate.charAt(0).toLowerCase() + x.calitate.slice(1), dataConfirmarii(x) ].join(', ');
  }
  function campJurnal(x) { return { den: 'Confirmat electronic', nou: textConfirmare(x) }; }
  function notaConfirmare(x) {
    return x && x.confirmare ? el('span.t-sm.t-mute', 'Confirmat electronic, ' + dataConfirmarii(x)) : null;
  }

  function numeUser(id) { var u = DB.user(id); return u ? u.nume : (id || '—'); }

  function tabelSemnaturi(lista, formular, onElimina) {
    return el('div.tablewrap', el('table.tbl', [
      el('thead', el('tr', [ el('th', 'Semnatar'), el('th', 'Calitatea'), el('th', '') ])),
      el('tbody', lista.map(function (s, i) {
        return el('tr', [
          el('td', [ el('div', s.nume), s.idnp ? el('div.t-sm.t-mute', s.idnp) : null ]),
          el('td', s.calitate),
          el('td', { style: 'text-align:right;white-space:nowrap' }, notaConfirmare(s))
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
              if (x.confirmare) return el('div', { 'data-confirmare': '' }, 'Confirmat electronic: ' + textConfirmare(x));
              return el('div', [
                el('img', { src: x.semnatura, alt: 'Semnătura', style: 'width:100%;height:90px;object-fit:contain;' +
                  'border-bottom:1px solid #111827' }),
                el('div', { style: 'font-weight:600;margin-top:6px' }, x.nume),
                el('div.t-sm.t-mute', x.calitate)
              ]);
            }))
        : el('div.t-mute', 'Formularul nu a fost semnat.')
    ]);
    var m = UI.modal({ titlu: 'Previzualizare document', sub: formular + ' · versiunea ' + s.versiune,
      latime: 'lg', body: bloc,
      actiuni: [ { text: 'Închide', onclick: function () { m.close(); } } ] });
  }

  /* ---------- semnatarii unui pas ----------
     Ca la formulare: rândurile de semnătură apar singure, după datele pasului.
     - beneficiarul (sau reprezentantul legal / altă persoană autorizată);
     - managerul de caz; cu opt.managerConfirma nu semnează, ci confirmă electronic la încheierea pasului;
     - fiecare membru EMD al pasului, de îndată ce are completate prenumele și numele.
     La închiderea cazului semnează doar beneficiarul. Toate semnăturile sunt obligatorii,
     cu excepția membrilor EMD la monitorizare și revizuire (opt.emdOptional). */
  function semnatari(c, ev, opt) {
    opt = opt || {};
    var lista = [ { cheie: 'beneficiar', calitate: 'Beneficiar', nume: c.beneficiar || '' } ];
    if (opt.doarBeneficiar) return lista;
    lista.push({ cheie: 'manager', calitate: MANAGER, nume: numeUser(c.manager), confirmare: !!opt.managerConfirma });
    ((ev && ev.emd) || []).forEach(function (m) {
      if (!m || typeof m !== 'object' || !m.id) return;
      var nume = ((m.prenume || '').trim() + ' ' + (m.nume || '').trim()).trim();
      if ((m.prenume || '').trim() && (m.nume || '').trim()) {
        lista.push({ cheie: 'emd:' + m.id, calitate: MEMBRU_EMD, nume: nume, optional: !!opt.emdOptional });
      }
    });
    return lista;
  }

  /* Semnăturile vechi (din scenarii) nu au cheie: cele din partea beneficiarului țin de rândul lui. */
  function cheieSemnatura(x) {
    if (x.cheie) return x.cheie;
    return CALITATI.indexOf(x.calitate) !== -1 ? 'beneficiar' : x.calitate === MANAGER ? 'manager' : '';
  }
  function semnaturaPentru(s, cheie) {
    for (var i = 0; i < s.semnaturi.length; i++) if (cheieSemnatura(s.semnaturi[i]) === cheie) return s.semnaturi[i];
    return null;
  }
  function complet(ev, lista) {
    var s = stareSemnare(ev);
    return lista.every(function (r) { return r.optional || r.confirmare || !!semnaturaPentru(s, r.cheie); });
  }

  function stareText(ev, randuri) {
    var s = stareSemnare(ev);
    return s.finalizat ? 'Finalizat' : complet(ev, randuri) ? 'Semnat, nefinalizat'
      : s.semnaturi.length ? 'Semnat parțial' : 'Nesemnat';
  }
  function randuriAfisate(s, randuri) {
    return s.finalizat || !randuri
      ? s.semnaturi.map(function (x) { return { x: x, nume: x.nume, calitate: x.calitate }; })
      : randuri.map(function (r) { return { r: r, x: semnaturaPentru(s, r.cheie), nume: r.nume, calitate: r.calitate }; });
  }

  /* Aceleași rânduri, pentru raportul tipărit: imaginea semnăturii sau textul confirmării electronice. */
  function raport(ev, randuri) {
    var s = stareSemnare(ev);
    return { versiune: s.versiune, stare: randuri ? stareText(ev, randuri) : '', finalizatLa: s.finalizat ? s.finalizatLa : null, finalizatDe: s.finalizatDe,
      randuri: randuriAfisate(s, randuri).map(function (a) {
        var x = a.x || {};
        return { nume: x.nume || a.nume, idnp: x.idnp, calitate: x.calitate || a.calitate, imagine: x.semnatura,
                 confirmare: x.confirmare ? textConfirmare(x) : '' };
      }) };
  }

  /* ---------- secțiunea de semnare de la finalul etapei ---------- */
  function sectiune(opt) {
    // opt: { caz, ev, formular, rr, jurnal(tip, titlu, campuri), semnatari: [...],
    //        faraFinalizare (pasul se încheie prin acțiunea lui), doarCitire }
    var c = opt.caz, ev = opt.ev, formular = opt.formular, rr = opt.rr;
    var s = stareSemnare(ev);
    var randuri = opt.semnatari || semnatari(c, ev);

    /* Un membru EMD șters sau redenumit cât formularul e deschis își pierde rândul și semnătura. */
    if (!s.finalizat && !opt.doarCitire) {
      var chei = randuri.map(function (r) { return r.cheie; });
      s.semnaturi = s.semnaturi.filter(function (x) { return chei.indexOf(cheieSemnatura(x)) !== -1; });
    }
    var poateSemna = !s.finalizat && !opt.doarCitire;
    var toate = complet(ev, randuri);

    function adauga(r) {
      semneaza({ formular: formular, beneficiar: { nume: c.beneficiar, idnp: c.idnp },
        fix: r.cheie === 'beneficiar' ? null : { calitate: r.calitate, nume: r.nume },
        onConfirmat: function (x) {
          x.cheie = r.cheie;
          s.semnaturi.push(x);
          opt.jurnal('creare', 'Semnare formular', [
            { den: 'Formular', nou: formular + ' · v' + s.versiune },
            { den: 'Semnatar', nou: x.nume + ' (' + x.calitate + ')' }
          ]);
          UI.toast('Semnătură aplicată', x.nume, 'ok');
          rr();
        } });
    }

    function finalizeaza() {
      UI.confirma('Finalizează formularul',
        'După finalizare formularul și semnăturile nu mai pot fi modificate. O modificare ulterioară cere o versiune nouă.',
        function () {
          var conf = confirma(ev, randuri);
          s.finalizat = true; s.finalizatLa = UI.acum(); s.finalizatDe = App.rol().utilizator;
          opt.jurnal('modificare', 'Finalizare formular', [
            { den: 'Formular', nou: formular + ' · v' + s.versiune },
            { den: 'Semnatari', nou: s.semnaturi.filter(function (x) { return x !== conf; })
                .map(function (x) { return x.nume; }).join(', ') }
          ].concat(conf ? campJurnal(conf) : []));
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

    var stare = stareText(ev, randuri);
    var badge = el('span.badge.badge--' + { 'Finalizat': 'ok', 'Semnat, nefinalizat': 'info', 'Semnat parțial': 'warn', 'Nesemnat': 'mute' }[stare], stare);

    var body = el('div.card__body');
    if (s.finalizat) {
      body.appendChild(el('div.dl.dl--tight.mb-16', [
        UI.dlItem('Finalizat la', UI.dataOra(s.finalizatLa)),
        UI.dlItem('Finalizat de', numeUser(s.finalizatDe))
      ]));
    }

    /* Un rând pentru fiecare semnatar; după finalizare, doar semnăturile aplicate. */
    var afisate = randuriAfisate(s, randuri);
    body.appendChild(el('div.tablewrap', el('table.tbl', [
      el('thead', el('tr', [ el('th', 'Semnatar'), el('th', 'Calitatea'), el('th', '') ])),
      el('tbody', afisate.map(function (a) {
        var x = a.x;
        return el('tr', { 'data-semnatar': a.r ? a.r.cheie : cheieSemnatura(x) }, [
          el('td', [ el('div', x ? x.nume : a.nume), x && x.idnp ? el('div.t-sm.t-mute', x.idnp) : null ]),
          el('td', x ? x.calitate : a.calitate),
          el('td', { style: 'text-align:right;white-space:nowrap' },
            x ? notaConfirmare(x) : a.r.confirmare ? el('span.badge.badge--mute', 'Neconfirmat') : poateSemna ? el('button.btn.btn--sm', { type: 'button', onclick: function () { adauga(a.r); } }, 'Semnează')
              : el('span.badge.badge--mute', 'Nesemnat'))
        ]);
      }))
    ])));

    var butoane = [
      el('button.btn', { type: 'button', onclick: function () { previzualizare(c, ev, formular); } }, 'Previzualizare document')
    ];
    if (!opt.faraFinalizare && !opt.doarCitire) {
      butoane.push(el('span.spacer'));
      butoane.push(s.finalizat
        ? el('button.btn', { type: 'button', onclick: versiuneNoua }, 'Versiune nouă')
        : el('button.btn.btn--primary', { type: 'button', disabled: !toate,
            title: toate ? '' : 'Sunt necesare toate semnăturile', onclick: finalizeaza }, 'Finalizează formularul'));
    }
    body.appendChild(el('div.formactions', butoane));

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

    return el('div.card', { 'data-semnare': formular }, [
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
           semnatari: semnatari, complet: complet, raport: raport, confirma: confirma, campJurnal: campJurnal, notaConfirmare: notaConfirmare,
           tabelSemnaturi: tabelSemnaturi };
})();
