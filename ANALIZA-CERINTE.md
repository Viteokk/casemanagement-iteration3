# Analiza cerințelor — ce acoperă fiecare document și ce lipsește

> **De la o etapă ulterioară a proiectului, am avut acces și la codul sursă real al platformei
> eSocial** (`owa/domains/case-management`, `case-pis`, `form-builder`, `owa.backend/*`).
> Din acel moment, codul sursă e sursa de adevăr pentru ce există deja construit — vezi secțiunea
> „Codul sursă real vs. ToR” de mai jos. Comparația ToR RO / ToR EN de dedesubt rămâne valabilă
> ca istoric al analizei, dar unde codul contrazice ambele documente, codul câștigă.

Document de lucru pentru echipa de proiect. Rezultatul comparării celor trei surse:
`TOR Faza 3.pdf` (SRS RO, 32 UC), `UNDP_Revised ToR (1).pdf` (ToR UNDP, EN) și
`User_Stories_Sincronizare_Cartela.docx` (9 US + 11 reguli de business).

## Codul sursă real vs. ToR

Descoperiri din citirea directă a codului (modele TypeScript, componente Angular, fișiere
`i18n/ro.json`) pentru domeniile `case-management`, `case-pis` și `form-builder`.

### 1. Fluxul de admitere în serviciu (UC-CASE3-23) e complet diferit de ToR

> Actualizare 29.12.2026: pe DEV există acum și fluxul prin direcția de profil (8 pași), folosit de
> referirile noi. Fluxul de 5 pași de mai jos a rămas doar pentru cele începute înainte.

ToR-ul RO descrie 7 etape: ASC inițiază → Șef STAS transmite către **direcția de profil** →
**Șeful direcției** asignează un **specialist** → specialistul verifică → recomandă → Șeful de
serviciu asignează manager de caz în serviciu → Șef STAS emite decizia.

Codul real (`case-pis-referring.component.ts`, `ReferralSteps`, `ReferralUserRoles`) are
**5 pași și 3 roluri** — nu există „direcție de profil” sau „specialist” nicăieri în cod:

| Pas | Rol care acționează | Corespondent ToR |
|---|---|---|
| `AssignServiceBoss` — Atribuire șef serviciu | Boss (Șef STAS) | parțial: pasul 2 din ToR |
| `AssignServiceManager` — Atribuire manager de caz în serviciu | ServiceBoss (Șef Serviciu) | parțial: pasul 13 din ToR |
| `ServiceManagerDecision` — Examinare dosar (Complet/Incomplet) | ServiceManager (Manager de caz în serviciu) | înlocuiește „verificare specialist” |
| `ServiceBossRecommendation` — Recomandare | ServiceBoss (Șef Serviciu) | înlocuiește „recomandare specialist” |
| `BossDecision` — Decizie (Admis/Listă de așteptare/Neadmis) + tip de plată | Boss (Șef STAS) | pasul 15-17 din ToR |

Fiecare pas are acțiuni de **anulare/refuz al atribuirii**, cu comentariu obligatoriu — nu apar
deloc în ToR. Machetele au fost rescrise integral după fluxul real.

### 2. Suspendarea cazului la nivel ASC (UC-CASE3-18) nu există în cod

Există `case-pis-suspend` (Nivel 2 / PIS) — suspendare + reactivare serviciu, cu motiv din
nomenclator și comentarii. **Nu există niciun folder sau acțiune echivalentă la Nivel 1**
(`case-management`). Meniul real de acțiuni (`case-actions.component.ts`) conține: Modifică
cazul, Monitorizare și Revizuire, Afișează/Ascunde măsurile arhivate, Solicită transfer,
Transferă cazul, Închide caz neplanificat, Tipărire — fără nicio opțiune de suspendare.

### 3. EMD la etapa de Monitorizare (UC-CASE3-19) nu există în model

`PiaExecutionPhase` (etapa de monitorizare/revizuire) nu are câmp `emd`. EMD există azi doar pe
`InitialEvaluationPhase` și `ComplexEvaluationPhase` (evaluare inițială și complexă).

### 4. Form Builder și Case Management sunt module separate, nelegate

`form-builder` (owa/domains/form-builder) există complet funcțional, independent:
- Model `FormTemplate`: `module` + `typeId` ca cheie logică, `content.sections[].questions[]`
  cu `kind` (confirmation/single-choice/multi-choice/text/slider/date/number/dropdown) și
  `options[].score`, plus `scoringRanges[]` (praguri de risc cu etichetă).
