# Machete — Sistem Informațional „Management de Caz”, Iterația 3

Prototip static, reconstruit după **codul sursă real al platformei eSocial**
(`owa/domains/case-management`, `case-pis`, `form-builder` — repo furnizat separat) și după
Sarcina Tehnică RO (`TOR Faza 3.pdf`) + documentul `User_Stories_Sincronizare_Cartela.docx`.

Scopul: să vedem cum arată și cum se comportă funcționalul propus pentru Iterația 3, pornind de
la ce există deja construit, nu de la presupuneri asupra ToR-ului. Fiecare ecran spune explicit
**ce reproduce codul existent** și **ce e propunere nouă**.

## Cum se deschide

Dublu-click pe `index.html`. Nu are nevoie de server, de npm sau de internet — HTML, CSS și
JavaScript simplu. Funcționează în orice browser modern.

Dacă vrei să-l trimiți cuiva: arhivează întreg folderul `prototype/` și trimite-l ca ZIP.

**Dacă editezi machetele**: fiecare resursă (`css/app.css`, `js/*.js`) e încărcată cu un
parametru `?v=N` în `index.html`, ca browserul să nu servească o versiune veche din cache.
Când modifici un fișier, crește N-ul pe toate liniile din `index.html` (căutare/înlocuire
`?v=5` → `?v=6`, de exemplu) — altfel un simplu refresh poate arăta codul vechi.

## Ce e machetat

| Zonă | Ecrane | Stare |
|---|---|---|
| Gestionarea cazurilor (Nivel 1) | Listă, filtre, sortare, 6 etape ca tab-uri, meniul Acțiuni | **aliniat cu codul real** |
| Cartela beneficiarului | Sincronizare MConnect, validare dinamică, jurnal de activități | **aliniat** (pe baza documentului de User Stories) |
| Household (Gospodăria) | Registru, membri, istoric, eligibilitate recalculată, decizii Nivel 2, deces AGE, gating pe rol | **aliniat + propuneri marcate** |
| Documente și Sesizări pe caz | Sub-ecrane reale, accesibile din antetul cazului | **aliniat cu codul real** |
| Transfer de caz + aprobare Șef STAS | Solicitare, coadă de aprobare, transfer direct | **aliniat cu codul real** |
| Caz PIS (Nivel 2) | Cele 5 etape, de la Referire la Închidere: referirea prin direcția de profil și cea veche, evaluare, elaborare, revizuiri, suspendare, închidere planificată și neplanificată | **aliniat cu codul de pe DEV** (29.12.2026); nomenclatoarele PIS sunt valori de test |
| Compensații la energie | Lista cererilor (căutare, filtre Stări/Sezoane, căutare pe locatari, paginare) și formularul cererii, secțiune cu secțiune | **aliniat cu formularul real** (după capturi din platformă) |
| Anchete sociale pe cerere | Anexele 2, 3 și 5 la ordinul MMPS nr. 204/22.10.2024, deschise din cererea invalidată | **aliniat cu formularele aprobate** (după PDF-ul SIAAS și structura de câmpuri) |
| Form Builder ↔ Case Management | Bibliotecă de șabloane aplicabile oricărui caz | **propunere** (rezolvă un TODO confirmat în cod) |
| Suspendare caz ASC · EMD în monitorizare | UC-CASE3-18, UC-CASE3-19 | **propunere** (nu există în platformă) |
| Semnătură olografă electronică (UC-30) | Pe Evaluare inițială / Evaluare complexă | **portat** — pad + flux identice cu modulul Zilieri |
| Registru formulare, Form Builder designer | — | neînceput |

Detaliu complet pe ecranul „Hartă machete” din aplicație.

Vezi și [ANALIZA-CERINTE.md](ANALIZA-CERINTE.md) — compararea ToR RO / ToR EN / cod sursă real.

## Cele trei comenzi din bara de sus

