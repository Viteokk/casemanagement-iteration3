/* Anchetele sociale ale modulului Compensații.

   Structura urmează formularele aprobate prin ordinul MMPS nr. 204 din 22.10.2024:
     · Anexa nr. 2 — gospodărie cu contor comun / solicitanți neconectați la energia
       electrică (în SIAAS cele două cazuri sunt tratate de același formular);
     · Anexa nr. 3 — solicitanți cu buletin provizoriu, fără IDNP;
     · Anexa nr. 5 — proces-verbal de refuz al efectuării anchetei sociale.

   Anchetele apar pe cerere doar când aceasta e în starea „Invalidată": comisia
   alege ce anchetă completează, din secțiunea „Anchete sociale" a cererii. */

var Ancheta = (function () {

  var ORDIN = 'la ordinul MMPS nr. 204 din 22.10.2024';

  /* ------------------------------------------------------- nomenclatoare */

  /* Denumirile din anchetă diferă ușor de cele din cerere („Energie electrică"
     în loc de „Electricitate") — se păstrează exact cum sunt în formular. */
  var SURSA_INCALZIRE = ['Gaze naturale', 'Încălzire centralizată', 'Electricitate',
                         'Sobă/cazan bazat pe combustibil solid'];
  var TIPURI_ENERGIE  = ['Gaze naturale', 'Încălzire centralizată', 'Energie electrică'];
  var DISPUNE_DE      = ['Sobă/cazan bazat pe combustibil solid', 'Baterii solare',
                         'Încălzire autonomă', 'Turbină eoliană', 'Termostat'];

  /* Anexa 2 — criteriile după care se stabilește dacă într-o gospodărie
     locuiesc mai multe familii cu contor comun. Ultimul e concluzia. */
  var CRITERII_A2 = [
    'Locuiesc în case diferite, sau dacă locuiesc în aceeași locuință folosesc intrări separate',
    'Au bugete separate',
    'Au bucătării separate, dar dacă au aceeași bucătărie, fiecare familie are aragazul și plita sa',
    'Au contoare separate, iar dacă au același contor, achitarea serviciilor comunale se împarte între familii',
    'Păstrează separat alimentele',
    'Au sobe de încălzire separate',
    'Vecinii confirmă că familiile locuiesc separat',
    'Soții se află în divorț și au relații tensionate',
    'Proprietatea separată asupra locuințelor',
    'Evaluare finală: Locuiesc separat familiile dintr-o gospodărie?'
  ];

  /* Anexa 3 — criteriile pentru constatarea inexistenței buletinului de
     identitate (IDNP): surse de venit și condiții de trai. */
  var CRITERII_A3 = [
    'Venituri din activitatea salarială (salarii, sporuri, prime)',
    'Venituri din activitatea individuală agricolă (venitul net din vânzarea producției agricole proprii, precum și contravaloarea consumului provenit din resursele agricole proprii, necomercializate)',
    'Venituri din activitatea individuală non-agricolă (venitul net din diverse tipuri de activități neagricole pe cont propriu, sumele încasate de la realizarea produselor finite din activitățile individuale de muncă, precum și profitul obținut de către populație în urma activităților de comerț-intermediere)',
    'Venituri din proprietate — chiria imobilelor, mijloacelor de transport, dobânzi din depunerile bancare și de la creditele oferite persoanelor fizice',
    'Venituri din prestații de protecție socială (pensiile pentru limită de vârstă, de dizabilitate și de urmaș; alocații sociale; indemnizațiile pentru incapacitate de muncă; indemnizațiile unice la nașterea copilului, în caz de deces; indemnizații pentru îngrijirea/creșterea copilului până la împlinirea vârstei de 2/3 ani; ajutor social; alocații lunare de stat; burse etc.)',
    'Alte venituri — pensii alimentare; mijloace bănești și produse primite gratis, transferuri bănești de peste hotare',
    'Asigură creșterea și îngrijirea a doi sau mai mulți copii în vârstă de până la 7 ani',
    'Declarațiile vecinilor cu privire la condițiile de trai vulnerabile',
    'Familia beneficiarului deține în proprietate 2 sau mai multe vehicule cu vârsta sub 15 ani'
  ];

  /* Tipurile de anchetă oferite pe cerere. `motiv` explică de ce e propusă —
     se potrivește cu alerta din capul cererii. */
  var TIPURI = [
    { tip: 'a2', anexa: 'Anexa nr. 2',
      den: 'Anchetă socială — gospodărie cu contor comun sau fără energie electrică',
      sub: 'pentru 2 și mai multe familii într-o gospodărie cu un contor comun; solicitanții care nu sunt ' +
           'conectați la energia electrică, sau au fost deconectați de la energia electrică',
      motiv: 'contor comun / locuință neconectată la rețeaua de energie',
      criterii: CRITERII_A2,
      titluCriterii: 'În baza criteriilor de evaluare se constată dacă în aceeași gospodărie locuiesc ' +
                     'mai mult de o familie și au un contor comun' },
    { tip: 'a3', anexa: 'Anexa nr. 3',
      den: 'Anchetă socială — solicitanți cu buletin provizoriu, fără IDNP',
      sub: 'solicitanți cu buletine provizorii, fără IDNP',
      motiv: 'cerere depusă cu BP (buletin provizoriu)',
      criterii: CRITERII_A3,
      titluCriterii: 'Constatarea inexistenței buletinului de identitate (IDNP)' },
    { tip: 'a5', anexa: 'Anexa nr. 5',
      den: 'Proces-verbal — refuzul efectuării anchetei sociale',
      sub: 'familia a refuzat efectuarea anchetei sociale; plata compensației încetează',
      motiv: 'familia refuză ancheta socială',
      criterii: null }
  ];

  function tip(t) {
    for (var i = 0; i < TIPURI.length; i++) if (TIPURI[i].tip === t) return TIPURI[i];
    return null;
  }

  /* --------------------------------------------------------- construcție */

  /* ID-ul și numărul anchetei se generează aleatoriu, la crearea ei, și nu se
     mai schimbă. Unicitatea se verifică față de anchetele deja existente pe
     toate cererile. */
  /* Același format ca la codul cererii de compensație: 7 caractere, litere mari
     și cifre — 3SB4PAI, Y6NV7QB. */
  var ALFABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  function cod7() {
    var out = '';
    for (var i = 0; i < 7; i++) out += ALFABET.charAt(Math.floor(Math.random() * ALFABET.length));
    return out;
  }
  function idLiber() {
    var toate = {};
    Compensatii.cereri.forEach(function (c) {
      toate[c.cod] = true;
      (c.anchete || []).forEach(function (a) { toate[a.id] = true; });
    });
    var id;
    do { id = cod7(); } while (toate[id]);
    return id;
  }

  function numarLiber() {
    var toate = {};
    Compensatii.cereri.forEach(function (c) {
      (c.anchete || []).forEach(function (a) { toate[a.nr] = true; });
    });
    var nr;
    do {
      nr = 'VI';
      for (var i = 0; i < 12; i++) nr += Math.floor(Math.random() * 10);
    } while (toate[nr]);
    return nr;
  }

  /* Componența gospodăriei se preia din cerere: solicitantul plus locatarii.
     Coloana „Declarat în cerere" vine din cerere, „Date constatate de comisie"
     se completează de comisie. */
  function componentaDin(c) {
    var toti = [c.solicitant].concat(c.locatari || []);
    return toti.map(function (p) {
      return {
        nume: Compensatii.numeComplet(p).toUpperCase(),
        idnp: Compensatii.identificator(p),
        declarat: true,
        constatat: true
      };
    });
  }

  /* Coloana „Declarate în cerere" din secțiunea locuinței se preia din cerere,
     ca să se vadă diferența față de ce constată comisia. */
  function locuintaDin(c) {
    var harta = { 'electricitate': 'Electricitate', 'gaze': 'Gaze naturale',
                  'centralizata': 'Încălzire centralizată', 'solid': 'Sobă/cazan bazat pe combustibil solid' };
    var hartaE = { 'electricitate': 'Energie electrică', 'gaze': 'Gaze naturale',
                   'termica': 'Încălzire centralizată' };
    var sursa = harta[c.locuinta.sursaIncalzire];
    var conect = (c.locuinta.conectare || []).map(function (v) { return hartaE[v]; }).filter(Boolean);
    return {
      sursaDeclarat: sursa ? [sursa] : [],
      sursaConstatat: sursa ? [sursa] : [],
      conectareDeclarat: conect,
      conectareConstatat: conect.slice(),
      dispuneDeclarat: [],
      dispuneConstatat: []
    };
  }

  function creeaza(c, t) {
    var def = tip(t);
    var a = {
      id: idLiber(),
      tip: t,
      nr: numarLiber(),
      data: String(UI.acum()).slice(0, 10),
      /* Ancheta nu are ciornă: ori e în lucru, ori e finalizată. Cât e în
         lucru nu poartă nicio etichetă în interfață. */
      stare: 'În lucru',
      componenta: componentaDin(c),
      locuinta: locuintaDin(c),
      inexistentaEnergie: '',
      criterii: (def.criterii || []).map(function () { return { declarat: '', constatat: '' }; }),
      constatari: '',
      comisie: [
        { nume: '', functie: 'ASC' },
        { nume: '', functie: 'Specialist CUPS' },
        { nume: '', functie: 'ASC' }
      ],
      /* Semnăturile — și ale comisiei, și ale familiei — se dau cu pixul pe
         formularul tipărit; aplicația ține doar numele, nu o stare „semnat". */
      semnaturi: componentaDin(c).map(function (m) { return { nume: m.nume }; }),
      confirmare: '',
      /* doar Anexa 5 */
      procesVerbalNr: '',
      motivRefuz: ''
    };
    return a;
  }

  function anchetaDupaTip(c, t) {
    var l = c.anchete || [];
    for (var i = 0; i < l.length; i++) if (l[i].tip === t) return l[i];
    return null;
  }

  return {
    ORDIN: ORDIN, TIPURI: TIPURI, tip: tip,
    SURSA_INCALZIRE: SURSA_INCALZIRE, TIPURI_ENERGIE: TIPURI_ENERGIE, DISPUNE_DE: DISPUNE_DE,
    creeaza: creeaza, anchetaDupaTip: anchetaDupaTip
  };
})();
