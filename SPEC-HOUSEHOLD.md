# Household (UC-CASE3-02) — analiza livrabilului funcțional

Sistem Informațional „Management de Caz", Iterația 3 · Platforma eSocial · MMPS / PNUD Moldova

| Element | Valoare |
|---|---|
| Caz de utilizare | UC-CASE3-02 — Gestionarea Gospodăriei |
| Sursă normativă | ToR Faza 3, §3.1 „Entitatea Gospodărie" + UC-CASE3-02 |
| Acoperire contractuală | **nu apare în D10, D11, D12** — D13–D15 nu au fost verificate, vezi §0 |
| User stories propuse | US-H01 … US-H15 (15) |
| Estimare efort | 34 – 55 puncte · 55 – 85 zile dezvoltare |
| Statut | 4 user stories nu pot fi estimate fără clarificări — vezi §5 |

---

## 0. Proveniența datelor și limitele ei

Ce urmează se sprijină pe trei surse, cu grade diferite de încredere:

| Sursă | Ce am verificat | Încredere |
|---|---|---|
| ToR Faza 3 (PDF) | citit integral, inclusiv UC-CASE3-02 și §3.1 | ridicată |
| D10, D11, D12 + Lista de verificare | citite integral | ridicată, **dar incomplete** |
| `repo_esocial` | snapshot dezarhivat, `Archive.zip` din 16.07.2026 | **scăzută** |

Două limite care contează:

**Livrabilele nu sunt toate aici.** Am avut D10, D11 și D12. Chiar aceste documente trimit însă la
**D14** (termen 8 luni) și **D15** (80 de zile), pentru care nu există fișiere în folder. Deci
afirmația verificabilă e „household nu apare în D10/D11/D12", nu „nu apare în niciun livrabil".

**Codul nu e o clonă.** `repo_esocial` nu e repo git — n-are commit, branch sau remote. E o arhivă
din 16 iulie 2026, anterioară iterațiilor de case management livrate între timp. Orice afirmație
de forma „nu există cod pentru X" e, prin urmare, o afirmație despre acea arhivă, nu despre
platforma de azi. **De reverificat pe codul curent înainte de a fi folosită într-o decizie.**

Constatările pozitive — „am găsit `FamilyMember` în MAS", „am găsit `DraftHouseHoldMember` în EVF"
— sunt mai robuste: fișierele există și le-am citit. Doar concluziile negative sunt fragile.

---

## 1. Constatarea care determină tot restul

Household nu e un ecran lipsă. E un concept care există deja de trei ori în platformă, de fiecare
dată ca **snapshot în interiorul unei cereri**, și niciodată ca entitate cu viață proprie.

| Modul | Entitate | Ancorată în | Câmpuri |
|---|---|---|---|
| compensations / EVF | `DraftHouseHoldMember` | cererea de compensație | nume, document + tip, student la zi, IDNO instituție, 6 venituri lunare |
| social-assistance / MAS | `FamilyMember` | `ApplicationId` | ~25 câmpuri socio-demografice + venituri |
| mconnect | `PeasantHouseholdQuery` | registru extern CSM | gospodărie **țărănească** — altă noțiune juridică |
| crisis-management | contoare agregate | cererea | „nr. copii", „nr. pensionari" |
| **case-management** | **—** | **—** | **nimic în arhiva din 16.07.2026** — de reverificat |

ToR-ul §3.1 cere exact piesa lipsă:

> Sistemul de Management de Caz nu va permite crearea unor componențe de gospodărie ad-hoc pentru
> un caz. Acesta va consuma și va referenția ID-ul unic al Gospodăriei din Registrul de Gospodării.

Deci UC-CASE3-02 nu e „încă un formular de membri". E promovarea unui concept duplicat de trei ori
la entitate persistentă, partajată — muncă de arhitectură, nu de feature, care nu se lipește
natural de niciunul din D10/D11/D12.

