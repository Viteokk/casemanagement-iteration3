/* Date mock pentru transferuri, EMD, notificări și propunerile de Iterația 3
   (suspendare ASC / EMD în monitorizare / evaluarea riscului de violență).
   Extinde obiectul DB definit în data.js + data-nivel1.js. */

(function () {

  /* ---- solicitări de transfer în așteptarea aprobării — real (case-request-transfer) ---- */
  DB.solicitariTransfer = [
    { id: 'TR-2026-0021', cazuri: ['T4XVR7NMHCGZS'], dela: 'u1', catre: 'u2',
      motiv: 'Reechilibrarea volumului de lucru', comentariu: 'Managerul are 34 de cazuri active.',
      acord: 'Acord beneficiar — 20.07.2026.pdf', data: '2026-07-20 13:12', status: 'În așteptare aprobare' },
    { id: 'TR-2026-0019', cazuri: ['B3RTY8WZCLFKQ'], dela: 'u4', catre: 'u3',
      motiv: 'Schimbarea zonei de deservire', comentariu: 'Beneficiarul s-a mutat în sect. Râșcani.',
      acord: 'Acord beneficiar — 05.07.2026.pdf', data: '2026-07-05 09:40', status: 'Aprobat',
      decisDe: 'u6', dataDecizie: '2026-07-06 11:00' }
  ];

  /* ---- Echipa Multidisciplinară — folosită azi la Evaluare inițială/complexă;
     folosirea ei la Monitorizare (UC-CASE3-19) e propunere, nu funcționalitate existentă. ---- */
  DB.specialistiEMD = [
    { id: 'e1', nume: 'Dr. Vera Munteanu', rol: 'Medic de familie',  institutie: 'CMF Botanica' },
    { id: 'e2', nume: 'Ion Gîrleanu',      rol: 'Psiholog',          institutie: 'ASC Botanica' },
    { id: 'e3', nume: 'Larisa Croitoru',   rol: 'Asistent social',   institutie: 'ASC Botanica' },
    { id: 'e4', nume: 'Mihai Bejan',       rol: 'Educator',          institutie: 'Liceul „M. Eminescu”' },
    { id: 'e5', nume: 'Ana Postolachi',    rol: 'Jurist',            institutie: 'STAS Chișinău' },
    { id: 'e6', nume: 'Sergiu Rotari',     rol: 'Ofițer de sector',  institutie: 'IP Botanica' }
  ];

  /* ---- notificări in-app — schema generică e utilă de demonstrat; conținutul concret
     al alertei de mai jos (măsură închisă / AGE) e propunere, nu funcționalitate confirmată
     în cod (nu există mesaj corespunzător în notification/i18n). ---- */
  DB.notificari = [
    { id: 'n1', catre: 'u1', tip: 'Măsură închisă în serviciu', data: '2026-07-28 14:20', citita: false,
      text: 'Măsura „Serviciul de îngrijire socială la domiciliu” din REF-2026-0064 a fost închisă <b>planificat</b> la 28.07.2026. Beneficiar: Ceban Maria (7HQ2M4XKPVDNL).',
      link: '#/caz/7HQ2M4XKPVDNL' },
    { id: 'n2', catre: 'u6', tip: 'Solicitare de transfer', data: '2026-07-20 13:12', citita: false,
      text: 'Ana Cebotari solicită transferul cazului T4XVR7NMHCGZS către Igor Rusu. Motiv: reechilibrarea volumului de lucru.',
      link: '#/aprobari', uc: 'requestTransfer (real)' },
    { id: 'n3', catre: 'u6', tip: 'Alertă critică — deces', data: '2026-07-27 06:00', citita: false,
      text: 'Verificarea lunară AGE a identificat un beneficiar decedat cu caz deschis, nu a fost închis în 24 de ore.',
      link: '#/cazuri' }
  ];

  /* ================================================================
     Form Builder ↔ Case Management — punctul de integrare (propunere Iterația 3)

     Modulul „form-builder” (owa/domains/form-builder) există deja, independent —
     administrare de chestionare (secțiuni, întrebări cu scor, praguri de risc),
     dar NICIUN fișier din case-management sau case-pis nu îl referențiază.
     `typeId` include deja „violentaDeGen” în nomenclatorul de tipuri de template,
     ceea ce sugerează intenția: formularul de Evaluare a riscului (UC-CASE3-07)
     ar trebui să fie un FormTemplate publicat (module: 'csm', typeId: violentaDeGen),
     randat dinamic, nu un formular hardcodat separat.

     Structura de mai jos respectă exact modelul real (form-template.ts):
     FormTemplate.content = { sections[], scoringRanges[] }, fiecare secțiune are
     questions[] cu kind/options{value,score}. ================================== */

  DB.ModuleCode = { Csm: 'csm' };
  /* typeId — corespund nomenclatorului real din form-builder/i18n (designer.typeId.options) */
  DB.formTypeIds = { saracie: 1, dizabilitate: 2, sanatateMentala: 3, varstnici: 4, protectiaCopilului: 5, violentaDeGen: 6 };

  /* Bibliotecă de șabloane — NU un formular fix per caz. Orice șablon publicat cu
     modul „csm” poate fi aplicat oricărui caz, din orice etapă (vezi FormBuilder.render*
     în screen-formbuilder.js). Un caz poate avea oricâte formulare aplicate, de tipuri
     diferite — exact cum descrie ToR-ul (Form Builder pe secțiuni reutilizabile, UC-01/11),
     doar că punctul de aplicare la un caz concret lipsește azi din cod. */
  DB.formTemplates = [
  {
    id: 'ft-001', module: 'csm', typeId: DB.formTypeIds.violentaDeGen,
    title: { ro: 'Evaluarea riscului pentru violență' },
    description: { ro: 'Template publicat în Form Builder, modul „Gestiunea cazurilor” (csm), tip „Violență de gen”.' },
    status: 'Published', version: 2, updatedAt: '2026-06-14', createdByName: 'Radu Sîrbu',
    content: {
      sections: [
        { key: 'istoric', title: { ro: 'Istoricul incidentelor' }, questions: [
          { kind: 'single-choice', key: 'tipIncident', text: { ro: 'Tipul incidentului' }, required: true,
            options: [
              { value: 'fizica', text: { ro: 'Violență fizică' }, score: 2 },
              { value: 'psihologica', text: { ro: 'Violență psihologică' }, score: 1 },
              { value: 'sexuala', text: { ro: 'Violență sexuală' }, score: 3 },
              { value: 'economica', text: { ro: 'Violență economică' }, score: 1 },
              { value: 'neglijare', text: { ro: 'Neglijare' }, score: 1 }
            ]},
          { kind: 'single-choice', key: 'frecventa', text: { ro: 'Frecvența incidentelor' }, required: true,
            options: [
              { value: 'izolat', text: { ro: 'Izolat' }, score: 0 },
              { value: 'ocazional', text: { ro: 'Ocazional (de câteva ori pe an)' }, score: 1 },
              { value: 'frecvent', text: { ro: 'Frecvent (lunar)' }, score: 2 },
              { value: 'foarte_frecvent', text: { ro: 'Foarte frecvent (săptămânal sau mai des)' }, score: 3 }
            ]},
          { kind: 'confirmation', key: 'escaladare', text: { ro: 'Incidentele s-au agravat în ultimele 6 luni' }, required: true,
            options: [ { value: 'da', text: { ro: 'Da' }, score: 2 }, { value: 'nu', text: { ro: 'Nu' }, score: 0 } ]},
          { kind: 'date', key: 'ultimIncident', text: { ro: 'Data ultimului incident' }, required: false, options: [] }
        ]},
        { key: 'factori', title: { ro: 'Factori de risc' }, questions: [
          { kind: 'confirmation', key: 'arme', text: { ro: 'Agresorul are acces la arme' }, required: true,
            options: [ { value: 'da', text: { ro: 'Da' }, score: 3 }, { value: 'nu', text: { ro: 'Nu' }, score: 0 } ]},
          { kind: 'confirmation', key: 'amenintari', text: { ro: 'Au existat amenințări cu moartea' }, required: true,
            options: [ { value: 'da', text: { ro: 'Da' }, score: 3 }, { value: 'nu', text: { ro: 'Nu' }, score: 0 } ]},
          { kind: 'confirmation', key: 'substante', text: { ro: 'Agresorul consumă alcool sau substanțe' }, required: true,
            options: [ { value: 'da', text: { ro: 'Da' }, score: 2 }, { value: 'nu', text: { ro: 'Nu' }, score: 0 } ]},
          { kind: 'confirmation', key: 'copii', text: { ro: 'Copii prezenți la incidente' }, required: true,
            options: [ { value: 'da', text: { ro: 'Da' }, score: 2 }, { value: 'nu', text: { ro: 'Nu' }, score: 0 } ]}
        ]},
        { key: 'situatie', title: { ro: 'Situația victimei' }, questions: [
          { kind: 'confirmation', key: 'locuinta', text: { ro: 'Victima locuiește împreună cu agresorul' }, required: true,
            options: [ { value: 'da', text: { ro: 'Da' }, score: 2 }, { value: 'nu', text: { ro: 'Nu' }, score: 0 } ]},
          { kind: 'confirmation', key: 'sprijin', text: { ro: 'Victima are rețea de sprijin (familie, prieteni)' }, required: true,
            options: [ { value: 'da', text: { ro: 'Da' }, score: 0 }, { value: 'nu', text: { ro: 'Nu' }, score: 1 } ]},
          { kind: 'text', key: 'observatii', text: { ro: 'Observații narative' }, required: false, options: [] }
        ]}
      ],
      scoringRanges: [
        { min: 0, max: 5,  label: 'scoring.low' },
        { min: 6, max: 11, label: 'scoring.medium' },
        { min: 12, max: 99, label: 'scoring.high' }
      ]
    }
  },
  {
    id: 'ft-002', module: 'csm', typeId: DB.formTypeIds.saracie,
    title: { ro: 'Evaluarea situației de sărăcie' },
    description: { ro: 'Template publicat, modul „Gestiunea cazurilor” (csm), tip „Sărăcie”.' },
    status: 'Published', version: 1, updatedAt: '2026-05-02', createdByName: 'Radu Sîrbu',
    content: {
      sections: [
        { key: 'venit', title: { ro: 'Venitul gospodăriei' }, questions: [
          { kind: 'single-choice', key: 'sursaVenit', text: { ro: 'Sursa principală de venit' }, required: true,
            options: [
              { value: 'salariu', text: { ro: 'Salariu' }, score: 0 },
              { value: 'pensie', text: { ro: 'Pensie' }, score: 1 },
              { value: 'ajutor_social', text: { ro: 'Ajutor social' }, score: 2 },
              { value: 'fara_venit', text: { ro: 'Fără venit stabil' }, score: 3 }
            ]},
          { kind: 'confirmation', key: 'datorii', text: { ro: 'Gospodăria are datorii restante (utilități, chirie)' }, required: true,
            options: [ { value: 'da', text: { ro: 'Da' }, score: 2 }, { value: 'nu', text: { ro: 'Nu' }, score: 0 } ]}
        ]},
        { key: 'locuire', title: { ro: 'Condiții de locuire' }, questions: [
          { kind: 'confirmation', key: 'incalzire', text: { ro: 'Locuința are sursă stabilă de încălzire pe timp de iarnă' }, required: true,
            options: [ { value: 'da', text: { ro: 'Da' }, score: 0 }, { value: 'nu', text: { ro: 'Nu' }, score: 2 } ]},
          { kind: 'text', key: 'observatii', text: { ro: 'Observații narative' }, required: false, options: [] }
        ]}
      ],
      scoringRanges: [
        { min: 0, max: 2, label: 'scoring.low' }, { min: 3, max: 5, label: 'scoring.medium' }, { min: 6, max: 99, label: 'scoring.high' }
      ]
    }
  },
  {
    id: 'ft-003', module: 'csm', typeId: DB.formTypeIds.dizabilitate,
    title: { ro: 'Evaluarea capacității funcționale' },
    description: { ro: 'Template în lucru, modul „Gestiunea cazurilor” (csm), tip „Dizabilitate”.' },
    status: 'Draft', version: 1, updatedAt: '2026-07-20', createdByName: 'Radu Sîrbu',
    content: {
      sections: [
        { key: 'mobilitate', title: { ro: 'Mobilitate și autonomie' }, questions: [
          { kind: 'single-choice', key: 'deplasare', text: { ro: 'Gradul de autonomie în deplasare' }, required: true,
            options: [
              { value: 'independent', text: { ro: 'Independent' }, score: 0 },
              { value: 'partial', text: { ro: 'Necesită sprijin parțial' }, score: 1 },
              { value: 'dependent', text: { ro: 'Dependent total' }, score: 2 }
            ]}
        ]}
      ],
      scoringRanges: [ { min: 0, max: 0, label: 'scoring.low' }, { min: 1, max: 1, label: 'scoring.medium' }, { min: 2, max: 99, label: 'scoring.high' } ]
    }
  }
  ];

  DB.formTemplate = function (id) { for (var i = 0; i < DB.formTemplates.length; i++) if (DB.formTemplates[i].id === id) return DB.formTemplates[i]; return null; };
  DB.formTemplatesPublicate = function () { return DB.formTemplates.filter(function (t) { return t.status === 'Published'; }); };

  /* recomandarea afișată alături de nivelul de risc — legată de acest template anume,
     nu de mecanismul generic de scor */
  DB.recomandareRisc = {
    'scoring.high': 'Necesită intervenție urgentă: plasament în adăpost, sesizarea poliției, ordonanță de protecție.',
    'scoring.medium': 'Monitorizare intensificată, plan de siguranță, consiliere psihologică.',
    'scoring.low': 'Monitorizare de rutină și reevaluare la următoarea vizită.'
  };

  var etichetaScor = { 'scoring.low': 'Scăzut', 'scoring.medium': 'Mediu', 'scoring.high': 'Ridicat' };
  var culoareScor = { 'scoring.low': 'ok', 'scoring.medium': 'warn', 'scoring.high': 'err' };

  /* calculează scorul total + pragul, pe baza răspunsurilor { questionKey: optionValue } */
  DB.calculScorFormular = function (template, raspunsuri) {
    var scor = 0;
    template.content.sections.forEach(function (sec) {
      sec.questions.forEach(function (q) {
        var val = raspunsuri[q.key];
        if (val === undefined) return;
        var opt = q.options.filter(function (o) { return o.value === val; })[0];
        if (opt) scor += opt.score;
      });
    });
    var prag = template.content.scoringRanges.filter(function (r) { return scor >= r.min && scor <= r.max; })[0]
               || template.content.scoringRanges[template.content.scoringRanges.length - 1];
    return { scor: scor, prag: prag, eticheta: etichetaScor[prag.label] || prag.label, culoare: culoareScor[prag.label] || 'mute' };
  };
})();