- Nomenclatorul de `typeId` pentru modulul `csm` (Gestiunea cazurilor) include deja
  **`violentaDeGen`** — alături de `saracie`, `dizabilitate`, `sanatateMentala`, `varstnici`,
  `protectiaCopilului` — ceea ce sugerează exact intenția din spatele UC-CASE3-07.
- Randorul dinamic (`form-builder-form.component.ts`, `owa-form-builder-form`) e deja generic,
  reutilizabil pentru orice șablon.

Totuși: **niciun fișier din `case-management` sau `case-pis` nu importă sau referențiază
`form-builder`**. Iar componenta de randare are explicit:
```ts
protected onSubmitted(_value: GroupedAnswers): void {
  // TODO: replace with save mutation when API is available.
}
```
Adică punctul unde un răspuns completat s-ar lega de un caz concret e un TODO neimplementat.

**Propunerea din machetă**: nu un formular fix „risc violență”, ci o bibliotecă — orice șablon
publicat cu modul `csm` poate fi aplicat oricărui caz, din orice etapă, cu sugestie contextuală
(nu forțare) când cazul are o vulnerabilitate de violență. Fiecare completare se salvează cu
șablon + versiune + etapa cazului la momentul completării + scor + autor + dată, rezolvând
exact TODO-ul de mai sus.

### 5. UC-CASE3-21 (bifa victimei violenței) e deja implementată

Câmpul `restrictedConsentAboutPersonalDataProcess` există pe `InitialCasePhase`, cu textul din
`ro.json`: *„Subiectul datelor cu caracter personal este victima violenței sau infracțiunii și
refuză să semneze acordul privind prelucrarea datelor cu caracter personal”* — identic cu ToR-ul.
Avertismentul asociat există și el: *„Până la bifarea acordului general, vor fi disponibile doar
vulnerabilitățile legate de violență / infracțiune.”*

### 6. UC-CASE3-12 — rezolvat de cod

Coloana reală din listă se numește **„Data ultimei monitorizări și revizuire”**
(`fields.lastRevisionDate` din `ro.json`) — nu „Monitorizări și Referiri”. Ambiguitatea semnalată
inițial în ToR (secțiunea „Neclarități” de mai jos, punctul 1) e rezolvată de implementarea reală.

### Ce rămâne neconfirmat (nu apare nici în cod, nici clar în ToR)

- **UC-CASE3-06** (editare retroactivă a datelor de monitorizare) — `EditablePreviousPhases`
  include `PiaPreparation` dar nu și `PiaExecution`; monitorizarea funcționează pe versiuni
  (fiecare revizuire = versiune nouă), nu pe editare directă a unei date trecute. Mecanismul
  exact de editare cerut de UC-06 nu are corespondent clar 1:1 în cod.
- **UC-CASE3-04** (verificare AGE) și **UC-CASE3-22/26** (restricție login telefon) — nu au fost
  găsite în domeniile `case-management`/`case-pis`; ar putea exista în alt modul (`identity`,
  `mconnect`) neexplorat în profunzime.

## Concluzia principală

**ToR-ul EN nu este traducerea celui RO.** Este documentul de achiziție, cu un scop mai larg:

- **Capitolele 3.5–3.16** din EN oglindesc cele 32 de UC-uri din SRS-ul RO, renumerotate ca
  `FR-001` … `FR-079`. Aici RO-ul e într-adevăr sursa mai bună — are scenarii, actori și
  criterii de acceptanță detaliate, pe care EN-ul le comprimă în una-două fraze.
- **Capitolele 1, 2 și 3.1–3.4** din EN conțin **module întregi care lipsesc din SRS-ul RO** —
  circa 90 de cerințe funcționale (`FRQ001` … `FRQ089`), inclusiv module cu nume proprii:
  Questionnaires, Case Manager Dashboard, Eligibility Parameters.

Practic: dacă echipa de dezvoltare lucrează doar după SRS-ul RO, **nu construiește tot ce e
contractat**. Asta trebuie clarificat cu PNUD și MMPS înainte de estimări.

## Ce e în EN și lipsește din SRS-ul RO