*Sub rezerva §0:* dacă household-ul apare în D13, D14 sau D15, întrebarea nu mai e „de ce lipsește",
ci „cum se leagă de ce s-a livrat deja". Concluzia despre duplicare rămâne în ambele cazuri.

**Consecință de planificare:** dacă household se construiește doar în case-management, ajunge a
patra copie a aceluiași concept, iar „sursa unică de adevăr" din ToR devine falsă din prima zi.

---

## 2. Modelul de date propus

Fundația reutilizabilă e `FamilyMember` din MAS — acoperă 9 din cele 11 câmpuri cerute de
UC-CASE3-02, plus rudenie, dizabilitate și localizare.

### 2.1. Maparea câmpurilor din ToR

| Câmp cerut de UC-CASE3-02 | Există în MAS `FamilyMember` | Acțiune |
|---|---|---|
| Nume | `LastName` | reutilizare |
| Prenume | `FirstName` | reutilizare |
| IDNP | `Idnp` | reutilizare (+ `Person` pe IDNP) |
| Data nașterii | `DateOfBirth` | reutilizare |
| Sex | `Sex` | reutilizare |
| **Etnie** | — | **nou** — vezi §5.7, date sensibile |
| Grad dizabilitate | `HasDisability` + `DisabilityGrade` | reutilizare |
| Statut ocupațional | derivabil din `HasSalary`, `IsPursuingEducation`, `NeedsCare` | **de consolidat într-un nomenclator explicit** |
| Grad de rudenie | `RelationType` | reutilizare |
| Localizare | `IsAbsent` + `IsAbroad` | reutilizare, redenumit în UI |
| **Comentariu narativ** | — | **nou** |

### 2.2. Entități noi

**`Household`** — persistentă, independentă de caz și de cerere.

- identificator tehnic + cod uman afișabil
- adresa fizică unică
- document confirmativ obligatoriu la creare: tip (Evaluare inițială / Anchetă socială), fișier, dată
- creat de / creat la / status (activ, arhivat)
- membri, istoric

**`HouseholdMember`** — legătura persoană ↔ household, cu atributele de mai sus, plus:

- indicator „beneficiar principal"
- data intrării, data ieșirii, motivul ieșirii
- indicator „beneficiază de Ajutor social" (declanșează notificarea din scenariul alternativ 3)

**`HouseholdEvent`** — istoricul componenței: intrări, ieșiri, modificări, recalculări declanșate.

`Person` din MAS (persistentă, cheie IDNP, cu `Source` și `SiaasMemberId`) se reutilizează ca
registru de persoane. Nu se creează un al doilea.

---

## 3. User stories

### Sub-modulul A — Registrul (fundația)

**US-H01 — Crearea unui household cu document confirmativ**

Ca Manager de caz, vreau să creez un household pentru beneficiar, încărcând obligatoriu documentul
confirmativ, pentru ca fiecare componență din sistem să fie justificată printr-un act de evaluare.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind că beneficiarul nu are household asociat, când managerul de caz creează
  unul din Evaluare inițială sau Anchetă socială, atunci sistemul cere adresa fizică unică și
  documentul confirmativ, iar fără ambele salvarea este blocată.
- **Scenariu 2:** Dat fiind că utilizatorul accesează secțiunea Household din afara Evaluării
  inițiale sau a Anchetei sociale, când încearcă să creeze un household, atunci acțiunea nu este
  disponibilă (condiție prealabilă ToR).
- **Scenariu 3:** Dat fiind că un household a fost creat, când se consultă ulterior, atunci
  documentul confirmativ rămâne atașat și descărcabil.

*Sursă:* UC-CASE3-02, condiții prealabile + scenariul principal, pașii 3–4

---

**US-H02 — ID unic referențiat de caz, fără componențe ad-hoc**

