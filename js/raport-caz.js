/* Raportul tipărit al cazului (Nivel 1) și al dosarului PIS.

   Raportul e un document separat de ecran, construit din datele cazului: titluri,
   perechi etichetă/valoare și tabele, fără câmpuri sau butoane. Are două forme:
   - o etapă: toate câmpurile etapei, cu „—" la cele necompletate;
   - raportul complet: toate etapele parcurse, fără câmpurile necompletate.
   Întrebările și câmpurile condiționate ascunse pe ecran nu apar nici în raport.

   Subsolul (caz, persoană, etapă, pagină) folosește casetele de margine @page, singurele
   care numără corect paginile; Firefox și Safari nu le au și tipăresc fără subsol. */

var RaportCaz = (function () {
  var el = UI.el;
  var GOL = '—';

  /* ------------------------------------------------------------ piesele documentului */
  function text(v) { return v === null || v === undefined ? '' : String(v).trim(); }
  function gol(v) {
    if (v && v.nodeType) return false;
    if (Array.isArray(v)) return !v.some(function (x) { return !gol(x); });
    var t = text(v);
    return t === '' || t === GOL;
  }
  function data(v) { return v ? UI.dataRo(v) : ''; }
  function daNu(v) { return v ? 'Da' : 'Nu'; }
  function numeUser(id) { var u = DB.user(id); return u ? u.nume : ''; }

  function Document(complet) {
    function valoare(v) {
      if (gol(v)) return complet ? '' : GOL;
      if (v.nodeType) return v;
      if (Array.isArray(v)) return v.filter(function (x) { return !gol(x); }).map(function (x) { return el('div', x); });
      return text(v);
    }
    function plin(lista) { return lista.filter(Boolean); }

    var d = {
      complet: complet,

      /* [ [etichetă, valoare], … ] pe două coloane; lat = eticheta e o întrebare lungă */
      perechi: function (lista, lat) {
        var randuri = plin(lista).filter(function (p) { return !complet || !gol(p[1]); });
        if (!randuri.length) return null;
        return el('div.raport__perechi' + (lat ? '.raport__perechi--lat' : ''), randuri.map(function (p) {
          return el('div.raport__rand', [ el('div.raport__k', p[0]), el('div.raport__v', valoare(p[1])) ]);
        }));
      },

      text: function (v) {
        return gol(v) && complet ? null : el('div.raport__text', valoare(v));
      },

      /* randuri: [ { celule: [...], nota: [etichetă, valoare] } ]; nota ocupă tot rândul de sub celule */
      tabel: function (cap, randuri) {
        if (complet) {
          if (!randuri.length) return null;
          var pastrate = cap.map(function (_, i) { return randuri.some(function (r) { return !gol(r.celule[i]); }); });
          var alege = function (l) { return l.filter(function (_, i) { return pastrate[i]; }); };
          cap = alege(cap);
          randuri = randuri.map(function (r) { return { celule: alege(r.celule), nota: r.nota && !gol(r.nota[1]) ? r.nota : null }; });
        }
        var corp = randuri.length
          ? randuri.map(function (r) {
              return el('tbody', [
                el('tr', r.celule.map(function (x) { return el('td', valoare(x)); })),
                r.nota ? el('tr.raport__nota', el('td', { colspan: cap.length },
                  [ el('span.raport__k', r.nota[0] + ': '), valoare(r.nota[1]) ])) : null
              ]);
            })
          : el('tbody', el('tr', el('td', { colspan: cap.length }, GOL)));
        return el('table.raport__tabel', [ el('thead', el('tr', cap.map(function (x) { return el('th', x); }))), corp ]);
      },

      /* Subtitlul e el însuși o informație (riscul, măsura): rămâne și fără conținut. */
      sub: function (titlu, blocuri, nota) {
        return el('div.raport__sub', [ el('h4', [ titlu, nota ? el('span.raport__stare', nota) : null ]) ].concat(plin(blocuri)));
      },

      sectiune: function (titlu, blocuri, nota) {
        var b = plin(blocuri);
        if (!b.length) { if (complet) return null; b = [ el('div.raport__text', GOL) ]; }
        return el('section.raport__sectiune', [
          titlu ? el('h3', [ titlu, nota ? el('span.raport__stare', nota) : null ]) : null ].concat(b));
      }
    };
    return d;
  }

  /* ------------------------------------------------------------ tipărirea */
  function sirCss(s) { return '"' + String(s).replace(/[\\"]/g, '\\$&').replace(/\s+/g, ' ') + '"'; }

  /* opt: { titlu, etapa (null la raportul complet), banda: [[k,v]], subsol: [..], parti: [{ titlu, sectiuni }] } */
  function tipareste(opt) {
    var complet = !opt.etapa;
    curata();
    var parti = opt.parti.map(function (p) { return { titlu: p.titlu, sectiuni: p.sectiuni.filter(Boolean) }; })
      .filter(function (p) { return p.sectiuni.length; });

    var raport = el('div.raport', { id: 'raport-tiparit' }, [
      el('header.raport__antet', [
        el('div.raport__sus', [
          el('span.raport__den', 'eSocial · ' + opt.titlu),
          el('span', 'Generat la ' + UI.dataOra(UI.acum()))
        ]),
        complet ? null : el('h1', opt.etapa),
        el('div.raport__banda', opt.banda.filter(function (p) { return !complet || !gol(p[1]); }).map(function (p) {
          return el('div', [ el('div.raport__k', p[0]), el('div.raport__v', gol(p[1]) ? GOL : p[1]) ]);
        }))
      ])
    ].concat(parti.map(function (p) {
      return el('div.raport__parte', [ complet && p.titlu ? el('h2', p.titlu) : null ].concat(p.sectiuni));
    })));

    var stil = '; font: 8pt Onest, sans-serif; color: #444; } ';
    var casete = '@page { @bottom-left { content: ' + sirCss(opt.subsol.filter(function (x) { return !gol(x); }).join(' · ')) + stil +
      '@bottom-right { content: "Pagina " counter(page) " din " counter(pages)' + stil +
      /* casetele goale de sus țin afară antetul implicit al browserului (data și titlul filei) */
      '@top-left { content: " "; } @top-center { content: " "; } @top-right { content: " "; } }';
    document.head.appendChild(el('style', { id: 'raport-pagina' }, casete));
    document.body.appendChild(raport);
    document.body.classList.add('is-raport');
    window.addEventListener('afterprint', curata, { once: true });

    /* Dialogul se deschide după ce fontul și semnăturile sunt gata, altfel ar lipsi de pe hârtie. */
    var gata = [400, 600, 700].map(function (g) { return document.fonts.load(g + ' 12px Onest', 'aăș'); })
      .concat([].map.call(raport.querySelectorAll('img'), function (i) { return i.decode(); }))
      .map(function (p) { return p.catch(function () {}); });
    Promise.race([ Promise.all(gata), new Promise(function (r) { setTimeout(r, 1500); }) ])
      .then(function () { window.print(); });
  }

  function curata() {
    ['raport-tiparit', 'raport-pagina'].forEach(function (id) { var n = document.getElementById(id); if (n) n.remove(); });
    document.body.classList.remove('is-raport');
  }

  /* ------------------------------------------------------------ blocuri comune */
  function cartela(d, c) {
    var b = DB.beneficiar(c.idnp) || {};
    return d.sectiune('Cartela beneficiarului', [ d.perechi([
      [ 'Nume, Prenume', text(c.beneficiar).toUpperCase() ],
      [ 'IDNP/BP', b.faraIdnp ? b.tempId : c.idnp ],
      [ 'Data nașterii', data(b.dataNasterii) ],
      [ 'Sex', sex(b.sex) ],
      [ 'Cetățenie', b.cetatenie ],
      [ 'Stare civilă', b.stareCivila ],
      [ 'Statut ocupațional', DB.ocupatiiText(b.statutOcupational) ],
      [ 'Gradul de dizabilitate', b.gradDizabilitate ],
      [ 'Cauza dizabilității', b.cauzaDizabilitatii ],
      [ 'Data stabilirii gradului de dizabilitate', data(b.dizDataDeLa) ],
      [ 'Adresa', b.adresa ]
    ]) ]);
  }
  function sex(s) { return s === 'F' ? 'Feminin' : s === 'M' ? 'Masculin' : ''; }
  function numeMembru(m) {
    var p = Household.persoana(m) || {};
    return (text(p.nume) + ' ' + text(p.prenume)).trim();
  }

  function detaliiGospodarie(d, g, cuMembri) {
    var n = (g.membri || []).length;
    return d.perechi([
      [ 'Cod', g.id + ' · ' + Household.statutGospodarie(g) ],
      [ 'Adresa', g.adresa ],
      [ 'Număr de membri', String(n) ],
      cuMembri ? [ 'Membri', (g.membri || []).map(numeMembru) ] : null
    ]);
  }

  function membriGospodarie(d, g) {
    return d.sectiune('Membrii familiei în gospodărie', [
      g ? detaliiGospodarie(d, g) : null,
      d.tabel([ 'Nume, prenume', 'IDNP', 'Data nașterii', 'Sex', 'Gradul de dizabilitate', 'Statut ocupațional', 'Reședința' ],
        ((g || {}).membri || []).map(function (m) {
          var p = Household.persoana(m) || {};
          return { celule: [ numeMembru(m), m.idnp, data(p.dataNasterii), sex(p.sex), p.gradDizabilitate,
                             DB.ocupatiiText(p.statutOcupational), m.localizare ] };
        }))
    ]);
  }

  function rude(d, lista) {
    return d.sectiune('III. Rudele de gradul I ale beneficiarului', [
      d.tabel([ 'Nume, prenume', 'Rudenie față de beneficiar', 'IDNP', 'Data nașterii', 'Sex', 'Etnia', 'Gradul de dizabilitate',
                'Statut ocupațional', 'Reședința' ],
        lista.map(function (m) {
          return { celule: [ (text(m.nume) + ' ' + text(m.prenume)).trim(), m.rudenie, m.idnp, data(m.dataNasterii), sex(m.sex), m.etnie,
                             m.gradDizabilitate, DB.ocupatiiText(m.statutOcupational), m.resedinta ],
                   nota: [ 'Comentariu narativ', m.comentariu ] };
        }))
    ]);
  }

  function emd(d, titlu, ev) {
    return d.sectiune(titlu, [
      d.tabel([ 'Categoria', 'Funcția', 'Prenume', 'Nume', 'Telefon', 'Email' ],
        ((ev || {}).emd || []).filter(function (m) { return m && typeof m === 'object'; }).map(function (m) {
          return { celule: [ m.categoria, m.functia, m.prenume, m.nume, m.telefon ? '+373 ' + m.telefon : '', m.email ] };
        }))
    ]);
  }

  /* Formularele unui risc sau, cu den = null, cele care nu țin de un risc. */
  function formulare(d, c, pas, den) {
    return FormularePas.raport(c, pas, den).map(function (f) { return formular(d, f); });
  }
  function formular(d, f) {
    var parte = null;
    var blocuri = [];
    f.sectiuni.forEach(function (s) {
      var p = d.perechi(s.intrebari.map(function (q) {
        return [ q.text, q.val.map(function (v) {
          if (!v.sub) return v.text;
          return gol(v.sub) && d.complet ? v.text : v.text + ': ' + (gol(v.sub) ? GOL : v.sub.join(', '));
        }) ];
      }), true);
      if (!p) return;
      if (s.parte && s.parte !== parte) blocuri.push(el('h5.raport__partef', s.parte));
      parte = s.parte;
      blocuri.push(el('h5', s.titlu), p);
    });
    return blocuri.length || !d.complet ? d.sub('Formular: ' + f.name, blocuri) : null;
  }

  /* semnatari = null: doar semnăturile aplicate (istoricul monitorizărilor) */
  function semnaturi(d, ev, semnatari) {
    var s = Semnatura.raport(ev, semnatari);
    var randuri = s.randuri.filter(function (r) { return !d.complet || r.imagine || r.confirmare; });
    if (d.complet && !randuri.length) return null;
    return d.sectiune('Semnătura formularului', [
      s.finalizatLa ? d.perechi([ [ 'Finalizat la', UI.dataOra(s.finalizatLa) ], [ 'Finalizat de', numeUser(s.finalizatDe) ] ]) : null,
      d.tabel([ 'Semnatar', 'Calitatea', 'Semnătura' ], randuri.map(function (r) {
        return { celule: [ [ r.nume, r.idnp ], r.calitate,
          r.imagine ? el('img.raport__semn', { src: r.imagine, alt: 'Semnătura' }) : r.confirmare ? 'Confirmat electronic: ' + r.confirmare : '' ] };
      }))
    ], semnatari ? 'Versiunea ' + s.versiune + ' · ' + s.stare : null);
  }

  /* La Inițiere intervenția de criză nu e pe ecran: criza = null. */
  function subsoluri(d, c, criza) {
    return d.sectiune(null, [ d.perechi([
      criza ? [ 'Intervenție de criză', daNu(c.interventieCriza) ] : null,
      criza && c.interventieCriza ? [ 'Măsurile întreprinse', criza.masuriIntreprinse ] : null,
      [ 'Acordul de prelucrare a datelor cu caracter personal', c.faraAcordDate ? 'Nesemnat' : 'Semnat' ]
    ]) ]);
  }

  /* forma: 'pia' | 'monitorizare' (câmpurile de completat) sau null (măsura, la consultare) */
  function masuri(d, r, forma) {
    var lista = r.interventionMeasures || [];
    if (!lista.length) return [ d.perechi([ [ 'Măsuri de intervenție', '' ] ]) ];
    return lista.map(function (m) {
      var resp = m.responsabilManager === false ? m.responsabil : 'Manager de caz';
      var perechi = forma
        ? [ [ 'Tip măsură', m.type ],
            forma === 'monitorizare' ? [ 'Statut', m.statut || 'Nou' ] : null,
            [ 'Tip Management de caz', m.tipManagement || (forma === 'monitorizare' ? 'Familial' : '') ],
            [ 'Perioada nedeterminată', daNu(m.nedeterminata) ],
            [ 'Perioada de la', data(m.deLa) ],
            [ 'Perioada până la', data(m.panaLa) ],
            [ 'Comentarii', m.comentarii ],
            [ 'Responsabil de activitatea PIA', resp ] ]
        : [ [ 'Tip măsură', m.type ],
            [ 'Tip Management de caz', m.tipManagement || 'Familial' ],
            [ 'Perioada', (m.deLa ? data(m.deLa) : m.nedeterminata || m.panaLa ? GOL : '') +
              (m.nedeterminata ? ' - pe durata vieții' : m.panaLa ? ' - ' + data(m.panaLa) : '') ],
            [ 'Comentarii', m.comentarii ],
            [ 'Responsabil de activitatea PIA', resp ],
            [ 'Istoric comentarii', (m.istoricComentarii || []).map(function (h) { return UI.dataOra(h.data) + ' — ' + h.text; }) ] ];
      return d.sub(m.locationName || m.serviciu || 'Măsură', [ d.perechi(perechi) ],
        forma === 'pia' ? (m.confirmed === false ? 'Infirmat' : 'Confirmat') : forma ? null : m.statut);
    });
  }

  /* ------------------------------------------------------------ Nivel 1 */
  /* ctx: { gospodarie, rude, monitorizareNoua, istoricSemnaturi, istoricSuspendari } — starea ecranului */
  function etapaCaz(d, key, c, ctx) {
    var g = ctx.gospodarie;
    var cap = d.complet ? [] : [ cartela(d, c) ];
    var capGosp = d.complet || !g ? [] : [ d.sectiune('Gospodăria', [ detaliiGospodarie(d, g, true) ]) ];

    if (key === 'Initiation') {
      var ini = c.initiere || {}, pc = c.persoanaContact || {};
      return cap.concat(capGosp, [
        d.sectiune('Detalii inițiere', [ d.perechi([
          [ 'Data inițierii cazului', data(c.dataCreare) ],
          [ 'Ora completării', ini.ora ],
          [ 'Localitate', c.localitateASC ],
          [ 'Tip inițiere caz', ini.tip ],
          [ 'Comentarii', ini.comentarii ]
        ]) ]),
        d.sectiune('Detalii despre beneficiar', [ d.perechi([
          [ 'Persoană', text(c.beneficiar).toUpperCase() ],
          [ 'Reprezentantul beneficiarului', daNu(c.reprezentant) ],
          [ 'Sesizant anonim', daNu(c.sesizantAnonim) ]
        ]) ]),
        d.sectiune('Persoana de contact în caz de urgență', [ d.perechi([
          [ 'Nume, prenume', text(pc.nume) + ' ' + text(pc.prenume) ],
          [ 'Telefon', pc.telefon ],
          [ 'Email', pc.email ]
        ]) ]),
        subsoluri(d, c, null)
      ]);
    }

    if (key === 'InitialEvaluation') {
      var ei = c.evalInit || {}, riscuri = ei.risks || [];
      return cap.concat([
        d.sectiune(null, [ d.perechi([ [ 'Data efectuării evaluării inițiale', data(ei.data) ] ]) ]),
        membriGospodarie(d, g),
        rude(d, ctx.rude),
        d.sectiune('Riscuri de vulnerabilitate', [ d.text(riscuri) ].concat(
          riscuri.reduce(function (a, den) { return a.concat(formulare(d, c, key, den)); }, []))),
        emd(d, 'Componența EMD evaluare inițială', ei),
        d.sectiune('Comentarii', [ d.text(ei.comentarii) ]),
        d.sectiune('Opinia beneficiarului', [ d.text((ei.opinie || {}).text) ]),
        subsoluri(d, c, ei),
        semnaturi(d, ei, Semnatura.semnatari(c, ei, { managerConfirma: true }))
      ]);
    }

    if (key === 'ComplexEvaluation') {
      var ec = c.evalComplexa || {};
      return cap.concat(capGosp, [
        d.sectiune('Detaliile evaluării complexe', [ d.perechi([ [ 'Data completării', data(ec.data) ], [ 'Comentarii', ec.comentarii ] ]) ]),
        d.sectiune('Vulnerabilități', (ec.risks || []).map(function (r) {
          return d.sub(r.den, formulare(d, c, key, r.den).concat(masuri(d, r, null)), r.confirmed === false ? 'Infirmat' : 'Confirmat');
        })),
        emd(d, 'Componența EMD evaluare complexă', ec),
        subsoluri(d, c, ec),
        semnaturi(d, ec, Semnatura.semnatari(c, ec, { managerConfirma: true }))
      ]);
    }

    if (key === 'PiaPreparation') {
      var pia = c.pia || {};
      return cap.concat(capGosp, [
        d.sectiune('Detalii planului individualizat de asistență', [ d.perechi([ [ 'Data completării', data(pia.data) ] ]) ])
      ], (pia.risks || []).map(function (r) { return d.sectiune(r.den, masuri(d, r, 'pia')); }), [
        sectiuneFormulare(d, formulare(d, c, key, null)),
        subsoluri(d, c, pia),
        semnaturi(d, pia, Semnatura.semnatari(c, pia))
      ]);
    }

    if (key === 'PiaExecution') return cap.concat(monitorizare(d, c, ctx));

    var inch = c.inchidere || c._inchidereNoua || {};
    return cap.concat(capGosp, [
      d.sectiune('Detaliile finalizării', [ d.perechi([
        [ 'Data închiderii', data(inch.data) ],
        [ 'Motivul închiderii', inch.motiv ],
        [ 'Concluzii', inch.concluzii ]
      ]) ]),
      semnaturi(d, inch, Semnatura.semnatari(c, inch, { doarBeneficiar: true }))
    ]);
  }

  /* Formularele care nu țin de un risc nu au un titlu de secțiune pe ecran. */
  function sectiuneFormulare(d, lista) {
    lista = lista.filter(Boolean);
    return lista.length ? d.sectiune(null, lista) : null;
  }

  function monitorizare(d, c, ctx) {
    var mon = c.monitorizare || {}, versiuni = mon.versiuni || [];
    var nou = ctx.monitorizareNoua ? mon.nou || {} : null;
    var riscuri = (mon.risks || []).map(function (r) {
      return d.sectiune(r.den, (nou ? formulare(d, c, 'PiaExecution', r.den) : []).concat(masuri(d, r, nou ? 'monitorizare' : null)));
    });

    if (nou) return [
      d.sectiune('Detalii Monitorizare și Revizuire', [ d.perechi([
        [ 'Versiunea', String(versiuni.length) ],
        [ 'Data completării', data(nou.data) ],
        [ 'Canal de monitorizare', nou.canal ]
      ]) ]),
      membriGospodarie(d, ctx.gospodarie)
    ].concat(riscuri, [
      sectiuneFormulare(d, formulare(d, c, 'PiaExecution', null)),
      emd(d, 'Componența EMD monitorizare și revizuire', nou),
      semnaturi(d, nou, Semnatura.semnatari(c, nou, { emdOptional: true, managerConfirma: true }))
    ]);

    return [
      d.sectiune('Detalii Monitorizare și Revizuire', [
        d.tabel([ 'Versiunea', 'Data completării', 'Canal de monitorizare', 'Gospodăria' ], versiuni.map(function (v) {
          return { celule: [ String(v.versiune), data(v.data), v.canal,
            v.gospodarie ? v.gospodarie.id + ', ' + UI.nr(v.gospodarie.membri, 'membru', 'membri') : '' ] };
        }))
      ]),
      membriGospodarie(d, ctx.gospodarie)
    ].concat(riscuri, [
      subsoluri(d, c, mon)
    ], ctx.istoricSemnaturi ? versiuni.slice().reverse().map(function (v) {
      return d.sectiune('Istoric semnături: Versiunea ' + v.versiune, (v.formulare || []).map(function (f) {
        var r = FormularePas.raspunsuriCitire(f);
        return d.sub('Formular: ' + r.name, [ d.perechi(r.randuri.map(function (x) { return [ x.text, x.val ]; }), true) ]);
      }).concat(v.semnare ? semnaturi(d, v, null) : null));
    }) : []);
  }

  function suspendari(d, c, ctx) {
    var s = c.suspendare || {}, lista = ctx.istoricSuspendari ? c.istoricSuspendari || [] : [];
    return [
      c.status === 'Suspendat' ? d.sectiune('Caz suspendat', [ d.perechi([
        [ 'Suspendat', UI.dataOra(s.data) + ' · ' + numeUser(s.user) ],
        [ 'Motiv', s.motiv ],
        s.comentariu ? [ 'Comentarii', s.comentariu ] : null
      ]) ]) : null,
      lista.length ? d.sectiune('Istoric suspendări', [
        d.tabel([ 'Motiv', 'Suspendat', 'Reactivat', 'Dosare PIS' ], lista.slice().reverse().map(function (x) {
          return { celule: [ [ x.motiv, x.comentariu ], [ UI.dataOra(x.suspendatLa), numeUser(x.suspendatDe) ],
            [ UI.dataOra(x.reactivatLa), numeUser(x.reactivatDe), x.comentariuReactivare ], (x.pis || []).join(', ') ] };
        }))
      ]) : null
    ];
  }

  function caz(c, ctx) {
    var d = Document(!ctx.etapa), b = DB.beneficiar(c.idnp) || {};
    var idnp = b.faraIdnp ? b.tempId : c.idnp, persoana = text(c.beneficiar).toUpperCase();
    var curenta = DB.etapeCaz.map(function (e) { return e.key; }).indexOf(DB.etapaKey(c));
    var etape = DB.etapeCaz.filter(function (e, i) { return ctx.etapa ? e.key === ctx.etapa : i <= curenta; });
    /* În raportul complet cartela și gospodăria apar o singură dată, înaintea etapelor. */
    var comun = suspendari(d, c, ctx).concat(d.complet ? [
      cartela(d, c), ctx.gospodarie ? d.sectiune('Gospodăria', [ detaliiGospodarie(d, ctx.gospodarie, true) ]) : null ] : []);
    tipareste({
      titlu: 'Raport de caz', etapa: ctx.etapa ? etape[0].den : null,
      banda: [ [ 'Caz ID', c.id ], [ 'Persoană', persoana ], [ 'IDNP/BP/EC', idnp ], [ 'Manager de caz', numeUser(c.manager) ] ],
      subsol: [ 'Caz ID ' + c.id, persoana, ctx.etapa ? etape[0].den : 'Raport de caz' ],
      parti: [ { titlu: null, sectiuni: comun } ].concat(etape.map(function (e) {
        return { titlu: e.den, sectiuni: etapaCaz(d, e.key, c, ctx) };
      }))
    });
  }

  /* ------------------------------------------------------------ dosarul PIS */
  function etapaPis(d, key, p) {
    var r = p.referire, cerinte = p.requirements || [];

    if (key === 'Referral') {
      var pas = DB.pasReferireIndex(r.pas);
      var panou = d.complet ? null : document.querySelector('[data-pas-referire]');
      return [
        r.istoric.length ? d.sectiune('Istoric referire', [ d.perechi(r.istoric.slice().reverse().map(function (h) {
          return [ UI.dataOra(h.data), h.text ];
        })) ]) : null,
        d.sectiune('Fluxul de referire', [ d.perechi(DB.pasiReferire.map(function (x, i) {
          return [ (i + 1) + '. ' + x.den, r.finalizata || i < pas ? '✓' : i === pas ? 'Pasul curent' : '' ];
        })) ]),
        d.sectiune('Atribuire curentă', [ d.perechi([
          [ 'Șef serviciu atribuit', numeUser(r.sefServiciu) ],
          [ 'Manager de caz în serviciu atribuit', numeUser(r.managerServiciu) ],
          [ 'Statut verificare dosar', r.examinare ],
          [ 'Recomandare șef serviciu', r.recomandare ],
          [ 'Decizie', r.decizie ],
          r.finalizata && r.tipPlata ? [ 'Tipul de plată', r.tipPlata ] : null,
          r.finalizata && r.decizieComentariu ? [ 'Comentariu', r.decizieComentariu ] : null
        ]) ]),
        panou ? d.sectiune(panou.getAttribute('data-pas-referire'), [ d.perechi(campuriEcran(panou)) ]) : null
      ];
    }
    if (key === 'ServiceEvaluation') return [
      d.sectiune('Evaluare în serviciu', [ d.perechi([
        [ 'Data completării', data(p.dataCreare) ],
        [ 'Necesități', cerinte.map(function (x) { return x.den; }) ],
        [ 'Intervenție de criză', 'Nu' ]
      ]) ])
    ];
    if (key === 'PiasPreparation') return [
      d.sectiune('Detalii Elaborare PIS', cerinte.map(function (x) {
        return d.sub(x.den, (x.activitati || []).map(function (a) {
          return d.sub(a.name, [ d.perechi([
            [ 'Data de început', data(a.startDate) ], [ 'Data de sfârșit', data(a.endDate) ],
            [ 'Cantitate frecvență', a.frequencyCount ], [ 'Perioada frecvenței', a.frequencyPeriod ],
            [ 'Persoana responsabilă', a.responsiblePerson ], [ 'Funcția ocupată', a.job ]
          ]) ], a.status);
        }), x.confirmed ? 'Confirmat' : 'Infirmat');
      }))
    ];
    if (key === 'PiasExecution') return [ d.sectiune(null, [ d.text('') ]) ];
    return [
      d.sectiune('Detaliile finalizării', [ d.perechi([
        [ 'Statut', p.statutGeneral ], [ 'Motivul închiderii', 'Obiective realizate' ]
      ]) ])
    ];
  }

  /* Pasul de referire în lucru își ține valorile doar în câmpurile de pe ecran, până la „Confirmă". */
  function campuriEcran(panou) {
    return [].map.call(panou.querySelectorAll('.field'), function (f) {
      var i = f.querySelector('select, input, textarea');
      var v = i.tagName === 'SELECT' ? (i.value ? i.options[i.selectedIndex].text : '') : i.type === 'date' ? data(i.value) : i.value;
      return [ f.querySelector('label').firstChild.textContent, v ];
    });
  }

  function pis(p, etapa) {
    var d = Document(!etapa), serviciu = DB.serviciu(p.serviciu) || {}, persoana = text(p.beneficiar).toUpperCase();
    var curenta = DB.etapaPisIndex(p.etapa);
    var etape = DB.etapePis.filter(function (e, i) { return etapa ? e.key === etapa : i <= curenta; });
    tipareste({
      titlu: 'Raport dosar PIS', etapa: etapa ? etape[0].den : null,
      banda: [ [ 'Caz ID', p.id ], [ 'Persoană', persoana ], [ 'IDNP/BP/EC', DB.idnpMascat(p.idnp) ],
        [ 'Manager de caz', numeUser(p.referire.managerServiciu) ],
        [ 'Organizație', (DB.org(p.org) || {}).den ], [ 'Serviciu', serviciu.den ], [ 'Statut', p.statutGeneral ],
        serviciu.contraPlata ? [ 'Tipul de plată', p.referire.tipPlata ] : null ].filter(Boolean),
      subsol: [ 'Caz ID ' + p.id, persoana, etapa ? etape[0].den : 'Raport dosar PIS' ],
      parti: etape.map(function (e) { return { titlu: e.den, sectiuni: etapaPis(d, e.key, p) }; })
    });
  }

  return { caz: caz, pis: pis };
})();