| Modul / capitol EN | Cerințe | Ce înseamnă concret |
|---|---|---|
| 1.1 Creare caz — funcționalități adiționale | FRQ001–004 | Atașare documente din surse diverse; verificare în registrele guvernamentale dacă beneficiarul e în viață **la crearea cazului**; detectarea cazurilor duplicate; documentarea intervenției urgente |
| 1.2 Transfer între manageri generali | FRQ005–009 | Tipărire rezumat caz; **cerere de transfer „către mine”** (inversul fluxului din RO); confirmarea de primire de către destinatar; supervizorul distribuie cazurile primite de instituție |
| 1.3 Scenarii de închidere caz | FRQ010–014 | Formular de monitorizare a rezultatelor PIA; Decizie de sistare a serviciului social comunitar la expirarea PIA; **arhivare** securizată; **redeschiderea** unui caz închis; raport de închideri pe motiv și pe manager |
| 1.4 Cooperare interinstituțională | FRQ015–019 | Jurnal de interacțiuni cu poliția, procuratura, medicina legală, ONG-uri; partajare securizată de date; încărcarea documentelor primite de la instituții; **Decizia de referire**; raport de performanță a cooperării |
| 2.1 Eligibilitate și capacitate serviciu specializat | FRQ020–027 | **Capacitatea fiecărui serviciu**; raport de disponibilitate; **listă de așteptare cu data înregistrării, zile în așteptare și grad de severitate**; prioritizare pe urgență; notificare automată când se eliberează un loc |
| 2.2 Evaluare specializată | FRQ028–031 | Formular de evaluare inițială pe domeniu; evaluarea urgenței; decizia (acceptă / întoarce la MC general / cere ajustarea PIA); **salvare ca draft** |
| 2.3 PIAS — plan individualizat specializat | FRQ036–039 | Acțiuni aliniate la punctele de referire din PIA; atribuire pe instituții/profesioniști cu termene; aprobarea formală de către Supervizorul STAS |
| 2.4–2.5 Monitorizare și închidere caz specializat | FRQ040–047 | Formulare de monitorizare PIAS; Decizie de sistare la expirarea acordului; note pe fiecare acțiune; revizuirea PIAS; evaluare de închidere; arhivare; redeschidere |
| 2.6 + 3.2 **Dashboard manager de caz** | FRQ048–054, 064–069 | Vedere de ansamblu pe portofoliu; **cronologie vizuală per caz**; **alerte pentru termene apropiate și acțiuni întârziate**; **sarcini personale cu termen**; analitice (timp mediu de soluționare, volum cazuri urgente, tendințe) |
| 3.1 **Modulul Chestionare** | FRQ055–063 | Chestionare configurabile pe domeniu; tipuri de răspuns (da/nu, scală, alegere multiplă, text liber); **scor numeric per opțiune de răspuns**; grupare pe secțiuni; **logică condiționată** între întrebări; sugestii la hover pe iconița (i); validarea întrebărilor obligatorii |
| 3.3 **Modulul Parametri de eligibilitate** | FRQ070–076 | Criterii standardizate per serviciu (vârstă, dizabilitate, venit, condiții de gospodărie); **versionare** a criteriilor; **calculul automat al eligibilității** unui beneficiar pe toate serviciile; **explicații** („neeligibil din cauza criteriului de vârstă”); raport de eligibilitate atașabil la dosar |
| 3.4 Extinderi de date și servicii | FRQ084–089 | **Nomenclator de motive de refuz**, configurabile pe tip de serviciu; restructurarea clasificării serviciilor; **tarife** pentru serviciile contra plată; **sincronizarea automată a statusurilor PIA ↔ PIS** |
| 3.15 Cerințe transversale | FR-072–079 | RBAC granular; **notificări in-app și e-mail prin MNotify**; **interfață bilingvă română–rusă**; generare documente din șabloane cu **MSign**; integrare **MPay**, **MLog**, **MPass**, **AGE** |
| 3.16 Cerințe nefuncționale | NFR001–013 | Pagină încărcată în 3 s, API în 2 s; disponibilitate 99,9%; **accesibilitate WCAG 2.1 nivel AA**; ultimele două versiuni de Chrome/Firefox/Edge; 80% acoperire cu teste automate; GDPR și Legea 133/2011 |

## Ce e în RO și nu apare explicit în EN

Puține lucruri, dar există:

- **UC-CASE3-19 (EMD în monitorizare și revizuire)** apare în EN ca FR-020/021, dar fără lista de
  roluri profesionale (psiholog, asistent social, medic, educator).
- Detaliile de flux din scenariile alternative ale UC-urilor RO — EN-ul păstrează doar cazul principal.
- **UC-CASE3-11 (Form Builder)** e mai detaliat în RO la nivel de secțiuni reutilizabile concrete.