Ca arhitect al sistemului, vreau ca dosarul de caz să referențieze ID-ul household-ului în loc să
stocheze o listă proprie de membri, pentru ca o singură modificare de componență să se propage în
toate cazurile asociate.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind că un caz are household asociat, când se consultă dosarul, atunci
  componența afișată este citită din registru, nu copiată în caz.
- **Scenariu 2:** Dat fiind că doi beneficiari locuiesc la aceeași adresă, când ambii au cazuri
  deschise, atunci ambele cazuri referențiază același household.
- **Scenariu 3:** Dat fiind că un membru este eliminat din household, când se deschide oricare din
  cazurile asociate, atunci componența actualizată apare în toate, fără intervenție manuală.

*Sursă:* ToR §3.1, „Sursa Unică de Adevăr"

---

**US-H03 — Secțiunea „Household" în cartela beneficiarului**

Ca utilizator, vreau o secțiune dedicată Household în cartela beneficiarului, pentru a ajunge la
componență din locul unde lucrez cu beneficiarul.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind că utilizatorul deschide cartela unui beneficiar, când se uită la
  secțiunile disponibile, atunci există o secțiune Household, la același nivel cu celelalte.
- **Scenariu 2:** Dat fiind că beneficiarul nu are household, când accesează secțiunea, atunci
  sistemul afișează starea goală și, dacă precondiția e îndeplinită, opțiunea de creare.
- **Scenariu 3:** Dat fiind că beneficiarul are household, când accesează secțiunea, atunci vede
  componența curentă și poate naviga la registrul complet.

*Sursă:* UC-CASE3-02, Rezultate — „Fiecare utilizator are în cartela beneficiarului un funcțional
nou «Gospodăria»"; scenariul principal, pasul 2

---

### Sub-modulul B — Membri

**US-H04 — Adăugarea unui membru cu setul complet de date**

Ca Manager de caz, vreau să adaug un membru completând cele unsprezece câmpuri cerute, pentru ca
datele să fie utilizabile în evaluare, eligibilitate și planificare.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind formularul de membru, când utilizatorul îl completează, atunci sunt
  disponibile: nume, prenume, IDNP, data nașterii, sex, etnie, grad dizabilitate, statut
  ocupațional, grad de rudenie, localizare, comentariu narativ.
- **Scenariu 2:** Dat fiind că datele sunt incomplete sau invalide, când utilizatorul salvează,
  atunci sistemul blochează salvarea și indică fiecare câmp cu problemă.
- **Scenariu 3:** Dat fiind că un membru a fost adăugat, când se consultă household-ul, atunci
  membrul apare în listă, iar operațiunea apare în istoricul componenței.

*Sursă:* UC-CASE3-02, scenariul principal, pașii 5–11

---

**US-H05 — Preluarea automată a datelor unei persoane existente**

Ca Manager de caz, vreau ca introducerea unui IDNP existent să preia automat datele persoanei,
pentru a nu reintroduce date pe care sistemul le are deja și a nu crea dubluri.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind că utilizatorul introduce un IDNP, când persoana există în registru,
  atunci sistemul preia datele și cere doar confirmarea asocierii la household.
- **Scenariu 2:** Dat fiind că persoana nu există, când IDNP-ul este validat, atunci formularul
  rămâne editabil pentru completare manuală.
- **Scenariu 3:** Dat fiind că IDNP-ul introdus aparține unui membru deja prezent în acest
  household, când utilizatorul încearcă adăugarea, atunci sistemul o refuză cu mesaj explicit.

*Sursă:* UC-CASE3-02, scenariul alternativ 1

---

**US-H06 — Editarea unui membru**

Ca Manager de caz, vreau să modific datele unui membru, pentru ca dosarul să reflecte situația
reală în timp.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind un membru existent, când utilizatorul îl selectează, atunci formularul
  se deschide cu datele curente.
- **Scenariu 2:** Dat fiind că utilizatorul modifică date, când salvează, atunci modificarea este
  persistată și înregistrată în istoric cu autor și moment.
