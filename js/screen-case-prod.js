/* Detaliul cazului — cele șase etape, documentele, sesizările, meniul Acțiuni și
   panoul de activitate. Replica funcționalului din eSocial, după capturi. */

var ScreenCaseProd = (function () {
  var el = UI.el;

  /* Nomenclatoarele și helperii stau în ScreenCasesProd — e același modul,
     doar spart în două fișiere: lista și detaliul. */
  var NOM = ScreenCasesProd.NOM;
  var culoareEtapa = ScreenCasesProd.culoareEtapa;

  var st = { tab: null, activitate: false, meniuActiuni: false, monitorizareNoua: false,
             aratEtnieForm: false };


  /* ---------------------------------------------------------------- detaliu */
  function render(root, params) {
    ScreenCasesProd.pregateste();
    var c = DB.caz(params.id);
    UI.clear(root);
    if (!c) { root.appendChild(el('div.alert.alert--err', 'Cazul ' + params.id + ' nu există.')); return; }
    var rr = function () { render(root, params); };

    var etapaCurenta = DB.etapaKey(c);
    if (!st.tab) st.tab = etapaCurenta;

    root.appendChild(titluRaport('Raport de caz', DB.etapeCaz, st.printTot ? null : st.tab));
    root.appendChild(antet(c, rr));

    var corp = el('div.caselayout' + (st.activitate ? '.caselayout--cu-activitate' : ''));
    var stanga = el('div.caselayout__main');

    stanga.appendChild(taburi(c, etapaCurenta, rr));
    if (c.status === 'Suspendat') stanga.appendChild(bandaSuspendare(c));
    if ((c.istoricSuspendari || []).length) stanga.appendChild(istoricSuspendari(c, rr));

    /* Pe un caz suspendat etapele se pot doar consulta. */
    var continut = el('fieldset.formlock', { disabled: c.status === 'Suspendat' });
    /* Raportul complet: toate etapele parcurse, una după alta, doar la tipărire. */
    if (st.printTot) {
      var idxEtapa = DB.etapeCaz.map(function (f) { return f.key; }).indexOf(etapaCurenta);
      DB.etapeCaz.slice(0, idxEtapa + 1).forEach(function (f) {
        continut.appendChild(el('div.printetapa', f.den));
        continut.appendChild(faza(f.key, c, rr));
      });
    } else {
      continut.appendChild(faza(st.tab, c, rr));
    }
    stanga.appendChild(continut);

    corp.appendChild(stanga);
    if (st.activitate) corp.appendChild(panouActivitate(c));
    root.appendChild(corp);

  }

  function faza(key, c, rr) {
    if (key === 'Initiation')        return fazaInitiere(c);
    if (key === 'InitialEvaluation') return fazaEvalInitiala(c, rr);
    if (key === 'ComplexEvaluation') return fazaEvalComplexa(c, rr);
    if (key === 'PiaPreparation')    return fazaPia(c, rr);
    if (key === 'PiaExecution')      return fazaMonitorizare(c, rr);
    return fazaInchidere(c, rr);
  }

  /* Antetul raportului tipărit: apare doar pe hârtie, cu etapa deschisă în tab. */
  function titluRaport(den, etape, key) {
    var etapa = etape.filter(function (e) { return e.key === key; })[0];
    return el('div.cmp-doar-print.printtitlu', [
      el('div.printtitlu__den', den),
      etapa ? el('div.printtitlu__etapa', etapa.den) : null
    ]);
  }

  function antet(c, rr) {
    var u = DB.user(c.manager);

    return el('div.caseheader', [
      el('div.caseheader__top', [
        /* case-summary: „Caz ID" text-lg bold, etapa ca badge plin (typeBadge default) */
        el('div.hstack', [
          el('h1', 'Caz ID ' + c.id),
          el('span.es-sbadge.es-sbadge--' + (ScreenCasesProd.BULINA_ETAPA[DB.etapaKey(c)] || 'default'), DB.etapaDen(c)),
          c.status === 'Suspendat' ? el('span.es-sbadge.es-sbadge--warning', 'Suspendat') : null
        ]),
        el('div.caseheader__act', [
          el('a.btn.btn--soft', { href: '#/caz-documente/' + c.id }, [ Icons.el('files'), 'Documente' ]),
          el('a.btn.btn--soft', { href: '#/caz-sesizari/' + c.id }, [ Icons.el('messageSquareWarning'), 'Sesizări' ]),
          /* Gospodăria nu mai e pagină separată: componența ei se completează
             în pasul de Evaluare inițială, sub componența familiei. */
          el('div.acmenu', [
            el('button.btn.btn--soft', { onclick: function () { st.meniuActiuni = !st.meniuActiuni; rr(); } }, 'Acțiuni'),
            st.meniuActiuni ? el('div.acmenu__list', actiuniDisponibile(c).map(function (a) {
              return el('button.acmenu__item', { onclick: function () {
                st.meniuActiuni = false; actiune(a.key, c, rr);
              } }, [ el('span.acmenu__ico', a.ico), a.den ]);
            })) : null
          ])
        ])
      ]),
      el('div.caseheader__meta', [
        el('span', [ el('span.t-mute', 'Creat'), el('b', UI.dataRo(c.dataCreare)) ]),
        el('span', [ el('span.t-mute', 'Manager de Caz'), el('b', u ? u.nume : '—') ]),
        el('span', [ el('span.t-mute', 'Persoană'), el('b', String(c.beneficiar || '—').toUpperCase()) ]),
        el('label.toggle.caseheader__toggle', [
          el('span', 'Activitate'),
          el('input', { type: 'checkbox', checked: st.activitate,
            onchange: function (e) { st.activitate = e.target.checked; rr(); } })
        ])
      ])
    ]);
  }

  function taburi(c, etapaCurenta, rr) {
    var ordine = DB.etapeCaz.map(function (f) { return f.key; });
    var idxCurent = ordine.indexOf(etapaCurenta);

    return el('div.tabs', DB.etapeCaz.map(function (f, i) {
      var blocat = i > idxCurent;
      return el('button.tab' + (st.tab === f.key ? '.is-active' : '') + (blocat ? '.is-disabled' : ''),
        { disabled: blocat, title: blocat ? 'Etapă neatinsă încă' : '',
          onclick: function () {
            if (st.monitorizareNoua) restaureazaGospodaria(c);
            st.tab = f.key; st.monitorizareNoua = false; st.erGosp = false; rr(); } }, f.den);
    }));
  }

  /* ------------------------------------------------- blocul de beneficiar */
  function gospodariaCazului(c) {
    var g = c.gospodarie ? DB.gospodarie(c.gospodarie) : null;
    if (!g && c.idnp) g = Household.gospodariaLui(c.idnp);
    return g;
  }

  /* Gospodăria e obligatorie: la evaluarea inițială și, pentru cazurile vechi
     fără gospodărie, la monitorizare. Completată = cazul are o gospodărie
     confirmată, cu cel puțin un membru. */
  function gospodarieCompletata(c) {
    var g = c.gospodarie ? DB.gospodarie(c.gospodarie) : null;
    return !!(g && (g.membri || []).length);
  }

  function cereGospodaria(c, rr) {
    if (gospodarieCompletata(c)) { st.erGosp = false; return true; }
    st.erGosp = true;
    UI.toast('Gospodăria este obligatorie', null, 'warn');
    rr();
    requestAnimationFrame(function () {
      var sec = document.querySelector('.gospsec');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return false;
  }

  function badgeGospodarie(g) {
    var statut = Household.statutGospodarie(g);
    return el('span.badge.badge--' + (statut === 'Activă' ? 'green' : 'mute'), g.id + ' · ' + statut);
  }

  function numeMembru(m) {
    var p = Household.persoana(m) || {};
    return ((p.nume || '') + ' ' + (p.prenume || '')).trim() || '—';
  }

  /* Vederea din toate etapele: cartela beneficiarului și gospodăria lui, câte o
     jumătate, doar pentru vizualizare. */
  function detaliiBeneficiar(c, deschisImplicit, opt) {
    opt = opt || {};
    var b = DB.beneficiar(c.idnp) || {};
    var g = gospodariaCazului(c);
    var d = el('details.beneficiarbox');
    d.open = !!deschisImplicit;
    d.appendChild(el('summary', 'Detalii despre beneficiar'));
    d.appendChild(el('div.beneficiarbox__body', el('div.benesplit' + (g ? '' : '.benesplit--singur'), [
      el('div.benegrid', [
        el('div.benegrid__h', 'Cartela beneficiarului'),
        perechi('Nume, Prenume', String(c.beneficiar || '—').toUpperCase()),
        perechi('IDNP/BP', b.faraIdnp ? b.tempId : UI.dt(c.idnp)),
        perechi('Data nașterii', b.dataNasterii ? UI.dataRo(b.dataNasterii) : ''),
        perechi('Sex', b.sex === 'F' ? 'Feminin' : b.sex === 'M' ? 'Masculin' : ''),
        perechi('Cetățenie', b.cetatenie),
        perechi('Stare civilă', b.stareCivila),
        perechi('Statut ocupațional', DB.ocupatiiText(b.statutOcupational)),
        perechi('Gradul de dizabilitate', b.gradDizabilitate),
        perechi('Cauza dizabilității', b.cauzaDizabilitatii),
        perechi('Data stabilirii gradului de dizabilitate', b.dizDataDeLa ? UI.dataRo(b.dizDataDeLa) : ''),
        perechi('Adresa', b.adresa)
      ]),
      g ? rezumatGospodarie(c, g) : null
    ])));
    return d;
  }

  /* Gospodăria cazului, pe scurt: codul, adresa și membrii. Doar vizualizare:
     acțiunile stau în secțiunea „Membrii gospodăriei" (evaluare inițială,
     monitorizare). Fără gospodărie, blocul nu se afișează. */
  function rezumatGospodarie(c, g) {
    var antet = el('div.benegrid__h', el('span', 'Gospodăria'));
    var membri = (g.membri || []).map(function (m) {
      return el('li', numeMembru(m));
    });
    return el('div.benegrid', [ antet,
      el('div.benegrid__item', [ el('span.benegrid__k', 'Cod'), badgeGospodarie(g) ]),
      perechi('Adresa', g.adresa),
      perechi('Număr de membri', String((g.membri || []).length)),
      el('div.benegrid__item', [ el('span.benegrid__k', 'Membri'),
        el('ul.benegrid__v.benelist', membri) ])
    ]);
  }

  function perechi(k, v) {
    return el('div.benegrid__item', [ el('span.benegrid__k', k), el('span.benegrid__v', UI.dt(v)) ]);
  }

  /* --------------------------------------------------------- 1. inițiere */
  function fazaInitiere(c) {
    var ini = c.initiere || {};
    return el('div', [
      detaliiBeneficiar(c, false),
      el('div.card', [
        el('div.card__head', el('h2', 'Detalii inițiere')),
        el('div.card__body', el('div.dl', [
          UI.dlItem('Data inițierii cazului', UI.dataRo(c.dataCreare)),
          UI.dlItem('Ora completării', UI.dt(ini.ora)),
          UI.dlItem('Localitate', UI.dt(c.localitateASC)),
          UI.dlItem('Tip inițiere caz', UI.dt(ini.tip)),
          UI.dlItem('Comentarii', UI.dt(ini.comentarii))
        ]))
      ]),
      el('div.card', [
        el('div.card__head', el('h2', 'Detalii despre beneficiar')),
        el('div.card__body', [
          el('div.dl', [
            UI.dlItem('Persoană', String(c.beneficiar || '—').toUpperCase()),
            UI.dlItem('Reprezentantul beneficiarului', c.reprezentant ? 'da' : 'nu'),
            UI.dlItem('Sesizant anonim', c.sesizantAnonim ? 'da' : 'nu')
          ]),
          el('h3.mt-16', 'Persoana de contact în caz de urgență'),
          el('div.dl', [
            UI.dlItem('Nume, prenume', UI.dt(((c.persoanaContact || {}).nume || '') + ' ' + ((c.persoanaContact || {}).prenume || ''))),
            UI.dlItem('Telefon', UI.dt((c.persoanaContact || {}).telefon)),
            UI.dlItem('Email', UI.dt((c.persoanaContact || {}).email))
          ])
        ])
      ]),
      subsolAcord(c)
    ]);
  }

  /* ------------------------------------------------ 2. evaluare inițială */
  function fazaEvalInitiala(c, rr) {
    var ev = c.evalInit || (c.evalInit = { risks: [] });
    if (!ev.risks) ev.risks = [];

    if (!ev.emd) ev.emd = [];

    var box = el('div', [ detaliiBeneficiar(c, false) ]);
    var blocat = Semnatura.blocat(ev);
    if (blocat) box.appendChild(Semnatura.bandaBlocat(ev));

    /* Tot conținutul formularului stă într-un fieldset: după finalizare
       (semnat și blocat) nu mai poate fi modificat, doar printr-o versiune nouă. */
    var form = el('fieldset.formlock', { disabled: blocat });

    /* Ordinea și cardurile sunt cele din Figma („Evaluare inițială — pasul
       complet”): Data efectuării evaluării inițiale, Membrii familiei în
       gospodărie, III. Rudele de gradul I, Riscuri de vulnerabilitate, Componența EMD, Comentarii,
       Opinia beneficiarului. Data e doar cea a pasului: formularele
       condiționate (ex. anexa nr. 4) nu au întrebări de tip dată. */
    form.appendChild(el('div.card', el('div.card__body',
      el('div.evdet__camp', UI.field({ label: 'Data efectuării evaluării inițiale', obligatoriu: true, tip: 'date',
        value: ev.data || '', onchange: function (e) { ev.data = e.target.value; } })))));
    form.appendChild(membriiGospodariei(c, rr));
    form.appendChild(componentaFamiliei(c, rr));
    form.appendChild(sectiuneRiscuri(c, rr));
    var formulare = FormularePas.sectiune(c, 'InitialEvaluation', rr);
    if (formulare) form.appendChild(formulare);
    form.appendChild(formularEvaluareInitiala(c, rr));
    form.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Comentarii')),
      el('div.card__body', UI.field({ tip: 'textarea', rows: 3, wide: true,
        value: ev.comentarii || '',
        oninput: function (e) { ev.comentarii = e.target.value; } }))
    ]));
    form.appendChild(sectiuneOpinie(c));

    form.appendChild(subsolCriza(c, ev, rr));
    form.appendChild(subsolAcord(c));
    box.appendChild(form);

    box.appendChild(Semnatura.sectiune({ caz: c, ev: ev, formular: 'Evaluare inițială', rr: rr,
      semnatari: Semnatura.semnatari(c, ev), jurnal: function (tip, titlu, campuri) { jurnal(c, tip, titlu, campuri); } }));
    box.appendChild(actiuniFaza(c, rr));

    return box;
  }

  /* ------------------------------------------------------------------------
     Anexa nr. 3, secțiunea III — membrii gospodăriei beneficiarului.

     Același pattern ca „Componența EMD evaluare complexă": fiecare membru e
     un panel desfășurat în pagină, cu câmpurile editabile direct și un buton
     de ștergere; sub panele, butonul „⊕ Adaugă membru" mai adaugă unul.
     Fără tabel, fără modal, fără navigare. Datele stau pe evaluarea inițială
     (c.evalInit.membri). Editabil doar în etapa Evaluare inițială.
     ====================================================================== */
  /* ------------------------------------------------------------------------
     Panel de persoană, reutilizat de ambele secțiuni: „Componența familiei"
     (anexa nr. 3, în Evaluarea inițială) și „Membrii gospodăriei" (ecranul
     Gospodăria cazului). Diferă doar ce cere fiecare: gospodăria cere act
     confirmativ și validează apartenența unică, familia doar descrie.
     ====================================================================== */
  function panelPersoana(opt) {
    var m = opt.m, idx = opt.idx, lista = opt.lista, c = opt.caz;
    var editabil = opt.editabil, rrLoc = opt.rrLoc, cuDocument = opt.cuDocument;

    /* Câmpurile identității vin din cartela beneficiarului — se citesc, nu se
       rescriu aici. Ce ține de apartenență (comentariu, act) rămâne
       editabil pe panel. */
    var dinCartela = !!m._dinCartela;
    /* Ruda de gradul I: apelul pe beneficiar dă doar rudenia, IDNP, numele, prenumele,
       data nașterii și sexul — doar acestea sunt read-only; restul se completează manual. */
    var manual = !!m._dinApel;
    function f(o) { return UI.field(o); }
    function fCartela(o) { if (dinCartela) o.readonly = true; return UI.field(o); }
    function fDinCartela(o) { return manual ? f(o) : fCartela(o); }

    /* View mode — listă etichetă/valoare, ca la EMD. */
    if (!editabil) {
      var titlu = (m.nume + ' ' + m.prenume).trim() || 'Persoană';
      var linii = [
        UI.dlItem('IDNP', m.idnp || '—'),
        UI.dlItem('Data nașterii', m.dataNasterii ? UI.dataRo(m.dataNasterii) : '—'),
        UI.dlItem('Sex', m.sex === 'F' ? 'Feminin' : m.sex === 'M' ? 'Masculin' : '—'),
        UI.dlItem('Gradul de dizabilitate', m.gradDizabilitate || '—'),
        UI.dlItem('Statut ocupațional', DB.ocupatiiText(m.statutOcupational) || '—'),
        UI.dlItem('Reședința', m.resedinta || '—')
      ];
      /* Gospodăria nu ține etnie sau comentariu — membrii sunt egali.
         Componența familiei le păstrează, sunt rubrici ale anexei nr. 3. */
      if (!cuDocument) {
        linii.unshift(UI.dlItem('Rudenie față de beneficiar', m.rudenie || '—'));
        linii.splice(4, 0, UI.dlItem('Etnia', m.etnie || '—'));
        linii.push(UI.dlItem('Comentariu narativ', m.comentariu || '—'));
      }
      return el('div.card.mt-12', el('div.card__body', [
        el('h3.mt-0', titlu),
        el('div.dl', linii)
      ]));
    }

    /* Membrul gospodăriei nu se desfășoară în pagină: ca în platformă, datele
       lui se văd și se schimbă în „Editați utilizatorul" (butonul „Editare"). */
    var deschis = cuDocument ? false : !!m._deschis;
    var sumar = (m.nume + ' ' + m.prenume).trim() || 'necompletat';
    /* În componența familiei, rândul pliat arată și rudenia: „Bejan Aliona · Soț/Soție”. */
    var sumarFamilie = !cuDocument && m.rudenie ? sumar + ' · ' + m.rudenie : sumar;
    /* În gospodărie, rândul membrului e ca în platformă: „1 · NUME PRENUME”,
       cu meniul „⋯” în dreapta. Componența familiei păstrează eticheta. */
    var antet = el('div.card__head' + (cuDocument ? '.membrurand' : ''), cuDocument ? {} : { style: 'cursor:pointer;',
        onclick: function () { m._deschis = !deschis; rrLoc(); } }, [
      el('div.hstack', cuDocument ? [
        el('span.membrurand__t', (idx + 1) + ' · ' + sumar.toUpperCase())
      ] : [
        el('span.t-mute', Icons.el(deschis ? 'chevronDown' : 'chevronRight')),
        el('h4.panelmembru__t', opt.eticheta + ' ' + (opt.nr || idx + 1)),
        !deschis ? el('span.t-sm.t-mute', sumarFamilie) : null
      ]),
      /* În gospodărie, acțiunile rândului stau în meniul „⋯", ca în tabelele
         platformei: Editare și Șterge. */
      cuDocument ? ES.butonRand('membru-' + (m.idnp || idx), 'Acțiuni pentru ' + sumar, function () {
        return [
          (opt.editeazaCartela && m.idnp)
            ? { ico: 'pencil', text: 'Editare', onclick: function () { opt.editeazaCartela(m); } }
            : null,
          { ico: 'trash2', text: 'Șterge', onclick: function () {
              if (opt.stergeMembru) { opt.stergeMembru(m); return; }
              lista.splice(idx, 1); rrLoc();
            } }
        ].filter(Boolean);
      }) : el('div.hstack', [
        /* Membrul e o cartelă de beneficiar: se editează din același formular
           ca „Detalii despre beneficiar", cu câmpurile MConnect blocate. */
        (opt.editeazaCartela && m.idnp)
          ? el('button.btn.btn--sm' + (cuDocument ? '.btn--ghost' : ''), { type: 'button', title: 'Editează cartela beneficiarului',
              onclick: function (e) { e.stopPropagation(); opt.editeazaCartela(m); } },
              cuDocument ? [ Icons.el('pencil'), 'Editare' ] : '✎ Editare')
          : null,
        /* ca panoul EMD din platformă: buton ghost cu coșul roșu. Membrul
           venit din gospodărie iese din componență doar odată cu ieșirea din
           gospodărie, deci nu are ștergere aici. */
        m._dinApel ? null : el('button.btn.btn--sm.btn--ghost.membrurand__del', { type: 'button', title: 'Șterge',
          'aria-label': 'Șterge',
          onclick: function (e) {
            e.stopPropagation();
            if (opt.stergeMembru) { opt.stergeMembru(m); return; }
            lista.splice(idx, 1); rrLoc();
          } }, Icons.el('trash2'))
      ])
    ]);
    if (!deschis) {
      return el('div.card.mt-12.panelmembru', [ antet ]);
    }

    var campuri = [
      fCartela({ label: 'Nume', obligatoriu: true, value: m.nume,
        oninput: function (e) { m.nume = e.target.value; } }),
      fCartela({ label: 'Prenume', obligatoriu: true, value: m.prenume,
        oninput: function (e) { m.prenume = e.target.value; } }),
      cuDocument ? null
        : f({ label: 'Rudenie față de beneficiar', tip: 'select', value: m.rudenie, placeholder: 'Selectați',
            readonly: !!m._dinApel,
            optiuni: NOM.rudenie, onchange: function (e) { m.rudenie = e.target.value; } }),
      fCartela({ label: 'IDNP', value: m.idnp, placeholder: '13 cifre',
        oninput: function (e) { m.idnp = e.target.value; } }),
      fCartela({ label: 'Data nașterii', tip: 'date', value: m.dataNasterii,
        onchange: function (e) { m.dataNasterii = e.target.value; } }),
      fCartela({ label: 'Sex', tip: 'select', value: m.sex, placeholder: 'Selectați',
        optiuni: DB.nom.sex, onchange: function (e) { m.sex = e.target.value; } }),
      cuDocument ? null
        : manual
          ? f({ label: 'Etnia', value: m.etnie, oninput: function (e) { m.etnie = e.target.value; } })
          : fCartela({ label: 'Etnia', tip: 'select', value: m.etnie, placeholder: 'Selectați',
              optiuni: DB.nom.etnie, onchange: function (e) { m.etnie = e.target.value; } }),
      fDinCartela({ label: 'Gradul de dizabilitate', tip: 'select', value: m.gradDizabilitate,
        placeholder: 'Fără', optiuni: DB.nom.gradDizabilitate,
        onchange: function (e) { m.gradDizabilitate = e.target.value; } }),
      UI.multiField({ wide: true, label: 'Statut ocupațional', value: DB.ocupatii(m.statutOcupational),
        optiuni: DB.nom.statutOcupational, readonly: dinCartela && !manual,
        onchange: function (lista) { m.statutOcupational = lista; } }),
      /* reședința ține de anexa nr. 3, nu de cartelă: rămâne editabilă */
      f({ label: 'Reședința', value: m.resedinta,
        oninput: function (e) { m.resedinta = e.target.value; } }),
      cuDocument ? null
        : el('div.span-2', f({ label: 'Comentariu narativ', tip: 'textarea', rows: 2,
            wide: true, value: m.comentariu,
            onchange: function (e) { m.comentariu = e.target.value; } }))
    ].filter(Boolean);

    /* Validările vizibile pe panel — semnalează, nu blochează tastarea. */
    var probleme = [];
    if (m.idnp) {
      if (lista.filter(function (x) { return x.idnp === m.idnp; }).length > 1) {
        probleme.push('Acest IDNP apare de două ori în listă.');
      }
      if (cuDocument) {
        var gCurenta = c.gospodarie ? DB.gospodarie(c.gospodarie) : null;
        var conflict = Household.verificaApartenenta(m.idnp, gCurenta);
        if (conflict && conflict.tip === 'alta') probleme.push(conflict.mesaj);
        var elig = Household.verificaEligibilitate(DB.beneficiar(m.idnp));
        if (elig) probleme.push(elig);
      }
    }

    return el('div.card.mt-12.panelmembru' + (cuDocument ? '' : '.is-open'), [
      antet,
      el('div.card__body', el('div.formgrid', campuri)),
      probleme.length
        ? el('div.card__body', { style: 'padding-top:0;' },
            el('div.alert.alert--warn', [ el('span.alert__ico', '⚠'),
              el('div', probleme.map(function (p) { return el('div.t-sm', p); })) ]))
        : null
    ]);
  }

  /* ------------------------------------------------------------------------
     Anexa nr. 3, secțiunea III — COMPONENȚA FAMILIEI.

     Descrie familia beneficiarului, așa cum e declarată la evaluare. E o
     secțiune a formularului, nu a registrului: nu creează gospodărie și nu
     cere act confirmativ. Membrii gospodăriei se administrează separat, din
     ecranul „Gospodăria" al cazului.
     ====================================================================== */
  /* -------------------------------------------------- comentarii + opinia */
  /* Comentariul liber al managerului de caz încheie partea de constatări;
     opinia beneficiarului vine imediat după, consemnată în cuvintele lui. */
  function sectiuneOpinie(c) {
    var ev = c.evalInit;
    var op = ev.opinie || (ev.opinie = {});

    return el('div.card', [
      el('div.card__head', el('h2', 'Opinia beneficiarului')),
      el('div.card__body', UI.field({ tip: 'textarea', rows: 3, wide: true,
        value: op.text || '',
        oninput: function (e) { op.text = e.target.value; } }))
    ]);
  }

  /* ------------------------------------------- componența EMD a evaluării */
  /* Vine după riscuri: echipa multidisciplinară se alcătuiește după riscurile alese. */
  function formularEvaluareInitiala(c, rr) {
    var ev = c.evalInit;

    return el('div', [ componentaEmd(ev, 'Componența EMD evaluare inițială', rr) ]);
  }

  /* --------------------------------------------- riscuri de vulnerabilitate */
  /* Vine după componența familiei: riscurile se apreciază având în față toate
     persoanele din gospodărie și din familie. */
  function sectiuneRiscuri(c, rr) {
    var ev = c.evalInit;

    /* Dacă selecția schimbă lista formularelor disponibile, pasul se
       redesenează (cu poziția păstrată); altfel nu, ca meniul să rămână deschis. */
    function redeseneaza() {
      var y = window.scrollY;
      rr();
      requestAnimationFrame(function () { window.scrollTo(0, y); });
    }

    /* titlul cardului e eticheta câmpului; numele rămâne pentru cititoarele de ecran */
    function faraEticheta(camp) {
      var l = camp.querySelector('label');
      if (l) camp.removeChild(l);
      return camp;
    }

    var inainte = FormularePas.cheie(c, 'InitialEvaluation');
    return el('div.card', [
      el('div.card__head', el('h2', 'Riscuri de vulnerabilitate')),
      el('div.card__body', [
        /* multi-select-ul platformei (owa-multi-select): chip-uri cu ⊗, golire și ⇕ */
        el('div.evdet__camp', faraEticheta(UI.multiField({ label: 'Riscuri de vulnerabilitate',
          value: ev.risks, optiuni: NOM.vulnerabilitate,
          onchange: function (lista) {
            ev.risks = lista;
            if (FormularePas.cheie(c, 'InitialEvaluation') !== inainte) redeseneaza();
          } })))
      ])
    ]);
  }

  /* Rudele de gradul I vin din apelul pe beneficiarul cazului (pct. 49 din
     Ordin), locuiesc sau nu în gospodăria lui; nu se adaugă manual. Apelul dă
     rudenia (type), IDNP, numele, prenumele, data nașterii și sexul: acestea sunt
     read-only. Etnia (câmp liber), gradul de dizabilitate, statutul ocupațional,
     reședința (implicit adresa gospodăriei, pentru cine locuiește acolo, altfel
     adresa din cartelă) și comentariul narativ se completează manual și se
     păstrează pe caz, în ev.rudeApel. */
  function rudeDinApel(c) {
    var g = gospodariaCazului(c);
    var ev = c.evalInit || (c.evalInit = { risks: [] });
    var extra = ev.rudeApel || (ev.rudeApel = {});
    return Household.rudeApel(c.idnp).map(function (r) {
      var p = DB.beneficiar(r.idnp) || Household.persoana({ idnp: r.idnp }) || {};
      var inGosp = !!g && (g.membri || []).some(function (mb) { return mb.idnp === r.idnp; });
      var x = extra[r.idnp] || (extra[r.idnp] = {});
      var v = {
        _dinCartela: true, _dinApel: true,
        idnp: r.idnp, nume: p.nume || '', prenume: p.prenume || '',
        dataNasterii: p.dataNasterii || '', sex: p.sex || '',
        rudenie: r.rudenie
      };
      var resedintaImplicita = inGosp ? g.adresa || '' : p.adresaResedinta || p.adresa || '';
      ['etnie', 'gradDizabilitate', 'statutOcupational', 'resedinta', 'comentariu', '_deschis'].forEach(function (k) {
        Object.defineProperty(v, k, {
          get: function () { return k === 'resedinta' && x[k] === undefined ? resedintaImplicita : x[k]; },
          set: function (val) { x[k] = val; },
          enumerable: true
        });
      });
      return v;
    });
  }

  function componentaFamiliei(c, rr) {
    var editabil = DB.etapaKey(c) === 'InitialEvaluation';

    function rrLoc() {
      var y = window.scrollY;
      rr();
      requestAnimationFrame(function () { window.scrollTo(0, y); });
    }

    var rude = rudeDinApel(c);

    return el('div.card', [
      el('div.card__head', el('h2', 'III. Rudele de gradul I ale beneficiarului')),
      el('div.card__body', rude.length
        ? rude.map(function (m, i) {
            return panelPersoana({ m: m, idx: i, lista: rude, caz: c,
              editabil: editabil, rrLoc: rrLoc, cuDocument: false,
              eticheta: 'Membru' });
          })
        : el('p.t-mute', 'Nicio rudă de gradul I.'))
    ]);
  }

  /* ------------------------------------------------------------------------
     MEMBRII GOSPODĂRIEI — ecranul „Gospodăria" al cazului.

     Aici se administrează componența gospodăriei: fiecare operațiune cere act
     confirmativ, respectă apartenența unică a beneficiarului și scrie în
     Registrul gospodăriilor. Gospodăria se creează explicit, pe beneficiarul
     cazului — el devine primul membru — iar statutul ei se derivă din numărul
     de membri.
     ====================================================================== */
  /* opt.registru: secțiunea doar arată membrii (la monitorizare). */
  function membriiGospodariei(c, rr, opt) {
    opt = opt || {};
    var ev = c.evalInit || (c.evalInit = { risks: [] });
    /* opt.editabil: la monitorizare, secțiunea se editează în formularul unei
       monitorizări noi, cu aceeași funcționalitate ca la evaluarea inițială. */
    var editabil = !!opt.editabil || (!opt.registru && DB.etapaKey(c) === 'InitialEvaluation');

    function rrLoc() {
      var y = window.scrollY;
      rr();
      requestAnimationFrame(function () { window.scrollTo(0, y); });
    }

    /* ----------------------------------------------------------------------
       Sursa unică de adevăr e gospodăria din registru, nu formularul cazului.
       Secțiunea nu mai ține o copie a componenței: fiecare rând e o vedere
       peste apartenența din g.membri, iar ce se editează aici se scrie direct
       acolo. Altfel, două cazuri deschise pe aceeași gospodărie s-ar
       suprascrie — ultimul salvat ar șterge ce a adăugat celălalt.
       ------------------------------------------------------------------- */
    function vedere(mb) {
      var pers = Household.persoana(mb) || {};
      var v = {
        _mb: mb, _dinCartela: true,
        idnp: mb.idnp || '',
        nume: pers.nume || '', prenume: pers.prenume || '',
        dataNasterii: pers.dataNasterii || '', sex: pers.sex || '',
        etnie: pers.etnie || '', gradDizabilitate: pers.gradDizabilitate || '',
        statutOcupational: pers.statutOcupational || ''
      };
      /* câmpurile apartenenței se scriu înapoi în gospodărie */
      function leaga(numeVedere, numeApartenenta) {
        Object.defineProperty(v, numeVedere, {
          get: function () { return mb[numeApartenenta] || ''; },
          set: function (x) { mb[numeApartenenta] = x; },
          enumerable: true
        });
      }
      leaga('comentariu', 'comentariu');
      leaga('resedinta', 'localizare');
      Object.defineProperty(v, '_deschis', {
        get: function () { return !!mb._deschis; },
        set: function (x) { mb._deschis = x; },
        enumerable: true
      });
      return v;
    }

    function componenta() {
      var g = gospodariaSectiunii();
      return g ? (g.membri || []).map(vedere) : [];
    }

    /* Componența completată aici constituie gospodăria din registru: la primul
       membru se creează entitatea (adresa vine din cartela beneficiarului),
       apoi fiecare modificare îi rescrie componența și îi recalculează statutul. */
    /* Gospodăria cazului: cea referențiată, cea a beneficiarului, sau una nouă
       creată la prima nevoie (adresa vine din cartela beneficiarului). */
    function gospodariaSectiunii() {
      var g = c.gospodarie ? DB.gospodarie(c.gospodarie) : null;
      if (!g && c.idnp) g = Household.gospodariaLui(c.idnp);
      return g;
    }

    /* Gospodăria preluată din registru, pe care cazul nu a confirmat-o încă:
       beneficiarul e membru undeva, dar nimeni n-a spus că mai locuiește acolo.
       Preluarea tacită ar lega cazul de o gospodărie posibil învechită. */
    function preluataNeconfirmat() {
      if (c.gospodarie) return null;
      var g = c.idnp ? Household.gospodariaLui(c.idnp) : null;
      return g || null;
    }

    function confirmaApartenenta(g) {
      c.gospodarie = g.id;
      g.istoric = g.istoric || [];
      g.istoric.push({ data: UI.acum(), actiune: 'Apartenență confirmată',
        detaliu: 'Cazul ' + c.id + ' confirmă că beneficiarul locuiește aici.',
        user: App.rol().utilizator });
      jurnal(c, 'modificare', 'Modificare', [ { den: 'Gospodărie confirmată', nou: g.id } ]);
      UI.toast('Apartenență confirmată', 'Cazul referențiază ' + g.id + '.', 'ok');
      rrLoc();
    }

    /* Beneficiarul nu mai locuiește la gospodăria din registru: iese din ea, cu
       motiv, și primește una proprie, la adresa confirmată acum. */
    function desprindeInGospodarieNoua(gVeche) {
      var b = c.idnp ? DB.beneficiar(c.idnp) : null;
      var d = { motiv: '',
                raion: b ? b.raion || '' : '', localitate: b ? b.localitate || '' : '',
                strada: b ? b.strada || '' : '', nrCasa: b ? b.nrCasa || '' : '',
                bloc: b ? b.bloc || '' : '', apartament: b ? b.apartament || '' : '' };
      var m;

      function act() {
        m.setActiuni([
          { text: 'Anulează', onclick: function () { m.close(); } },
          { text: 'Creează gospodăria separată', tip: 'primary',
            disabled: !(d.motiv && d.raion && d.localitate),
            onclick: function () {
              /* iese din gospodăria veche */
              var mbVechi = null;
              (gVeche.membri || []).forEach(function (x) { if (x.idnp === c.idnp) mbVechi = x; });
              if (mbVechi) {
                gVeche.membri.splice(gVeche.membri.indexOf(mbVechi), 1);
                var p = Household.persoana(mbVechi) || {};
                gVeche.fosti = gVeche.fosti || [];
                gVeche.fosti.push({ idnp: c.idnp, nume: p.nume, prenume: p.prenume,
                  dataIntrare: mbVechi.dataIntrare || '',
                  dataIesire: '2026-09-10', motiv: d.motiv });
                gVeche.istoric = gVeche.istoric || [];
                gVeche.istoric.push({ data: UI.acum(), actiune: 'Membru eliminat',
                  detaliu: ((p.nume || '') + ' ' + (p.prenume || '')).trim() + ' — ' + d.motiv +
                    ' · gospodărie proprie din cazul ' + c.id,
                  user: App.rol().utilizator });
                Household.recalculeazaStatut(gVeche, 'Membru desprins în gospodărie proprie.');
              }

              /* gospodăria proprie, cu beneficiarul ca prim membru */
              var g = {
                id: 'G-000' + (500 + DB.gospodarii.length),
                adresa: Household.adresaText(d),
                dataCreare: '2026-09-10', creatDe: App.rol().utilizator,
                raion: d.raion, localitate: d.localitate, strada: d.strada,
                nrCasa: d.nrCasa, bloc: d.bloc, apartament: d.apartament,
                documentConfirmativ: null, fosti: [],
                /* numele rămâne pe apartenență ca rezervă, pentru beneficiarii
                   care încă n-au cartelă în registru */
                membri: [ { idnp: c.idnp,
                            nume: b ? b.nume : String(c.beneficiar || '').split(' ')[0] || '',
                            prenume: b ? b.prenume : String(c.beneficiar || '').split(' ').slice(1).join(' '),
                            localizare: 'La adresă',
                            comentariu: '', ajutorSocial: false, dataIntrare: '2026-09-10' } ],
                istoric: [ { data: UI.acum(), actiune: 'Gospodărie creată',
                  detaliu: 'Creată din cazul ' + c.id + ', prin desprindere din ' + gVeche.id +
                    ' · ' + Household.adresaText(d),
                  user: App.rol().utilizator } ]
              };
              DB.gospodarii.push(g);
              c.gospodarie = g.id;
              if (b) b.gospodarie = g.id;
              jurnal(c, 'creare', 'Creare',
                [ { den: 'Gospodărie', vechi: gVeche.id, nou: g.id } ]);
              m.close();
              UI.toast('Gospodărie separată', g.id + ' — ' + g.adresa +
                '. Beneficiarul a ieșit din ' + gVeche.id + '.', 'ok');
              rrLoc();
            } }
        ]);
      }

      function redeseneaza() {
        var corp = m.root.querySelector('.modal__body');
        UI.clear(corp); corp.appendChild(corpModal());
        act();
      }

      function corpModal() { return el('div', [
        el('div.alert.alert--warn', [ el('span.alert__ico', '⚠'),
          el('div', { html: 'Beneficiarul iese din <b>' + gVeche.id + '</b> (' + gVeche.adresa +
            ') și primește o gospodărie proprie. Ceilalți membri rămân acolo.' }) ]),
        el('div.formgrid.mt-16', [
          el('div.span-2', UI.field({ label: 'Motivul ieșirii din ' + gVeche.id,
            obligatoriu: true, tip: 'select', value: d.motiv, optiuni: DB.nom.motivIesire,
            wide: true, onchange: function (e) { d.motiv = e.target.value; act(); } }))
        ]),
        el('h3.mt-16', 'Adresa gospodăriei noi'),
        el('div.formgrid', [
          UI.field({ label: 'Raion/Municipiu', obligatoriu: true, tip: 'select', value: d.raion,
            placeholder: 'Selectați Raion/Municipiu', optiuni: DB.nom.raion,
            onchange: function (e) { d.raion = e.target.value; d.localitate = ''; redeseneaza(); } }),
          UI.field({ label: 'Localitatea', obligatoriu: true, tip: 'select', value: d.localitate,
            placeholder: 'Selectați Localitatea', optiuni: DB.nom.localitate[d.raion] || [],
            onchange: function (e) { d.localitate = e.target.value; act(); } }),
          el('div.span-2.formgrid4', [
            UI.field({ label: 'Strada', value: d.strada,
              oninput: function (e) { d.strada = e.target.value; } }),
            UI.field({ label: 'Nr.', value: d.nrCasa,
              oninput: function (e) { d.nrCasa = e.target.value; } }),
            UI.field({ label: 'Bloc', value: d.bloc,
              oninput: function (e) { d.bloc = e.target.value; } }),
            UI.field({ label: 'Apartament', value: d.apartament,
              oninput: function (e) { d.apartament = e.target.value; } })
          ])
        ])
      ]); }

      m = UI.modal({
        titlu: 'Gospodărie separată pentru beneficiar',
        sub: 'Iese din gospodăria în care figurează și primește una proprie',
        latime: 'lg', body: el('div')
      });
      redeseneaza();
    }

    /* Gospodăria se identifică prin adresa fizică unică, deci adresa se
       confirmă ÎNAINTE de creare: se pre-completează din cartela beneficiarului
       — domiciliul, iar dacă lipsește, reședința — și managerul o ajustează.

       Gospodăria se creează PE BENEFICIARUL CAZULUI: el intră automat ca prim
       membru. Altfel ar exista o gospodărie goală, la adresa beneficiarului, în
       care el nu figurează.

       Apartenența nu poartă niciun marcaj de rol: membrii sunt egali, iar
       „care dintre ei e beneficiarul" se află comparând IDNP-ul apartenenței cu
       IDNP-ul cazului. Rudenia rămâne ce spune nomenclatorul — relația față de
       beneficiar — deci pentru beneficiarul însuși e goală. */
    function creeazaGospodaria(dupa) {
      var b = c.idnp ? DB.beneficiar(c.idnp) : null;
      var d = { raion: b ? b.raion || '' : '', localitate: b ? b.localitate || '' : '',
                strada: b ? b.strada || '' : '', nrCasa: b ? b.nrCasa || '' : '',
                bloc: b ? b.bloc || '' : '', apartament: b ? b.apartament || '' : '' };
      var dinCartela = !!(d.raion || d.localitate || d.strada);
      var m;

      function act() {
        m.setActiuni([
          { text: 'Anulează', onclick: function () { m.close(); } },
          { text: 'Creează gospodăria', tip: 'primary',
            disabled: !(d.raion && d.localitate),
            onclick: function () {
              /* Beneficiarul cazului e primul membru. Numele rămâne pe
                 apartenență ca rezervă, pentru beneficiarii fără cartelă. */
              var primul = c.idnp
                ? [ { idnp: c.idnp,
                      nume: b ? b.nume : String(c.beneficiar || '').split(' ')[0] || '',
                      prenume: b ? b.prenume
                                 : String(c.beneficiar || '').split(' ').slice(1).join(' '),
                      localizare: 'La adresă',
                      comentariu: '', ajutorSocial: false, dataIntrare: '2026-08-26' } ]
                : [];

              var g = {
                id: 'G-000' + (500 + DB.gospodarii.length),
                adresa: Household.adresaText(d),
                dataCreare: '2026-08-26', creatDe: App.rol().utilizator,
                raion: d.raion, localitate: d.localitate, strada: d.strada,
                nrCasa: d.nrCasa, bloc: d.bloc, apartament: d.apartament,
                documentConfirmativ: null, membri: primul, fosti: [],
                istoric: [ { data: UI.acum(), actiune: 'Gospodărie creată',
                  detaliu: 'Creată din cazul ' + c.id + ' · ' + Household.adresaText(d) +
                    (primul.length
                      ? ' · beneficiarul ' + (primul[0].nume + ' ' + primul[0].prenume).trim() +
                        ' a intrat ca prim membru'
                      : ' · fără beneficiar înregistrat'),
                  user: App.rol().utilizator } ]
              };
              DB.gospodarii.push(g);
              c.gospodarie = g.id;
              if (b) b.gospodarie = g.id;
              jurnal(c, 'creare', 'Creare', [ { den: 'Gospodărie', nou: g.id } ]);
              m.close();
              UI.toast('Gospodărie creată', primul.length
                ? g.id + ' — ' + g.adresa + '. Beneficiarul e primul membru.'
                : g.id + ' — ' + g.adresa, 'ok');
              /* Secțiunea se reîncarcă din registru: fără asta, cardul rămâne
                 pe starea „fără gospodărie" până la următoarea navigare. */
              if (dupa) dupa(g); else rrLoc();
            } }
        ]);
      }

      function redeseneaza() {
        var corp = m.root.querySelector('.modal__body');
        UI.clear(corp); corp.appendChild(corpModal());
        act();
      }

      function corpModal() { return el('div', [
        el('div.formgrid', [
          UI.field({ label: 'Raion/Municipiu', obligatoriu: true, tip: 'select', value: d.raion,
            placeholder: 'Selectați Raion/Municipiu', optiuni: DB.nom.raion,
            onchange: function (e) { d.raion = e.target.value; d.localitate = ''; redeseneaza(); } }),
          UI.field({ label: 'Localitatea', obligatoriu: true, tip: 'select', value: d.localitate,
            placeholder: 'Selectați Localitatea', optiuni: DB.nom.localitate[d.raion] || [],
            onchange: function (e) { d.localitate = e.target.value; act(); } }),
          el('div.span-2.formgrid4', [
            UI.field({ label: 'Strada', value: d.strada,
              oninput: function (e) { d.strada = e.target.value; } }),
            UI.field({ label: 'Nr.', value: d.nrCasa,
              oninput: function (e) { d.nrCasa = e.target.value; } }),
            UI.field({ label: 'Bloc', value: d.bloc,
              oninput: function (e) { d.bloc = e.target.value; } }),
            UI.field({ label: 'Apartament', value: d.apartament,
              oninput: function (e) { d.apartament = e.target.value; } })
          ])
        ])
      ]); }

      m = UI.modal({
        titlu: 'Creează gospodăria cazului', latime: 'lg', body: el('div')
      });
      redeseneaza();
    }

    var membri = componenta();
    var gLegata = gospodariaSectiunii();

    /* Mutarea nu e un funcțional separat: e validarea care apare când persoana
       adăugată are deja gospodărie. Managerul confirmă mutarea aici, sursa
       pierde membrul (cu motiv și istoric) și ambele statute se recalculează. */
    function mutaDinAltaGospodarie(b, gVeche) {
      var d = { motiv: 'Migrat în altă gospodărie' };
      var m;
      function act() {
        m.setActiuni([
          { text: 'Anulează', onclick: function () { m.close(); } },
          { text: 'Confirmă mutarea', tip: 'primary',
            disabled: !d.motiv,
            onclick: function () {
              var p = DB.beneficiar(b.idnp) || b;
              /* iese din gospodăria veche */
              var aveaAjutor = gVeche.membri.some(function (x) { return x.ajutorSocial; });
              gVeche.membri = gVeche.membri.filter(function (x) { return x.idnp !== b.idnp; });
              gVeche.fosti = gVeche.fosti || [];
              gVeche.fosti.push({ idnp: b.idnp, nume: p.nume, prenume: p.prenume,
                dataIesire: '2026-08-26', motiv: d.motiv });
              gVeche.istoric = gVeche.istoric || [];
              gVeche.istoric.push({ data: UI.acum(), actiune: 'Membru mutat',
                detaliu: p.nume + ' ' + p.prenume + ' — ' + d.motiv,
                user: App.rol().utilizator });
              Household.recalculeazaStatut(gVeche, 'Membru mutat în altă gospodărie.');
              var notificati = Household.notificaAjutorSocial(gVeche, b.idnp, 'părăsit prin mutare', aveaAjutor);

              /* intră în gospodăria cazului, iar secțiunea se reîncarcă din ea:
                 apare întreaga componență, nu doar persoana mutată */
              var gCaz = gospodariaSectiunii();
              gCaz.membri.push({
                idnp: b.idnp || b.tempId, nume: b.nume || '', prenume: b.prenume || '',
                dataNasterii: b.dataNasterii || '', sex: b.sex || '',
                etnie: b.etnie || '', gradDizabilitate: b.gradDizabilitate || '',
                statutOcupational: b.statutOcupational || '',
                localizare: b.adresaResedinta || b.adresa || 'La adresă',
                comentariu: 'Mutat din ' + gVeche.id + ' — ' + d.motiv,
                dataIntrare: '2026-08-26'
              });
              gCaz.istoric = gCaz.istoric || [];
              gCaz.istoric.push({ data: UI.acum(), actiune: 'Membru adăugat prin mutare',
                detaliu: p.nume + ' ' + p.prenume + ' — venit din ' + gVeche.id,
                user: App.rol().utilizator });
              Household.recalculeazaStatut(gCaz, 'Membru venit din ' + gVeche.id + '.');
              m.close();
              UI.toast('Mutare înregistrată',
                (b.nume + ' ' + b.prenume).toUpperCase() + ' — ' + gVeche.id + ' → ' +
                gCaz.id + '. Componența gospodăriei e afișată integral.', 'ok');
              if (notificati) UI.toast('Ajutor social', UI.nr(notificati, 'manager notificat', 'manageri notificați') +
                ' să oprească ajutorul social în ' + gVeche.id + '.', 'warn');
              rrLoc();
            } }
        ]);
      }
      m = UI.modal({
        titlu: 'Persoana are deja o gospodărie',
        sub: (b.nume + ' ' + b.prenume).toUpperCase() + ' — membru în ' + gVeche.id,
        body: el('div', [
          el('div.alert.alert--warn', [ el('span.alert__ico', '⚠'),
            el('div', { html: '<b>' + (b.nume + ' ' + b.prenume).toUpperCase() +
              '</b> este membru activ în <b>' + gVeche.id + '</b> (' + gVeche.adresa +
              '). Un beneficiar nu poate aparține simultan la două gospodării, deci ' +
              'adăugarea aici înseamnă mutarea lui — iese din gospodăria veche.' }) ]),
          gVeche.membri.some(function (x) { return x.ajutorSocial; })
            ? el('div.alert.alert--warn.mt-12', [ el('span.alert__ico', '⚠'),
                el('div', { html: '<b>' + gVeche.id + ' beneficiază de ajutor social.</b> ' +
                  'Plecarea unui membru schimbă componența, deci prestația se anulează și ' +
                  'gospodăria va trebui să depună o cerere nouă. Anunță asistentul social ' +
                  'comunitar înainte de confirmare.' }) ])
            : null,
          el('div.formgrid.mt-16', [
            el('div.span-2', UI.field({ label: 'Motivul ieșirii', obligatoriu: true,
              tip: 'select', value: d.motiv, optiuni: DB.nom.motivIesire, wide: true,
              onchange: function (e) { d.motiv = e.target.value; act(); } }))
          ])
        ])
      });
      act();
    }

    /* Eliminarea scrie în gospodărie, nu în formular: motivul e obligatoriu,
       persoana trece la foști membri și statutul se recalculează. */
    function scoateMembru(v) {
      var g = gospodariaSectiunii();
      var mb = v._mb;
      if (!g || !mb) return;
      var p = Household.persoana(mb) || {};
      var nume = ((p.nume || '') + ' ' + (p.prenume || '')).trim();
      var areAjutor = g.membri.some(function (x) { return x.ajutorSocial; });
      var motiv = '';
      var m;

      function act() {
        m.setActiuni([
          { text: 'Anulează', onclick: function () { m.close(); } },
          { text: 'Elimină membrul', tip: 'danger', disabled: !motiv,
            onclick: function () {
              g.membri.splice(g.membri.indexOf(mb), 1);
              g.fosti = g.fosti || [];
              g.fosti.push({ idnp: mb.idnp, nume: p.nume, prenume: p.prenume,
                dataIntrare: mb.dataIntrare || '',
                dataIesire: '2026-08-26', motiv: motiv });
              g.istoric = g.istoric || [];
              g.istoric.push({ data: UI.acum(), actiune: 'Membru eliminat',
                detaliu: nume + ' — ' + motiv + ' · din cazul ' + c.id,
                user: App.rol().utilizator });
              Household.recalculeazaStatut(g, 'Membru eliminat din cazul ' + c.id + '.');
              var notificati = Household.notificaAjutorSocial(g, mb.idnp, 'fost eliminat din', areAjutor);
              m.close();
              if (areAjutor) {
                UI.toast('Ajutor social afectat', 'Componența ' + g.id + ' s-a schimbat — prestația se anulează.' +
                  (notificati ? ' ' + UI.nr(notificati, 'manager notificat', 'manageri notificați') + '.' : ''), 'warn');
              }
              rrLoc();
            } }
        ]);
      }

      m = UI.modal({
        titlu: 'Elimină din gospodărie',
        sub: nume.toUpperCase() + ' — ' + g.id,
        body: el('div', [
          areAjutor ? el('div.alert.alert--warn', [ el('span.alert__ico', '⚠'),
            el('div', { html: '<b>' + g.id + ' beneficiază de ajutor social.</b> Eliminarea ' +
              'unui membru îi schimbă componența, deci prestația se anulează și gospodăria va ' +
              'trebui să depună o cerere nouă. Anunță asistentul social comunitar.' }) ]) : null,
          el('div.formgrid.mt-12', [
            el('div.span-2', UI.field({ label: 'Motivul ieșirii', obligatoriu: true, tip: 'select',
              optiuni: DB.nom.motivIesire, wide: true,
              onchange: function (e) { motiv = e.target.value; act(); } }))
          ])
        ])
      });
      act();
    }

    /* Editarea cartelei se face pe membrul din registru, ca modificările să
       ajungă pe cartelă și în toate modulele, nu doar în formularul cazului. */
    function editeazaCartelaMembrului(m) {
      var g = gospodariaSectiunii();
      if (!g) { UI.toast('Gospodăria nu există încă', 'Adaugă întâi un membru.', 'warn'); return; }
      var mb = null;
      (g.membri || []).forEach(function (x) { if (x.idnp === m.idnp) mb = x; });
      if (!mb) { UI.toast('Membru negăsit în registru', null, 'warn'); return; }
      /* Ca în platformă: „Editare" deschide „Editați utilizatorul", cartela
         persoanei, cu câmpurile din MConnect blocate. */
      ScreenUsers.editeazaInModal(mb.idnp, function () {
        g.istoric = g.istoric || [];
        g.istoric.push({ data: UI.acum(), actiune: 'Membru modificat',
          detaliu: numeMembru(mb) + ' — cartelă actualizată din cazul ' + c.id,
          user: App.rol().utilizator });
        rrLoc();
      });
    }

    /* Cât timp cazul nu are gospodărie, butonul creează gospodăria pe
       beneficiar — nu deschide căutarea de persoane. Odată creată, același loc
       din interfață devine „Adaugă membru", cu fluxul neschimbat. */
    function membruNou() {
      if (!gospodariaSectiunii()) { creeazaGospodaria(); return; }
      alegeMembru();
    }

    function alegeMembru() {
      /* Fereastra din platformă: „Căutați utilizatorul". */
      ScreenUsers.alege({
        exclude: membri.map(function (m) { return m.idnp; }).filter(Boolean)
      }, function (b) {
        if (!b) return;
        var cheie = b.idnp || b.tempId;

        var elig = Household.verificaEligibilitate(b);
        if (elig) { UI.toast('Adăugare blocată', elig, 'warn'); return; }

        var gCurenta = c.gospodarie ? DB.gospodarie(c.gospodarie) : null;
        var conflict = Household.verificaApartenenta(b.idnp, gCurenta);
        if (conflict && conflict.tip === 'duplicat') {
          UI.toast('Adăugare blocată', conflict.mesaj, 'warn'); return;
        }
        /* Persoana aparține altei gospodării: nu o adăugăm a doua oară, ci
           oferim mutarea — iese din gospodăria veche, cu motiv și act, și
           intră în cea a cazului. */
        if (conflict) { mutaDinAltaGospodarie(b, conflict.gospodarie); return; }

        adaugaCuMotiv(b, cheie);
      });
    }

    /* Ca la scoatere: adăugarea unui membru nou cere motivul (nomenclatorul
       motivelor de adăugare). */
    function adaugaCuMotiv(b, cheie) {
      var nume = ((b.nume || '') + ' ' + (b.prenume || '')).trim();
      var motiv = '';
      var m;

      function act() {
        m.setActiuni([
          { text: 'Anulează', onclick: function () { m.close(); } },
          { text: 'Adaugă membrul', tip: 'primary', disabled: !motiv,
            onclick: function () {
              var gCaz = gospodariaSectiunii();
              gCaz.membri.push({
                idnp: cheie, localizare: 'La adresă', comentariu: '',
                ajutorSocial: false, dataIntrare: '2026-08-26', motivIntrare: motiv, _deschis: true
              });
              gCaz.istoric = gCaz.istoric || [];
              gCaz.istoric.push({ data: UI.acum(), actiune: 'Membru adăugat',
                detaliu: nume + ' — ' + motiv + ' · din cazul ' + c.id,
                user: App.rol().utilizator });
              Household.recalculeazaStatut(gCaz, 'Membru adăugat din cazul ' + c.id + '.');
              m.close();
              rrLoc();
            } }
        ]);
      }

      m = UI.modal({
        titlu: 'Adaugă în gospodărie',
        sub: nume.toUpperCase(),
        body: el('div.formgrid', [
          el('div.span-2', UI.field({ label: 'Motivul adăugării', obligatoriu: true, tip: 'select',
            optiuni: DB.nom.motivAdaugare, wide: true,
            onchange: function (e) { motiv = e.target.value; act(); } }))
        ])
      });
      act();
    }

    /* Nu orice caz începe cu o gospodărie nouă: persoana fără gospodărie poate
       fi alăturată uneia existente — la părinți, la rude, într-o locuință
       comună. Alegerea din registru leagă cazul de acea entitate și aduce
       componența ei în secțiune. */
    function asociazaGospodarie() {
      var q = '';
      var alesId = c.gospodarie || '';
      var m;

      function act() {
        m.setActiuni([
          { text: 'Anulează', onclick: function () { m.close(); } },
          { text: 'Asociază gospodăria', tip: 'primary', disabled: !alesId,
            onclick: function () {
              var g = DB.gospodarie(alesId);
              c.gospodarie = g.id;
              g.istoric = g.istoric || [];
              g.istoric.push({ data: UI.acum(), actiune: 'Gospodărie asociată unui caz',
                detaliu: 'Cazul ' + c.id + ' referențiază această gospodărie.',
                user: App.rol().utilizator });
              jurnal(c, 'modificare', 'Modificare',
                [ { den: 'Gospodărie', nou: g.id } ]);
              m.close();
              UI.toast('Gospodărie asociată',
                g.id + ' — ' + g.membri.length + ' membri au intrat în componență.', 'ok');
              rrLoc();
            } }
        ]);
      }

      function redeseneaza() {
        var corp = m.root.querySelector('.modal__body');
        UI.clear(corp); corp.appendChild(corpModal());
        act();
      }

      function corpModal() {
        var termen = q.trim().toLowerCase();
        var lista = DB.gospodarii.filter(function (g) {
          if (!termen) return true;
          var text = (g.id + ' ' + g.adresa + ' ' +
            (g.membri || []).map(function (mb) {
              var p = Household.persoana(mb) || {};
              return (p.nume || '') + ' ' + (p.prenume || '') + ' ' + (mb.idnp || '');
            }).join(' ')).toLowerCase();
          return text.indexOf(termen) !== -1;
        }).slice(0, 12);

        return el('div', [
          UI.field({ label: 'Caută gospodăria', value: q,
            placeholder: 'ID, adresă, nume sau IDNP al unui membru', wide: true,
            oninput: function (e) { q = e.target.value; redeseneaza(); } }),
          el('div.mt-12', lista.length
            ? el('div', lista.map(function (g) {
                var statut = Household.statutGospodarie(g);
                var ales = g.id === alesId;
                return el('label.check.optiune-gosp' + (ales ? '.is-ales' : ''), [
                  el('input', { type: 'radio', name: 'gosp-existenta', checked: ales,
                    onchange: function () { alesId = g.id; redeseneaza(); } }),
                  el('div', [
                    el('div.hstack', [
                      el('b', g.id),
                      el('span.badge.badge--' + (statut === 'Activă' ? 'ok' : 'mute'), statut),
                      el('span.t-sm.t-mute', (g.membri || []).length + ' membri')
                    ]),
                    el('small', g.adresa),
                    (g.membri || []).length
                      ? el('small', (g.membri).map(function (mb) {
                          var p = Household.persoana(mb) || {};
                          return (p.nume || '') + ' ' + (p.prenume || '');
                        }).join(', '))
                      : null
                  ])
                ]);
              }))
            : el('p.t-mute', 'Nicio gospodărie găsită.')),
        ]);
      }

      m = UI.modal({
        titlu: 'Asociază o gospodărie existentă',
        sub: 'Pentru cazurile în care beneficiarul se alătură unei gospodării deja înregistrate',
        latime: 'lg', body: el('div')
      });
      redeseneaza();
    }

    /* Ca în platformă: titlul singur, apoi un rând cu codul și statutul
       (badge plin), adresa și numărul de membri, cu acțiunile în dreapta. */
    var nrMembri = gLegata ? (gLegata.membri || []).length : 0;
    var randGospodarie = gLegata
      ? el('div.gosprand', [
          el('span.badge.badge--' + (Household.statutGospodarie(gLegata) === 'Activă' ? 'green' : 'mute'),
            gLegata.id + ' · ' + Household.statutGospodarie(gLegata)),
          gLegata.adresa
            ? el('span.gosprand__t', gLegata.adresa)
            : el('span.badge.badge--warn', 'fără adresă'),
          el('span.gosprand__t', nrMembri + (nrMembri === 1 ? ' membru' : ' membri')),
          el('span.gosprand__sp'),
          /* ca la cartela beneficiarului: „⋯” → Editare, în fereastra „Editați gospodăria” */
          editabil
            ? ES.butonRand('gosp-' + gLegata.id, 'Acțiuni pentru ' + gLegata.id, function () {
                return [ { ico: 'pencil', text: 'Editare',
                  onclick: function () { ScreenHousehold.editeazaGospodaria(gLegata, rrLoc); } } ];
              })
            : null
        ])
      : null;

    var eroare = editabil && st.erGosp && !gospodarieCompletata(c);
    return el('div.card.gospsec' + (eroare ? '.is-invalid' : ''), [
      el('div.card__head', el('div', [
        el('h2', editabil ? [ 'Membrii familiei în gospodărie', el('span.req', '*') ] : 'Membrii familiei în gospodărie'),
        eroare ? el('div.field__err', 'Gospodăria este obligatorie.') : null
      ])),
      el('div.card__body', [
        randGospodarie,
        /* Preluarea din registru nu e o confirmare: managerul spune dacă
           beneficiarul mai locuiește acolo sau primește gospodărie proprie. */
        (preluataNeconfirmat() && editabil)
          ? (function () {
              var gp = preluataNeconfirmat();
              var alteCazuri = Household.cazuri(gp).filter(function (x) { return x.id !== c.id; });
              return el('div.alert.alert--info.mb-12', [ el('span.alert__ico', 'ℹ'),
                el('div', [
                  el('div', { html: 'Beneficiarul figurează ca membru în <b>' + gp.id + '</b> (' +
                    gp.adresa + '), împreună cu ' + (gp.membri.length - 1) + ' alte persoane. ' +
                    'Confirmă că locuiește acolo — sau creează-i o gospodărie proprie.' }),
                  alteCazuri.length
                    ? el('div.mt-8', el('span.badge.badge--warn',
                        'Gospodăria e folosită și de cazul ' +
                        alteCazuri.map(function (x) { return x.id; }).join(', ')))
                    : null,
                  el('div.hstack.mt-12', [
                    el('button.btn.btn--primary', {
                      onclick: function () { confirmaApartenenta(gp); } },
                      '✓ Confirmă apartenența'),
                    el('button.btn', {
                      onclick: function () { desprindeInGospodarieNoua(gp); } },
                      '⌂ Gospodărie separată')
                  ])
                ]) ]);
            })()
          : null,
        /* Gospodăria e definită prin adresa fizică unică: dacă nu a venit din
           cartelă, se completează aici, altfel entitatea rămâne neidentificabilă. */
        (gLegata && !gLegata.adresa && editabil)
          ? el('div.alert.alert--warn.mb-12', [ el('span.alert__ico', '⚠'),
              el('div', [
                el('div', { html: '<b>Gospodăria nu are adresă.</b> Cartela beneficiarului ' +
                  'nu are adresa completată, deci nu s-a putut prelua. Completeaz-o aici — ' +
                  'gospodăria se identifică prin adresa fizică unică.' }),
                el('button.btn.btn--sm.mt-8', {
                  onclick: function () { ScreenHousehold.editeazaGospodaria(gLegata, rrLoc); } },
                  'Completează adresa gospodăriei')
              ]) ])
          : null,
        membri.length
          ? el('div', membri.map(function (m, i) {
              return panelPersoana({ m: m, idx: i, lista: membri, caz: c,
                editabil: editabil, rrLoc: rrLoc, cuDocument: true,
                eticheta: 'Membru',
                editeazaCartela: function (membru) { editeazaCartelaMembrului(membru); },
                stergeMembru: function (membru) { scoateMembru(membru); } });
            }))
          : null,
        editabil
          ? el('div.hstack.mt-12', [
              /* Acelasi buton, doua stari: pana exista gospodarie creeaza
                 gospodaria pe beneficiarul cazului; dupa, adauga membri. */
              gLegata
                ? el('button.btn', { type: 'button', onclick: membruNou }, [ Icons.el('circlePlus'), 'Adaugă membru' ])
                : el('button.btn.btn--primary', { type: 'button', onclick: membruNou },
                    [ Icons.el('house'), 'Creează gospodăria' ]),
              /* Asocierea are sens doar cât timp cazul nu are gospodărie: din
                 clipa în care are una — aleasă sau creată pe beneficiar —
                 componența se editează acolo, nu se schimbă entitatea. */
              (gLegata || membri.length)
                ? null
                : el('button.btn', { type: 'button', onclick: asociazaGospodarie },
                    [ Icons.el('link'), 'Asociază gospodărie existentă' ])
            ])
          : null
      ])
    ]);
  }

  /* ------------------------------------------------ 3. evaluare complexă */
  function fazaEvalComplexa(c, rr) {
    var ev = c.evalComplexa || (c.evalComplexa = { risks: [], emd: [] });
    var blocat = Semnatura.blocat(ev);

    var box = el('fieldset.formlock', { disabled: blocat }, [
      detaliiBeneficiar(c, false),
      el('div.card', [
        el('div.card__head', el('h2', 'Detaliile evaluării complexe')),
        el('div.card__body', [
          el('div.formgrid', [
            UI.field({ label: 'Data completării', obligatoriu: true, tip: 'date', value: ev.data || '',
              onchange: function (e) { ev.data = e.target.value; } })
          ]),
          el('div.mt-12', UI.field({ label: 'Comentarii', tip: 'textarea', rows: 3, wide: true,
            value: ev.comentarii || '', onchange: function (e) { ev.comentarii = e.target.value; } }))
        ])
      ])
    ]);

    box.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Vulnerabilități')),
      el('div.card__body', [
        el('div', (ev.risks || []).map(function (r) { return cardVulnerabilitate(r, c, rr, false); })),
        el('button.btn.mt-12', { onclick: function () { adaugaVulnerabilitate(ev, rr, 'ComplexEvaluation'); } },
          '⊕ Adaugă vulnerabilitate')
      ])
    ]));

    var formulareEc = FormularePas.sectiune(c, 'ComplexEvaluation', rr);
    if (formulareEc) box.appendChild(formulareEc);

    box.appendChild(componentaEmd(ev, 'Componența EMD evaluare complexă', rr));

    box.appendChild(subsolCriza(c, ev, rr));
    box.appendChild(subsolAcord(c));

    return el('div', [
      blocat ? Semnatura.bandaBlocat(ev) : null,
      box,
      Semnatura.sectiune({ caz: c, ev: ev, formular: 'Evaluare complexă', rr: rr,
        semnatari: Semnatura.semnatari(c, ev), jurnal: function (tip, titlu, campuri) { jurnal(c, tip, titlu, campuri); } }),
      actiuniFaza(c, rr)
    ]);
  }

  /* --------------------------------------------------- 4. elaborare PIA */
  function fazaPia(c, rr) {
    var pia = c.pia || (c.pia = { risks: [] });
    var blocatPia = Semnatura.blocat(pia);

    var box = el('fieldset.formlock', { disabled: blocatPia }, [ detaliiBeneficiar(c, false) ]);

    box.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Detalii planului individualizat de asistență')),
      el('div.card__body', el('div.formgrid', [
        UI.field({ label: 'Data completării', obligatoriu: true, tip: 'date', value: pia.data || '',
          onchange: function (e) { pia.data = e.target.value; } })
      ]))
    ]));

    (pia.risks || []).forEach(function (r) {
      box.appendChild(el('div.card', [
        el('div.card__head', el('h2', r.den)),
        el('div.card__body', [
          el('div', (r.interventionMeasures || []).map(function (m) { return formularMasura(m, 'pia', rr); })),
          el('button.btn.mt-12', { onclick: function () { adaugaMasura(r, rr); } },
            '⊕ Adaugă măsuri de intervenție')
        ])
      ]));
    });

    var formularePia = FormularePas.sectiune(c, 'PiaPreparation', rr);
    if (formularePia) box.appendChild(formularePia);

    box.appendChild(subsolCriza(c, pia, rr));
    box.appendChild(subsolAcord(c));
    return el('div', [
      blocatPia ? Semnatura.bandaBlocat(pia) : null,
      box,
      Semnatura.sectiune({ caz: c, ev: pia, formular: 'Elaborare PIA', rr: rr,
        semnatari: Semnatura.semnatari(c, pia), jurnal: function (tip, titlu, campuri) { jurnal(c, tip, titlu, campuri); } }),
      actiuniFaza(c, rr)
    ]);
  }

  /* ------------------------------------------ 5. monitorizare și revizuire */
  function fazaMonitorizare(c, rr) {
    var mon = c.monitorizare || (c.monitorizare = { versiuni: [], risks: [] });
    /* La monitorizare, gospodăria se vede în split, lângă cartelă. Secțiunea
       „Membrii gospodăriei" stă sub detaliile monitorizării: în vizualizare
       e doar de consultare, iar în formularul unei monitorizări noi (Acțiuni →
       Monitorizare și Revizuire) se editează ca la evaluarea inițială. Pornește de la componența lăsată de monitorizarea precedentă
       și nu e obligatoriu de completat. */
    var box = el('div', [ detaliiBeneficiar(c, true) ]);

    box.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Detalii Monitorizare și Revizuire')),
      el('div.card__body', st.monitorizareNoua
        ? el('div', [
            el('p.t-sm.t-mute.mt-0', 'Versiunea: ' + ((mon.versiuni || []).length)),
            el('div.formgrid', [
              UI.field({ label: 'Data completării', obligatoriu: true, tip: 'date' }),
              UI.field({ label: 'Canal de monitorizare', obligatoriu: true, tip: 'select',
                optiuni: NOM.canalMonitorizare })
            ])
          ])
        : ((mon.versiuni || []).length
            ? el('ul.tl', mon.versiuni.map(function (v) {
                return el('li', [ el('div.tl__t', 'Versiunea ' + v.versiune),
                                  el('div.tl__m', UI.dataRo(v.data) + ' · ' + v.canal +
                                    (v.gospodarie ? ' · gospodăria ' + v.gospodarie.id + ', ' +
                                      v.gospodarie.membri + (v.gospodarie.membri === 1 ? ' membru' : ' membri') : '')) ]);
              }))
            : el('p.t-mute.mt-0', 'Nu s-a efectuat nicio monitorizare și revizuire')))
    ]));

    /* În vizualizare secțiunea e doar de consultare; în formularul unei
       monitorizări noi se editează. */
    box.appendChild(st.monitorizareNoua
      ? membriiGospodariei(c, rr, { editabil: true })
      : membriiGospodariei(c, rr, { registru: true }));

    (mon.risks || []).forEach(function (r) {
      box.appendChild(el('div.card', [
        el('div.card__head', el('h2', r.den)),
        el('div.card__body', [
          el('div', (r.interventionMeasures || []).map(function (m) {
            return st.monitorizareNoua ? formularMasura(m, 'monitorizare', rr) : cardMasura(m);
          })),
          st.monitorizareNoua
            ? el('button.btn.mt-12', { onclick: function () { adaugaMasura(r, rr); } },
                '⊕ Adaugă măsuri de intervenție')
            : null
        ])
      ]));
    });

    if (st.monitorizareNoua) {
      /* Formularele apar când se face monitorizarea: „Monitorizare și revizuire PIA” sau,
         după adăugarea unui risc nou, doar formularul lui de evaluare complexă. */
      box.appendChild(el('button.btn.mt-12.mb-16', { onclick: function () { adaugaVulnerabilitate(mon, rr, 'PiaExecution'); } },
        '⊕ Adaugă vulnerabilitate'));
      var formulareMon = FormularePas.sectiune(c, 'PiaExecution', rr);
      if (formulareMon) box.appendChild(formulareMon);
      /* Semnăturile monitorizării noi: beneficiarul și managerul de caz (obligatorii) și
         membrii EMD ai monitorizării (opțional). Monitorizarea se adaugă doar cu semnăturile
         obligatorii; „Anulare" renunță și la EMD, și la semnături. */
      var evMon = mon.nou || (mon.nou = {});
      box.appendChild(componentaEmd(evMon, 'Componența EMD monitorizare și revizuire', rr));
      var semnMon = Semnatura.semnatari(c, evMon, { emdOptional: true });
      box.appendChild(Semnatura.sectiune({ caz: c, ev: evMon, formular: 'Monitorizare și revizuire PIA', rr: rr,
        semnatari: semnMon, faraFinalizare: true, jurnal: function (tip, titlu, campuri) { jurnal(c, tip, titlu, campuri); } }));
      var semnatMon = Semnatura.complet(evMon, semnMon);
      box.appendChild(el('div.formactions', [
        el('button.btn', { onclick: function () {
          /* renunțarea anulează și ce s-a schimbat în gospodărie în acest formular,
             inclusiv vulnerabilitățile adăugate în el */
          restaureazaGospodaria(c);
          mon.risks = (mon.risks || []).filter(function (r) { return !r.inLucru; });
          delete mon.nou;
          st.monitorizareNoua = false; rr();
        } }, 'Anulare'),
        el('button.btn.btn--primary', { disabled: !semnatMon,
          title: semnatMon ? '' : 'Sunt necesare toate semnăturile', onclick: function () {
          if (!semnatMon) return;
          if (!cereGospodaria(c, rr)) return;
          mon.versiuni = mon.versiuni || [];
          (mon.risks || []).forEach(function (r) { delete r.inLucru; });
          var gMon = gospodariaCazului(c);
          mon.versiuni.push({ versiune: mon.versiuni.length, data: '2026-08-20', canal: 'Vizită la domiciliu',
            gospodarie: gMon ? { id: gMon.id, membri: (gMon.membri || []).length } : null,
            emd: evMon.emd, semnare: evMon.semnare });
          delete mon.nou;
          st.gospInainte = null;
          c.ultimaMonitorizare = '2026-08-20';
          jurnal(c, 'creare', 'Creare', [ { den: 'Data revizuirii', nou: '20/08/2026' },
                                          { den: 'Versiune', nou: String(mon.versiuni.length) } ]);
          st.monitorizareNoua = false;
          UI.toast('Monitorizare adăugată', null, 'ok'); rr();
        } }, 'Adaugă')
      ]));
    } else {
      box.appendChild(subsolCriza(c, mon, rr));
      box.appendChild(subsolAcord(c));
      box.appendChild(el('div.formactions', [
        el('button.btn.btn--primary', { onclick: function () { st.tab = 'Execution'; rr(); } }, 'Închide cazul')
      ]));
      if (st.istoricSemnaturi && (mon.versiuni || []).length) box.appendChild(istoricSemnaturiMonitorizare(mon));
    }
    return box;
  }

  /* Semnăturile fiecărei monitorizări, pe versiuni, ca „Măsurile arhivate":
     se afișează din Acțiuni → Afișează istoricul semnăturilor, sub „Închide cazul";
     cea mai recentă versiune sus. */
  function istoricSemnaturiMonitorizare(mon) {
    return el('div.card.mt-16', { 'data-istoric-semnaturi': '' }, [
      el('div.card__head', el('h2', 'Istoric semnături')),
      el('div.card__body', mon.versiuni.slice().reverse().map(function (v, i) {
        var semn = (v.semnare && v.semnare.semnaturi) || [];
        return el('details.masura', { 'data-versiune': v.versiune, open: i === 0 }, [
          el('summary.masura__head', el('b', 'Versiunea ' + v.versiune)),
          el('div.masura__body', [
            el('div.formgrid', [
              el('div.masura__k', [ el('b', 'Data completării: '), v.data ? UI.dataRo(v.data) : '—' ]),
              el('div.masura__k', [ el('b', 'Canal de monitorizare: '), v.canal || '—' ])
            ]),
            el('details.masura__ist', [
              el('summary', 'Semnături'),
              el('div.masura__istbody', semn.length
                ? el('ul.tl', semn.map(function (x) {
                    return el('li', { 'data-semnatura': x.calitate }, [ el('div.tl__t', x.nume), el('div.tl__m', x.calitate) ]);
                  }))
                : el('p.t-mute.mt-0', 'Monitorizarea nu a fost semnată.'))
            ])
          ])
        ]);
      }))
    ]);
  }

  /* --------------------------------------------------- 6. închiderea cazului */
  function fazaInchidere(c, rr) {
    var d = c.inchidere || c._inchidereNoua || (c._inchidereNoua = { data: '2026-08-20', motiv: '', concluzii: '' });
    /* La închiderea cazului semnează doar beneficiarul; cazul se închide doar semnat. */
    var semnInch = Semnatura.semnatari(c, d, { doarBeneficiar: true });
    var semnatInch = Semnatura.complet(d, semnInch);

    return el('div', [
      detaliiBeneficiar(c, false),
      el('div.card', [
        el('div.card__head', el('h2', 'Detaliile finalizării')),
        el('div.card__body', [
          el('div.formgrid', [
            UI.field({ label: 'Data închiderii', obligatoriu: true, tip: 'date', value: d.data,
              readonly: c.status !== 'Activ',
              onchange: function (e) { d.data = e.target.value; } })
          ]),
          el('div.mt-12', UI.field({ label: 'Motivul închiderii', obligatoriu: true, tip: 'select',
            value: d.motiv, optiuni: NOM.motivInchidere, wide: true,
            onchange: function (e) { d.motiv = e.target.value; } })),
          el('div.mt-12', UI.field({ label: 'Concluzii', tip: 'textarea', rows: 4, wide: true,
            value: d.concluzii, onchange: function (e) { d.concluzii = e.target.value; } }))
        ])
      ]),
      Semnatura.sectiune({ caz: c, ev: d, formular: 'Închiderea cazului', rr: rr, semnatari: semnInch,
        faraFinalizare: true, doarCitire: c.status !== 'Activ', jurnal: function (tip, titlu, campuri) { jurnal(c, tip, titlu, campuri); } }),
      c.status !== 'Activ'
        ? el('div.alert.alert--info', [ el('span.alert__ico', 'ℹ'), el('div', 'Cazul este închis.') ])
        : el('div.formactions', [
            el('button.btn.btn--primary', { disabled: !semnatInch,
              title: semnatInch ? '' : 'Este necesară semnătura beneficiarului', onclick: function () {
              if (!semnatInch) return;
              if (!d.motiv) { UI.toast('Motivul închiderii este obligatoriu', null, 'warn'); return; }
              c.inchidere = d; delete c._inchidereNoua; c.status = 'Închis planificat'; c.etapa = 'Execution';
              jurnal(c, 'modificare', 'Modificare',
                [ { den: 'Etapa', vechi: 'Monitorizare și revizuire PIA', nou: 'Închiderea cazului' } ]);
              UI.toast('Caz închis', 'Cod ' + c.id, 'ok'); rr();
            } }, 'Închide cazul')
          ])
    ]);
  }

  /* ---------------------------------------------------- măsuri și vulnerabilități */
  function cardVulnerabilitate(r, c, rr, doarCitire) {
    return el('div.vulncard', [
      el('div.vulncard__head', [
        el('b', r.den),
        el('div.hstack', [
          radio('conf-' + r.den, 'Confirmat', r.confirmed !== false, function () { r.confirmed = true; rr(); }),
          radio('conf-' + r.den, 'Infirmat', r.confirmed === false, function () { r.confirmed = false; rr(); })
        ])
      ]),
      el('div.vulncard__body', [
        el('div', (r.interventionMeasures || []).map(function (m) { return cardMasura(m); })),
        doarCitire ? null : el('div.dropup', [
          el('button.btn.btn--sm', { onclick: function () { alegeTipMasura(r, rr); } },
            '⊕ Adaugă măsuri de intervenție')
        ]),
        (r.interventionMeasures || []).length ? null
          : el('p.t-err.mt-8', 'Măsuri de intervenție sunt obligatorii')
      ])
    ]);
  }

  function radio(nume, eticheta, activ, onclick) {
    return el('label.radio', [
      el('input', { type: 'radio', name: nume, checked: activ, onchange: onclick }),
      el('span', eticheta)
    ]);
  }

  /* Măsura, în mod de consultare — ca în „Monitorizare și revizuire PIA". */
  function cardMasura(m) {
    return el('div.masura', [
      el('div.masura__head', [
        el('b', m.locationName || m.serviciu || '—'),
        m.statut ? el('span.badge.badge--info', m.statut) : null
      ]),
      el('div.masura__body', [
        el('div.masura__k', [ el('b', 'Tip măsură: '), m.type || '—' ]),
        el('div.masura__k', [ el('b', 'Tip Management de caz: '), m.tipManagement || 'Familial' ]),
        el('div.masura__k', [ el('b', 'Perioada: '),
          (m.deLa ? UI.dataRo(m.deLa) : '—') + (m.nedeterminata ? ' - pe durata vieții'
            : (m.panaLa ? ' - ' + UI.dataRo(m.panaLa) : '')) ]),
        el('div.masura__k', [ el('b', 'Comentarii: '), m.comentarii || '—' ]),
        el('div.masura__k', [ el('b', 'Responsabil de activitatea PIA: '),
          m.responsabilManager === false ? (m.responsabil || '—') : 'Manager de caz' ]),
        el('details.masura__ist', [
          el('summary', 'Istoric comentarii'),
          el('div.masura__istbody', (m.istoricComentarii || []).length
            ? el('ul.tl', m.istoricComentarii.map(function (h) {
                return el('li', [ el('div.tl__t', h.text), el('div.tl__m', UI.dataOra(h.data)) ]);
              }))
            : el('p.t-mute.mt-0', 'Fără comentarii anterioare'))
        ])
      ])
    ]);
  }

  /* Măsura, în mod de completare. `context` schimbă câmpurile cerute. */
  function formularMasura(m, context, rr) {
    return el('div.masura.masura--form', [
      el('div.masura__head', el('b', m.locationName || m.serviciu || '—')),
      el('div.masura__body', [
        context === 'pia' ? el('div.hstack.mb-8', [
          radio('m-' + (m.locationName || ''), 'Confirmat', m.confirmed !== false, function () { m.confirmed = true; }),
          radio('m-' + (m.locationName || ''), 'Infirmat', m.confirmed === false, function () { m.confirmed = false; })
        ]) : null,
        el('div.masura__k', [ el('b', 'Tip măsură: '), m.type || '—' ]),
        context === 'monitorizare'
          ? el('div.masura__k', [ el('b', 'Tip Management de caz: '), m.tipManagement || 'Familial' ])
          : null,
        el('label.check.mt-8', [
          el('input', { type: 'checkbox', checked: !!m.nedeterminata,
            onchange: function (e) { m.nedeterminata = e.target.checked; rr(); } }),
          el('span', 'Bifați această opțiune dacă măsura se aplică pe o perioadă nedeterminată')
        ]),
        el('div.formgrid3.mt-8', [
          context === 'monitorizare'
            ? UI.field({ label: 'Statut', obligatoriu: true, tip: 'select', value: m.statut || 'Nou',
                optiuni: NOM.statutMasura, onchange: function (e) { m.statut = e.target.value; } })
            : UI.field({ label: 'Tip Management de caz', obligatoriu: true, tip: 'select',
                value: m.tipManagement || '', optiuni: NOM.tipManagementCaz,
                onchange: function (e) { m.tipManagement = e.target.value; } }),
          UI.field({ label: 'Perioada de la', obligatoriu: true, tip: 'date', value: m.deLa || '',
            onchange: function (e) { m.deLa = e.target.value; } }),
          UI.field({ label: 'Perioada până la', obligatoriu: true, tip: 'date', value: m.panaLa || '',
            readonly: !!m.nedeterminata, onchange: function (e) { m.panaLa = e.target.value; } })
        ]),
        el('div.mt-8', UI.field({ label: 'Comentarii', tip: 'textarea', rows: 2, wide: true,
          value: m.comentarii || '', onchange: function (e) { m.comentarii = e.target.value; } })),
        el('label.check.mt-8', [
          el('input', { type: 'checkbox', checked: m.responsabilManager !== false,
            onchange: function (e) { m.responsabilManager = e.target.checked; rr(); } }),
          el('span', 'Bifați această opțiune dacă responsabil pe activitate va fi managerul de caz')
        ]),
        m.responsabilManager === false
          ? UI.field({ label: 'Responsabil de activitatea PIA', tip: 'select', value: m.responsabil || '',
              optiuni: NOM.responsabilPIA,
              onchange: function (e) { m.responsabil = e.target.value; } })
          : el('div.masura__k.mt-8', [ el('b', 'Responsabil de activitatea PIA: '), 'Manager de caz' ])
      ])
    ]);
  }

  function alegeTipMasura(r, rr) {
    var m = UI.modal({
      titlu: 'Adaugă măsuri de intervenție',
      body: el('div.vstack', NOM.tipMasura.map(function (t) {
        return el('button.btn', { onclick: function () {
          m.close(); adaugaMasuraDeTip(r, t, rr);
        } }, t);
      })),
      actiuni: [ { text: 'Anulare', onclick: function () { m.close(); } } ]
    });
  }

  function adaugaMasuraDeTip(r, tip, rr) {
    var serviciu = NOM.serviciuReferire[0];
    var m = UI.modal({
      titlu: tip,
      body: el('div.formgrid', [
        el('div.span-2', UI.field({ label: 'Serviciu / instituție', tip: 'select',
          optiuni: NOM.serviciuReferire,
          onchange: function (e) { serviciu = e.target.value; } }))
      ]),
      actiuni: [
        { text: 'Anulare', onclick: function () { m.close(); } },
        { text: 'Adaugă', tip: 'primary', onclick: function () {
            r.interventionMeasures = r.interventionMeasures || [];
            r.interventionMeasures.push({
              type: tip, locationName: serviciu, statut: 'Nou',
              tipManagement: 'Familial', deLa: '2026-08-20', panaLa: '', nedeterminata: true,
              comentarii: '', responsabilManager: true, istoricComentarii: []
            });
            m.close(); UI.toast('Măsură adăugată', tip, 'ok'); rr();
          } }
      ]
    });
  }

  function adaugaMasura(r, rr) { alegeTipMasura(r, rr); }

  function adaugaVulnerabilitate(ev, rr, pas) {
    var aleasa = '';
    var m = UI.modal({
      titlu: 'Adaugă vulnerabilitate',
      body: el('div.formgrid', [
        el('div.span-2', UI.field({ label: 'Vulnerabilitate', tip: 'select',
          optiuni: NOM.vulnerabilitate,
          onchange: function (e) { aleasa = e.target.value; } }))
      ]),
      actiuni: [
        { text: 'Anulare', onclick: function () { m.close(); } },
        { text: 'Adaugă', tip: 'primary', onclick: function () {
            if (!aleasa) return;
            ev.risks = ev.risks || [];
            if (!ev.risks.some(function (r) { return r.den === aleasa; })) ev.risks.push(FormularePas.riscNou(aleasa, pas));
            m.close(); rr();
          } }
      ]
    });
  }

  /* Componența EMD a pasului, ca în platformă: fiecare membru e un panel „EMD”
     cu Categoria, Funcția, Prenume, Nume, Telefon, Email și coșul de ștergere.
     Cu prenumele și numele completate, membrul primește rândul lui în „Semnătura formularului”. */
  function componentaEmd(ev, titlu, rr) {
    ev.emd = (ev.emd || []).filter(function (m) { return m && typeof m === 'object'; });
    ev.emd.forEach(function (m) { if (!m.id) m.id = 'emd' + Math.random().toString(36).slice(2, 9); });
    return el('div.card', { 'data-emd': titlu }, [
      el('div.card__head', el('h2', titlu)),
      el('div.card__body', [
        el('div', ev.emd.map(function (m, i) {
          var functii = NOM.functiiEmd[m.categoria] || [];
          return el('div.card.mb-12.panelmembru.emdpanel', [
            el('div.card__head', [
              el('h4.panelmembru__t', 'EMD'),
              el('button.btn.btn--sm.btn--ghost.membrurand__del', { type: 'button', title: 'Șterge', 'aria-label': 'Șterge',
                onclick: function () { ev.emd.splice(i, 1); rr(); } }, Icons.el('trash2'))
            ]),
            el('div.card__body', el('div.formgrid', [
              UI.field({ label: 'Categoria', tip: 'select', value: m.categoria, optiuneGoala: 'Selectează categoria',
                optiuni: NOM.categoriiEmd, onchange: function (e) { m.categoria = e.target.value; m.functia = ''; rr(); } }),
              UI.field({ label: 'Funcția', tip: 'select', value: m.functia, optiuneGoala: 'Selectează funcția',
                optiuni: functii, onchange: function (e) { m.functia = e.target.value; } }),
              UI.field({ label: 'Prenume', value: m.prenume, onchange: function (e) { m.prenume = e.target.value; rr(); } }),
              UI.field({ label: 'Nume', value: m.nume, onchange: function (e) { m.nume = e.target.value; rr(); } }),
              el('div.field', [
                el('label', 'Telefon'),
                el('div.phone', [
                  el('span.phone__pre', '+373'),
                  el('input.phone__in', { value: m.telefon || '', oninput: function (e) { m.telefon = e.target.value; } })
                ])
              ]),
              UI.field({ label: 'Email', tip: 'email', value: m.email, oninput: function (e) { m.email = e.target.value; } })
            ]))
          ]);
        })),
        el('button.btn', { type: 'button', onclick: function () {
          ev.emd.push({ id: 'emd' + Math.random().toString(36).slice(2, 9), categoria: '', functia: '',
                        prenume: '', nume: '', telefon: '', email: '' });
          rr();
        } }, [ Icons.el('circlePlus'), 'Adaugă membru EMD' ])
      ])
    ]);
  }

  /* ------------------------------------------------------------- subsoluri */
  function subsolCriza(c, obiect, rr) {
    var box = el('div.mt-16', [
      el('label.toggle.toggle--left', [
        el('span', 'Intervenție de criză'),
        el('input', { type: 'checkbox', checked: !!c.interventieCriza,
          onchange: function (e) { c.interventieCriza = e.target.checked; rr(); } })
      ])
    ]);
    if (c.interventieCriza) {
      box.appendChild(el('div.card.mt-8', [
        el('div.card__head', el('h2', 'Măsurile întreprinse')),
        el('div.card__body', UI.field({ tip: 'textarea', rows: 3, wide: true,
          value: obiect.masuriIntreprinse || '',
          onchange: function (e) { obiect.masuriIntreprinse = e.target.value; } }))
      ]));
    }
    return box;
  }

  function subsolAcord(c) {
    return el('label.check.mt-12.is-locked', [
      el('input', { type: 'checkbox', checked: !c.faraAcordDate, disabled: true }),
      el('span', 'Acordul de prelucrare a datelor cu caracter personal a fost semnat și este la manager de caz')
    ]);
  }

  function actiuniFaza(c, rr) {
    return el('div.formactions', [
      el('button.btn', { onclick: function () { UI.toast('Salvat', null, 'ok'); } }, 'Salvare'),
      el('button.btn.btn--primary', { onclick: function () { pasulUrmator(c, rr); } }, 'Următorul pas')
    ]);
  }

  function pasulUrmator(c, rr) {
    if (st.tab === 'InitialEvaluation' && !cereGospodaria(c, rr)) return;
    var ordine = DB.etapeCaz.map(function (f) { return f.key; });
    var i = ordine.indexOf(st.tab);
    if (i < 0 || i >= ordine.length - 1) return;
    var urm = DB.etapeCaz[i + 1];
    jurnal(c, 'modificare', 'Modificare', [ { den: 'Etapa', vechi: DB.etapaDen(c), nou: urm.den } ]);
    c.etapa = urm.key;
    st.tab = urm.key;
    UI.toast('Etapă avansată', urm.den, 'ok');
    rr();
  }

  /* -------------------------------------------------- panoul de activitate */
  function panouActivitate(c) {
    var ico = { creare: '🗎', modificare: '✎', vizualizare: '👁' };
    return el('div.activitypanel', (c.activitate || []).slice().reverse().map(function (a) {
      var u = DB.user(a.user);
      return el('div.actitem', [
        el('div.actitem__head', [
          el('span.actitem__ico', ico[a.tip] || '•'),
          el('b', u ? u.nume : a.user), el('span', ' ' + a.titlu)
        ]),
        el('div.actitem__time', UI.dataOra(a.data)),
        el('div.actitem__fields', (a.campuri || []).map(function (f) {
          return el('div.actfield', [
            el('div.actfield__k', f.den),
            el('div.actfield__v', [
              f.vechi ? el('span.pill.pill--vechi', f.vechi) : null,
              f.vechi ? el('span.actfield__arrow', '→') : null,
              el('span.pill.pill--nou', f.nou)
            ])
          ]);
        }))
      ]);
    }));
  }

  function jurnal(c, tip, titlu, campuri) {
    c.activitate = c.activitate || [];
    c.activitate.push({ tip: tip, user: App.rol().utilizator, data: UI.acum(), titlu: titlu, campuri: campuri });
  }

  /* ------------------------------------------------- suspendarea cazului */
  /* UC-CASE3-18. Suspendă și reactivează: Managerul de caz ASC și Șeful ASC.
     Fără date de început/sfârșit — reactivarea e manuală. Pe un caz suspendat
     meniul păstrează doar Reactivare și Tipărire; dosarele PIS ale cazului
     trec în Suspendat și revin la statutul avut la reactivare. */
  var ROLURI_SUSPENDARE = ['mc_asc', 'sef_asc'];

  function actiuniDisponibile(c) {
    var poate = ROLURI_SUSPENDARE.indexOf(App.rol().id) !== -1;
    if (c.status === 'Suspendat') {
      return (poate ? [ { key: 'reactiveaza', den: 'Reactivează cazul', ico: '▶' } ] : [])
        .concat(ScreenCasesProd.ACTIUNI.filter(function (a) { return a.key === 'tiparire' || a.key === 'tiparireEtapa'; }));
    }
    var lista = ScreenCasesProd.ACTIUNI.slice();
    if (c.monitorizare && (c.monitorizare.versiuni || []).length) {
      lista.splice(2, 0, { key: 'istoricSemnaturi', ico: '🗄',
        den: st.istoricSemnaturi ? 'Ascunde istoricul semnăturilor' : 'Afișează istoricul semnăturilor' });
    }
    if (poate && c.status === 'Activ') {
      lista.splice(lista.length - 2, 0, { key: 'suspenda', den: 'Suspendă cazul', ico: '⏸' });
    }
    return lista;
  }

  function dosarePis(c) {
    return (DB.cazuriPis || []).filter(function (p) { return p.caz === c.id; });
  }
  var PIS_INCHIS = ['Închis planificat', 'Închis neplanificat', 'Neadmis'];

  function suspendaCazul(c, rr) {
    var d = { motiv: '', comentariu: '' };
    var pis = dosarePis(c).filter(function (p) { return PIS_INCHIS.indexOf(p.statutGeneral) === -1; });
    var m = UI.modal({ titlu: 'Suspendarea cazului', sub: 'Caz ID ' + c.id + ' · ' + (c.beneficiar || ''),
      body: el('div', [
        el('div.formgrid', [
          UI.field({ label: 'Motivul', obligatoriu: true, tip: 'select', wide: true,
            optiuni: DB.motiveSuspendarePis,
            onchange: function (e) { d.motiv = e.target.value; act(); } })
        ]),
        el('div.mt-12', UI.field({ label: 'Comentarii', tip: 'textarea', rows: 3, wide: true,
          oninput: function (e) { d.comentariu = e.target.value; } })),
        pis.length ? el('div.alert.alert--warn.mt-12', el('div', [
          'Dosarele PIS ale cazului trec în statutul Suspendat: ',
          el('b', pis.map(function (p) { return p.id; }).join(', ')), '.'
        ])) : null
      ]) });
    function act() {
      m.setActiuni([
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Suspendă cazul', tip: 'primary', disabled: !d.motiv, onclick: function () {
          if (!d.motiv) return;
          var eu = App.rol().utilizator;
          c.statusAnterior = c.status;
          c.status = 'Suspendat';
          c.suspendare = { motiv: d.motiv, comentariu: d.comentariu.trim(), data: UI.acum(), user: eu, pis: [] };
          pis.forEach(function (p) {
            c.suspendare.pis.push({ id: p.id, statut: p.statutGeneral });
            p.statutGeneral = 'Suspendat';
            if (p.referire && p.referire.istoric) p.referire.istoric.push({ data: UI.acum(),
              text: 'Serviciul a fost suspendat odată cu cazul ' + c.id + ' — ' + d.motiv });
          });
          jurnal(c, 'modificare', 'Suspendare caz', [
            { den: 'Statut', vechi: c.statusAnterior, nou: 'Suspendat' },
            { den: 'Motiv', nou: d.motiv }
          ].concat(d.comentariu.trim() ? [ { den: 'Comentarii', nou: d.comentariu.trim() } ] : [])
           .concat(pis.length ? [ { den: 'Dosare PIS suspendate', nou: pis.map(function (p) { return p.id; }).join(', ') } ] : []));
          notificaSefStas(c, 'Caz suspendat', 'a suspendat cazul', 'Motiv: ' + d.motiv + '.');
          m.close();
          UI.toast('Caz suspendat', 'Șeful STAS a fost notificat.', 'ok');
          rr();
        } }
      ]);
    }
    act();
  }

  function reactiveazaCazul(c, rr) {
    var com = '';
    var m = UI.modal({ titlu: 'Reactivarea cazului', sub: 'Caz ID ' + c.id + ' · ' + (c.beneficiar || ''),
      body: el('div', [
        el('p.mt-0', 'Cazul redevine activ, iar dosarele PIS suspendate odată cu el revin la statutul avut înainte.'),
        UI.field({ label: 'Comentarii', tip: 'textarea', rows: 3, wide: true,
          oninput: function (e) { com = e.target.value; } })
      ]),
      actiuni: [
        { text: 'Anulează', onclick: function () { m.close(); } },
        { text: 'Reactivează cazul', tip: 'primary', onclick: function () {
          var s = c.suspendare || {};
          var eu = App.rol().utilizator;
          (s.pis || []).forEach(function (x) {
            var p = DB.cazPis(x.id);
            if (p && p.statutGeneral === 'Suspendat') {
              p.statutGeneral = x.statut;
              if (p.referire && p.referire.istoric) p.referire.istoric.push({ data: UI.acum(),
                text: 'Serviciul a fost reactivat odată cu cazul ' + c.id });
            }
          });
          c.istoricSuspendari = c.istoricSuspendari || [];
          c.istoricSuspendari.push({ motiv: s.motiv, comentariu: s.comentariu, suspendatLa: s.data, suspendatDe: s.user,
            reactivatLa: UI.acum(), reactivatDe: eu, comentariuReactivare: com.trim(),
            pis: (s.pis || []).map(function (x) { return x.id; }) });
          c.status = c.statusAnterior || 'Activ';
          delete c.suspendare; delete c.statusAnterior;
          jurnal(c, 'modificare', 'Reactivare caz', [
            { den: 'Statut', vechi: 'Suspendat', nou: c.status }
          ].concat(com.trim() ? [ { den: 'Comentarii', nou: com.trim() } ] : []));
          notificaSefStas(c, 'Caz reactivat', 'a reactivat cazul', com.trim() ? 'Comentarii: ' + com.trim() : '');
          m.close();
          UI.toast('Caz reactivat', 'Șeful STAS a fost notificat.', 'ok');
          rr();
        } }
      ] });
  }

  /* Șeful STAS e notificat la suspendare și la reactivare. */
  function notificaSefStas(c, tip, verb, detaliu) {
    var sef = DB.roluri.filter(function (r) { return r.id === 'sef_stas'; })[0];
    DB.notificari.unshift({ id: 'n' + (DB.notificari.length + 1), catre: sef ? sef.utilizator : 'u6',
      tip: tip, data: UI.acum(), citita: false, link: '#/caz/' + c.id,
      text: numeUser(App.rol().utilizator) + ' ' + verb + ' <b>' + c.id + '</b> (' + (c.beneficiar || '') + ').' +
        (detaliu ? ' ' + detaliu : '') });
  }

  function numeUser(id) { var u = DB.user(id); return u ? u.nume : (id || '—'); }

  function bandaSuspendare(c) {
    var s = c.suspendare || {};
    return el('div.alert.alert--warn.mb-12', el('div', [
      el('b', 'Caz suspendat'), ' din ' + UI.dataOra(s.data) + ' de ' + numeUser(s.user) + '. Motiv: ' + (s.motiv || '—') + '.',
      s.comentariu ? el('div.t-sm.mt-8', s.comentariu) : null,
      el('div.t-sm.mt-8', 'Etapele se pot doar consulta până la reactivare.')
    ]));
  }

  function istoricSuspendari(c, rr) {
    var lista = c.istoricSuspendari || [];
    var body = el('div.card__body');
    if (st.istoricSusp) {
      body.appendChild(el('div.tablewrap', el('table.tbl', [
        el('thead', el('tr', [ el('th', 'Motiv'), el('th', 'Suspendat'), el('th', 'Reactivat'), el('th', 'Dosare PIS') ])),
        el('tbody', lista.slice().reverse().map(function (x) {
          return el('tr', [
            el('td', [ el('div', x.motiv), x.comentariu ? el('div.t-sm.t-mute', x.comentariu) : null ]),
            el('td', [ el('div', UI.dataOra(x.suspendatLa)), el('div.t-sm.t-mute', numeUser(x.suspendatDe)) ]),
            el('td', [ el('div', UI.dataOra(x.reactivatLa)), el('div.t-sm.t-mute', numeUser(x.reactivatDe)),
              x.comentariuReactivare ? el('div.t-sm.t-mute', x.comentariuReactivare) : null ]),
            el('td', x.pis && x.pis.length ? x.pis.join(', ') : '—')
          ]);
        }))
      ])));
    }
    return el('div.card.mb-12', [
      el('div.card__head', [
        el('h2', 'Istoric suspendări'),
        el('label.toggle', [
          el('span', UI.nr(lista.length, 'suspendare', 'suspendări')),
          el('input', { type: 'checkbox', checked: !!st.istoricSusp,
            onchange: function (e) { st.istoricSusp = e.target.checked; rr(); } })
        ])
      ]),
      st.istoricSusp ? body : null
    ]);
  }

  /* Gospodăria se editează direct în registru. Ca „Anulare" din formularul de
     monitorizare să nu lase modificări pe jumătate, starea se reține la
     deschiderea formularului și se pune la loc la renunțare. */
  function memoreazaGospodaria(c) {
    st.gospInainte = {
      gospodarii: JSON.stringify(DB.gospodarii),
      beneficiari: JSON.stringify(DB.beneficiari),
      gospodarie: c.gospodarie
    };
  }
  function restaureazaGospodaria(c) {
    var s = st.gospInainte;
    if (!s) return;
    DB.gospodarii.splice.apply(DB.gospodarii, [0, DB.gospodarii.length].concat(JSON.parse(s.gospodarii)));
    DB.beneficiari.splice.apply(DB.beneficiari, [0, DB.beneficiari.length].concat(JSON.parse(s.beneficiari)));
    c.gospodarie = s.gospodarie;
    st.gospInainte = null;
  }

  /* ------------------------------------------------------------- acțiuni */
  function actiune(key, c, rr) {
    if (key === 'suspenda') { suspendaCazul(c, rr); return; }
    if (key === 'reactiveaza') { reactiveazaCazul(c, rr); return; }
    if (key === 'monitorizare') {
      memoreazaGospodaria(c);
      /* fiecare monitorizare are formularele ei: „Monitorizare și revizuire PIA” și
         evaluarea riscului */
      if (c.formulare) (DB.formulareOrdin || []).forEach(function (t) {
        if (t.display.stage === 'PiaExecution') delete c.formulare[t.id];
      });
      st.tab = 'PiaExecution'; st.monitorizareNoua = true; rr(); return;
    }
    if (key === 'inchide') { st.tab = 'Execution'; rr(); return; }
    if (key === 'istoricSemnaturi') {
      st.istoricSemnaturi = !st.istoricSemnaturi; st.tab = 'PiaExecution'; st.monitorizareNoua = false; rr(); return;
    }
    if (key === 'arhivate') { UI.toast('Măsuri arhivate', 'Nu e copiat în machetă.', 'warn'); rr(); return; }
    if (key === 'solicita' || key === 'transfera') {
      UI.toast('Transfer', 'Fluxul de transfer nu e copiat în machetă.', 'warn'); rr(); return;
    }
    /* Tipărire = raportul complet (antet + toate etapele parcurse);
       Tipărire etapă = antet + doar etapa deschisă în tab. */
    if (key === 'tiparire' || key === 'tiparireEtapa') {
      st.printTot = key === 'tiparire'; rr();
      requestAnimationFrame(function () { window.print(); st.printTot = false; rr(); });
      return;
    }
    rr();
  }

  /* ------------------------------------------------------------ documente */
  function renderDocumente(root, params) {
    ScreenCasesProd.pregateste();
    var c = DB.caz(params.id);
    UI.clear(root);
    if (!c) { root.appendChild(el('div.alert.alert--err', 'Cazul nu există.')); return; }
    var rr = function () { renderDocumente(root, params); };
    var d = { data: '2026-08-20', tip: '', comentariu: '', fisier: '' };
    var filtru = '';

    root.appendChild(antetSub(c, 'Documente'));

    root.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Încărcarea documentelor')),
      el('div.card__body', [
        el('div.formgrid', [
          UI.field({ label: 'Data documentului', tip: 'date', value: d.data,
            onchange: function (e) { d.data = e.target.value; } }),
          UI.field({ label: 'Tip document', obligatoriu: true, tip: 'select',
            optiuni: NOM.tipDocument.concat(NOM.motivEditareGospodarie), onchange: function (e) { d.tip = e.target.value; } })
        ]),
        el('div.mt-12', UI.field({ label: 'Comentariu', tip: 'textarea', rows: 2, wide: true,
          onchange: function (e) { d.comentariu = e.target.value; } })),
        el('div.dropzone.mt-12', { onclick: function () {
            if (!d.tip) { UI.toast('Alege tipul documentului', null, 'warn'); return; }
            c.documente.push({ data: d.data, tip: d.tip, comentariu: d.comentariu,
              fisier: d.tip.toLowerCase().replace(/\s+/g, '_') + '.pdf', user: App.rol().utilizator });
            UI.toast('Document încărcat', d.tip, 'ok'); rr();
          } }, [
          el('div.dropzone__ico', '⇧'),
          el('div', 'Plasați fișierele aici sau faceți clic pentru a selecta fișierele'),
          el('small.t-mute', 'Puteți încărca un fișier de 10.00 MB'),
          el('small.t-mute', '.docx, .xlsx, .jpg, .jpeg, .png')
        ])
      ])
    ]));

    root.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Listă de documente')),
      el('div.card__body', [
        el('div.formgrid', [
          UI.field({ label: 'Tip document', tip: 'select', placeholder: 'Selectează ...',
            optiuni: NOM.tipDocument.concat(NOM.motivEditareGospodarie), onchange: function (e) { filtru = e.target.value; rr(); } })
        ]),
        c.documente.length
          ? el('div.mt-12', UI.tabel({
              coloane: [
                { key: 'data', den: 'Data', render: function (x) { return el('span.t-mono', UI.dataRo(x.data)); } },
                { key: 'tip', den: 'Tip document' },
                { key: 'fisier', den: 'Fișier' },
                { key: 'comentariu', den: 'Comentariu', render: function (x) {
                    return x.comentariu ? el('span', x.comentariu) : el('span.t-mute', '—'); } }
              ],
              randuri: c.documente.filter(function (x) { return !filtru || x.tip === filtru; }),
              gol: 'Nu aveți niciun document încărcat.'
            }))
          : el('p.t-mute.mt-12', 'Nu aveți niciun document încărcat.')
      ])
    ]));
  }

  /* ------------------------------------------------------------- sesizări */
  function renderSesizari(root, params) {
    ScreenCasesProd.pregateste();
    var c = DB.caz(params.id);
    UI.clear(root);
    if (!c) { root.appendChild(el('div.alert.alert--err', 'Cazul nu există.')); return; }
    var rr = function () { renderSesizari(root, params); };
    var d = { data: '2026-08-20', categorie: '' };

    root.appendChild(antetSub(c, 'Sesizări'));

    root.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Adăugare sesizări')),
      el('div.card__body', [
        el('div.formgrid', [
          UI.field({ label: 'Data sesizării', obligatoriu: true, tip: 'date', value: d.data,
            onchange: function (e) { d.data = e.target.value; } }),
          UI.field({ label: 'Categoria sesizării', obligatoriu: true, tip: 'select',
            placeholder: 'Selectează ...', optiuni: NOM.categorieSesizare,
            onchange: function (e) { d.categorie = e.target.value; } })
        ]),
        el('button.btn.btn--primary.mt-12', { onclick: function () {
          if (!d.categorie) { UI.toast('Categoria sesizării este obligatorie', null, 'warn'); return; }
          c.sesizari.push({ data: d.data, categorie: d.categorie, user: App.rol().utilizator });
          UI.toast('Sesizare adăugată', d.categorie, 'ok'); rr();
        } }, 'Adăugare')
      ])
    ]));

    root.appendChild(el('div.card', [
      el('div.card__head', el('h2', 'Lista Sesizări')),
      el('div.card__body', c.sesizari.length
        ? UI.tabel({
            coloane: [
              { key: 'data', den: 'Data', render: function (x) { return el('span.t-mono', UI.dataRo(x.data)); } },
              { key: 'categorie', den: 'Categorie' },
              { key: 'user', den: 'Adăugată de', render: function (x) {
                  var u = DB.user(x.user); return u ? u.nume : x.user; } }
            ],
            randuri: c.sesizari, gol: ''
          })
        : el('div.empty', 'Nicio sesizare înregistrată'))
    ]));
  }

  /* pe Documente și Sesizări, antetul real are doar „Înapoi la caz" (secondary) */
  function antetSub(c, titlu) {
    var u = DB.user(c.manager);
    return el('div.caseheader', [
      el('div.caseheader__top', [
        el('div.hstack', [
          el('h1', 'Caz ID ' + c.id),
          el('span.es-sbadge.es-sbadge--' + (ScreenCasesProd.BULINA_ETAPA[DB.etapaKey(c)] || 'default'), DB.etapaDen(c))
        ]),
        el('div.caseheader__act', [
          el('span.badge.badge--mute', titlu),
          el('a.btn.btn--soft', { href: '#/caz/' + c.id }, [ Icons.el('arrowLeft'), 'Înapoi la caz' ])
        ])
      ]),
      el('div.caseheader__meta', [
        el('span', [ el('span.t-mute', 'Creat'), el('b', UI.dataRo(c.dataCreare)) ]),
        el('span', [ el('span.t-mute', 'Manager de Caz'), el('b', u ? u.nume : '—') ]),
        el('span', [ el('span.t-mute', 'Persoană'), el('b', String(c.beneficiar || '—').toUpperCase()) ])
      ])
    ]);
  }

  return { render: render, renderDocumente: renderDocumente, renderSesizari: renderSesizari };
})();