Pentru orice cerință care apare în ambele, **SRS-ul RO rămâne sursa de adevăr** la nivel de
comportament, iar EN-ul la nivel de scop contractat.

## Probleme de calitate în documente

Găsite la citirea completă. Toate blochează sau riscă estimările.

**În SRS-ul RO:**

1. **UC-CASE3-12** — titlul spune „Monitorizări și Referiri”, capitolul 1 spune „Monitorizări și
   Revizuiri”, descrierea vorbește despre „data ultimei modificări asupra dosarului”. Trei lucruri
   diferite. EN-ul (FR-059) alege „Last Monitoring and Referral Date”. **De decis.**
2. **UC-CASE3-07** — lista vulnerabilităților care declanșează formularul de Evaluare a riscului
   este marcată **„TBC”**. Blochează implementarea.
3. **UC-CASE3-26** — poartă titlul lui UC-CASE3-22, conținutul e despre altceva.
4. **UC-CASE3-15, 21, 22** — secțiunile „Rezultate” și „Condiții prealabile” copiate din UC-CASE3-12.
5. **UC-CASE3-08** — scenariile alternative sar de la 1 la 3.

**În ToR-ul EN:**

6. **FRQ054** este o frază neterminată: *„As a Case Manager, I want to , so that I can tailor the
   interface to my work needs.”* Lipsește cerința propriu-zisă.
7. **FRQ032–FRQ035 lipsesc complet** — numerotarea sare de la FRQ031 la FRQ036.
8. **Dashboard-ul e specificat de două ori**, cu conținut aproape identic: capitolul 2.6
   (FRQ048–054) și capitolul 3.2 (FRQ064–069). Risc de dublare la estimare.
9. **Modulul Chestionare este o dependență nedeclarată.** FRQ010, FRQ028 și FRQ040 spun explicit
   „created in questionnaires module” — deci formularele de monitorizare PIA, evaluarea specializată
   și monitorizarea PIAS **nu se pot construi înainte** de modulul de chestionare. Nu apare nicăieri
   ca dependență în planificare.

**Între documente:**

10. **Sincronizarea MConnect e specificată în trei feluri.** UC-CASE3-31 (RO) descrie doar
    sincronizare manuală, cu 8 câmpuri. Documentul de US cere și sincronizare automată la
    introducerea IDNP (RB-02), cu o listă mai largă de câmpuri, plus blocarea la editare (RB-04) —
    care nu apare deloc în UC-CASE3-31. FR-050/051 (EN) descrie doar varianta manuală.
    **Trei surse, trei comportamente. De aliniat înainte de dezvoltare.**
11. **Verificarea deceselor apare în două momente diferite.** FRQ002 (EN) cere verificarea la
    *crearea* cazului; UC-CASE3-04 (RO) cere verificare *lunară programată*. Sunt două
    funcționalități distincte, nu una. Probabil ambele sunt necesare.
12. **Documentul de US se contrazice în tabelul MoSCoW.** US-06 și US-09 sunt marcate
    „Already have” cu 0 puncte, deși mai sus au criterii de acceptanță complete și estimări
    (3 și 2 puncte). Tabelul totalizează 33 de puncte pentru 9 story-uri, dar numără doar 7.
    US-09 e referit și ca „US-10” în capitolul 4.

## Recomandare de prioritizare pentru machete

Ordinea în care merită machetat restul, după raportul dintre valoarea clarificării și efort:

| Prioritate | Zonă | De ce |
|---|---|---|
| 1 | **Dashboard manager de caz** | Ecranul zilnic al fiecărui utilizator, absent complet din SRS-ul RO. Machetarea forțează decizia despre ce alerte și ce indicatori sunt reale. |
| 2 | **Flux de admitere în serviciu + capacitate și listă de așteptare** | Cel mai complex proces: 6 roluri, stări intermediare, prioritizare. Cel mai riscant de lăsat neclarificat. |
| 3 | **Inițiere caz + evaluare risc violență** | Punctul de intrare al oricărui caz; conține bifa sensibilă UC-21 și declanșatorul „TBC” din UC-07. |
| 4 | **Parametri de eligibilitate** | Se poate demonstra pe datele de gospodărie deja existente; scoate la iveală ce criterii sunt de fapt calculabile. |
| 5 | **Chestionare + Form Builder** | Dependență pentru trei alte module. De machetat înainte de a estima orice formular. |
| 6 | **Cooperare interinstituțională** | Modul de sine stătător, poate fi etapizat mai târziu. |