- **Scenariu 3:** Dat fiind că datele provin din registrul de persoane, când utilizatorul le
  editează, atunci câmpurile de identitate rămân blocate, iar cele de context rămân editabile.

*Sursă:* UC-CASE3-02, scenariul alternativ 2

---

**US-H07 — Eliminarea unui membru, cu notificarea Ajutorului social**

Ca Manager de caz, vreau ca eliminarea unui membru care beneficiază de Ajutor social să notifice
automat responsabilii, pentru ca prestația să nu continue nejustificat.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind că utilizatorul elimină un membru, când confirmă, atunci sistemul cere
  motivul ieșirii și mută membrul în lista de foști membri, cu data ieșirii.
- **Scenariu 2:** Dat fiind că membrul eliminat beneficiază de Ajutor social, când eliminarea este
  confirmată, atunci sistemul notifică Managerul de caz și Managerul de caz în serviciu despre
  necesitatea opririi prestației.
- **Scenariu 3:** Dat fiind că membrul eliminat era beneficiarul principal, când eliminarea este
  confirmată, atunci sistemul cere desemnarea altui beneficiar principal înainte de a finaliza.

*Sursă:* UC-CASE3-02, scenariul alternativ 3. Scenariul 3 este derivat — ToR-ul nu tratează cazul.

---

**US-H08 — Istoricul componenței**

Ca Șef STAS, vreau un istoric complet al intrărilor și ieșirilor, pentru a putea reconstitui
componența la orice moment din trecut.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind un household cu modificări, când se consultă istoricul, atunci fiecare
  intrare, ieșire și modificare apare cu dată, autor și motiv.
- **Scenariu 2:** Dat fiind că o decizie a fost luată la o dată anterioară, când se consultă
  decizia, atunci componența de la acel moment este reconstituibilă.
- **Scenariu 3:** Dat fiind că un membru a ieșit, când se consultă household-ul, atunci acesta
  apare în lista de foști membri, nu este șters.

*Sursă:* ToR §3.1, „istoric al componenței gospodăriei (intrări/ieșiri membri)"

---

### Sub-modulul C — Efecte asupra restului sistemului

**US-H09 — Recalcularea automată a eligibilității la modificarea componenței**

Ca Manager de caz, vreau ca orice modificare de componență să declanșeze recalcularea eligibilității
pentru serviciile active, pentru ca deciziile să nu rămână bazate pe o componență depășită.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind un household cu servicii active asociate, când componența se modifică,
  atunci sistemul declanșează recalcularea pentru toate serviciile active.
- **Scenariu 2:** Dat fiind că recalcularea s-a produs, când utilizatorul consultă rezultatul,
  atunci vede ce s-a schimbat, pentru care serviciu și din ce criteriu.
- **Scenariu 3:** Dat fiind că recalcularea schimbă eligibilitatea, când rezultatul e disponibil,
  atunci responsabilii sunt notificați.

*Statut:* **neestimabil** — vezi §5.2

*Sursă:* ToR §3.1

---

**US-H10 — Corelarea household-ului cu deciziile din Nivel 2**

Ca Șef Serviciu, vreau ca deciziile de admitere, suspendare și încetare să înregistreze componența
household-ului la momentul deciziei, pentru ca decizia să fie auditabilă.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind că se emite o decizie de admitere, suspendare sau încetare, când decizia
  este confirmată, atunci componența household-ului la acel moment este legată de decizie.
- **Scenariu 2:** Dat fiind că household-ul s-a modificat ulterior, când se consultă decizia
  istorică, atunci se afișează componența de la momentul deciziei, nu cea curentă.

*Statut:* **neestimabil** — vezi §5.3

*Sursă:* ToR §3.1, „corelarea gospodăriei cu deciziile de admitere, suspendare și încetare"

---

**US-H11 — Membru decedat identificat prin AGE**