- **Rol** — Manager de caz ASC / Șef ASC / Șef STAS / Șef direcție de profil / Specialist direcție
  de profil / Șef Serviciu / Manager de caz în serviciu / Administrator. Referirea PIS trece prin
  Șef STAS, direcția de profil, Șef Serviciu și Manager de caz în serviciu.
- **Context validare cartelă** — comută setul de câmpuri obligatorii între Management de caz
  general și PIS (UC-CASE3-14).
- **MConnect** — comută serviciul pe indisponibil ca să vezi tratarea erorilor la sincronizare.

## Descoperiri majore din compararea cu codul sursă real

1. **Fluxul de admitere PIS (UC-CASE3-23) are pe DEV două variante.** Referirile noi trec prin
   direcția de profil, în **8 pași**: Asignare direcție de profil → Asignare specialist → Verificare
   dosar → Recomandare de decizie → Luare deciziei → Numire șef serviciu → Numire manager de caz în
   serviciu → Acceptare caz. Referirile începute înainte termină fluxul vechi, în **5 pași**, prin
   Șeful de serviciu și managerul lui.
2. **Nivel 1 nu are „Suspendare caz” (UC-CASE3-18).** Suspendarea există doar la Nivel 2 (PIS) —
   `case-pis-suspend`. La Nivel 1 nu există niciun folder sau acțiune echivalentă în cod.
3. **EMD în etapa de Monitorizare (UC-CASE3-19) nu există.** Modelul `PiaExecutionPhase` nu are
   câmp `emd` — EMD e disponibil azi doar la Evaluare inițială și Evaluare complexă.
4. **Form Builder și Case Management sunt module separate, nelegate.** Form Builder are deja
   motor de scor și șabloane (inclusiv un tip „violentaDeGen”, care sugerează exact intenția
   UC-CASE3-07), iar randorul dinamic (`form-builder-form.component.ts`) e generic — dar niciun
   cod din case-management/case-pis nu-l referențiază, iar salvarea legată de un caz e un
   `// TODO: replace with save mutation when API is available` confirmat în
   `form-builder-renderer.page.ts`.
5. **UC-CASE3-21 (bifa victimei violenței) e deja implementată** —
   `restrictedConsentAboutPersonalDataProcess`, cu avertismentul exact din i18n: „Până la
   bifarea acordului general, vor fi disponibile doar vulnerabilitățile legate de violență /
   infracțiune.”
6. **UC-CASE3-12** — coloana reală se numește „Data ultimei monitorizări și revizuire”
   (`lastRevisionDate`), ceea ce rezolvă ambiguitatea semnalată inițial în ToR.

Lista completă e în [ANALIZA-CERINTE.md](ANALIZA-CERINTE.md).

## Trasee de demonstrat

1. **Fluxul PIS, integral** — `#/casepis/REF-2026-0095`, comutând rolul la fiecare pas: Șef STAS →
   Șef direcție de profil → Specialist direcție de profil → Șef direcție de profil → Șef STAS (decizia,
   cu „Tipul de plată”, apoi numirea șefului de serviciu) → Șef Serviciu → Manager de caz în serviciu.
   După acceptare, managerul completează evaluarea, elaborarea, o revizuire și închiderea.
   Fluxul vechi de referire: `#/casepis/REF-2026-0088`.
   După „Incomplet” la verificarea dosarului, managerul cazului general apasă „Confirmă completare” pe
   măsura din Monitorizare (`#/caz/B3RTY8WZCLFKQ`, rolul Manager de caz ASC), iar dosarul revine la verificare.
2. **Rol greșit = pas blocat** — pe orice pas al fluxului de Referire, comută pe un rol care nu
   deține pasul curent: formularul nu apare, rămâne doar istoricul.
3. **Form Builder aplicat unui caz** — `#/caz/Z9KPLW6QYBFDC` → butonul „Formulare” din antet.
   Apare sugestia (cazul are o vulnerabilitate de violență) și biblioteca completă de șabloane
   publicate — nu doar cel sugerat. Aplică „Evaluarea riscului pentru violență”, completează
   întrebările și urmărește scorul recalculându-se live în timp ce răspunzi.