Ca sistem, vreau ca decesul unui membru de household confirmat de AGE să fie propagat automat,
pentru ca dosarele să nu opereze cu persoane decedate.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind că AGE raportează decesul unei persoane, când persoana e membru al unui
  household, atunci sistemul actualizează statutul, salvează data decesului și înregistrează
  modificarea în jurnalul de audit.
- **Scenariu 2:** Dat fiind că persoana decedată este beneficiar principal, când decesul e
  confirmat, atunci se aplică regulile de caz corespunzătoare și responsabilii sunt notificați.
- **Scenariu 3:** Dat fiind că decesul a fost înregistrat, când componența se modifică, atunci
  recalcularea eligibilității se declanșează ca la orice ieșire.

*Statut:* **incomplet în ToR** — vezi §5.8

*Sursă:* UC-CASE3-04, pașii 8–12 și Regulile 1–5

---

### Sub-modulul D — Control acces

**US-H12 — Restricția de rol la modificarea componenței**

Ca administrator, vreau ca doar rolurile prevăzute de ToR să poată modifica un household, pentru ca
sursa unică de adevăr să nu fie alterată de utilizatori fără mandat.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind un utilizator cu rolul Manager de caz, Șef STAS, Șef Serviciu sau
  Manager de caz în serviciu, când accesează household-ul, atunci poate modifica componența.
- **Scenariu 2:** Dat fiind un utilizator cu alt rol, când accesează household-ul, atunci îl vede
  în regim de consultare, fără acțiuni de modificare.
- **Scenariu 3:** Dat fiind că o modificare a fost făcută, când se consultă istoricul, atunci
  autorul și rolul lui sunt înregistrate.

*Sursă:* ToR §3.1 — „Schimbarea gospodăriei poate să fie făcută de către manager de caz, șef STAS,
șef serviciu, manager de caz în serviciu"

---

**US-H13 — Un IDNP într-un singur household activ**

Ca sistem, vreau să împiedic apartenența simultană a aceleiași persoane la două household-uri
active, pentru ca eligibilitatea să nu fie calculată de două ori pe aceeași persoană.

*Criterii de acceptare*

- **Scenariu 1:** Dat fiind că o persoană este membru activ al unui household, când se încearcă
  adăugarea ei în altul, atunci sistemul semnalează conflictul și indică household-ul existent.
- **Scenariu 2:** Dat fiind conflictul semnalat, când utilizatorul confirmă mutarea, atunci
  persoana iese din household-ul precedent, cu motiv înregistrat, și intră în cel nou.

*Statut:* **derivat** — ToR-ul nu tratează cazul; vezi §5.1

---

### Sub-modulul E — Consolidare

**US-H14 — Decizia de consolidare cu MAS și EVF**

Ca arhitect, vreau o decizie explicită privind relația dintre noul registru și componențele
existente din MAS și EVF, pentru ca sistemul să nu ajungă cu patru surse de adevăr.

*Statut:* **blocant de arhitectură** — vezi §5.4

---

**US-H15 — Migrarea componențelor existente**

Ca administrator, vreau ca household-urile să poată fi inițializate din componențele deja
declarate în cererile MAS, pentru ca registrul să nu pornească gol.

*Statut:* **neestimabil** până la US-H14

---

## 4. Estimare

| Sub-modul | US | Puncte | Zile |
|---|---|---|---|
| A — Registrul | H01, H02, H03 | 13 – 18 | 20 – 28 |
| B — Membri | H04 … H08 | 13 – 18 | 20 – 30 |
| C — Efecte | H09, H10, H11 | 5 – 13 + neestimat | 10 – 18 + |
| D — Control acces | H12, H13 | 3 – 6 | 5 – 9 |
| E — Consolidare | H14, H15 | neestimat | — |
| **Total estimabil** | | **34 – 55** | **55 – 85** |

Intervalul e larg pentru că sub-modulul C depinde de răspunsuri care nu există încă. Dacă
recalcularea eligibilității înseamnă „reapelăm motorul MAS", C e la limita de jos. Dacă înseamnă
„construim un motor de eligibilitate pentru serviciile sociale", C singur depășește restul
livrabilului.