4. **Etape blocate pe caz** — orice caz Nivel 1, tab-urile de după etapa curentă sunt vizibil
   dezactivate (`canActivateTab`); cele dinainte rămân accesibile pentru consultare.
5. **Transfer + aprobare Șef STAS** — dintr-un caz Nivel 1, meniul Acțiuni → „Solicită transfer”
   (cere acordul beneficiarului), apoi `#/aprobari` → comută pe „Șef STAS” ca să aprobi.
6. **Sortare și filtre reale** — `#/cazuri`, click pe orice antet de coloană sortabilă;
   filtrele „Localitate (ASC)” și „Manager de Caz” se exclud reciproc (UC-CASE3-10).
7. **Household — recalcularea eligibilității** — `#/gospodarie/G-000412`. Panoul „Cine depinde de
   acest household" arată cele două cazuri care îl referențiază și serviciul activ, marcat
   eligibil. Apasă „⟳ Verificare AGE" din antet și alege Ceban Maria (beneficiar principal): apar
   notificările Regulilor 1–4 din UC-CASE3-04 doar pentru cazul ei, iar în tab-ul „Eligibilitate"
   apare persistent ce s-a schimbat — serviciul trece de la eligibil la neeligibil, cu criteriul
   care pică la vedere. Alege în schimb un membru obișnuit și macheta îți spune, în chiar momentul
   deciziei, că ToR-ul nu prevede nicio regulă pentru cazul ăsta.
8. **Household — gating pe rol** — pe același ecran, comută rolul pe „Șef ASC": apare bannerul de
   consultare, butoanele se dezactivează și acțiunile de pe rânduri devin lacăt. ToR §3.1 rezervă
   modificarea pentru Manager de caz, Șef STAS, Șef Serviciu și Manager de caz în serviciu.
9. **Household în cartelă** — `#/beneficiar/2003001234567` → tab „Household".
10. **Semnătură olografă** — `#/caz/7HQ2M4XKPVDNL` → tab „Evaluare inițială” → „✎ Semnează
   formularul”. Desenează cu mouse-ul în zona punctată, alege semnatarul, bifează declarația —
   butonul se deblochează doar când ambele condiții sunt îndeplinite. După confirmare, cardul
   arată „✓ Semnat — vezi semnătura”. (UC-CASE3-30, componentă portată din modulul Zilieri)

## Ce e mock și ce nu

- Toate datele sunt **fictive** — nume, IDNP-uri, adrese, coduri de caz alfanumerice generate
  după modelul real (`KERV9UHZECPSY`). Nimic nu vine dintr-un registru real.
- Structura, terminologia, etapele, statusurile și fluxurile marcate „aliniat cu codul real” sunt
  citite direct din codul sursă furnizat (modele TypeScript + fișiere i18n `ro.json`), nu
  ghicite. Ce e marcat „propunere” e semnalat explicit ca atare, în ecran.
- Nu există backend. Modificările se pierd la reîncărcarea paginii.
- Data curentă e fixată la **03.08.2026**.

## Publicare pe un domeniu

Sunt fișiere statice, fără build și fără backend. `index.html` e la rădăcina repo-ului, deci:

- **Netlify / Vercel / Cloudflare Pages** — conectezi repo-ul, build command gol, publish
  directory `.` (rădăcina). Nu are nevoie de Node, npm sau variabile de mediu.
- **GitHub Pages** — Settings → Pages → Deploy from a branch → `main` / `root`.
  (Pe repo privat, Pages cere cont GitHub Pro.)
- **Server propriu (nginx / Apache)** — copiezi conținutul repo-ului în directorul servit.
  Nu trebuie nicio configurare de rewrite: rutarea e pe hash (`#/cazuri`), nu pe path.

Recomandare: fiind machete cu date de specificație internă, pune-le în spatele unei
protecții cu parolă (Netlify are opțiunea nativ, nginx prin `basic_auth`).

## Structura

```
prototype/
├── index.html               shell + bara de sus (toate resursele au ?v=N pentru cache-busting)
├── README.md
├── ANALIZA-CERINTE.md        compararea ToR RO / ToR EN / cod sursă real
├── css/app.css                design system
└── js/
    ├── data.js                 beneficiari, organizații, utilizatori, gospodării, nomenclatoare
    ├── data-nivel1.js           fazele reale ale case-management (Initiation…Execution)
    ├── data-flows.js            transfer, EMD, notificări, biblioteca Form Builder (mock)
    ├── data-casepis.js          fazele și fluxul de Referire reale ale case-pis
    ├── ui.js                    helperi DOM, tabel sortabil, modal, toast, formatare
    ├── app.js                   router, navigație, harta machetelor
    ├── screen-cases.js          Gestionarea cazurilor — listă Nivel 1
    ├── screen-case.js           detaliul cazului Nivel 1 — 6 etape reale
    ├── screen-casepis.js        Caz PIS — listă + cele 5 etape (Nivel 2)
    ├── screen-formbuilder.js    integrarea Form Builder ↔ Case Management (propunere)
    ├── screen-signature.js      semnătură olografă — portată din modulul Zilieri (UC-30)
    ├── screen-card.js           cartela beneficiarului
    ├── household.js             logica de domeniu household: roluri, eligibilitate, decizii, deces AGE
    ├── screen-household.js      household — registru și detaliu
    └── screen-case-actions.js   transfer, coadă de aprobări, notificări
```

Fiecare ecran are la bază o secțiune **„Ce e aliniat cu platforma reală vs. ce e propunere”**
care leagă elementele de interfață de codul sursă sau de cerințele din ToR. E util în discuțiile
cu MMPS și cu echipa de dezvoltare.

---

## Deployment

Prototipul este publicat pe Railway și se redeployează automat la fiecare push pe `main`.

- **URL:** https://casemanagement-production-d817.up.railway.app
- **Server:** `server.js` — server static Node, fără dependențe (`npm start`)
- **Health check:** `/healthz`

Rulare locală:

```bash
npm start          # implicit pe portul 3000
PORT=4000 npm start
```

## Modulul Compensații

Ecranele sunt în `js/screen-compensatii.js` (listă + cerere) și `js/screen-ancheta.js`
(anchetele sociale); datele mock și nomenclatoarele în `js/data-compensatii.js` și
`js/data-ancheta.js`. Rutele: `#/compensatii`, `#/compensatie/<cod>`,
`#/ancheta/<cod>?tip=a2|a3|a5`.

**Cererea** reproduce formularul real, în aceeași ordine: Informații despre solicitant
(IDNP sau cod BP, contact, veniturile aprilie–septembrie) → Date despre locuință (adresă,
proprietate, credit imobiliar, sursa principală de încălzire, tipurile de energie la care
e conectată locuința, solicitarea compensației, metode de plată) → Locatari (cu veniturile
lor și declarația pe propria răspundere) → echipament electrocasnic (maximum 2 opțiuni) →
Declarații. Câmpurile scriu direct în obiectul cererii; „Salvează modificările" din meniul
Acțiuni doar jurnalizează, pentru panoul Activitate.

Un câmp nu vine din formularul solicitantului: **gospodărie cu contor comun** se bifează de
back-office, fiindcă decide, împreună cu BP-ul și lipsa conectării la energie, dacă cererea
cere anchetă socială (vezi alerta din capul cererii).

**Actul de identitate** se alege dintre trei — IDNP, buletin provizoriu (BP) sau act temporar (EC)
— atât pe **cartela beneficiarului** din modulul Utilizatori, cât și în cererea de compensație. BP și
EC au același format: două litere de prefix și opt cifre, `BP85746389`, `EC83625349`. Nomenclatorul
stă la nivel de platformă (`DB.nom.tipAct`), fiindcă e național, nu al unui modul.