---

## 5. Ce blochează estimarea

**5.1. Poate o persoană aparține la două household-uri?**
ToR-ul nu spune. Contează: dacă da, eligibilitatea se poate calcula de două ori pe aceeași
persoană. Recomandarea din US-H13 presupune „nu", dar e o decizie de business, nu tehnică.

**5.2. Ce înseamnă concret „recalcularea automată a eligibilității"?**
Motorul de eligibilitate există în MAS, dar pentru **Ajutor Social**. Pentru serviciile sociale
(Nivel 2) nu există parametri de eligibilitate în platformă — sunt ceruți separat de ToR §3.3
(FRQ070–076), ca modul distinct. Deci US-H09 fie apelează un motor care nu acoperă serviciile, fie
așteaptă un modul care nu e în niciun livrabil curent.

**5.3. Ce se corelează exact cu deciziile de Nivel 2?**
ToR-ul spune „corelarea gospodăriei cu deciziile de admitere, suspendare și încetare" — fără
scenariu, fără criterii. Interpretarea din US-H10 (snapshot al componenței la momentul deciziei) e
propunerea noastră, de confirmat cu MMPS.

**5.4. Se consolidează cu MAS și EVF sau rămân paralele?**
Cea mai grea. Dacă rămân paralele, ToR-ul e formal respectat dar practic încălcat: patru
componențe pentru aceeași familie. Dacă se consolidează, atinge module în producție, cu risc de
regresie pe Ajutor Social și pe compensații — dincolo de scopul unui livrabil de case management.

**5.5. Cine deține adresa, household-ul sau persoana?**
La mutarea unei familii, se editează adresa household-ului sau se creează unul nou? Prima variantă
pierde istoricul locativ, a doua rupe continuitatea cazului.

**5.6. Ce se întâmplă cu household-ul la închiderea cazului?**
Rămâne activ în registru, se arhivează? Dacă e sursă unică de adevăr partajată, probabil rămâne —
dar atunci cine îl mai întreține.

**5.7. Etnia este dată sensibilă.**
UC-CASE3-02 cere explicit câmpul, iar platforma nu îl are azi nicăieri. Etnia e categorie specială
de date personale — cere temei legal distinct, minimizare și, foarte probabil, restricție de acces
pe rol. Nu e „încă un dropdown". De ridicat la MMPS înainte de implementare.

**5.8. Ce se întâmplă când moare un membru care nu e beneficiarul principal?**
UC-CASE3-04 spune că sistemul verifică dacă persoana decedată e „beneficiar principal" sau „membru
al gospodăriei", apoi „aplică regulile de business corespunzătoare". Dar cele cinci reguli scrise
(notificare, conținutul notificării, cazul rămâne deschis, alertă la 24 de ore, inconsistență de
date) tratează **exclusiv** decesul beneficiarului principal. Pentru un membru obișnuit nu există
nicio regulă. Ieșire automată din household? Recalculare? Notificare către cine?

---

## 6. Ce implementează macheta

Toate cele 15 user stories de mai sus au acum un corespondent vizibil în machetă, construit pe
ipotezele explicite din §5. Ipotezele nu sunt ascunse: fiecare ecran de household are în subsol un
bloc **„Întrebări deschise — de clarificat cu MMPS"** cu întrebarea și decizia luată provizoriu,
iar elementele construite pe ipoteză poartă eticheta `? ipoteză` lângă ele.