**În cererea de compensație**, actul de identitate al solicitantului și al locatarilor se alege dintre trei: IDNP, buletin
provizoriu (BP) sau act temporar (EC). BP și EC se introduc cu prefix, ca în platformă. Formatul EC
e presupus — lungimea și masca se confirmă cu STISC/ASP, iar câmpul spune asta. Lista, căutarea
și mascarea acoperă toate trei; deocamdată doar BP-ul declanșează ancheta socială.

**Invalidarea e automată.** Cererea trece în starea „Invalidată" la verificarea datelor de către
sistem — cerere depusă cu BP, gospodărie cu contor comun sau locuință neconectată la nicio rețea
de energie. Nu e o acțiune de operator: meniul nu conține „Invalidează" și nici „Revalidează".
Cererea invalidată afișează, sub linia de meta, motivul verificării care a declanșat-o.

**Anchetele sociale** se deschid din meniul **Acțiuni → Anchete sociale**, disponibil doar pe
o cerere în starea „Invalidată".
Nu există bară de taburi: acțiunea înlocuiește formularul cu lista anexelor, iar întoarcerea se
face din butonul „← Înapoi la cerere" din capul listei. Fiecare anchetă se completează apoi
într-o pagină proprie (`#/ancheta/<cod>?tip=...`). Lista arată cele trei anexe, fără marcaje de recomandare. Componența gospodăriei și datele despre locuință se preiau din
cerere în coloana „Declarat în cerere", ca ancheta să arate diferența față de ce constată
comisia.

**Modulul e separat de Managementul de caz** — nu împrumută nici utilizatori, nici nomenclatoare.
Cererile se operează de rolul **Registrator**, cu propriul registru de operatori în
`js/data-compensatii.js`. Rolul e deocamdată **informativ**: apare pe cerere și în jurnal, dar nu
blochează nimic — permisiunile se definesc separat. Singurul lucru comun cu restul platformei
rămâne nomenclatorul de localități CUATM, care e național.

**Ancheta se vede doar ca document.** Fiecare anchetă pornită are butonul **PDF**, care deschide
`#/ancheta-doc/<cod>?tip=...` — documentul exact cum iese la imprimantă, cu „Tipărește / Salvează
PDF" deasupra. Formularul (`#/ancheta/...`) se deschide numai ca să fie completat: de Registrator
și numai cât ancheta e în lucru. Orice altă intrare pe el — anchetă finalizată sau rol fără drept
— redirecționează spre document; nu există citire a formularului.

**Textul legal al procesului-verbal apare doar pe hârtie.** Paragrafele care se compun singure
din datele cererii — solicitantul, reședința, constatarea încetării plății — nu se afișează pe
ecran; în locul lor stă o notă care spune că se generează la tipărire.

**ID-ul anchetei se generează aleatoriu**, în același format ca al cererii de compensație: 7 caractere,
litere mari și cifre. E unic față de toate anchetele și toate codurile de cerere. Alături de el, ancheta
primește și numărul de tip SIAAS (VI plus 12 cifre), tot aleatoriu și unic.

**Ancheta nu are ciornă și nu se salvează pe parcurs.** Cât se completează, trăiește doar în
memoria ecranului; dacă se iese din formular, se pierde și se reia de la capăt. Pe cerere ajunge
abia la finalizare, moment în care primește badge-ul „Finalizată" — singura stare care există.

**Ancheta nu validează datele culese** — e un formular care strânge informație, completat cum e
nevoie la fața locului. Singura condiție la finalizare e răspunsul la întrebarea finală, fiindcă
doar el are consecință. Procesul-verbal nu are o astfel de întrebare, deci nici condiție.

**Două opțiuni: Anchetă sau Refuz.** Lista nu mai oferă cele trei anexe una lângă alta. Pe o
cerere fără nicio anchetă apar două carduri:

- **Anchetă** — anexa o stabilește sistemul după motivul invalidării
  (`Compensatii.anexeNecesare`): contor comun sau locuință neconectată → Anexa 2, BP → Anexa 3.
  Când cererea le întrunește pe amândouă, apar ambele anexe, ca carduri separate, iar registratorul
  completează una singură, fără prioritate între ele;
- **Refuz** — procesul-verbal (Anexa 5), când familia refuză ancheta.

Toate se exclud: după finalizarea oricărei opțiuni, celelalte dispar, iar pe listă rămâne doar
documentul finalizat. Lista nu afișează niciodată o opțiune blocată — ce nu se poate selecta nu apare. Aceleași reguli se aplică și pe link
direct (`#/ancheta/<cod>?tip=...`): o anexă care nu corespunde motivului, procesul-verbal după o
anchetă sau ancheta după un proces-verbal afișează un mesaj în locul formularului.

**Ancheta nu se șterge și nu se redeschide.** Odată pornită rămâne pe cerere; la finalizare
documentul se blochează întreg (`fieldset` dezactivat) și rămâne doar de consultat. În listă,
butonul unei anchete finalizate nu mai deschide formularul, ci tipărește direct: documentul se
randează într-o zonă ascunsă și se tipărește doar el. O anchetă în lucru are butonul „Continuă".

Ultima secțiune a anexelor 2 și 3 poartă decizia: *Se confirmă autenticitatea informațiilor
prezentate în cerere?* La finalizarea anchetei:

- **Confirmat** → cererea trece în starea „Acceptată"; nimic altceva nu se mai completează;
- **Neconfirmat** → cererea rămâne „Invalidată"; opțiunea „Refuz" nu mai e oferită.

Finalizarea procesului-verbal (posibilă doar fără anchetă înainte) trece cererea în „Anulată".

**Tipărirea e condiționată de completitudine**, în ambele locuri: „Tipărește cererea" e
indisponibilă cât timp formularul are câmpuri obligatorii goale (tooltipul spune exact ce
lipsește), iar „Tipărește" de pe anchetă se deblochează doar după finalizarea ei. Butoanele
deschid dialogul de tipărire al browserului; foaia de stil de tipar (`@media print` la finalul
`css/app.css`) scoate navigația, taburile și butoanele și lasă doar documentul.

**Rândurile adăugate de comisie se pot și scoate** — componența gospodăriei, membrii comisiei și
rândurile de semnătură au fiecare un buton de eliminare pe rând. Coloana lui e doar pe ecran: pe
documentul tipărit dispare.

**Semnăturile nu se colectează în aplicație** — se dau cu pixul pe formularul tipărit, ca în
anchetele SIAAS. Rubricile „Semnătura", și la membrii comisiei, și la membrii familiei, rămân
goale: pe ecran se văd ca o linie punctată, la tipărire devin linie plină.

### Cereri de test pentru anchete

`js/data-scenarii-compensatii.js` adaugă la pornire 12 cereri cu coduri vorbitoare, câte una
pentru fiecare situație: `CONT2AB` (doar contor comun), `NECON3C` (locuință neconectată),
`FARATRG` (fără flag: verificarea trece, cererea e acceptată direct), `BPCONT5` (BP și contor comun deodată),
`GOSPMAR` (gospodărie cu șase persoane), `SEZ2425` (sezonul anterior), `LUCRU22` (contor comun
cu locatari), `CONFIRM` (Anexa 3 confirmată, cerere acceptată), `NECONF2` și `PVLUCRU` (Anexa 2
neconfirmată, fără opțiune de proces-verbal), `PVFINAL` (proces-verbal finalizat, cerere anulată),
`REFUZ05` (refuz din start, fără anchetă înainte).

Peste acestea, `lotInvalidate()` adaugă **20 de cereri invalidate curate**, fără nicio anchetă
pornită — câte șapte pe fiecare declanșator (BP, contor comun, locuință neconectată), cu componențe
de gospodărie între zero și patru locatari, raioane și localități diferite, toate cele patru surse
de încălzire și, la una din cinci, plata pe IBAN alternativ. Fiecare are cod și IDNP unic.

Restul fluxului de procesare (cine invalidează, cine aprobă mai departe o cerere acceptată)
**nu e machetat** — stările rămân etichete, iar scenariile se adaugă separat.