| US | Ce s-a construit | Fișier |
|---|---|---|
| H01 | Creare doar din Evaluare inițială — butonul din registru e dezactivat, cu explicația condiției prealabile; punctul real de intrare e cardul Household din etapa de evaluare | `screen-case.js`, `screen-household.js` |
| H02 | Cazul referențiază ID-ul; componența se citește din registru | `screen-case.js` |
| H03 | Tab „Household" în cartela beneficiarului, cu componență, statistici și link către registru | `screen-card.js` |
| H04–H08 | Existau deja: membri cu 11 câmpuri, lookup IDNP, editare, eliminare cu notificare Ajutor social, istoric | `screen-household.js` |
| H09 | Motor de eligibilitate cu criterii demonstrative; tab „Eligibilitate" cu fapte, verdict per serviciu și criteriul care pică; recalculare la fiecare adăugare, editare, eliminare sau deces, cu toast care spune *ce* s-a schimbat | `household.js` |
| H10 | Tab „Decizii Nivel 2" — înregistrare Admitere / Suspendare / Încetare, cu componența înghețată la momentul deciziei; rezervat rolurilor Șef STAS și Șef Serviciu | `household.js`, `screen-household.js` |
| H11 | Acțiune „† AGE" pe fiecare membru; aplică Regulile 1–5 din UC-CASE3-04 doar pentru cazurile al căror beneficiar e persoana decedată; pentru membrii obișnuiți afișează explicit golul din ToR | `household.js` |
| H12 | Gating pe rol conform §3.1 — Șef ASC și orice alt rol văd banner de consultare, butoane dezactivate și lacăt pe acțiuni | `household.js` |
| H13 | Un IDNP într-un singur household activ — la conflict, avertisment cu link către household-ul existent | `screen-household.js` |
| H14–H15 | Rămân decizii de arhitectură, semnalate ca întrebări deschise 7 și 2 | — |

### Deciziile de interfață

Șapte alegeri de UI, fiecare cu un motiv:

1. **Panoul „Cine depinde de acest household".** Fără el, „sursa unică de adevăr" din §3.1 rămâne
   o frază în specificație. Cu el, utilizatorul vede înainte de orice modificare că schimbarea
   componenței atinge două cazuri și un serviciu activ.
2. **Statutul membrului e derivat, nu completat.** ToR §3.1 cere „evidența statutului membrilor
   (beneficiar principal, membru adult, copil, persoană cu dizabilitate)". E o consecință a
   datelor deja introduse, nu un câmp în plus de întreținut — deci apare ca etichete calculate.
3. **Tabelul de membri a scăzut de la zece coloane la șase.** Dizabilitatea și ajutorul social au
   devenit etichete de statut; sexul și etnia s-au ascuns.
4. **Etnia e ascunsă implicit**, cu motivul scris lângă comutator. E categorie specială de date
   personale, iar interfața nu trebuie să o normalizeze înainte de clarificarea temeiului legal.
5. **Verificarea AGE a ieșit dintre acțiunile de rând.** E o integrare de sistem care rulează
   periodic, nu o acțiune pe care un operator o face asupra unei persoane. Stă în antet, ca
   simulare, și cere explicit alegerea persoanei.
6. **Întrebările deschise s-au strâns într-un rând pliabil**, cu numărul la vedere. Opt întrebări
   desfășurate în subsolul fiecărui ecran deveneau zgomot, iar zgomotul nu se citește. Iar
   întrebarea *relevantă* apare oricum în momentul deciziei — vezi modalul de deces.
7. **Recalcularea lasă urmă vizibilă.** Un toast dispare; panoul „Ce s-a schimbat la ultima
   recalculare" rămâne, cu serviciul, tranziția și motivul. Istoricul ascunde implicit
   recalculările automate, ca să se vadă deciziile umane.

### Ce a rămas deliberat nefăcut

- **Alinierea contractului de date la `FamilyMember`.** Macheta păstrează structura ei; maparea
  din §2.1 e documentată, dar nu aplicată. Aplicarea are sens după decizia de la §5.4 — altfel
  aliniem la un model pe care s-ar putea să nu-l folosim.
- **Migrarea componențelor existente** (US-H15) — depinde de aceeași decizie.
- **Criteriile reale de eligibilitate** — nu pot fi inventate; ToR le cere ca modul separat.
