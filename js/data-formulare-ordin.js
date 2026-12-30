/* Formularele din Ordinul MC & MCS (ver. 15, pilot), ca șabloane esocial-formbuilder
   (name / sections / questions cu tipurile constructorului). Generat din textul Ordinului
   de tools/build-formulare-ordin.js — nu edita manual. La Evaluarea inițială e câte un
   formular pe risc (structura formularelor pentru pasul 2): situațiile, evaluarea riscului și
   informarea sunt părți ale lui (section.part). Pe lângă modelul constructorului:
   display (pasul și regula de afișare în caz). */
DB.formulareOrdin = [
 {
  "id": "risc-vf",
  "anexa": null,
  "name": "Violență în familie",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "InitialEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Violență în familie"
    ]
   }
  },
  "document": "EI_ER",
  "sections": [
   {
    "id": "s1",
    "title": "Situații care indică la riscul de vulnerabilitate",
    "questions": [
     {
      "id": "q1",
      "text": "Situații identificate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Existența unor suspiciuni de săvârșire a unor acte sau amenințări de violență fizică, sexuală, psihologică, economică ori spirituală",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Frica față de agresor sau față de consecințele solicitării ajutorului",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Situații care indică la riscul de vulnerabilitate"
   },
   {
    "id": "s2",
    "title": "I. Date administrative",
    "questions": [
     {
      "id": "q2",
      "text": "Ora",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Locul evaluării",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Evaluarea este sigură pentru victimă?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q5",
      "text": "Canal sigur de contact",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Poate fi lăsat mesaj?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s3",
    "title": "II. Date despre beneficiar(ă)/victimă",
    "questions": [
     {
      "id": "q7",
      "text": "Locuință sigură acum?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q8",
      "text": "Limba de comunicare",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Are nevoie de interpret / suport accesibil?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s4",
    "title": "III. Date despre agresor",
    "questions": [
     {
      "id": "q10",
      "text": "Agresor: nume, prenume",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Relația cu victima",
      "type": "Alegere unica",
      "required": true,
      "options": [
       {
        "id": "q11_o1",
        "text": "În condiția de conlocuire",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "În condiția de locuire separată",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Date cunoscute despre agresor (vârstă, ocupație, domiciliu, antecedente, consum alcool/droguri, acces la arme, probleme de sănătate mintală, alte informații relevante)",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Locuiește cu victima?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q14",
      "text": "Are acces la victimă/copii?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s5",
    "title": "IV. Tipurile de violență în familie identificate",
    "questions": [
     {
      "id": "q15",
      "text": "Tipurile de violență prezente",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "Fizică",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Psihologică",
        "score": 0
       },
       {
        "id": "q15_o3",
        "text": "Sexuală",
        "score": 0
       },
       {
        "id": "q15_o4",
        "text": "Economică",
        "score": 0
       },
       {
        "id": "q15_o5",
        "text": "Spirituală",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Mediul în care s-a produs violența",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "Mediu fizic",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Mediu digital",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Descriere scurtă / sursă",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s6",
    "title": "V.A. Întrebări care califică automat RISC ÎNALT",
    "questions": [
     {
      "id": "q18",
      "text": "Victima declară că se teme pentru viața sa sau pentru viața copiilor/persoanelor dependente.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q18_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q18_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Agresorul a amenințat victima, copiii sau alte persoane cu moartea ori cu vătămări grave.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q19_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q19_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Agresorul are acces la arme/ la obiecte care pot fi folosite pentru vătămare gravă.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q20_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q20_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "A existat strangulare, sufocare sau blocarea respirației victimei.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q21_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q21_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Există violență sexuală, constrângere sexuală sau amenințare cu violență sexuală.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q22_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q22_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q23",
      "text": "Violența a devenit mai frecventă, mai gravă sau mai imprevizibilă.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q23_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q23_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Agresorul urmărește, hărțuiește sau contactează insistent victima, prin telefon, mesaje, aplicații sau rețele sociale.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q24_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q24_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Agresorul a încălcat ordinul de restricție, ordonanța de protecție sau alte măsuri impuse.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q25_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q25_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Victima s-a separat recent, încearcă să se separe sau agresorul amenință cu consecințe dacă pleacă.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q26_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q26_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q27",
      "text": "Agresorul locuiește cu victima și victima nu are posibilitatea reală de a sta în siguranță.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q27_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q27_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Agresorul are acces direct și necontrolat la victimă sau copii, iar victima nu poate evita contactul.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q28_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q28_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Există abuz asupra copilului sau risc imediat pentru copil/persoană dependentă.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q29_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q29_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Agresorul controlează sever deplasările, telefonul, actele, banii, munca, studiile sau contactele victimei, astfel încât victima nu poate cere ajutor în siguranță.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q30_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q30_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Există risc ca agresorul să localizeze victima prin telefon, aplicații, GPS, conturi online, rude sau alte persoane.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q31_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q31_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q32",
      "text": "Agresorul amenință că va publica imagini, conversații, date personale sau alte informații intime/private pentru a controla sau forța victima.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q32_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q32_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Managerul de caz apreciază, pe baza informațiilor disponibile, că siguranța victimei sau a copiilor/persoanelor dependente este grav afectată.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q33_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q33_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s7",
    "title": "V.B. Indicatori pentru RISC MEDIU",
    "questions": [
     {
      "id": "q34",
      "text": "1. Indicator / întrebare de evaluare",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q34_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q34_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Au existat episoade repetate de violență fizică, verbală, psihologică, economică sau sexuală, fără vătămări grave?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q35_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q35_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q35_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Violența s-a repetat în ultimele luni, dar fără amenințări cu moartea/vătămări grave?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q36_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q36_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Victima declară că îi este frică de agresor, dar nu spune că se teme că va fi omorâtă/rănită grav?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q37_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q37_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q37_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Agresorul controlează deplasările victimei, comunicarea, banii, actele, telefonul sau deciziile personale?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q38_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q38_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q38_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q39",
      "text": "Agresorul verifică telefonul, mesajele, rețelele sociale sau contactează insistent victima, fără pericol imediat identificat?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q39_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q39_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q39_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Agresorul izolează victima de familie, prieteni, vecini sau servicii de suport?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q40_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q40_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q40_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Agresorul manifestă gelozie excesivă, posesivitate sau suspiciuni repetate?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q41_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q41_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q41_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Au existat conflicte care au degenerat în împingere, lovire, intimidare sau distrugere de bunuri, fără vătămări grave?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q42_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q42_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q42_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Agresorul a distrus obiecte, acte, telefon, haine, mobilier sau alte bunuri ale victimei?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q43_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q43_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q43_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Agresorul amenință victima cu evacuarea din locuință, retragerea banilor, luarea copiilor sau alte forme de presiune, fără amenințări directe de vătămare gravă?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q44_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q44_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q44_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "Agresorul folosește copiii pentru presiune, șantaj, control/transmiterea mesajelor către victimă?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q45_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q45_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q45_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q46",
      "text": "Copiii au fost martori la violență, certuri grave, intimidare sau control?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q46_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q46_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q46_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "Victima depinde de agresor financiar, locativ, administrativ sau în îngrijirea copiilor?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q47_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q47_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q47_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q48",
      "text": "Victima are sprijin limitat din partea familiei, prietenilor sau comunității?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q48_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q48_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q48_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Victima a mai cerut ajutor pentru conflicte similare, dar fără episoade anterioare grave de tip amenințări cu moartea, arme, strangulare/sufocare sau vătămări grave?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q49_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q49_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q49_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Agresorul consumă alcool sau alte substanțe, iar consumul este asociat cu certuri, intimidare sau agresivitate?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q50_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q50_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q50_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Agresorul are comportament impulsiv, posesiv sau imprevizibil, dar nu au fost identificate acțiuni de pericol grav imediat?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q51_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q51_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q51_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Victima consideră că situația se poate agrava dacă cere ajutor, depune plângere sau se separă?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q52_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q52_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q52_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "Au fost încălcate promisiuni, înțelegeri sau recomandări anterioare de a opri comportamentul violent?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q53_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q53_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q53_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "Victima are nevoie de plan de siguranță, consiliere, sprijin juridic, psihologic, locativ sau economic pentru a preveni agravarea cazului?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q54_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q54_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q54_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q55",
      "text": "Managerul de caz apreciază că situația poate escalada dacă nu se intervine.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q55_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q55_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q55_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s8",
    "title": "V.C. Condiții pentru RISC SCĂZUT",
    "questions": [
     {
      "id": "q56",
      "text": "Incidentul relatat este izolat și nu au fost raportate episoade repetate de violență?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q56_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q56_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q56_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "Au existat amenințări cu moartea, cu vătămări grave sau cu răzbunarea?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q57_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q57_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q57_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q58",
      "text": "Au existat loviri, strangulare/sufocare, folosirea armelor sau a obiectelor periculoase?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q58_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q58_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q58_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q59",
      "text": "Victima nu a avut nevoie de îngrijiri medicale din cauza incidentului",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q59_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q59_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q59_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "Victima nu declară că se teme pentru viața sau integritatea sa fizică?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q60_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q60_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q60_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q61",
      "text": "Victima spune că se simte în general în siguranță acasă sau în locul în care se află?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q61_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q61_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q61_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q62",
      "text": "Agresorul nu controlează deplasările, telefonul, banii, actele, relațiile/deciziile victimei?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q62_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q62_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q62_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "Există urmărire, supraveghere, hărțuire sau contactare insistentă împotriva voinței victimei?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q63_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q63_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q63_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "Există izolare a victimei de familie, prieteni, vecini sau servicii de suport?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q64_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q64_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q64_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q65",
      "text": "Există presiuni asupra victimei prin copii, bani, locuință, acte sau statut juridic?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q65_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q65_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q65_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q66",
      "text": "Copiii au fost implicați direct și nu au fost expuși unui pericol imediat?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q66_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q66_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q66_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q67",
      "text": "Au existat intervenții repetate ale poliției, asistenței sociale, medicului, rudelor sau vecinilor pentru situații similare?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q67_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q67_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q67_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q68",
      "text": "Există ordonanță de protecție încălcată sau alte măsuri de protecție nerespectate?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q68_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q68_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q68_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q69",
      "text": "Există semne că situația s-a agravat recent ca frecvență, intensitate sau severitate?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q69_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q69_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q69_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q70",
      "text": "Agresorul are comportament imprevizibil, amenințător, posesiv/extrem de gelos?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q70_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q70_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q70_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q71",
      "text": "Consumul de alcool/alte substanțe este asociat cu agresivitate, amenințări/violență?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q71_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q71_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q71_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q72",
      "text": "Victima are acces la telefon, acte, bani, locuință și persoane de sprijin?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q72_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q72_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q72_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q73",
      "text": "Victima poate cere ajutor fără teamă că situația se va agrava imediat?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q73_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q73_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q73_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q74",
      "text": "Victima are o rețea minimă de sprijin: rude, prieteni, vecini, colegi/servicii sociale?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q74_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q74_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q74_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q75",
      "text": "Managerul de caz identifică semne de risc mediu sau înalt după discuția cu victima și verificarea informațiilor disponibile?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q75_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q75_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q75_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s9",
    "title": "VI. Factori care pot crește prioritatea intervenției",
    "questions": [
     {
      "id": "q76",
      "text": "Victima este însărcinată sau a născut recent",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q76_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q76_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q76_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q77",
      "text": "Victima are copii mici sau persoane dependente în îngrijire.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q77_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q77_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q77_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q78",
      "text": "Victima este în etate și se confruntă cu anumite dificultăți din cauza vîrstei",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q78_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q78_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q78_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q79",
      "text": "Victima are dizabilitate fizică, intelectuală, psihosocială sau senzorială.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q79_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q79_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q79_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q80",
      "text": "Victima are probleme serioase de sănătate fizică/mintală care necesită sprijin.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q80_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q80_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q80_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q81",
      "text": "Victima este refugiată, migrantă, fără acte, fără locuință sau dependentă de agresor pentru statut/resurse.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q81_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q81_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q81_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q82",
      "text": "Victima se confruntă cu discriminare, bariere culturale, lingvistice, etnice, sociale sau administrative.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q82_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q82_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q82_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q83",
      "text": "Victima este izolată social sau economic și nu are acces la resurse proprii.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q83_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q83_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q83_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q84",
      "text": "Starea psihoemoțională instabilă",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q84_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q84_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q84_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q85",
      "text": "Există gînduri suicidale",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q85_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q85_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q85_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s10",
    "title": "VII. Măsuri imediate și sprijin recomandat",
    "questions": [
     {
      "id": "q86",
      "text": "Măsuri recomandate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q86_o1",
        "text": "Apel 112 / sesizarea poliției",
        "score": 0
       },
       {
        "id": "q86_o2",
        "text": "Solicitarea ordinului de restricție de urgență",
        "score": 0
       },
       {
        "id": "q86_o3",
        "text": "Solicitarea ordonanței de protecție",
        "score": 0
       },
       {
        "id": "q86_o4",
        "text": "Plasament de urgență / adăpost",
        "score": 0
       },
       {
        "id": "q86_o5",
        "text": "Îngrijiri medicale urgente",
        "score": 0
       },
       {
        "id": "q86_o6",
        "text": "Examinare medico-legală",
        "score": 0
       },
       {
        "id": "q86_o7",
        "text": "Sesizarea autorității tutelare pentru copil/persoană dependentă",
        "score": 0
       },
       {
        "id": "q86_o8",
        "text": "Consiliere informațională privind drepturile și serviciile",
        "score": 0
       },
       {
        "id": "q86_o9",
        "text": "Plan de siguranță",
        "score": 0
       },
       {
        "id": "q86_o10",
        "text": "Alte măsuri",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q87",
      "text": "Măsuri realizate în timpul evaluării",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q87_o1",
        "text": "Apel 112 / sesizarea poliției",
        "score": 0
       },
       {
        "id": "q87_o2",
        "text": "Solicitarea ordinului de restricție de urgență",
        "score": 0
       },
       {
        "id": "q87_o3",
        "text": "Solicitarea ordonanței de protecție",
        "score": 0
       },
       {
        "id": "q87_o4",
        "text": "Plasament de urgență / adăpost",
        "score": 0
       },
       {
        "id": "q87_o5",
        "text": "Îngrijiri medicale urgente",
        "score": 0
       },
       {
        "id": "q87_o6",
        "text": "Examinare medico-legală",
        "score": 0
       },
       {
        "id": "q87_o7",
        "text": "Sesizarea autorității tutelare pentru copil/persoană dependentă",
        "score": 0
       },
       {
        "id": "q87_o8",
        "text": "Consiliere informațională privind drepturile și serviciile",
        "score": 0
       },
       {
        "id": "q87_o9",
        "text": "Plan de siguranță",
        "score": 0
       },
       {
        "id": "q87_o10",
        "text": "Alte măsuri",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q88",
      "text": "Instituție/responsabil, observații",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s11",
    "title": "VIII. Întocmirea Planului de siguranță",
    "questions": [
     {
      "id": "q89",
      "text": "Loc sigur pentru următoarele 24-72 ore — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește locul unde victima poate merge în siguranță: la o persoană de încredere, într-un serviciu de plasament/adăpost sau într-un alt spațiu sigur. Se verifică dacă agresorul cunoaște adresa și dacă poate ajunge acolo."
     },
     {
      "id": "q90",
      "text": "Persoană de sprijin contactată în siguranță — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se identifică o persoană de încredere care poate fi contactată fără a crește riscul. Se stabilește modalitatea sigură de contact și, după caz, un mesaj scurt/cod convenit cu victima pentru situații urgente."
     },
     {
      "id": "q91",
      "text": "Documente, bani, medicamente, acte copii — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește ce documente și bunuri necesare trebuie pregătite sau recuperate în siguranță: acte de identitate, acte ale copiilor, carduri, bani, medicamente, rețete, telefon, încărcător, chei, haine de schimb. Dacă nu este sigur să fie luate imediat, se identifică o soluție alternativă."
     },
     {
      "id": "q92",
      "text": "Transport și comunicare sigură — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește cum poate ajunge victima într-un loc sigur: transport propriu, persoană de sprijin, serviciu social, poliție, ambulanță sau altă soluție sigură. Se stabilește numărul de telefon care poate fi folosit fără risc și dacă pot fi lăsate mesaje."
     },
     {
      "id": "q93",
      "text": "Schimbare parole / verificare localizare / securizare telefon — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se verifică dacă agresorul are acces la telefon, parole, conturi, aplicații de localizare sau rețele sociale. Se stabilește dacă este sigură schimbarea parolelor, dezactivarea localizării, deconectarea conturilor de pe alte dispozitive sau folosirea unui alt telefon. Acțiunile se fac numai dacă nu cresc riscul."
     },
     {
      "id": "q94",
      "text": "Măsuri pentru copii/persoane dependente — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește unde se află copiii sau persoanele dependente, dacă sunt în siguranță și cine îi poate prelua sau însoți. Dacă există risc pentru copil sau persoană dependentă, se sesizează autoritatea tutelară/autoritatea competentă și se stabilesc măsuri urgente."
     },
     {
      "id": "q95",
      "text": "Informare despre drepturi — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilesc instituțiile sau serviciile care trebuie contactate: poliția/112, serviciul de asistență socială, serviciul specializat pentru victimele violenței în familie, serviciul medical, autoritatea tutelară, asistență juridică, consiliere psihologică. Victima este informată despre măsurile de protecție disponibile, inclusiv ordin de restricție de urgență, ordonanță de protecție, plasament de urgență, asistență medicală, examinare medico-legală, consiliere și alte servicii relevante. Se stabilește ce măsură poate fi solicitată imediat."
     },
     {
      "id": "q96",
      "text": "Data revizuirii evaluării — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește data și modalitatea sigură de contact pentru revizuirea planului de siguranță și a nivelului de risc. Revizuirea se face mai devreme dacă are loc un incident nou, dacă agresorul află despre măsuri sau dacă situația se agravează."
     },
     {
      "id": "q97",
      "text": "Observații ale managerului de caz",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q98",
      "text": "Planul a fost discutat cu victima",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q98_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q98_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q99",
      "text": "Motivul",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q98",
      "dependsValue": "Nu",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q100",
      "text": "Victima poate păstra în siguranță o copie a planului",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q100_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q100_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s12",
    "title": "IX. Statutul cazului",
    "questions": [
     {
      "id": "q101",
      "text": "Caz de violență în familie",
      "type": "Alegere unica",
      "required": true,
      "options": [
       {
        "id": "q101_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q101_o2",
        "text": "Necesită verificare suplimentară",
        "score": 0
       },
       {
        "id": "q101_o3",
        "text": "Infirmat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s13",
    "title": "X. Riscul evaluat",
    "questions": [
     {
      "id": "q102",
      "text": "Riscul evaluat",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q102_o1",
        "text": "Risc înalt",
        "score": 0
       },
       {
        "id": "q102_o2",
        "text": "Risc mediu",
        "score": 0
       },
       {
        "id": "q102_o3",
        "text": "Risc scăzut",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea riscului pentru cazurile de violență în familie"
   },
   {
    "id": "s15",
    "title": "Informarea",
    "questions": [
     {
      "id": "q103",
      "text": "Informarea",
      "type": "Alegere multipla",
      "required": true,
      "options": [
       {
        "id": "q103_o1",
        "text": "Material informativ înmânat persoanei.",
        "score": 0
       },
       {
        "id": "q103_o2",
        "text": "Drepturile au fost explicate într-o limbă pe care persoana o înțelege.",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "1) Dreptul de a beneficia de protecție și asistență, indiferent dacă depun sau nu plângere și indiferent dacă participă sau nu la procedurile judiciare împotriva agresorului.\n2) Dreptul de a fi protejate împotriva oricărei forme de violență, amenințare, control, umilire, intimidare sau abuz.\n3) Dreptul de a beneficia de asistență socială, psihologică, medicală și juridică, în funcție de necesitățile identificate.\n4) Dreptul de a beneficia de servicii specializate pentru victimele violenței în familie, inclusiv adăpost, consiliere psihologică, asistență socială, asistență juridică și alte forme de sprijin disponibile.\n5) Dreptul de a solicita măsuri urgente de protecție, inclusiv ordin de restricție de urgență emis de poliție și ordonanță de protecție emisă de instanța de judecată, în condițiile legii.\n6) Dreptul de a fi informate despre instituțiile la care se pot adresa pentru ajutor, inclusiv poliție, structura teritorială de asistență socială, primărie, instituții medicale, servicii specializate și organizații necomerciale specializate.\n7) Dreptul de a depune cerere sau sesizare privind violența în familie la poliție, instanța de judecată, structura teritorială de asistență socială sau autoritatea administrației publice locale.\n8) Dreptul de a fi informate despre locul unde poate fi depusă cererea, inclusiv la domiciliul victimei, la locul aflării temporare, la domiciliul agresorului, la locul unde victima a solicitat ajutor sau la locul unde s-a produs actul de violență.\n9) Dreptul de a fi informate despre ce urmează după depunerea sesizării sau cererii și care este rolul victimei în procedurile respective.\n10) Dreptul de a fi informate despre posibilitatea obținerii asistenței juridice garantate de stat, inclusiv a unui avocat gratuit, în condițiile legii.\n11) Dreptul de a beneficia gratuit de examinare medico-legală și de eliberarea actelor medico-legale prevăzute de lege, în cazurile și condițiile stabilite de legislație.\n12) Dreptul la confidențialitate, protecția vieții private, protecția identității și protecția datelor cu caracter personal.\n13) Dreptul de a fi informate despre riscurile identificate în cadrul evaluării și despre măsurile recomandate pentru siguranța victimei și, după caz, a copiilor sau altor persoane dependente.\n14) Dreptul de a participa la elaborarea planului de siguranță, atunci când există risc pentru viață, sănătate, integritate sau libertate.\n15) Dreptul de a fi informate că nicio persoană și nicio instituție nu are dreptul să descurajeze raportarea violenței sau solicitarea protecției.\n16) Dreptul de a fi informate că încălcarea ordinului de restricție de urgență sau a ordonanței de protecție de către agresor atrage răspundere conform legii.\n17) Dreptul de a solicita despăgubiri de la agresor pentru prejudiciul material și moral cauzat prin actele de violență, în condițiile legii.\n18) Dreptul de a solicita compensație financiară din partea statului, în condițiile legii, dacă prin infracțiune a fost cauzată o vătămare gravă a integrității corporale sau a sănătății.\n19) Dreptul de a fi informate dacă există sau nu un pericol pentru viața ori sănătatea lor în cazul eliberării unei persoane reținute sau condamnate, în cazurile prevăzute de lege.\n20) Dreptul de a fi informate despre anularea, modificarea sau încetarea măsurilor de protecție, atunci când aceste informații sunt relevante pentru siguranța victimei."
     }
    ],
    "part": "Informarea victimei violenței în familie despre drepturile sale"
   }
  ],
  "statusQuestion": "q101"
 },
 {
  "id": "risc-vm",
  "anexa": null,
  "name": "Venituri mici",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "InitialEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Venituri Mici"
    ]
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s1",
    "title": "Situații care indică la riscul de vulnerabilitate",
    "questions": [
     {
      "id": "q1",
      "text": "Situații identificate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "A fost solicitat ajutor social sau alte prestații de asistență socială",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Familia are în întreținere trei sau mai mulți copii",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "risc-de",
  "anexa": null,
  "name": "Dizabilitate și/sau etate",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "InitialEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Dizabilitate și etate"
    ]
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s1",
    "title": "Situații care indică la riscul de vulnerabilitate",
    "questions": [
     {
      "id": "q1",
      "text": "Situații identificate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Persoana este în etate",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Persoana cu dizabilitate",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "risc-cd",
  "anexa": null,
  "name": "Copil cu dizabilitate",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "InitialEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Copil cu dizabilități"
    ]
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s1",
    "title": "Situații care indică la riscul de vulnerabilitate",
    "questions": [
     {
      "id": "q1",
      "text": "Situații identificate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Copilul prezintă limitări funcționale cauzate de dizabilitate care afectează dezvoltarea, autonomia corespunzătoare vârstei și participarea la viața familială, educațională și comunitară",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Copilul prezintă dificultăți de mobilitate și necesită dispozitive asistive, tehnologii de suport sau ajutorul unei alte persoane pentru deplasare",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "risc-cdef",
  "anexa": null,
  "name": "Copil în situație defavorizată",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "InitialEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Copil în situație defavorizată"
    ]
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s1",
    "title": "Situații care indică la riscul de vulnerabilitate",
    "questions": [
     {
      "id": "q1",
      "text": "Situații identificate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Copil care se confruntă cu circumstanțe ce pot afecta bunăstarea sa",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Copil cu acces limitat sau inexistent la educație (neînmatriculat într-o instituție de învățământ)",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "risc-ref",
  "anexa": null,
  "name": "Refugiat",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "InitialEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Refugiat"
    ]
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s1",
    "title": "Situații care indică la riscul de vulnerabilitate",
    "questions": [
     {
      "id": "q1",
      "text": "Situații identificate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Persoană strămutată forțat ca urmare a războiului, conflictului armat sau persecuției",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "risc-vi",
  "anexa": null,
  "name": "Victima infracțiunii",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "InitialEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Victima infracțiunilor"
    ]
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s1",
    "title": "Situații care indică la riscul de vulnerabilitate",
    "questions": [
     {
      "id": "q1",
      "text": "Situații identificate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Victima violului",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Victima torturii",
        "score": 0
       },
       {
        "id": "q1_o3",
        "text": "Victima trafic ființe umane",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q2",
      "text": "Victima violului",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "Test 1",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Test 2",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima violului",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Victima torturii",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "Test 1",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Test 2",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima torturii",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Victima trafic ființe umane",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "Test 1",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Test 2",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q5",
      "text": "Persoana care a exercitat/exercită controlul o poate localiza, contacta în prezent",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q5_o3",
        "text": "Nu se cunoaște",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Comentarii/Justificări",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q7",
      "text": "Există amenințări sau intimidări față de persoană ori de apropiații săi",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q7_o3",
        "text": "Nu se cunoaște",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q8",
      "text": "Comentarii/Justificări",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Persoana declară că este impusă de cineva/ceva să revină în exploatare",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q9_o3",
        "text": "Nu se cunoaște",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q10",
      "text": "Comentarii/Justificări",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Persoana nu are un loc sigur unde să locuiască ori nu se poate deplasa în siguranță",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q11_o3",
        "text": "Nu se cunoaște",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Comentarii/Justificări",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Există indicii de urgență (medicală, criză psihologică sau risc de autovătămare)",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q13_o3",
        "text": "Nu se cunoaște",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q14",
      "text": "Comentarii/Justificări",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q15",
      "text": "Există indicii că un copil este implicat",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q15_o3",
        "text": "Nu se cunoaște",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Comentarii/Justificări",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Alte situații care afectează siguranța persoanei (exemple: telefon monitorizat sau acte reținute care îi împiedică deplasarea, etc.)",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q17_o3",
        "text": "Nu se cunoaște",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Comentarii/Justificări",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Aprecierea siguranței",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "Pericol",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Niciun risc identificat",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": "Un singur indiciu poate justifica intervenția imediată."
     },
     {
      "id": "q20",
      "text": "Opinia profesionistului",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Opinia persoanei pentru propria siguranță",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Cazare și transport",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q23",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Hrană, îmbrăcăminte, igienă, mijloace de trai",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Asistență medicală",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q27",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Sprijin psihologic",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Intervenția specialistului în sănătate mintală",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q30_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q32",
      "text": "Asistență juridică",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Perfectarea actelor de identitate",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Stabilirea statutului migrațional",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q36_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Traducere/interpretariat",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q38_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q38_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q39",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Adaptări pentru dizabilitate, sarcină, alte necesități speciale",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q40_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q40_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Protecția copilului",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q42_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q42_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Contact cu familia/persoane de încredere",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q44_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q44_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q46",
      "text": "Prestații sociale/suport material",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q46_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q46_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q48",
      "text": "Alte necesități individuale",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q48_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q48_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Servicii deja accesate/bariere de acces",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Decizia",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q51_o1",
        "text": "Este necesară intervenția imediată.",
        "score": 0
       },
       {
        "id": "q51_o2",
        "text": "Nu a fost identificată o necesitate de intervenție imediată.",
        "score": 0
       }
      ],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": "Indiferent de decizia luată, se va perfecta Planul individual de siguranță și va fi realizată consilierea informațională despre drepturi și servicii (formular specializat)."
     },
     {
      "id": "q52",
      "text": "Acțiuni întreprinse",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q51",
      "dependsValue": "Este necesară intervenția imediată.",
      "conditional": true,
      "tooltip": "Se apelează 112, se facilitează accesul la asistență medicală sau la cazare sigură ori se sesizează autoritatea tutelară, accesul la avocat garantat de stat, intervenția ONG."
     },
     {
      "id": "q53",
      "text": "Asistentul social comunitar",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "Persoană de încredere",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q55",
      "text": "Serviciu specializat de protecție a victimelor traficului",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q56",
      "text": "Data elaborării",
      "type": "Data",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "Planul a fost explicat victimei de către",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": "Dacă traficantul o contactează telefonic sau prin intermediul altor persoane: să nu accepte întâlniri și să nu ofere informații despre locul unde se află. Să anunțe asistentul social sau poliția. Dacă traficantul o amenință sau o șantajează: să nu cedeze presiunilor, să solicite ajutorul poliției la 112 și să informeze o persoană de încredere. Dacă este urmărită sau observă că este supravegheată: să se deplaseze într-un loc public și sigur, să solicite ajutor și să nu meargă acasă dacă acest lucru i-ar pune siguranța în pericol. Dacă i se propune un loc de muncă sau o plecare în străinătate în condiții suspecte: să nu accepte propunerea până nu verifică angajatorul, contractul și condițiile de muncă. Să solicite sfatul unei persoane de încredere. Dacă cineva încearcă să-i ia actele/telefonul/banii: să nu permită reținerea documentelor și să solicite ajutorul autorităților. Dacă ajunge din nou într-o situație de exploatare sau este constrânsă să facă ceva împotriva voinței sale: să încerce să ajungă într-un loc sigur, să apeleze 112 și să contacteze serviciile specializate pentru victimele traficului de persoane. Persoane/servicii la care poate solicita ajutor: Poliția – 112; asistentul social comunitar; persoană de încredere; serviciu specializat de protecție a victimelor traficului; specialistul în domeniul violenței în familie și reabilitării victimelor infracțiunilor. Victima trebuie să păstreze acest plan și să îl poată consulta ori de câte ori se confruntă cu o situație de risc. Dacă nu poate acționa conform recomandărilor din cauza constrângerii sau a pericolului, prioritatea este să își salveze viața și să solicite ajutor atunci când are posibilitatea."
     },
     {
      "id": "q58",
      "text": "Data revizuirii planului",
      "type": "Data",
      "required": false,
      "options": [],
      "dependsOn": "q1",
      "dependsValue": "Victima trafic ființe umane",
      "conditional": true,
      "tooltip": ""
     }
    ],
    "part": "Situații care indică la riscul de vulnerabilitate"
   },
   {
    "id": "s2",
    "title": "Informarea",
    "questions": [
     {
      "id": "q59",
      "text": "Informarea",
      "type": "Alegere multipla",
      "required": true,
      "options": [
       {
        "id": "q59_o1",
        "text": "Material informativ înmânat persoanei.",
        "score": 0
       },
       {
        "id": "q59_o2",
        "text": "Drepturile au fost explicate într-o limbă pe care persoana o înțelege.",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Informarea victimei infracțiunii despre drepturile sale"
   },
   {
    "id": "s3",
    "title": "Riscul evaluat",
    "questions": [
     {
      "id": "q60",
      "text": "Care este nivelul riscului evaluat?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q60_o1",
        "text": "Risc înalt",
        "score": 0
       },
       {
        "id": "q60_o2",
        "text": "Risc mediu",
        "score": 0
       },
       {
        "id": "q60_o3",
        "text": "Risc scăzut",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "ec-cd",
  "name": "Evaluare complexă pentru vulnerabilitatea copil cu dizabilitate",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "ComplexEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Copil cu dizabilități"
    ]
   }
  },
  "document": "EC",
  "sections": [
   {
    "id": "s1",
    "title": "1. Autoîngrijire (în raport cu vârsta copilului)",
    "questions": [
     {
      "id": "q1",
      "text": "Cum se alimentează copilul?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Independent, corespunzător vârstei",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Cu sprijin parțial al adultului (pregătirea hranei, supraveghere)",
        "score": 0
       },
       {
        "id": "q1_o3",
        "text": "Necesită asistare completă",
        "score": 0
       },
       {
        "id": "q1_o4",
        "text": "Necesită alimentație adaptată (piure, lichide dense etc.)",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q2",
      "text": "Cum își asigură copilul igiena personală?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "Independent, corespunzător vârstei",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Necesită ghidare verbală, supraveghere sau încurajare",
        "score": 0
       },
       {
        "id": "q2_o3",
        "text": "Necesită ajutor parțial",
        "score": 0
       },
       {
        "id": "q2_o4",
        "text": "Necesită asistare completă",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Cum utilizează copilul toaleta?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "Independent, corespunzător vârstei",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Cu sprijin sau mijloace tehnice de asistare",
        "score": 0
       },
       {
        "id": "q3_o3",
        "text": "Necesită asistare completă",
        "score": 0
       },
       {
        "id": "q3_o4",
        "text": "Utilizează produse pentru incontinență (absorbante, scutece, cateter, altele)",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Altele",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q3",
      "dependsValue": "Utilizează produse pentru incontinență (absorbante, scutece, cateter, altele)",
      "tooltip": ""
     },
     {
      "id": "q5",
      "text": "Cum se deplasează copilul?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "Se deplasează independent, corespunzător vârstei",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Utilizează dispozitive asistive sau tehnologii de suport",
        "score": 0
       },
       {
        "id": "q5_o3",
        "text": "Necesită sprijinul unei persoane pentru deplasare",
        "score": 0
       },
       {
        "id": "q5_o4",
        "text": "Utilizează scaun rulant sau alte mijloace de mobilitate",
        "score": 0
       },
       {
        "id": "q5_o5",
        "text": "Este imobilizat și necesită îngrijire și supraveghere permanentă",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Cum realizează copilul activitățile zilnice?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "Le realizează corespunzător vârstei",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Realizează unele activități cu sprijinul adultului",
        "score": 0
       },
       {
        "id": "q6_o3",
        "text": "Necesită suport permanent",
        "score": 0
       },
       {
        "id": "q6_o4",
        "text": "Necesită supraveghere pentru siguranță",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s2",
    "title": "2. Dezvoltare, sănătate și comportament (se consemnează manifestările observabile, fără diagnostic)",
    "questions": [
     {
      "id": "q7",
      "text": "Ce dificultăți de dezvoltare și funcționare are copilul?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "Fizice/locomotorii",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Senzoriale (auz, văz, vorbire)",
        "score": 0
       },
       {
        "id": "q7_o3",
        "text": "Cognitive, intelectuale sau de dezvoltare",
        "score": 0
       },
       {
        "id": "q7_o4",
        "text": "De comunicare și exprimare",
        "score": 0
       },
       {
        "id": "q7_o5",
        "text": "De relaționare și adaptare socială",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q8",
      "text": "Există manifestări care pot amplifica vulnerabilitatea?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q8_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "Comportament de autovătămare (se lovește, se mușcă, se zgârie etc.)",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Comportament agresiv fizic sau verbal față de alte persoane",
        "score": 0
       },
       {
        "id": "q9_o3",
        "text": "Episoade greu de gestionat (crize de furie, reacții emoționale intense, distrugerea obiectelor)",
        "score": 0
       },
       {
        "id": "q9_o4",
        "text": "Comportament social neadaptat (nerespectarea limitelor, dezbrăcare în public)",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q8",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q10",
      "text": "Există riscuri legate de alcool și substanțe?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q10_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "Semne de consum de alcool",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Semne de consum de substanțe interzise sau psihoactive",
        "score": 0
       },
       {
        "id": "q11_o3",
        "text": "Acces la alcool sau substanțe în mediul de viață",
        "score": 0
       },
       {
        "id": "q11_o4",
        "text": "Expunere la consumul problematic al membrilor familiei/îngrijitorilor",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q10",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Ce dificultăți emoționale prezintă copilul?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "Anxietate, frică, stres sau alte dificultăți emoționale",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Dificultăți de adaptare la schimbări sau situații noi",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s3",
    "title": "3. Educația",
    "questions": [
     {
      "id": "q13",
      "text": "Copilul frecventează creșa/grădinița? (pentru copilul de vârstă antepreșcolară sau preșcolară)",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q13_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q14",
      "text": "Copilul este înscris la școală? (pentru copilul de vârstă școlară)",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q14_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q15",
      "text": "Se bifează nivelul",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "Primar",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Gimnazial",
        "score": 0
       },
       {
        "id": "q15_o3",
        "text": "Liceal",
        "score": 0
       },
       {
        "id": "q15_o4",
        "text": "Altă formă",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q14",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Altă formă",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q15",
      "dependsValue": "Altă formă",
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Copilul poate frecventa instituția de învățământ?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q17_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Se bifează cauza",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "Dizabilitate locomotorie",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Dizabilitate senzorială (auz, văz)",
        "score": 0
       },
       {
        "id": "q18_o3",
        "text": "Dizabilitate intelectuală sau psihosocială",
        "score": 0
       },
       {
        "id": "q18_o4",
        "text": "Alte bariere",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q17",
      "dependsValue": "Nu",
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Alte bariere",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q18",
      "dependsValue": "Alte bariere",
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Copilul beneficiază de educație incluzivă?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q20_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Copilul beneficiază de Plan educațional individualizat (PEI)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q21_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q21_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Copilul beneficiază de suport educațional?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q22_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q23",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "Cadru didactic de sprijin",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Psiholog",
        "score": 0
       },
       {
        "id": "q23_o3",
        "text": "Logoped",
        "score": 0
       },
       {
        "id": "q23_o4",
        "text": "Alte servicii",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q22",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Alte servicii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q23",
      "dependsValue": "Alte servicii",
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Copilul are dificultăți de învățare (citit, scris, calcul, atenție, memorare)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q25_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Copilul necesită adaptarea procesului educațional?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q26_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q27",
      "text": "Copilul are dificultăți de participare la activitățile educaționale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q27_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q27_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Copilul este în risc de excluziune sau abandon școlar?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q28_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Ce dificultăți de acces există în instituția de învățământ?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q29_o1",
        "text": "Acces fizic dificil (lipsa rampelor, săli sau grup sanitar neadaptate)",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Deplasare dificilă din cauza lipsei transportului adaptat sau a distanței",
        "score": 0
       },
       {
        "id": "q29_o3",
        "text": "Necesită transport și însoțire",
        "score": 0
       },
       {
        "id": "q29_o4",
        "text": "Bariere de comunicare sau de acces la informație",
        "score": 0
       },
       {
        "id": "q29_o5",
        "text": "Necesită materiale educaționale adaptate",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s4",
    "title": "4. Familia și rețeaua de suport",
    "questions": [
     {
      "id": "q30",
      "text": "Părinții/reprezentantul legal asigură îngrijirea și sprijinul necesar?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q30_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q30_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Familia necesită sprijin și instruire privind îngrijirea copilului?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q31_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q31_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q32",
      "text": "Familia are o rețea de suport familial sau comunitar adecvată?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q32_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Îngrijitorul principal este absent, bolnav sau în imposibilitatea de a-și exercita rolul?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q33_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q33_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Există o persoană care poate prelua temporar îngrijirea copilului?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q34_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Familia are nevoie de serviciul „Respiro”?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q35_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q35_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q35_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Părintele/îngrijitorul prezintă semne de epuizare din cauza îngrijirii copilului?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q36_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q36_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Părintele/îngrijitorul întâmpină dificultăți în a îmbina îngrijirea copilului cu activitatea profesională?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q37_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q37_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q37_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Copilul este expus riscului de neglijare, abuz, exploatare sau discriminare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q38_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q38_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q38_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se sesizează imediat autoritatea tutelară locală – Legea nr. 140/2013, HG nr. 270/2014"
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s5",
    "title": "5. Locuința",
    "questions": [
     {
      "id": "q39",
      "text": "Care este tipul locuinței?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q39_o1",
        "text": "Proprie",
        "score": 0
       },
       {
        "id": "q39_o2",
        "text": "Închiriată",
        "score": 0
       },
       {
        "id": "q39_o3",
        "text": "Socială",
        "score": 0
       },
       {
        "id": "q39_o4",
        "text": "La rude sau terți",
        "score": 0
       },
       {
        "id": "q39_o5",
        "text": "Fără locuință",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Care este starea locuinței?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q40_o1",
        "text": "Bună",
        "score": 0
       },
       {
        "id": "q40_o2",
        "text": "Satisfăcătoare",
        "score": 0
       },
       {
        "id": "q40_o3",
        "text": "Precară",
        "score": 0
       },
       {
        "id": "q40_o4",
        "text": "Avariată",
        "score": 0
       },
       {
        "id": "q40_o5",
        "text": "Improprie pentru locuit",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Locuința are acces la serviciile comunale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q41_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q41_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q41_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q42_o1",
        "text": "Apă potabilă",
        "score": 0
       },
       {
        "id": "q42_o2",
        "text": "Energie electrică",
        "score": 0
       },
       {
        "id": "q42_o3",
        "text": "Încălzire",
        "score": 0
       },
       {
        "id": "q42_o4",
        "text": "Canalizare",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q41",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Locuința permite deplasarea copilului?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q43_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q43_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q43_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Care este nivelul de dotare a locuinței?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q44_o1",
        "text": "Adecvată (mobilier și electrocasnice de bază)",
        "score": 0
       },
       {
        "id": "q44_o2",
        "text": "Parțială",
        "score": 0
       },
       {
        "id": "q44_o3",
        "text": "Insuficientă",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "Locuința necesită adaptări pentru siguranță și autonomie?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q45_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q45_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q45_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q46",
      "text": "Copilul are acces limitat la spațiile din locuință de care are nevoie (baie, bucătărie, cameră)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q46_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q46_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q46_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s6",
    "title": "6. Comunicarea și accesul la servicii",
    "questions": [
     {
      "id": "q47",
      "text": "Există bariere de comunicare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q47_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q47_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q47_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q48",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q48_o1",
        "text": "Lipsa interpretului (limbaj mimico-gestual sau altă formă)",
        "score": 0
       },
       {
        "id": "q48_o2",
        "text": "Acces limitat la informații în format accesibil (Braille, ușor de citit, audio etc.)",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q47",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Copilul are acces limitat la servicii medicale, sociale, educaționale sau de recuperare din cauza unor bariere fizice, financiare sau informaționale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q49_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q49_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q49_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Copilul necesită măsuri de protecție împotriva discriminării și de garantare a drepturilor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q50_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q50_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q50_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s7",
    "title": "Necesități identificate",
    "questions": [
     {
      "id": "q51",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q51_o1",
        "text": "Dispozitive asistive și tehnologii de suport",
        "score": 0
       },
       {
        "id": "q51_o2",
        "text": "Accesul și participarea la educație (înscriere, frecventare, transport, accesibilitate fizică)",
        "score": 0
       },
       {
        "id": "q51_o3",
        "text": "Recuperare, reabilitare și terapii (kinetoterapie, logopedie, terapie ocupațională etc.)",
        "score": 0
       },
       {
        "id": "q51_o4",
        "text": "Incluziunea și suportul educațional individualizat (PEI, adaptări curriculare)",
        "score": 0
       },
       {
        "id": "q51_o5",
        "text": "Pregătirea pentru protezare/adaptarea la proteză",
        "score": 0
       },
       {
        "id": "q51_o6",
        "text": "Suport educațional (cadru didactic de sprijin, psiholog, logoped)",
        "score": 0
       },
       {
        "id": "q51_o7",
        "text": "Adaptarea locuinței și a mediului de viață",
        "score": 0
       },
       {
        "id": "q51_o8",
        "text": "Activități sociale, recreative și comunitare",
        "score": 0
       },
       {
        "id": "q51_o9",
        "text": "Îmbunătățirea condițiilor de trai și acces la serviciile comunale",
        "score": 0
       },
       {
        "id": "q51_o10",
        "text": "Prevenirea izolării și menținerea relațiilor familiale",
        "score": 0
       },
       {
        "id": "q51_o11",
        "text": "Sprijin pentru activitățile zilnice și autonomie personală",
        "score": 0
       },
       {
        "id": "q51_o12",
        "text": "Acces la prestații și servicii sociale",
        "score": 0
       },
       {
        "id": "q51_o13",
        "text": "Îngrijire și supraveghere permanentă sau periodică",
        "score": 0
       },
       {
        "id": "q51_o14",
        "text": "Sprijin material/financiar pentru familie",
        "score": 0
       },
       {
        "id": "q51_o15",
        "text": "Servicii medicale, investigații și consultații",
        "score": 0
       },
       {
        "id": "q51_o16",
        "text": "Sprijinul și instruirea familiei/îngrijitorului",
        "score": 0
       },
       {
        "id": "q51_o17",
        "text": "Sănătate mintală și suport psihologic pentru copil și familie",
        "score": 0
       },
       {
        "id": "q51_o18",
        "text": "Protecția împotriva neglijării, abuzului, exploatării și discriminării",
        "score": 0
       },
       {
        "id": "q51_o19",
        "text": "Dezvoltarea comunicării, relaționării și adaptării sociale",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s8",
    "title": "Măsuri de asistență recomandate",
    "questions": [
     {
      "id": "q52",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q52_o1",
        "text": "Consilierea informațională a copilului (după vârstă) și a familiei",
        "score": 0
       },
       {
        "id": "q52_o2",
        "text": "Referirea către autoritatea administrației publice locale",
        "score": 0
       },
       {
        "id": "q52_o3",
        "text": "Consiliere pentru autonomie, abilități de viață și integrare socială",
        "score": 0
       },
       {
        "id": "q52_o4",
        "text": "Asistență juridică garantată de stat, după caz (indiferent de venit pentru dizabilitate severă sau accentuată și pentru copilul victimă a unei infracțiuni – art. 19 alin. (1¹) și art. 20 lit. j) din Legea nr. 198/2007)",
        "score": 0
       },
       {
        "id": "q52_o5",
        "text": "Consiliere psihologică și suport psihosocial pentru copil și familie",
        "score": 0
       },
       {
        "id": "q52_o6",
        "text": "Servicii de interpretare în limbajul mimico-gestual",
        "score": 0
       },
       {
        "id": "q52_o7",
        "text": "Planificarea tranziției către serviciile pentru adulți, la apropierea vârstei de 18 ani (pct. 165.3)",
        "score": 0
       },
       {
        "id": "q52_o8",
        "text": "Serviciul „Protezare și ortopedie”",
        "score": 0
       },
       {
        "id": "q52_o9",
        "text": "Servicii medicale, de recuperare și reabilitare",
        "score": 0
       },
       {
        "id": "q52_o10",
        "text": "Serviciul „Echipa mobilă”",
        "score": 0
       },
       {
        "id": "q52_o11",
        "text": "Servicii de sănătate mintală, după caz",
        "score": 0
       },
       {
        "id": "q52_o12",
        "text": "Serviciul „Asistență personală” (numai pentru dizabilitate severă – pct. 117.2)",
        "score": 0
       },
       {
        "id": "q52_o13",
        "text": "Facilitarea accesului la educație",
        "score": 0
       },
       {
        "id": "q52_o14",
        "text": "Serviciul „Respiro”",
        "score": 0
       },
       {
        "id": "q52_o15",
        "text": "Facilitarea elaborării și implementării PEI",
        "score": 0
       },
       {
        "id": "q52_o16",
        "text": "Centru de zi pentru copii cu dizabilități",
        "score": 0
       },
       {
        "id": "q52_o17",
        "text": "Referirea către servicii de suport educațional",
        "score": 0
       },
       {
        "id": "q52_o18",
        "text": "Serviciul „Casă comunitară”",
        "score": 0
       },
       {
        "id": "q52_o19",
        "text": "Facilitarea accesului la prestații sociale",
        "score": 0
       },
       {
        "id": "q52_o20",
        "text": "Serviciul „Spălătorie socială”",
        "score": 0
       },
       {
        "id": "q52_o21",
        "text": "Sprijin pentru părinți/reprezentantul legal",
        "score": 0
       },
       {
        "id": "q52_o22",
        "text": "Serviciul de sprijin alimentar",
        "score": 0
       },
       {
        "id": "q52_o23",
        "text": "Alte măsuri",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "Alte măsuri",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q52",
      "dependsValue": "Alte măsuri",
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s9",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q54",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q54_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q54_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q55",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q55_o1",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q55_o2",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q55_o3",
        "text": "Copil în situație defavorizată",
        "score": 0,
        "risc": "Copil în situație defavorizată"
       },
       {
        "id": "q55_o4",
        "text": "Refugiat",
        "score": 0,
        "risc": "Refugiat"
       },
       {
        "id": "q55_o5",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q55_o6",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q55_o7",
        "text": "Victima infracțiunilor",
        "score": 0,
        "risc": "Victima infracțiunilor"
       }
      ],
      "conditional": true,
      "dependsOn": "q54",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s10",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q56",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Copil cu dizabilitate” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q56_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q56_o2",
        "text": "Infirmat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q58",
      "text": "Opinia beneficiarului/ reprezentantului/ responsabilului legal",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "ec-csd",
  "name": "Evaluare complexă pentru vulnerabilitatea copil în situație de dificultate",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "ComplexEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Copil în situație defavorizată",
     "Copil în situație de risc"
    ]
   }
  },
  "document": "EC",
  "sections": [
   {
    "id": "s1",
    "title": "Detalii evaluare complexă",
    "questions": [
     {
      "id": "q1",
      "text": "Numărul copiilor (0–17 ani) din familie",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s2",
    "title": "1. Siguranța – protecția copilului de pericole, abuz și neglijare",
    "questions": [
     {
      "id": "q2",
      "text": "Copilul este victimă sau martor al violenței în familie ori există sesizări privind violența în familie?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q2_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se sesizează imediat autoritatea tutelară locală, chiar dacă părintele-victimă refuză colaborarea; copilul martor este considerat victimă – art. 2 din Legea nr. 45/2007"
     },
     {
      "id": "q3",
      "text": "Sursele de pericol sunt lăsate necontrolate (sobă, plită, rețea electrică, fântână, veceu, medicamente, chimicale, animale, instrumente etc.)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q3_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Copilul este discriminat de copii sau adulți la școală, grădiniță sau în comunitate?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q4_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q5",
      "text": "Copilul este lăsat fără îngrijirea și supravegherea corespunzătoare a unui părinte/îngrijitor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q5_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se sesizează imediat autoritatea tutelară locală"
     },
     {
      "id": "q6",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "Prevenirea expunerii copilului la violență în familie și a traumelor indirecte",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Informarea părinților privind securizarea surselor de pericol",
        "score": 0
       },
       {
        "id": "q6_o3",
        "text": "Protecție împotriva violenței și discriminării, suport psihologic și monitorizare în mediul educațional/comunitar",
        "score": 0
       },
       {
        "id": "q6_o4",
        "text": "Sprijin emoțional pentru părintele/îngrijitorul unic",
        "score": 0
       },
       {
        "id": "q6_o5",
        "text": "Acoperirea nevoilor de bază ale copilului",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s3",
    "title": "2. Sănătatea – dezvoltarea fizică și psihică armonioasă",
    "questions": [
     {
      "id": "q7",
      "text": "Locuința este adecvată pentru creșterea copilului (energie electrică, încălzire, condiții pentru masă, somn și igienă)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q7_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q8",
      "text": "Copilul are o alimentație deficitară (mai puțin de 2 mese pe zi)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q8_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă există semne de malnutriție, se sesizează autoritatea tutelară locală – pct. 86.2.1"
     },
     {
      "id": "q9",
      "text": "Copilul este înregistrat la medicul de familie?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q9_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q10",
      "text": "Copilul necesită tratament permanent, pe care familia îl asigură cu întreruperi sau pe care copilul îl respectă neregulat?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q10_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Părinții/îngrijitorii neglijează igiena copilului, curățenia locuinței și a hainelor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q11_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă este amenințată sănătatea copilului, se sesizează autoritatea tutelară locală – pct. 86.2.1"
     },
     {
      "id": "q12",
      "text": "Părinții/îngrijitorii neglijează supravegherea medicală regulată a copilului?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q12_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă lipsesc îngrijirile necesare, se sesizează autoritatea tutelară locală – pct. 86.2.1"
     },
     {
      "id": "q13",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "Îmbunătățirea condițiilor de locuit",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Înregistrarea la medicul de familie",
        "score": 0
       },
       {
        "id": "q13_o3",
        "text": "Respectarea permanentă a tratamentului",
        "score": 0
       },
       {
        "id": "q13_o4",
        "text": "Dezvoltarea abilităților părinților de îngrijire, supraveghere și igienă",
        "score": 0
       },
       {
        "id": "q13_o5",
        "text": "Formarea deprinderilor de igienă la copil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s4",
    "title": "3. Realizări – învățarea și dezvoltarea, potrivit vârstei și potențialului copilului",
    "questions": [
     {
      "id": "q14",
      "text": "Copilul este înmatriculat într-o instituție de învățământ?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q14_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă NU și copilul are vârsta școlarizării obligatorii, se informează autoritățile din domeniul educației și se sesizează autoritatea tutelară locală – pct. 86.2.1"
     },
     {
      "id": "q15",
      "text": "Copilul are dificultăți de învățare (citit, scris, calcul, atenție, memorare)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q15_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Copilul lipsește frecvent de la școală din cauza lipsei hainelor sau rechizitelor ori este în risc de abandon școlar?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q16_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Locuința are condiții pentru teme, învățare și joacă?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q17_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Copilul are prea puțin timp pentru învățare, joc și odihnă din cauza treburilor casnice?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q18_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Copilul petrece prea mult timp la telefon, calculator sau televizor și are prea puțin timp pentru teme, lectură și somn?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q19_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Părinții/îngrijitorii sprijină copilul la teme și în dezvoltarea abilităților?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q20_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q21_o1",
        "text": "Înscrierea într-o instituție de învățământ potrivită vârstei",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Suport pentru depășirea dificultăților de învățare",
        "score": 0
       },
       {
        "id": "q21_o3",
        "text": "Suport educațional pentru recuperarea perioadei de neșcolarizare",
        "score": 0
       },
       {
        "id": "q21_o4",
        "text": "Îmbrăcăminte, încălțăminte și rechizite",
        "score": 0
       },
       {
        "id": "q21_o5",
        "text": "Spațiu adecvat pentru învățare și joacă",
        "score": 0
       },
       {
        "id": "q21_o6",
        "text": "Sprijin pentru părinți, ca să ajute copilul la învățătură",
        "score": 0
       },
       {
        "id": "q21_o7",
        "text": "Stabilirea unui program zilnic al copilului",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s5",
    "title": "4. Îngrijire cu afecțiune – dragoste, susținere și încurajare din partea adulților",
    "questions": [
     {
      "id": "q22",
      "text": "Copilul are dificultăți de atașament față de părinți/îngrijitori?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q22_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q23",
      "text": "Copilul primește afecțiune suficientă din partea părinților/îngrijitorilor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q23_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Copilul are dificultăți de comunicare și încredere în relația cu părinții/îngrijitorii?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q24_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "O relație stabilă și apropiată cu un adult de încredere",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Sprijin pentru părinți, ca să ofere copilului afecțiune și siguranță",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s6",
    "title": "5. Activism – participarea la activități de dezvoltare și de timp liber",
    "questions": [
     {
      "id": "q26",
      "text": "Copilul are acces limitat la activități de timp liber (sport, dans, muzică etc.)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q26_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q27",
      "text": "Părinții/îngrijitorii acordă atenție suficientă activităților de timp liber ale copilului?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q27_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q27_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "Sprijin pentru părinți, ca să încurajeze copilul să participe la activități",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Identificarea intereselor copilului și implicarea în activități",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s7",
    "title": "6. Respect – tratarea copilului cu demnitate și luarea în considerare a opiniei lui",
    "questions": [
     {
      "id": "q29",
      "text": "Opinia copilului este ignorată de părinți/îngrijitori?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q29_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q29_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Copilul are dificultăți în a-și exprima opinia sau este descurajat să o facă?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q30_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q30_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Părinții/îngrijitorii încalcă intimitatea și spațiul personal al copilului?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q31_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q31_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q32",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "Sprijin pentru părinți, ca să asculte și să respecte opinia copilului",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s8",
    "title": "7. Responsabilitatea – asumarea sarcinilor potrivite vârstei, cu sprijinul adulților",
    "questions": [
     {
      "id": "q33",
      "text": "Copilul are dificultăți în a-și asuma sarcini potrivite vârstei acasă sau la școală?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q33_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q33_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Copilul încalcă frecvent regulile familiei sau ale instituției de învățământ?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q34_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Copilul are dificultăți în a-și controla emoțiile și comportamentul în situații dificile?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q35_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q35_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q35_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Copilul are dificultăți în a înțelege consecințele acțiunilor sale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q36_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q36_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Copilul are dificultăți în a manifesta inițiativă și a-și finaliza sarcinile?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q37_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q37_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q37_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q38_o1",
        "text": "Implicare în activități zilnice cu roluri clare",
        "score": 0
       },
       {
        "id": "q38_o2",
        "text": "Reguli clare și consecvente",
        "score": 0
       },
       {
        "id": "q38_o3",
        "text": "Dezvoltarea autocontrolului și educație emoțională",
        "score": 0
       },
       {
        "id": "q38_o4",
        "text": "Ghidare și încurajare pozitivă din partea adulților",
        "score": 0
       },
       {
        "id": "q38_o5",
        "text": "Dezvoltarea perseverenței și a responsabilității",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s9",
    "title": "8. Incluziunea – acceptarea copilului în colectiv și în comunitate",
    "questions": [
     {
      "id": "q39",
      "text": "Copilul este respins sau izolat de colegi ori adulți?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q39_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q39_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q39_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Copilul participă rar la activitățile școlare și comunitare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q40_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q40_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q40_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Copilul se simte neapreciat sau nerespectat în grup?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q41_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q41_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q41_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Participarea copilului este limitată din cauza lipsei de resurse (bani, transport, haine, rechizite)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q42_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q42_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q42_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Copilul este expus excluderii sau marginalizării?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q43_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q43_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q43_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q44_o1",
        "text": "Mediu sigur și nediscriminatoriu",
        "score": 0
       },
       {
        "id": "q44_o2",
        "text": "Oportunități egale de participare",
        "score": 0
       },
       {
        "id": "q44_o3",
        "text": "Susținere emoțională și apreciere",
        "score": 0
       },
       {
        "id": "q44_o4",
        "text": "Eliminarea barierelor economice, fizice sau sociale",
        "score": 0
       },
       {
        "id": "q44_o5",
        "text": "Prevenirea discriminării",
        "score": 0
       },
       {
        "id": "q44_o6",
        "text": "Promovarea participării și a exprimării libere",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s10",
    "title": "Măsuri recomandate",
    "questions": [
     {
      "id": "q45",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q45_o1",
        "text": "Sesizarea autorității tutelare locale (Legea nr. 140/2013, HG nr. 270/2014)",
        "score": 0
       },
       {
        "id": "q45_o2",
        "text": "Informarea autorităților din educație privind școlarizarea copilului",
        "score": 0
       },
       {
        "id": "q45_o3",
        "text": "Asistență juridică garantată de stat pentru copilul victimă a unei infracțiuni, indiferent de venit; la solicitarea copilului sau a autorității tutelare, fără acordul părinților (art. 19 alin. (1¹) și (1²) din Legea nr. 198/2007)",
        "score": 0
       },
       {
        "id": "q45_o4",
        "text": "Centru de zi pentru copii",
        "score": 0
       },
       {
        "id": "q45_o5",
        "text": "Măsuri de siguranță pentru copil",
        "score": 0
       },
       {
        "id": "q45_o6",
        "text": "Serviciul social de sprijin pentru familiile cu copii",
        "score": 0
       },
       {
        "id": "q45_o7",
        "text": "Consiliere psihologică pentru copil",
        "score": 0
       },
       {
        "id": "q45_o8",
        "text": "Asistență medicală primară",
        "score": 0
       },
       {
        "id": "q45_o9",
        "text": "Monitorizarea stării emoționale și a comportamentului copilului",
        "score": 0
       },
       {
        "id": "q45_o10",
        "text": "Monitorizarea tratamentului de către medicul de familie",
        "score": 0
       },
       {
        "id": "q45_o11",
        "text": "Instruirea părinților privind pericolele din gospodărie",
        "score": 0
       },
       {
        "id": "q45_o12",
        "text": "Suport psihologic pentru respectarea tratamentului",
        "score": 0
       },
       {
        "id": "q45_o13",
        "text": "Înlăturarea sau securizarea surselor de pericol (fântână, veceu etc.)",
        "score": 0
       },
       {
        "id": "q45_o14",
        "text": "Educație parentală",
        "score": 0
       },
       {
        "id": "q45_o15",
        "text": "Limitarea contactului copilului cu potențiali agresori",
        "score": 0
       },
       {
        "id": "q45_o16",
        "text": "Suport educațional pentru copil",
        "score": 0
       },
       {
        "id": "q45_o17",
        "text": "Sprijin pentru integrarea în colectiv",
        "score": 0
       },
       {
        "id": "q45_o18",
        "text": "Consiliere psihologică pentru părinți/îngrijitori",
        "score": 0
       },
       {
        "id": "q45_o19",
        "text": "Informarea instituției de învățământ privind prevenirea violenței și discriminării",
        "score": 0
       },
       {
        "id": "q45_o20",
        "text": "Consiliere familială",
        "score": 0
       },
       {
        "id": "q45_o21",
        "text": "Facilitarea accesului la prestații sociale și ajutor material",
        "score": 0
       },
       {
        "id": "q45_o22",
        "text": "Alte măsuri",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q46",
      "text": "Alte măsuri",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q45",
      "dependsValue": "Alte măsuri",
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s11",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q47",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q47_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q47_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q48",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q48_o1",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q48_o2",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q48_o3",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q48_o4",
        "text": "Refugiat",
        "score": 0,
        "risc": "Refugiat"
       },
       {
        "id": "q48_o5",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q48_o6",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q48_o7",
        "text": "Victima infracțiunilor",
        "score": 0,
        "risc": "Victima infracțiunilor"
       }
      ],
      "conditional": true,
      "dependsOn": "q47",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s12",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q49",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Copil în situație de dificultate” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q49_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q49_o2",
        "text": "Infirmat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Circumstanțele constatate (pct. 86.2)",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q50_o1",
        "text": "Acces limitat sau inexistent la educație",
        "score": 0
       },
       {
        "id": "q50_o2",
        "text": "Lipsa accesului la servicii de sănătate",
        "score": 0
       },
       {
        "id": "q50_o3",
        "text": "Condiții de locuit insalubre",
        "score": 0
       },
       {
        "id": "q50_o4",
        "text": "Nutriție deficitară",
        "score": 0
       },
       {
        "id": "q50_o5",
        "text": "Venitul familiei mai mic decât salariul minim pe țară per adult",
        "score": 0
       },
       {
        "id": "q50_o6",
        "text": "Familia beneficiază de servicii sau prestații sociale",
        "score": 0
       },
       {
        "id": "q50_o7",
        "text": "Altă circumstanță care afectează bunăstarea copilului",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q49",
      "dependsValue": "Confirmat",
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Altă circumstanță care afectează bunăstarea copilului",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q50",
      "dependsValue": "Altă circumstanță care afectează bunăstarea copilului",
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "Opinia reprezentantului/responsabilului legal / persoanei în grija căruia se află copilul",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "ec-de",
  "name": "Evaluare complexă pentru vulnerabilitatea dizabilitate și/sau etate",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "ComplexEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Dizabilitate și etate"
    ]
   }
  },
  "document": "EC",
  "sections": [
   {
    "id": "s1",
    "title": "1. Autoîngrijire",
    "questions": [
     {
      "id": "q1",
      "text": "Cum se alimentează persoana?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Independent (își pregătește și consumă singur hrana)",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Parțial independent (mănâncă singur, dar are nevoie de ajutor la pregătirea hranei)",
        "score": 0
       },
       {
        "id": "q1_o3",
        "text": "Numai cu ajutorul altei persoane",
        "score": 0
       },
       {
        "id": "q1_o4",
        "text": "Necesită alimentație adaptată (piure, lichide etc.)",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q2",
      "text": "Cum își asigură persoana igiena personală?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "Independent (se spală și se îmbracă singur)",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Cu ajutor parțial sau cu mijloace tehnice de asistare",
        "score": 0
       },
       {
        "id": "q2_o3",
        "text": "Numai cu ajutorul altei persoane",
        "score": 0
       },
       {
        "id": "q2_o4",
        "text": "Necesită încurajare sau ghidare verbală",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Cum utilizează persoana toaleta?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "Independent",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Cu mijloace tehnice de asistare (scaun de toaletă, cadru de sprijin)",
        "score": 0
       },
       {
        "id": "q3_o3",
        "text": "Numai cu asistarea completă a altei persoane",
        "score": 0
       },
       {
        "id": "q3_o4",
        "text": "Utilizează produse pentru incontinență (absorbante, scutece, cateter, altele)",
        "score": 0
       },
       {
        "id": "q3_o5",
        "text": "Necesită asistare completă pentru igienă după utilizarea toaletei",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Altele",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q3",
      "dependsValue": "Utilizează produse pentru incontinență (absorbante, scutece, cateter, altele)",
      "tooltip": ""
     },
     {
      "id": "q5",
      "text": "Cum se deplasează persoana?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "Se deplasează independent, în locuință și în afara ei",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Se deplasează cu mijloace tehnice de asistare",
        "score": 0
       },
       {
        "id": "q5_o3",
        "text": "Se deplasează în scaun rulant, numai asistat de altă persoană",
        "score": 0
       },
       {
        "id": "q5_o4",
        "text": "Este imobilizat(ă) la pat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Cum realizează persoana activitățile de rutină (gătit, curățenie, cumpărături, administrarea banilor și a medicamentelor)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "Le realizează independent pe toate",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Le realizează independent doar pe unele",
        "score": 0
       },
       {
        "id": "q6_o3",
        "text": "Nu le poate realiza independent",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s2",
    "title": "2. Limitări de funcționalitate și sănătate (se consemnează manifestările observabile, fără diagnostic)",
    "questions": [
     {
      "id": "q7",
      "text": "Ce limitări se constată?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "Fizice (locomotorii)",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Senzoriale (auz, văz)",
        "score": 0
       },
       {
        "id": "q7_o3",
        "text": "Intelectuale sau psihosociale",
        "score": 0
       },
       {
        "id": "q7_o4",
        "text": "Legate de sănătatea mintală",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q8",
      "text": "Există manifestări care pot amplifica vulnerabilitatea?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q8_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "Tentative de suicid sau comportament de autovătămare",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Comportament agresiv fizic sau verbal",
        "score": 0
       },
       {
        "id": "q9_o3",
        "text": "Episoade de comportament necontrolat (crize de furie, plâns sau râs neadecvat, distrugerea obiectelor)",
        "score": 0
       },
       {
        "id": "q9_o4",
        "text": "Comportament social inadecvat (dezbrăcare sau expunere în public)",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q8",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q10",
      "text": "Există semne de consum abuziv?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q10_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "Alcool",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Substanțe interzise",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q10",
      "dependsValue": "Da",
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s3",
    "title": "3. Starea emoțională",
    "questions": [
     {
      "id": "q12",
      "text": "Persoana prezintă stări de stres, anxietate sau îngrijorare excesivă?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q12_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Persoana prezintă tristețe persistentă, lipsă de interes sau de energie care îi afectează funcționarea zilnică?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q13_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q14",
      "text": "Persoana are motivație și inițiativă în activitățile zilnice?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q14_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q15",
      "text": "Persoana își poate exprima emoțiile și trăirile?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q15_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Persoana se poate adapta la schimbări și poate gestiona situațiile stresante?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q16_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s4",
    "title": "4. Venituri și rețeaua de suport",
    "questions": [
     {
      "id": "q17",
      "text": "Persoana are venituri personale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q17_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Se bifează sursa",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "Salariu",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Pensie de dizabilitate",
        "score": 0
       },
       {
        "id": "q18_o3",
        "text": "Pensie pentru limită de vârstă",
        "score": 0
       },
       {
        "id": "q18_o4",
        "text": "Alocație socială",
        "score": 0
       },
       {
        "id": "q18_o5",
        "text": "Alocație de îngrijire, însoțire și supraveghere",
        "score": 0
       },
       {
        "id": "q18_o6",
        "text": "Compensația pentru serviciile de transport (pct. 117.3)",
        "score": 0
       },
       {
        "id": "q18_o7",
        "text": "Venit ocazional",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q17",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Persoana primește sprijin material sau financiar?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q19_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Se bifează sursa",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "Familia apropiată",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nepoți",
        "score": 0
       },
       {
        "id": "q20_o3",
        "text": "Familia extinsă",
        "score": 0
       },
       {
        "id": "q20_o4",
        "text": "Prieteni",
        "score": 0
       },
       {
        "id": "q20_o5",
        "text": "Vecini",
        "score": 0
       },
       {
        "id": "q20_o6",
        "text": "Altă situație",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q19",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Altă situație",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q20",
      "dependsValue": "Altă situație",
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s5",
    "title": "5. Locuința",
    "questions": [
     {
      "id": "q22",
      "text": "Persoana are acces la locuință?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q22_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q23",
      "text": "Se bifează tipul",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "Proprie",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Închiriată",
        "score": 0
       },
       {
        "id": "q23_o3",
        "text": "Socială",
        "score": 0
       },
       {
        "id": "q23_o4",
        "text": "La rude sau terți",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q22",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Starea locuinței este satisfăcătoare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q24_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Locuința este conectată la serviciile comunale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q25_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "Apă și canalizare",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Energie electrică",
        "score": 0
       },
       {
        "id": "q26_o3",
        "text": "Gaze",
        "score": 0
       },
       {
        "id": "q26_o4",
        "text": "Încălzire centralizată",
        "score": 0
       },
       {
        "id": "q26_o5",
        "text": "Încălzire pe gaz",
        "score": 0
       },
       {
        "id": "q26_o6",
        "text": "Încălzire pe lemne",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q25",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q27",
      "text": "Locuința permite deplasarea independentă (spațiu suficient, fără praguri, adaptată dispozitivelor de asistare)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q27_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q27_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Baia și toaleta pot fi folosite independent?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q28_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Bucătăria poate fi folosită independent?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q29_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q29_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Spațiul de odihnă este accesibil și poate fi folosit independent?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q30_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q30_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s6",
    "title": "6. Familia, comunicarea și accesul la servicii",
    "questions": [
     {
      "id": "q31",
      "text": "Persoana locuiește cu membrii familiei?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q31_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q31_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q32",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "Părinți",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Soț/soție sau partener",
        "score": 0
       },
       {
        "id": "q32_o3",
        "text": "Copii",
        "score": 0
       },
       {
        "id": "q32_o4",
        "text": "Nepoți",
        "score": 0
       },
       {
        "id": "q32_o5",
        "text": "Alte persoane",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q31",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Persoana locuiește singură?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q33_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q33_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q31",
      "dependsValue": "Nu",
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Există bariere de comunicare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q34_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q35_o1",
        "text": "Lipsa interpretului (limbaj mimico-gestual sau altă formă)",
        "score": 0
       },
       {
        "id": "q35_o2",
        "text": "Acces limitat la informații în format accesibil (Braille, ușor de citit, audio etc.)",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q34",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Există bariere de acces?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q36_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q36_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q37_o1",
        "text": "Acces limitat la instituții publice și private din cauza infrastructurii neadaptate sau a mobilității reduse",
        "score": 0
       },
       {
        "id": "q37_o2",
        "text": "Acces limitat la transport public adaptat",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q36",
      "dependsValue": "Da",
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s7",
    "title": "7. Drepturi și securitate",
    "questions": [
     {
      "id": "q38",
      "text": "Persoana deține acte de identitate valabile?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q38_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q38_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q38_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q39",
      "text": "Persoana își cunoaște drepturile și serviciile disponibile?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q39_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q39_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q39_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Există riscul ca persoana să fie neglijată, abuzată, exploatată sau discriminată?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q40_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q40_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q40_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se evaluează riscul și se stabilesc măsuri urgente de protecție – pct. 71.1"
     },
     {
      "id": "q41",
      "text": "Persoana necesită sprijin în luarea deciziilor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q41_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q41_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q41_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s8",
    "title": "Necesități identificate",
    "questions": [
     {
      "id": "q42",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q42_o1",
        "text": "Dispozitive asistive și tehnologii de suport",
        "score": 0
       },
       {
        "id": "q42_o2",
        "text": "Consolidarea motivației și a autonomiei",
        "score": 0
       },
       {
        "id": "q42_o3",
        "text": "Pregătirea pentru protezare",
        "score": 0
       },
       {
        "id": "q42_o4",
        "text": "Servicii de sănătate mintală și suport psihosocial",
        "score": 0
       },
       {
        "id": "q42_o5",
        "text": "Adaptarea după protezare",
        "score": 0
       },
       {
        "id": "q42_o6",
        "text": "Servicii medicale, investigații și consultații",
        "score": 0
       },
       {
        "id": "q42_o7",
        "text": "Servicii de recuperare, reabilitare și terapii specializate",
        "score": 0
       },
       {
        "id": "q42_o8",
        "text": "Educație și formare profesională continuă",
        "score": 0
       },
       {
        "id": "q42_o9",
        "text": "Adaptarea locuinței pentru siguranță și autonomie",
        "score": 0
       },
       {
        "id": "q42_o10",
        "text": "Activități sociale, comunitare și educaționale",
        "score": 0
       },
       {
        "id": "q42_o11",
        "text": "Îmbunătățirea condițiilor de trai și acces la serviciile comunale",
        "score": 0
       },
       {
        "id": "q42_o12",
        "text": "Suport psihologic",
        "score": 0
       },
       {
        "id": "q42_o13",
        "text": "Sprijin pentru activitățile de rutină",
        "score": 0
       },
       {
        "id": "q42_o14",
        "text": "Restabilirea relațiilor familiale și comunitare",
        "score": 0
       },
       {
        "id": "q42_o15",
        "text": "Îngrijire și supraveghere permanentă",
        "score": 0
       },
       {
        "id": "q42_o16",
        "text": "Instruirea familiei/îngrijitorului",
        "score": 0
       },
       {
        "id": "q42_o17",
        "text": "Informare și acces la prestații și servicii sociale",
        "score": 0
       },
       {
        "id": "q42_o18",
        "text": "Protecție împotriva neglijării, abuzului, exploatării și discriminării",
        "score": 0
       },
       {
        "id": "q42_o19",
        "text": "Reabilitare profesională și integrare pe piața muncii",
        "score": 0
       },
       {
        "id": "q42_o20",
        "text": "Asistență juridică și măsuri de ocrotire, după caz",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s9",
    "title": "Măsuri de asistență recomandate",
    "questions": [
     {
      "id": "q43",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q43_o1",
        "text": "Consilierea informațională a persoanei și a familiei",
        "score": 0
       },
       {
        "id": "q43_o2",
        "text": "Serviciul „Echipa mobilă”",
        "score": 0
       },
       {
        "id": "q43_o3",
        "text": "Consiliere pentru autonomie și integrare socială",
        "score": 0
       },
       {
        "id": "q43_o4",
        "text": "Serviciul „Asistență personală” (numai pentru dizabilitate severă – pct. 117.2)",
        "score": 0
       },
       {
        "id": "q43_o5",
        "text": "Consiliere psihologică",
        "score": 0
       },
       {
        "id": "q43_o6",
        "text": "Serviciul „Locuință protejată”",
        "score": 0
       },
       {
        "id": "q43_o7",
        "text": "Serviciul „Protezare și ortopedie”",
        "score": 0
       },
       {
        "id": "q43_o8",
        "text": "Serviciul „Plasament familial pentru adulți”",
        "score": 0
       },
       {
        "id": "q43_o9",
        "text": "Referirea către sistemul medical și de recuperare",
        "score": 0
       },
       {
        "id": "q43_o10",
        "text": "Serviciul „Respiro”",
        "score": 0
       },
       {
        "id": "q43_o11",
        "text": "Referirea către sistemul educațional",
        "score": 0
       },
       {
        "id": "q43_o12",
        "text": "Centru de zi pentru persoane cu dizabilități",
        "score": 0
       },
       {
        "id": "q43_o13",
        "text": "Referirea către ANOFM (reabilitare profesională, măsuri ocupaționale). Capacitatea de muncă redusă nu împiedică înregistrarea ca șomer (art. 34 alin. (2) din Legea nr. 60/2012)",
        "score": 0
       },
       {
        "id": "q43_o14",
        "text": "Centru de zi pentru persoane vârstnice",
        "score": 0
       },
       {
        "id": "q43_o15",
        "text": "Referirea pentru angajarea unei rude ca „asistent personal” (numai pentru dizabilitate severă – pct. 117.2)",
        "score": 0
       },
       {
        "id": "q43_o16",
        "text": "Serviciul „Casă comunitară”",
        "score": 0
       },
       {
        "id": "q43_o17",
        "text": "Facilitarea accesului la prestații sociale",
        "score": 0
       },
       {
        "id": "q43_o18",
        "text": "Serviciul de îngrijire socială la domiciliu",
        "score": 0
       },
       {
        "id": "q43_o19",
        "text": "Facilitarea măsurilor de ocrotire judiciară sau contractuale",
        "score": 0
       },
       {
        "id": "q43_o20",
        "text": "Centrul de plasament pentru persoane vârstnice și persoane cu dizabilități",
        "score": 0
       },
       {
        "id": "q43_o21",
        "text": "Asistență juridică garantată de stat (indiferent de venit pentru dizabilitate severă sau accentuată – art. 20 lit. j) din Legea nr. 198/2007)",
        "score": 0
       },
       {
        "id": "q43_o22",
        "text": "Serviciul „Spălătorie socială”",
        "score": 0
       },
       {
        "id": "q43_o23",
        "text": "Servicii de interpretare în limbajul mimico-gestual",
        "score": 0
       },
       {
        "id": "q43_o24",
        "text": "Serviciul de sprijin alimentar",
        "score": 0
       },
       {
        "id": "q43_o25",
        "text": "Alte măsuri",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Alte măsuri",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q43",
      "dependsValue": "Alte măsuri",
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s10",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q45",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q45_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q45_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q46",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q46_o1",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q46_o2",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q46_o3",
        "text": "Copil în situație defavorizată",
        "score": 0,
        "risc": "Copil în situație defavorizată"
       },
       {
        "id": "q46_o4",
        "text": "Refugiat",
        "score": 0,
        "risc": "Refugiat"
       },
       {
        "id": "q46_o5",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q46_o6",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q46_o7",
        "text": "Victima infracțiunilor",
        "score": 0,
        "risc": "Victima infracțiunilor"
       }
      ],
      "conditional": true,
      "dependsOn": "q45",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s11",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q47",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Dizabilitate și/sau etate” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q47_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q47_o2",
        "text": "Infirmat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q48",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Opinia beneficiarului/ reprezentantului/ responsabilului legal",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "ec-vf",
  "name": "Evaluare complexă pentru vulnerabilitatea violență în familie",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "ComplexEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Violență în familie"
    ]
   }
  },
  "document": "EC",
  "sections": [
   {
    "id": "s1",
    "title": "Riscul",
    "questions": [
     {
      "id": "q1",
      "text": "Nivelul actual al riscului (conform Formularului nr. 4)",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Scăzut",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Mediu",
        "score": 0
       },
       {
        "id": "q1_o3",
        "text": "Înalt",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q2",
      "text": "Modificări față de evaluarea anterioară a riscului",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Da",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Modificările",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q2",
      "dependsValue": "Da",
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s2",
    "title": "1. Sănătatea fizică și emoțională",
    "questions": [
     {
      "id": "q4",
      "text": "Victima are leziuni vizibile sau declară dureri în urma agresiunii?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q4_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q5",
      "text": "Victima declară agravarea unei afecțiuni cronice sau că se simte rău?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q5_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Victima este imobilizată la pat sau are dificultăți majore de deplasare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q6_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q7",
      "text": "Victima plânge frecvent, este retrasă, speriată, furioasă sau disperată?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q7_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q8",
      "text": "Victima are gânduri suicidale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q8_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se solicită de urgență intervenție specializată"
     },
     {
      "id": "q9",
      "text": "Victima dorește investigații medicale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q9_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q10",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "Îngrijiri medicale de urgență",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Examinare medico-legală",
        "score": 0
       },
       {
        "id": "q10_o3",
        "text": "Investigații medicale",
        "score": 0
       },
       {
        "id": "q10_o4",
        "text": "Tratament ambulatoriu sau în staționar",
        "score": 0
       },
       {
        "id": "q10_o5",
        "text": "Plasament de urgență într-un serviciu specializat",
        "score": 0
       },
       {
        "id": "q10_o6",
        "text": "Asistență și consiliere psihologică",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s3",
    "title": "2. Dependența financiară față de agresor",
    "questions": [
     {
      "id": "q11",
      "text": "Victima este angajată în câmpul muncii?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q11_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Victima are calificare profesională sau experiență de muncă?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q12_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Agresorul administrează veniturile victimei sau folosește controlul financiar pentru intimidare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q13_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q14",
      "text": "Agresorul interzice sau limitează angajarea victimei?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q14_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q15",
      "text": "Victima este garant la credite ale familiei (ipotecă, leasing etc.)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q15_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Agresorul este solicitantul ajutorului social pentru familie?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q16_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Agresorul este unicul generator de venit sau achită tratamentul/îngrijirea victimei?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q17_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Victima are sprijin financiar alternativ (rude, prieteni)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q18_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "Adăpost sau locuință temporară",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Ajutor material (produse, medicamente)",
        "score": 0
       },
       {
        "id": "q19_o3",
        "text": "Acces la prestații sociale",
        "score": 0
       },
       {
        "id": "q19_o4",
        "text": "Formare profesională sau recalificare",
        "score": 0
       },
       {
        "id": "q19_o5",
        "text": "Angajare în câmpul muncii",
        "score": 0
       },
       {
        "id": "q19_o6",
        "text": "Consiliere juridică (drepturi, partajarea bunurilor, măsuri de protecție)",
        "score": 0
       },
       {
        "id": "q19_o7",
        "text": "Acces la medicamente compensate",
        "score": 0
       },
       {
        "id": "q19_o8",
        "text": "Consiliere pentru autonomie economică",
        "score": 0
       },
       {
        "id": "q19_o9",
        "text": "Perfectarea sau restabilirea actelor personale",
        "score": 0
       },
       {
        "id": "q19_o10",
        "text": "Locuință pe termen mediu sau lung",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s4",
    "title": "3. Dependența emoțională față de agresor",
    "questions": [
     {
      "id": "q20",
      "text": "Victima manifestă atașament față de agresor sau frica de a fi părăsită?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q20_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Victima speră că agresorul își va schimba comportamentul?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q21_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q21_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Victima se învinovățește pentru violență?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q22_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q23",
      "text": "Victima poate lua decizii fără acordul agresorului?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q23_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "Suport psihologic (frică, vinovăție, manipulare)",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Informare despre ciclul violenței",
        "score": 0
       },
       {
        "id": "q24_o3",
        "text": "Dezvoltarea stimei de sine",
        "score": 0
       },
       {
        "id": "q24_o4",
        "text": "Grupuri de suport",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s5",
    "title": "4. Frica de represalii (indicatorii de risc din Formularul nr. 4 se preiau, nu se repetă)",
    "questions": [
     {
      "id": "q25",
      "text": "Victima se teme de răzbunarea agresorului dacă solicită ajutor sau depune plângere?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q25_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Victima are încredere că măsurile de protecție vor fi respectate?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q26_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q27",
      "text": "Agresorul are acces la locuința victimei sau cunoaște unde se află aceasta?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q27_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q27_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "Informare despre drepturi și măsurile de protecție",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Abilități de autoprotecție",
        "score": 0
       },
       {
        "id": "q28_o3",
        "text": "Plasament într-un centru sau la familia extinsă, dacă este sigură",
        "score": 0
       },
       {
        "id": "q28_o4",
        "text": "Obținerea ordinului de restricție de urgență sau a ordonanței de protecție",
        "score": 0
       },
       {
        "id": "q28_o5",
        "text": "Însoțire la poliție, instanță, servicii medicale",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s6",
    "title": "5. Copiii și responsabilitățile parentale",
    "questions": [
     {
      "id": "q29",
      "text": "Victima are copii minori?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q29_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q29_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Număr",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q29",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Copiii au fost victime sau martori ai violenței?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q31_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q31_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se sesizează autoritatea tutelară locală – pct. 71.2"
     },
     {
      "id": "q32",
      "text": "Copiii manifestă semne de traumă, anxietate sau dificultăți de comportament?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q32_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Agresorul folosește copiii pentru manipulare, control sau amenințare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q33_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q33_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Copiii depind material sau emoțional de agresor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q34_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Există conflicte privind domiciliul copiilor sau contactul cu aceștia?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q35_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q35_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q35_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Victima se teme că va pierde copiii sau că aceștia vor fi traumatizați suplimentar?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q36_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q36_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Victima rămâne în relație pentru a păstra familia împreună sau din cauza presiunii copiilor ori a rudelor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q37_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q37_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q37_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Victima are sprijin pentru îngrijirea și supravegherea copiilor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q38_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q38_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q38_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q39",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q39_o1",
        "text": "Informare despre drepturile părintești",
        "score": 0
       },
       {
        "id": "q39_o2",
        "text": "Dezvoltarea abilităților parentale și gestionarea crizelor",
        "score": 0
       },
       {
        "id": "q39_o3",
        "text": "Suport psihologic pentru copii",
        "score": 0
       },
       {
        "id": "q39_o4",
        "text": "Sprijin pentru îngrijirea copiilor",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s7",
    "title": "6. Presiuni sociale, culturale și familiale",
    "questions": [
     {
      "id": "q40",
      "text": "Familia extinsă sau comunitatea presează victima să rămână în relație?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q40_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q40_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q40_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Normele culturale sau religioase influențează decizia victimei?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q41_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q41_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q41_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Victima se teme de stigmatizare, de pierderea reputației sau de izolare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q42_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q42_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q42_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Victima este învinovățită sau descurajată să ceară ajutor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q43_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q43_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q43_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q44_o1",
        "text": "O persoană de sprijin sigură",
        "score": 0
       },
       {
        "id": "q44_o2",
        "text": "Reintegrare socială și comunitară",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s8",
    "title": "7. Încrederea în autorități",
    "questions": [
     {
      "id": "q45",
      "text": "Victima a avut experiențe negative cu poliția sau justiția?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q45_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q45_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q45_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q46",
      "text": "Au existat sesizări anterioare la poliție privind violența?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q46_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q46_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q46_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "Victima consideră că violența este minimalizată de cei din jur sau de instituții?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q47_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q47_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q47_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q48",
      "text": "Victima se teme de proceduri complicate sau de încălcarea confidențialității?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q48_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q48_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q48_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Victima își cunoaște drepturile și măsurile de protecție?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q49_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q49_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q49_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Victima are dificultăți de acces la serviciile și instituțiile relevante?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q50_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q50_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q50_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q51_o1",
        "text": "Informare despre procedurile de sesizare și garanțiile de confidențialitate",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s9",
    "title": "8. Locuința",
    "questions": [
     {
      "id": "q52",
      "text": "Victima are locuință proprie sau alternativă (inclusiv la rude, prieteni)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q52_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q52_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q52_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "Agresorul este unicul proprietar al locuinței sau limitează accesul victimei la ea?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q53_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q53_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q53_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "Victima se teme să revină la domiciliu?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q54_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q54_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q54_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q55",
      "text": "Victima are resurse pentru chirie?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q55_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q55_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q55_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q56",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q56_o1",
        "text": "Relocare în condiții de siguranță",
        "score": 0
       },
       {
        "id": "q56_o2",
        "text": "Suport pentru chirie",
        "score": 0
       },
       {
        "id": "q56_o3",
        "text": "Consiliere juridică privind drepturile locative (ordonanța de protecție poate obliga agresorul să părăsească locuința, indiferent de proprietar)",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s10",
    "title": "9. Normalizarea violenței (violența este privită ca ceva firesc)",
    "questions": [
     {
      "id": "q57",
      "text": "Victima percepe violența ca normală, o minimalizează sau justifică agresorul?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q57_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q57_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q57_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q58",
      "text": "Victima are dificultăți în a recunoaște comportamentele abuzive?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q58_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q58_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q58_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q59",
      "text": "Victima consideră că este responsabilă pentru comportamentul agresorului?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q59_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q59_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q59_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "Victima evită să discute sau să raporteze violența?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q60_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q60_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q60_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q61",
      "text": "Victima are dificultăți în a cere ajutor sau a ieși din relația abuzivă?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q61_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q61_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q61_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q62",
      "text": "Victima a mai trăit violență în familie în trecut?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q62_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q62_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q62_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "Victima a fost anterior victimă a traficului de ființe umane?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q63_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q63_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q63_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se bifează la „Alte vulnerabilități identificate”"
     },
     {
      "id": "q64",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q64_o1",
        "text": "Informare despre formele și impactul violenței",
        "score": 0
       },
       {
        "id": "q64_o2",
        "text": "Consiliere psihologică pentru depășirea efectelor violenței",
        "score": 0
       },
       {
        "id": "q64_o3",
        "text": "Recunoașterea comportamentelor abuzive și a riscurilor",
        "score": 0
       },
       {
        "id": "q64_o4",
        "text": "Abilități de protecție și de luare a deciziilor",
        "score": 0
       },
       {
        "id": "q64_o5",
        "text": "Elaborarea sau revizuirea planului de siguranță",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s11",
    "title": "Progresul de la evaluarea inițială (la reevaluare)",
    "questions": [
     {
      "id": "q65",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q65_o1",
        "text": "Siguranța victimei s-a îmbunătățit",
        "score": 0
       },
       {
        "id": "q65_o2",
        "text": "Accesul la servicii a crescut",
        "score": 0
       },
       {
        "id": "q65_o3",
        "text": "Sprijinul social s-a consolidat",
        "score": 0
       },
       {
        "id": "q65_o4",
        "text": "Autonomia a crescut",
        "score": 0
       },
       {
        "id": "q65_o5",
        "text": "Situația a rămas, în mare, neschimbată",
        "score": 0
       },
       {
        "id": "q65_o6",
        "text": "Situația s-a agravat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s12",
    "title": "Măsuri de asistență recomandate",
    "questions": [
     {
      "id": "q66",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q66_o1",
        "text": "Consilierea informațională",
        "score": 0
       },
       {
        "id": "q66_o2",
        "text": "Referirea către servicii specializate ale organizațiilor societății civile",
        "score": 0
       },
       {
        "id": "q66_o3",
        "text": "Revizuirea Planului de siguranță",
        "score": 0
       },
       {
        "id": "q66_o4",
        "text": "Referirea către servicii pentru protecția copilului",
        "score": 0
       },
       {
        "id": "q66_o5",
        "text": "Sprijin pentru măsurile de protecție: sesizarea poliției pentru ordinul de restricție de urgență; cererea de ordonanță de protecție, depusă de victimă sau, la solicitarea ei, de STAS (Legea nr. 45/2007)",
        "score": 0
       },
       {
        "id": "q66_o6",
        "text": "Sprijin pentru asistența juridică garantată de stat, indiferent de venit, inclusiv de urgență la depunerea plângerii sau a cererii de ordonanță de protecție (art. 19 alin. (1) lit. b¹) și alin. (1¹) din Legea nr. 198/2007)",
        "score": 0
       },
       {
        "id": "q66_o7",
        "text": "Sesizarea autorității tutelare locale privind copiii victime sau martori (pct. 71.2)",
        "score": 0
       },
       {
        "id": "q66_o8",
        "text": "Facilitarea accesului la prestații sociale și ajutor material",
        "score": 0
       },
       {
        "id": "q66_o9",
        "text": "Referirea către centrul de asistență și protecție a victimelor violenței în familie (cu plasament)",
        "score": 0
       },
       {
        "id": "q66_o10",
        "text": "Referirea către subdiviziunea teritorială pentru ocuparea forței de muncă (formare, recalificare, angajare)",
        "score": 0
       },
       {
        "id": "q66_o11",
        "text": "Referirea către centrul de asistență și protecție a victimelor violenței în familie (fără plasament)",
        "score": 0
       },
       {
        "id": "q66_o12",
        "text": "Însoțirea în relația cu instituțiile",
        "score": 0
       },
       {
        "id": "q66_o13",
        "text": "Referirea către servicii medicale",
        "score": 0
       },
       {
        "id": "q66_o14",
        "text": "Alte măsuri",
        "score": 0
       },
       {
        "id": "q66_o15",
        "text": "Referirea către consiliere psihologică",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q67",
      "text": "Alte măsuri",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q66",
      "dependsValue": "Alte măsuri",
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s13",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q68",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q68_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q68_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q69",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q69_o1",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q69_o2",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q69_o3",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q69_o4",
        "text": "Copil în situație defavorizată",
        "score": 0,
        "risc": "Copil în situație defavorizată"
       },
       {
        "id": "q69_o5",
        "text": "Refugiat",
        "score": 0,
        "risc": "Refugiat"
       },
       {
        "id": "q69_o6",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q69_o7",
        "text": "Victima infracțiunilor",
        "score": 0,
        "risc": "Victima infracțiunilor"
       }
      ],
      "conditional": true,
      "dependsOn": "q68",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s14",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q70",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Violență în familie” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q70_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q70_o2",
        "text": "Infirmat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q71",
      "text": "Vulnerabilitatea „Victima infracțiunilor” (dacă a fost evaluată prin acest formular – pct. 86.1)",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q71_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q71_o2",
        "text": "Infirmat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q72",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q73",
      "text": "Opinia beneficiarului/ reprezentantului/ responsabilului legal",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "ec-vm",
  "name": "Evaluare complexă pentru vulnerabilitatea venituri mici",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "ComplexEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Venituri Mici"
    ]
   }
  },
  "document": "EC",
  "sections": [
   {
    "id": "s1",
    "title": "Familia și veniturile declarate",
    "questions": [
     {
      "id": "q1",
      "text": "Numărul membrilor familiei",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q2",
      "text": "Venitul lunar declarat al beneficiarului (lei)",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Venitul celorlalți membri ai familiei (lei)",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s2",
    "title": "1. Familia, veniturile și cheltuielile",
    "questions": [
     {
      "id": "q4",
      "text": "Care este structura familiei?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "Ambii părinți, cu copii minori",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Familie monoparentală, cu copii minori",
        "score": 0
       },
       {
        "id": "q4_o3",
        "text": "Fără copii minori",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q5",
      "text": "Numărul copiilor minori",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q4",
      "dependsValue": "Ambii părinți, cu copii minori",
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Numărul copiilor minori",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q4",
      "dependsValue": "Familie monoparentală, cu copii minori",
      "tooltip": ""
     },
     {
      "id": "q7",
      "text": "Veniturile acoperă nevoile de bază (hrană, îmbrăcăminte, igienă)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q7_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q8",
      "text": "Veniturile acoperă cheltuielile pentru educația copiilor (după caz)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q8_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Veniturile acoperă cheltuielile pentru locuință și serviciile comunale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q9_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q10",
      "text": "Veniturile acoperă cheltuielile pentru sănătate (medicamente)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q10_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Familia are datorii pentru serviciile comunale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q11_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "Energie electrică",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Gaze",
        "score": 0
       },
       {
        "id": "q12_o3",
        "text": "Apă",
        "score": 0
       },
       {
        "id": "q12_o4",
        "text": "Încălzire",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q11",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Familia rambursează credite (bancare sau nebancare)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q13_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q14",
      "text": "Familia restituie sume de ajutor social primite nejustificat?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q14_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q15",
      "text": "Familia primește prestații sociale la data evaluării?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q15_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "Ajutor social",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Ajutor pentru perioada rece a anului",
        "score": 0
       },
       {
        "id": "q16_o3",
        "text": "Compensație pentru reducerea vulnerabilității energetice",
        "score": 0
       },
       {
        "id": "q16_o4",
        "text": "Alte prestații",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q15",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Alte prestații",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q16",
      "dependsValue": "Alte prestații",
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "În familie sunt adulți apți de muncă care au numai venituri ocazionale sau instabile?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q18_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Număr",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q18",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "În familie sunt adulți apți de muncă care nu au niciun venit?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q20_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Număr",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q20",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "Informare și suport pentru solicitarea ajutorului social și a ajutorului pentru perioada rece a anului",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Ajutor material pentru nevoile de bază",
        "score": 0
       },
       {
        "id": "q22_o3",
        "text": "Suport pentru gestionarea datoriilor și a bugetului familiei",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s3",
    "title": "2. Ocuparea și integrarea în muncă a beneficiarului",
    "questions": [
     {
      "id": "q23",
      "text": "Care este sursa de venit a beneficiarului?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "Salariu",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Pensie",
        "score": 0
       },
       {
        "id": "q23_o3",
        "text": "Bursă",
        "score": 0
       },
       {
        "id": "q23_o4",
        "text": "Venit din chirie",
        "score": 0
       },
       {
        "id": "q23_o5",
        "text": "Venituri ocazionale (muncă cu ziua)",
        "score": 0
       },
       {
        "id": "q23_o6",
        "text": "Remitențe",
        "score": 0
       },
       {
        "id": "q23_o7",
        "text": "Alta",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Alta",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q23",
      "dependsValue": "Alta",
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Beneficiarul este înregistrat la subdiviziunea teritorială pentru ocuparea forței de muncă?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q25_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Beneficiarul îngrijește persoane cu dizabilități, fără a fi angajat ca asistent personal?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q26_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q27",
      "text": "Număr",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q26",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Beneficiarul are o calificare confirmată prin act de studii?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q28_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Beneficiarul are competențe obținute din experiență, neconfirmate prin act?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q29_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q29_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q30_o1",
        "text": "Informare despre măsurile de ocupare a forței de muncă",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Suport pentru angajare",
        "score": 0
       },
       {
        "id": "q30_o3",
        "text": "Informare și suport pentru angajarea ca asistent personal",
        "score": 0
       },
       {
        "id": "q30_o4",
        "text": "Suport pentru obținerea statutului „Îngrijitor în familie”",
        "score": 0
       },
       {
        "id": "q30_o5",
        "text": "Calificare sau recalificare profesională",
        "score": 0
       },
       {
        "id": "q30_o6",
        "text": "Validarea competențelor obținute în contexte nonformale și informale",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s4",
    "title": "3. Sănătatea (se consemnează limitările observabile, fără diagnostic)",
    "questions": [
     {
      "id": "q31",
      "text": "Beneficiarul sau un membru al familiei prezintă limitări de funcționare, dar nu are grad de dizabilitate determinat?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q31_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q31_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se aplică pct. 119"
     },
     {
      "id": "q32",
      "text": "Termenul gradului de dizabilitate al beneficiarului sau al unui membru al familiei a expirat?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q32_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se aplică pct. 119"
     },
     {
      "id": "q33",
      "text": "Există o incapacitate temporară de muncă?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q33_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q33_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "Boală",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Traumatism sau intervenție chirurgicală",
        "score": 0
       },
       {
        "id": "q34_o3",
        "text": "Sarcină sau perioada postnatală",
        "score": 0
       },
       {
        "id": "q34_o4",
        "text": "Altă cauză",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q33",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Altă cauză",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q34",
      "dependsValue": "Altă cauză",
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Beneficiarul are probleme de sănătate care îi limitează munca sau accesul la servicii?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q36_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q36_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Beneficiarul prezintă semne de consum abuziv de alcool sau substanțe?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q37_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q37_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q37_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Beneficiarul este înregistrat la medicul de familie?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q38_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q38_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q38_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q39",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q39_o1",
        "text": "Informare și facilitarea perfectării dosarului pentru determinarea dizabilității (pct. 119)",
        "score": 0
       },
       {
        "id": "q39_o2",
        "text": "Înregistrarea la medicul de familie",
        "score": 0
       },
       {
        "id": "q39_o3",
        "text": "Servicii de tratament și reabilitare a dependențelor",
        "score": 0
       },
       {
        "id": "q39_o4",
        "text": "Informare despre serviciile sociale specializate (inclusiv pentru persoanele care trăiesc cu HIV și familiile lor)",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s5",
    "title": "4. Locuința și gospodăria",
    "questions": [
     {
      "id": "q40",
      "text": "Care este tipul locuinței?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q40_o1",
        "text": "Proprietate",
        "score": 0
       },
       {
        "id": "q40_o2",
        "text": "Închiriată",
        "score": 0
       },
       {
        "id": "q40_o3",
        "text": "Socială",
        "score": 0
       },
       {
        "id": "q40_o4",
        "text": "La rude sau terți",
        "score": 0
       },
       {
        "id": "q40_o5",
        "text": "Fără locuință",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Locuința corespunde cerințelor minime de trai?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q41_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q41_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q41_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Locuința este conectată la serviciile comunale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q42_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q42_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q42_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Se bifează",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q43_o1",
        "text": "Energie electrică",
        "score": 0
       },
       {
        "id": "q43_o2",
        "text": "Gaze",
        "score": 0
       },
       {
        "id": "q43_o3",
        "text": "Apă",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q42",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Locuința are încălzire funcțională?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q44_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q44_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q44_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "Se bifează tipul",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q45_o1",
        "text": "Centralizată",
        "score": 0
       },
       {
        "id": "q45_o2",
        "text": "Pe combustibil solid",
        "score": 0
       },
       {
        "id": "q45_o3",
        "text": "Pe gaze",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q44",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q46",
      "text": "Locuința are spațiu de odihnă pentru fiecare membru al familiei?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q46_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q46_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q46_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "Locuința are condiții pentru prepararea și păstrarea hranei (inclusiv frigider)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q47_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q47_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q47_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q48",
      "text": "Familia are teren sau grădină pentru cultivarea legumelor și fructelor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q48_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q48_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q48_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Familia are spații pentru creșterea animalelor sau păsărilor domestice?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q49_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q49_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q49_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q50_o1",
        "text": "Adăpost temporar",
        "score": 0
       },
       {
        "id": "q50_o2",
        "text": "Îmbunătățirea condițiilor de locuit",
        "score": 0
       },
       {
        "id": "q50_o3",
        "text": "Conectarea la serviciile comunale",
        "score": 0
       },
       {
        "id": "q50_o4",
        "text": "Acces la locuință socială",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s6",
    "title": "5. Alimentația",
    "questions": [
     {
      "id": "q51",
      "text": "Membrii familiei au cel puțin două mese pe zi?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q51_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q51_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q51_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Au fost zile în care membrii familiei au rămas fără hrană?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q52_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q52_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q52_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "Familia cultivă legume și fructe pentru consum propriu?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q53_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q53_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q53_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "Familia crește animale sau păsări pentru consum propriu?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q54_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q54_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q54_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q55",
      "text": "Familia primește produse alimentare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q55_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q55_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q55_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q56",
      "text": "Se bifează sursa",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q56_o1",
        "text": "Rude sau vecini",
        "score": 0
       },
       {
        "id": "q56_o2",
        "text": "Organizații necomerciale",
        "score": 0
       },
       {
        "id": "q56_o3",
        "text": "Autoritatea publică locală",
        "score": 0
       }
      ],
      "conditional": true,
      "dependsOn": "q55",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q57_o1",
        "text": "Îmbunătățirea alimentației",
        "score": 0
       },
       {
        "id": "q57_o2",
        "text": "Suport pentru cultivarea legumelor și fructelor",
        "score": 0
       },
       {
        "id": "q57_o3",
        "text": "Suport pentru creșterea animalelor și păsărilor",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s7",
    "title": "Măsuri de asistență recomandate",
    "questions": [
     {
      "id": "q58",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q58_o1",
        "text": "Consilierea informațională a beneficiarului și a familiei",
        "score": 0
       },
       {
        "id": "q58_o2",
        "text": "Facilitarea perfectării dosarului pentru determinarea dizabilității (pct. 119; cu acordul beneficiarului)",
        "score": 0
       },
       {
        "id": "q58_o3",
        "text": "Facilitarea solicitării ajutorului social și a ajutorului pentru perioada rece a anului",
        "score": 0
       },
       {
        "id": "q58_o4",
        "text": "Referirea către medicul de familie",
        "score": 0
       },
       {
        "id": "q58_o5",
        "text": "Facilitarea acordării ajutorului material (bugetul local, fondurile de susținere socială a populației)",
        "score": 0
       },
       {
        "id": "q58_o6",
        "text": "Referirea către servicii de tratament al dependențelor",
        "score": 0
       },
       {
        "id": "q58_o7",
        "text": "Referirea către subdiviziunea teritorială pentru ocuparea forței de muncă",
        "score": 0
       },
       {
        "id": "q58_o8",
        "text": "Facilitarea accesului la locuință socială sau adăpost temporar",
        "score": 0
       },
       {
        "id": "q58_o9",
        "text": "Referirea pentru formare profesională sau validarea competențelor",
        "score": 0
       },
       {
        "id": "q58_o10",
        "text": "Informarea despre asistența juridică garantată de stat (beneficiarii de ajutor social din ultimele 6 luni – indiferent de venit; alte persoane – dacă venitul este mai mic decât salariul minim lunar pe țară; art. 20 lit. e) și art. 21 din Legea nr. 198/2007)",
        "score": 0
       },
       {
        "id": "q58_o11",
        "text": "Referirea pentru angajarea ca asistent personal",
        "score": 0
       },
       {
        "id": "q58_o12",
        "text": "Serviciul „Spălătorie socială”",
        "score": 0
       },
       {
        "id": "q58_o13",
        "text": "Facilitarea obținerii statutului „Îngrijitor în familie”",
        "score": 0
       },
       {
        "id": "q58_o14",
        "text": "Serviciul de sprijin alimentar (cantina socială, pachete alimentare)",
        "score": 0
       },
       {
        "id": "q58_o15",
        "text": "Serviciul social de sprijin pentru familiile cu copii (după caz)",
        "score": 0
       },
       {
        "id": "q58_o16",
        "text": "Alte măsuri",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q59",
      "text": "Alte măsuri",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q58",
      "dependsValue": "Alte măsuri",
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s8",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q60",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q60_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q60_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q61",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q61_o1",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q61_o2",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q61_o3",
        "text": "Copil în situație defavorizată",
        "score": 0,
        "risc": "Copil în situație defavorizată"
       },
       {
        "id": "q61_o4",
        "text": "Refugiat",
        "score": 0,
        "risc": "Refugiat"
       },
       {
        "id": "q61_o5",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q61_o6",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q61_o7",
        "text": "Victima infracțiunilor",
        "score": 0,
        "risc": "Victima infracțiunilor"
       }
      ],
      "conditional": true,
      "dependsOn": "q60",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s9",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q62",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Venituri mici” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q62_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q62_o2",
        "text": "Infirmat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "Determinarea sau redeterminarea gradului de dizabilitate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q63_o1",
        "text": "Beneficiarul nu dorește determinarea sau redeterminarea gradului de dizabilitate",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q65",
      "text": "Opinia beneficiarului/ reprezentantului/ responsabilului legal",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "ec-ref",
  "name": "Evaluare complexă pentru vulnerabilitatea refugiat",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "ComplexEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Refugiat"
    ]
   }
  },
  "document": "EC",
  "sections": [
   {
    "id": "s1",
    "title": "Date specifice – Refugiat",
    "questions": [
     {
      "id": "q1",
      "text": "Țara (regiunea) de origine",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q2",
      "text": "Numărul membrilor familiei",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Beneficiarul are și cetățenia Republicii Moldova",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Da",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Statutul în Republica Moldova (Legea nr. 270/2008 privind azilul)",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "Beneficiar de protecție temporară",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Refugiat",
        "score": 0
       },
       {
        "id": "q4_o3",
        "text": "Beneficiar de protecție umanitară",
        "score": 0
       },
       {
        "id": "q4_o4",
        "text": "Solicitant de azil",
        "score": 0
       },
       {
        "id": "q4_o5",
        "text": "Altă situație",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q5",
      "text": "Altă situație",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q4",
      "dependsValue": "Altă situație",
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Documentul care confirmă șederea",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "Document de identitate al beneficiarului de protecție temporară",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Carte de rezidență (refugiat sau beneficiar de protecție umanitară)",
        "score": 0
       },
       {
        "id": "q6_o3",
        "text": "Document de identitate temporar al solicitantului de azil (valabil 30 de zile, cu prelungire)",
        "score": 0
       },
       {
        "id": "q6_o4",
        "text": "Pașaport sau act de identitate din țara de origine",
        "score": 0
       },
       {
        "id": "q6_o5",
        "text": "Alt document",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q7",
      "text": "Alt document",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q6",
      "dependsValue": "Alt document",
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s2",
    "title": "1. Familia",
    "questions": [
     {
      "id": "q8",
      "text": "Familia este separată din cauza conflictului armat sau a unui dezastru și este necesară reunificarea?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q8_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Beneficiarul are legătură cu membrii familiei din țara de origine?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q9_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q10",
      "text": "În familie sunt femei însărcinate sau mame cu copii mici?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q10_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "În familie sunt copii cu dizabilități sau cerințe educaționale speciale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q11_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Gradul",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q11",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Există dificultăți în acoperirea nevoilor de bază ale copiilor (hrană, îmbrăcăminte, igienă)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q13_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q14",
      "text": "Beneficiarul are dificultăți în îngrijirea și educația copiilor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q14_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q15",
      "text": "Toți copiii sunt înscriși la grădiniță sau școală?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q15_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă un copil de vârstă școlară NU este înscris, se informează autoritățile din domeniul educației și se sesizează autoritatea tutelară locală"
     },
     {
      "id": "q16",
      "text": "Beneficiarul îngrijește persoane dependente (copii, vârstnici, persoane cu dizabilități), fără a fi angajat ca asistent personal?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q16_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Număr",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q16",
      "dependsValue": "Da",
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Beneficiarul are sprijin familial sau comunitar?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q18_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s3",
    "title": "2. Sănătatea fizică",
    "questions": [
     {
      "id": "q19",
      "text": "Persoana are o afecțiune care necesită tratament continuu?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q19_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Persoana își poate procura regulat medicamentele necesare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q20_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Persoana are limitări funcționale care îi afectează autonomia?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q21_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q21_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Persoana necesită îngrijiri medicale specializate sau recuperare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q22_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s4",
    "title": "3. Sănătatea mintală (fără diagnostic)",
    "questions": [
     {
      "id": "q23",
      "text": "Persoana prezintă stres sever, anxietate sau tristețe persistentă care îi afectează funcționarea zilnică?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q23_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Persoana a trăit experiențe traumatice (conflict armat, violență etc.)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q24_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Persoana are dificultăți de adaptare la noul mediu?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q25_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Persoana consumă abuziv alcool sau alte substanțe și necesită tratament sau programe de reducere a riscurilor?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q26_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s5",
    "title": "4. Locuința",
    "questions": [
     {
      "id": "q27",
      "text": "Unde locuiește persoana?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q27_o1",
        "text": "În locuință proprie în Republica Moldova",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Cu chirie",
        "score": 0
       },
       {
        "id": "q27_o3",
        "text": "La rude",
        "score": 0
       },
       {
        "id": "q27_o4",
        "text": "În familie gazdă",
        "score": 0
       },
       {
        "id": "q27_o5",
        "text": "În centru de plasament temporar",
        "score": 0
       },
       {
        "id": "q27_o6",
        "text": "Altă situație",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Altă situație",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q27",
      "dependsValue": "Altă situație",
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Persoana riscă să piardă locuința sau locuiește într-un spațiu nesigur ori instabil?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q29_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q29_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Condițiile de trai sunt corespunzătoare pentru sănătate și siguranță?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q30_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q30_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Spațiul locativ este supraaglomerat?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q31_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q31_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s6",
    "title": "5. Situația economică",
    "questions": [
     {
      "id": "q32",
      "text": "Veniturile acoperă nevoile de bază (hrană, medicamente, igienă)?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q32_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Persoana are surse stabile de venit?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q33_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q33_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Persoana depinde integral de ajutor umanitar sau de alte forme de asistență?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q34_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Care sunt sursele de venit (se indică suma lunară, în lei)?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q35_o1",
        "text": "Muncă în țara de origine, inclusiv la distanță (oficială/ocazională)",
        "score": 0
       },
       {
        "id": "q35_o2",
        "text": "Pensii, alocații sau ajutoare din țara de origine",
        "score": 0
       },
       {
        "id": "q35_o3",
        "text": "Muncă în Republica Moldova (oficială/ocazională)",
        "score": 0
       },
       {
        "id": "q35_o4",
        "text": "Prestații sociale din Republica Moldova",
        "score": 0
       },
       {
        "id": "q35_o5",
        "text": "Asistență de la organizații internaționale sau necomerciale",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Muncă în țara de origine, inclusiv la distanță (oficială/ocazională) – suma lunară, în lei",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q35",
      "dependsValue": "Muncă în țara de origine, inclusiv la distanță (oficială/ocazională)",
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Pensii, alocații sau ajutoare din țara de origine – suma lunară, în lei",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q35",
      "dependsValue": "Pensii, alocații sau ajutoare din țara de origine",
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Muncă în Republica Moldova (oficială/ocazională) – suma lunară, în lei",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q35",
      "dependsValue": "Muncă în Republica Moldova (oficială/ocazională)",
      "tooltip": ""
     },
     {
      "id": "q39",
      "text": "Prestații sociale din Republica Moldova – suma lunară, în lei",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q35",
      "dependsValue": "Prestații sociale din Republica Moldova",
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Denumirea organizației",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q35",
      "dependsValue": "Asistență de la organizații internaționale sau necomerciale",
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Asistență de la organizații internaționale sau necomerciale – suma lunară, în lei",
      "type": "Numeric",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q35",
      "dependsValue": "Asistență de la organizații internaționale sau necomerciale",
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Care este venitul lunar al familiei?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q42_o1",
        "text": "Până la 4000 lei",
        "score": 0
       },
       {
        "id": "q42_o2",
        "text": "4001–6000 lei",
        "score": 0
       },
       {
        "id": "q42_o3",
        "text": "6001–8000 lei",
        "score": 0
       },
       {
        "id": "q42_o4",
        "text": "Peste 8000 lei",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Familia deține autoturism?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q43_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q43_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q43_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s7",
    "title": "6. Ocuparea",
    "questions": [
     {
      "id": "q44",
      "text": "Persoana care caută un loc de muncă este înregistrată la subdiviziunea teritorială pentru ocuparea forței de muncă?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q44_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q44_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q44_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "Care este calificarea profesională a persoanei?",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q45_o1",
        "text": "Confirmată prin act de studii (recunoscut/nerecunoscut în Republica Moldova)",
        "score": 0
       },
       {
        "id": "q45_o2",
        "text": "Obținută din experiență, neconfirmată",
        "score": 0
       },
       {
        "id": "q45_o3",
        "text": "Fără calificare",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s8",
    "title": "7. Protecția și siguranța",
    "questions": [
     {
      "id": "q46",
      "text": "Persoana este expusă riscului de violență, abuz sau exploatare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q46_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q46_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q46_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se evaluează riscul – pct. 71"
     },
     {
      "id": "q47",
      "text": "Persoana a fost victimă a traficului de ființe umane sau a altor forme de exploatare?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q47_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q47_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q47_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Dacă DA, se bifează la „Alte vulnerabilități identificate”"
     },
     {
      "id": "q48",
      "text": "Există îngrijorări privind siguranța persoanei sau a familiei?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q48_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q48_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q48_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s9",
    "title": "8. Accesul la servicii și integrarea",
    "questions": [
     {
      "id": "q49",
      "text": "Persoana are dificultăți de limbă care îi limitează accesul la servicii?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q49_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q49_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q49_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Persoana este suficient informată despre drepturile, obligațiile și serviciile disponibile?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q50_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q50_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q50_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Persoana are dificultăți de acces la serviciile medicale, sociale sau educaționale?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q51_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q51_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q51_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Persoana este izolată social sau are dificultăți de integrare profesională?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q52_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q52_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q52_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "Persoana are nevoie de sprijin pentru a trăi independent în comunitate?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q53_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q53_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q53_o3",
        "text": "Nu este aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situației"
   },
   {
    "id": "s10",
    "title": "Necesități identificate",
    "questions": [
     {
      "id": "q54",
      "text": "Necesități",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q54_o1",
        "text": "Acces la servicii de sănătate și la tratament continuu",
        "score": 0
       },
       {
        "id": "q54_o2",
        "text": "Informare despre drepturi, obligații și servicii",
        "score": 0
       },
       {
        "id": "q54_o3",
        "text": "Mijloace asistive și dispozitive pentru autonomie",
        "score": 0
       },
       {
        "id": "q54_o4",
        "text": "Servicii de interpretare și cursuri de limba română",
        "score": 0
       },
       {
        "id": "q54_o5",
        "text": "Suport psihologic pentru depășirea traumei",
        "score": 0
       },
       {
        "id": "q54_o6",
        "text": "Protecție împotriva violenței, abuzului, neglijării sau exploatării",
        "score": 0
       },
       {
        "id": "q54_o7",
        "text": "Tratamentul dependențelor sau programe de reducere a riscurilor",
        "score": 0
       },
       {
        "id": "q54_o8",
        "text": "Reunificarea familiei",
        "score": 0
       },
       {
        "id": "q54_o9",
        "text": "Menținerea locuinței actuale sau plasament temporar",
        "score": 0
       },
       {
        "id": "q54_o10",
        "text": "Înscrierea copiilor la grădiniță sau școală",
        "score": 0
       },
       {
        "id": "q54_o11",
        "text": "Produse alimentare, de igienă și alte bunuri de strictă necesitate",
        "score": 0
       },
       {
        "id": "q54_o12",
        "text": "Suport parental",
        "score": 0
       },
       {
        "id": "q54_o13",
        "text": "Asistență financiară pentru nevoile de bază",
        "score": 0
       },
       {
        "id": "q54_o14",
        "text": "Îngrijiri paliative sau de lungă durată",
        "score": 0
       },
       {
        "id": "q54_o15",
        "text": "O sursă stabilă de venit",
        "score": 0
       },
       {
        "id": "q54_o16",
        "text": "Deprinderi de viață independentă și integrare în comunitate",
        "score": 0
       },
       {
        "id": "q54_o17",
        "text": "Angajare, orientare profesională și recalificare",
        "score": 0
       },
       {
        "id": "q54_o18",
        "text": "Recunoașterea actelor de studii și a calificărilor",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s11",
    "title": "Măsuri de asistență recomandate",
    "questions": [
     {
      "id": "q55",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q55_o1",
        "text": "Consilierea informațională a beneficiarului",
        "score": 0
       },
       {
        "id": "q55_o2",
        "text": "Facilitarea accesului la prestații sociale și ajutor material",
        "score": 0
       },
       {
        "id": "q55_o3",
        "text": "Referirea către Inspectoratul General pentru Migrație (documente, statut, programe și centre de integrare; reunificarea familiei – pentru refugiați și beneficiari de protecție umanitară)",
        "score": 0
       },
       {
        "id": "q55_o4",
        "text": "Referirea către organizații internaționale sau necomerciale (asistență umanitară, financiară, juridică)",
        "score": 0
       },
       {
        "id": "q55_o5",
        "text": "Referirea către medicul de familie",
        "score": 0
       },
       {
        "id": "q55_o6",
        "text": "Servicii de interpretare și cursuri de limba română",
        "score": 0
       },
       {
        "id": "q55_o7",
        "text": "Referirea către servicii de sănătate mintală și consiliere psihologică",
        "score": 0
       },
       {
        "id": "q55_o8",
        "text": "Sprijin pentru asistența juridică garantată de stat (solicitanții de azil și solicitanții statutului de apatrid – indiferent de venit, art. 20 lit. h) din Legea nr. 198/2007)",
        "score": 0
       },
       {
        "id": "q55_o9",
        "text": "Referirea către subdiviziunea teritorială pentru ocuparea forței de muncă",
        "score": 0
       },
       {
        "id": "q55_o10",
        "text": "Referirea către centrul de plasament temporar pentru persoanele strămutate de pe teritoriul altor state (protecție temporară; cererea se depune la STAS)",
        "score": 0
       },
       {
        "id": "q55_o11",
        "text": "Facilitarea înscrierii copiilor la grădiniță sau școală",
        "score": 0
       },
       {
        "id": "q55_o12",
        "text": "Sesizarea autorității tutelare sau referirea către servicii pentru victimele violenței sau ale traficului",
        "score": 0
       },
       {
        "id": "q55_o13",
        "text": "Alte măsuri",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q56",
      "text": "Alte măsuri",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q55",
      "dependsValue": "Alte măsuri",
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s12",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q57",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q57_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q57_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q58",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q58_o1",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q58_o2",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q58_o3",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q58_o4",
        "text": "Copil în situație defavorizată",
        "score": 0,
        "risc": "Copil în situație defavorizată"
       },
       {
        "id": "q58_o5",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q58_o6",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q58_o7",
        "text": "Victimă a traficului de ființe umane",
        "score": 0,
        "risc": null
       },
       {
        "id": "q58_o8",
        "text": "Victimă a infracțiunii",
        "score": 0,
        "risc": "Victima infracțiunilor"
       }
      ],
      "conditional": true,
      "dependsOn": "q57",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s13",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q59",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Refugiat” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q59_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q59_o2",
        "text": "Infirmat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "Comentarii",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q61",
      "text": "Opinia beneficiarului/ reprezentantului/ responsabilului legal",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "anexa-15",
  "anexa": 15,
  "name": "Monitorizare și revizuire PIA",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "PiaExecution",
   "rule": {
    "type": "always"
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s1",
    "title": "Monitorizare și revizuire PIA",
    "questions": [
     {
      "id": "q1",
      "text": "Tipul de monitorizare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "Planificată",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Neplanificată",
        "score": 0
       },
       {
        "id": "q1_o3",
        "text": "Anunțată",
        "score": 0
       },
       {
        "id": "q1_o4",
        "text": "Inopinată",
        "score": 0
       },
       {
        "id": "q1_o5",
        "text": "La solicitarea",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q2",
      "text": "La solicitarea",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": true,
      "dependsOn": "q1",
      "dependsValue": "La solicitarea",
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Modalitatea de monitorizare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "La domiciliu",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "În persoană (nu la domiciliu)",
        "score": 0
       },
       {
        "id": "q3_o3",
        "text": "Prin mijloace de comunicare",
        "score": 0
       },
       {
        "id": "q3_o4",
        "text": "Comunicare cu profesioniști / autorități",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s2",
    "title": "Evaluarea progresului de implementare a măsurilor de intervenție planificate în PIA la data monitorizării",
    "questions": [
     {
      "id": "q4",
      "text": "Concluzie generală",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s3",
    "title": "Vulnerabilități și măsuri de intervenție noi, stabilite în rezultatul monitorizării",
    "questions": [
     {
      "id": "q5",
      "text": "Comentariu",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Menționați dacă au fost sau nu intervenții de criză",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q7",
      "text": "Data propusă a următoarei monitorizări",
      "type": "Data",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "mon-risc-vf",
  "anexa": null,
  "name": "Evaluarea riscului pentru cazurile de violență în familie",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "PiaExecution",
   "rule": {
    "type": "risk",
    "any": [
     "Violență în familie"
    ]
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s2",
    "title": "I. Date administrative",
    "questions": [
     {
      "id": "q2",
      "text": "Ora",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Locul evaluării",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Evaluarea este sigură pentru victimă?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q5",
      "text": "Canal sigur de contact",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Poate fi lăsat mesaj?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s3",
    "title": "II. Date despre beneficiar(ă)/victimă",
    "questions": [
     {
      "id": "q7",
      "text": "Locuință sigură acum?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q8",
      "text": "Limba de comunicare",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Are nevoie de interpret / suport accesibil?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s4",
    "title": "III. Date despre agresor",
    "questions": [
     {
      "id": "q10",
      "text": "Agresor: nume, prenume",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Relația cu victima",
      "type": "Alegere unica",
      "required": true,
      "options": [
       {
        "id": "q11_o1",
        "text": "În condiția de conlocuire",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "În condiția de locuire separată",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Date cunoscute despre agresor (vârstă, ocupație, domiciliu, antecedente, consum alcool/droguri, acces la arme, probleme de sănătate mintală, alte informații relevante)",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Locuiește cu victima?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q14",
      "text": "Are acces la victimă/copii?",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s5",
    "title": "IV. Tipurile de violență în familie identificate",
    "questions": [
     {
      "id": "q15",
      "text": "Tipurile de violență prezente",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "Fizică",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Psihologică",
        "score": 0
       },
       {
        "id": "q15_o3",
        "text": "Sexuală",
        "score": 0
       },
       {
        "id": "q15_o4",
        "text": "Economică",
        "score": 0
       },
       {
        "id": "q15_o5",
        "text": "Spirituală",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Mediul în care s-a produs violența",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "Mediu fizic",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Mediu digital",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Descriere scurtă / sursă",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s6",
    "title": "V.A. Întrebări care califică automat RISC ÎNALT",
    "questions": [
     {
      "id": "q18",
      "text": "Victima declară că se teme pentru viața sa sau pentru viața copiilor/persoanelor dependente.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q18_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q18_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Agresorul a amenințat victima, copiii sau alte persoane cu moartea ori cu vătămări grave.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q19_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q19_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Agresorul are acces la arme/ la obiecte care pot fi folosite pentru vătămare gravă.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q20_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q20_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "A existat strangulare, sufocare sau blocarea respirației victimei.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q21_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q21_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Există violență sexuală, constrângere sexuală sau amenințare cu violență sexuală.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q22_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q22_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q23",
      "text": "Violența a devenit mai frecventă, mai gravă sau mai imprevizibilă.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q23_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q23_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Agresorul urmărește, hărțuiește sau contactează insistent victima, prin telefon, mesaje, aplicații sau rețele sociale.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q24_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q24_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Agresorul a încălcat ordinul de restricție, ordonanța de protecție sau alte măsuri impuse.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q25_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q25_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Victima s-a separat recent, încearcă să se separe sau agresorul amenință cu consecințe dacă pleacă.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q26_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q26_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q27",
      "text": "Agresorul locuiește cu victima și victima nu are posibilitatea reală de a sta în siguranță.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q27_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q27_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Agresorul are acces direct și necontrolat la victimă sau copii, iar victima nu poate evita contactul.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q28_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q28_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Există abuz asupra copilului sau risc imediat pentru copil/persoană dependentă.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q29_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q29_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Agresorul controlează sever deplasările, telefonul, actele, banii, munca, studiile sau contactele victimei, astfel încât victima nu poate cere ajutor în siguranță.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q30_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q30_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Există risc ca agresorul să localizeze victima prin telefon, aplicații, GPS, conturi online, rude sau alte persoane.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q31_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q31_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q32",
      "text": "Agresorul amenință că va publica imagini, conversații, date personale sau alte informații intime/private pentru a controla sau forța victima.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q32_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q32_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Managerul de caz apreciază, pe baza informațiilor disponibile, că siguranța victimei sau a copiilor/persoanelor dependente este grav afectată.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q33_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q33_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s7",
    "title": "V.B. Indicatori pentru RISC MEDIU",
    "questions": [
     {
      "id": "q34",
      "text": "1. Indicator / întrebare de evaluare",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q34_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q34_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Au existat episoade repetate de violență fizică, verbală, psihologică, economică sau sexuală, fără vătămări grave?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q35_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q35_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q35_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Violența s-a repetat în ultimele luni, dar fără amenințări cu moartea/vătămări grave?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q36_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q36_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Victima declară că îi este frică de agresor, dar nu spune că se teme că va fi omorâtă/rănită grav?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q37_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q37_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q37_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Agresorul controlează deplasările victimei, comunicarea, banii, actele, telefonul sau deciziile personale?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q38_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q38_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q38_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q39",
      "text": "Agresorul verifică telefonul, mesajele, rețelele sociale sau contactează insistent victima, fără pericol imediat identificat?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q39_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q39_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q39_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Agresorul izolează victima de familie, prieteni, vecini sau servicii de suport?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q40_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q40_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q40_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Agresorul manifestă gelozie excesivă, posesivitate sau suspiciuni repetate?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q41_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q41_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q41_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Au existat conflicte care au degenerat în împingere, lovire, intimidare sau distrugere de bunuri, fără vătămări grave?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q42_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q42_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q42_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Agresorul a distrus obiecte, acte, telefon, haine, mobilier sau alte bunuri ale victimei?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q43_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q43_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q43_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Agresorul amenință victima cu evacuarea din locuință, retragerea banilor, luarea copiilor sau alte forme de presiune, fără amenințări directe de vătămare gravă?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q44_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q44_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q44_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "Agresorul folosește copiii pentru presiune, șantaj, control/transmiterea mesajelor către victimă?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q45_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q45_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q45_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q46",
      "text": "Copiii au fost martori la violență, certuri grave, intimidare sau control?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q46_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q46_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q46_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "Victima depinde de agresor financiar, locativ, administrativ sau în îngrijirea copiilor?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q47_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q47_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q47_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q48",
      "text": "Victima are sprijin limitat din partea familiei, prietenilor sau comunității?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q48_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q48_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q48_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Victima a mai cerut ajutor pentru conflicte similare, dar fără episoade anterioare grave de tip amenințări cu moartea, arme, strangulare/sufocare sau vătămări grave?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q49_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q49_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q49_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Agresorul consumă alcool sau alte substanțe, iar consumul este asociat cu certuri, intimidare sau agresivitate?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q50_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q50_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q50_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Agresorul are comportament impulsiv, posesiv sau imprevizibil, dar nu au fost identificate acțiuni de pericol grav imediat?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q51_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q51_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q51_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Victima consideră că situația se poate agrava dacă cere ajutor, depune plângere sau se separă?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q52_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q52_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q52_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "Au fost încălcate promisiuni, înțelegeri sau recomandări anterioare de a opri comportamentul violent?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q53_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q53_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q53_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "Victima are nevoie de plan de siguranță, consiliere, sprijin juridic, psihologic, locativ sau economic pentru a preveni agravarea cazului?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q54_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q54_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q54_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q55",
      "text": "Managerul de caz apreciază că situația poate escalada dacă nu se intervine.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q55_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q55_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q55_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s8",
    "title": "V.C. Condiții pentru RISC SCĂZUT",
    "questions": [
     {
      "id": "q56",
      "text": "Incidentul relatat este izolat și nu au fost raportate episoade repetate de violență?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q56_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q56_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q56_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "Au existat amenințări cu moartea, cu vătămări grave sau cu răzbunarea?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q57_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q57_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q57_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q58",
      "text": "Au existat loviri, strangulare/sufocare, folosirea armelor sau a obiectelor periculoase?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q58_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q58_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q58_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q59",
      "text": "Victima nu a avut nevoie de îngrijiri medicale din cauza incidentului",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q59_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q59_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q59_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "Victima nu declară că se teme pentru viața sau integritatea sa fizică?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q60_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q60_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q60_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q61",
      "text": "Victima spune că se simte în general în siguranță acasă sau în locul în care se află?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q61_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q61_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q61_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q62",
      "text": "Agresorul nu controlează deplasările, telefonul, banii, actele, relațiile/deciziile victimei?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q62_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q62_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q62_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "Există urmărire, supraveghere, hărțuire sau contactare insistentă împotriva voinței victimei?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q63_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q63_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q63_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "Există izolare a victimei de familie, prieteni, vecini sau servicii de suport?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q64_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q64_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q64_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q65",
      "text": "Există presiuni asupra victimei prin copii, bani, locuință, acte sau statut juridic?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q65_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q65_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q65_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q66",
      "text": "Copiii au fost implicați direct și nu au fost expuși unui pericol imediat?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q66_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q66_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q66_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q67",
      "text": "Au existat intervenții repetate ale poliției, asistenței sociale, medicului, rudelor sau vecinilor pentru situații similare?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q67_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q67_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q67_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q68",
      "text": "Există ordonanță de protecție încălcată sau alte măsuri de protecție nerespectate?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q68_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q68_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q68_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q69",
      "text": "Există semne că situația s-a agravat recent ca frecvență, intensitate sau severitate?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q69_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q69_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q69_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q70",
      "text": "Agresorul are comportament imprevizibil, amenințător, posesiv/extrem de gelos?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q70_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q70_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q70_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q71",
      "text": "Consumul de alcool/alte substanțe este asociat cu agresivitate, amenințări/violență?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q71_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q71_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q71_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q72",
      "text": "Victima are acces la telefon, acte, bani, locuință și persoane de sprijin?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q72_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q72_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q72_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q73",
      "text": "Victima poate cere ajutor fără teamă că situația se va agrava imediat?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q73_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q73_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q73_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q74",
      "text": "Victima are o rețea minimă de sprijin: rude, prieteni, vecini, colegi/servicii sociale?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q74_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q74_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q74_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q75",
      "text": "Managerul de caz identifică semne de risc mediu sau înalt după discuția cu victima și verificarea informațiilor disponibile?",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q75_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q75_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q75_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s9",
    "title": "VI. Factori care pot crește prioritatea intervenției",
    "questions": [
     {
      "id": "q76",
      "text": "Victima este însărcinată sau a născut recent",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q76_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q76_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q76_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q77",
      "text": "Victima are copii mici sau persoane dependente în îngrijire.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q77_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q77_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q77_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q78",
      "text": "Victima este în etate și se confruntă cu anumite dificultăți din cauza vîrstei",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q78_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q78_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q78_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q79",
      "text": "Victima are dizabilitate fizică, intelectuală, psihosocială sau senzorială.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q79_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q79_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q79_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q80",
      "text": "Victima are probleme serioase de sănătate fizică/mintală care necesită sprijin.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q80_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q80_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q80_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q81",
      "text": "Victima este refugiată, migrantă, fără acte, fără locuință sau dependentă de agresor pentru statut/resurse.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q81_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q81_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q81_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q82",
      "text": "Victima se confruntă cu discriminare, bariere culturale, lingvistice, etnice, sociale sau administrative.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q82_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q82_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q82_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q83",
      "text": "Victima este izolată social sau economic și nu are acces la resurse proprii.",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q83_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q83_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q83_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q84",
      "text": "Starea psihoemoțională instabilă",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q84_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q84_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q84_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q85",
      "text": "Există gînduri suicidale",
      "required": false,
      "type": "Alegere unica",
      "options": [
       {
        "id": "q85_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q85_o2",
        "text": "Nu",
        "score": 0
       },
       {
        "id": "q85_o3",
        "text": "Nu știu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s10",
    "title": "VII. Măsuri imediate și sprijin recomandat",
    "questions": [
     {
      "id": "q86",
      "text": "Măsuri recomandate",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q86_o1",
        "text": "Apel 112 / sesizarea poliției",
        "score": 0
       },
       {
        "id": "q86_o2",
        "text": "Solicitarea ordinului de restricție de urgență",
        "score": 0
       },
       {
        "id": "q86_o3",
        "text": "Solicitarea ordonanței de protecție",
        "score": 0
       },
       {
        "id": "q86_o4",
        "text": "Plasament de urgență / adăpost",
        "score": 0
       },
       {
        "id": "q86_o5",
        "text": "Îngrijiri medicale urgente",
        "score": 0
       },
       {
        "id": "q86_o6",
        "text": "Examinare medico-legală",
        "score": 0
       },
       {
        "id": "q86_o7",
        "text": "Sesizarea autorității tutelare pentru copil/persoană dependentă",
        "score": 0
       },
       {
        "id": "q86_o8",
        "text": "Consiliere informațională privind drepturile și serviciile",
        "score": 0
       },
       {
        "id": "q86_o9",
        "text": "Plan de siguranță",
        "score": 0
       },
       {
        "id": "q86_o10",
        "text": "Alte măsuri",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q87",
      "text": "Măsuri realizate în timpul evaluării",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q87_o1",
        "text": "Apel 112 / sesizarea poliției",
        "score": 0
       },
       {
        "id": "q87_o2",
        "text": "Solicitarea ordinului de restricție de urgență",
        "score": 0
       },
       {
        "id": "q87_o3",
        "text": "Solicitarea ordonanței de protecție",
        "score": 0
       },
       {
        "id": "q87_o4",
        "text": "Plasament de urgență / adăpost",
        "score": 0
       },
       {
        "id": "q87_o5",
        "text": "Îngrijiri medicale urgente",
        "score": 0
       },
       {
        "id": "q87_o6",
        "text": "Examinare medico-legală",
        "score": 0
       },
       {
        "id": "q87_o7",
        "text": "Sesizarea autorității tutelare pentru copil/persoană dependentă",
        "score": 0
       },
       {
        "id": "q87_o8",
        "text": "Consiliere informațională privind drepturile și serviciile",
        "score": 0
       },
       {
        "id": "q87_o9",
        "text": "Plan de siguranță",
        "score": 0
       },
       {
        "id": "q87_o10",
        "text": "Alte măsuri",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q88",
      "text": "Instituție/responsabil, observații",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s11",
    "title": "VIII. Întocmirea Planului de siguranță",
    "questions": [
     {
      "id": "q89",
      "text": "Loc sigur pentru următoarele 24-72 ore — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește locul unde victima poate merge în siguranță: la o persoană de încredere, într-un serviciu de plasament/adăpost sau într-un alt spațiu sigur. Se verifică dacă agresorul cunoaște adresa și dacă poate ajunge acolo."
     },
     {
      "id": "q90",
      "text": "Persoană de sprijin contactată în siguranță — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se identifică o persoană de încredere care poate fi contactată fără a crește riscul. Se stabilește modalitatea sigură de contact și, după caz, un mesaj scurt/cod convenit cu victima pentru situații urgente."
     },
     {
      "id": "q91",
      "text": "Documente, bani, medicamente, acte copii — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește ce documente și bunuri necesare trebuie pregătite sau recuperate în siguranță: acte de identitate, acte ale copiilor, carduri, bani, medicamente, rețete, telefon, încărcător, chei, haine de schimb. Dacă nu este sigur să fie luate imediat, se identifică o soluție alternativă."
     },
     {
      "id": "q92",
      "text": "Transport și comunicare sigură — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește cum poate ajunge victima într-un loc sigur: transport propriu, persoană de sprijin, serviciu social, poliție, ambulanță sau altă soluție sigură. Se stabilește numărul de telefon care poate fi folosit fără risc și dacă pot fi lăsate mesaje."
     },
     {
      "id": "q93",
      "text": "Schimbare parole / verificare localizare / securizare telefon — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se verifică dacă agresorul are acces la telefon, parole, conturi, aplicații de localizare sau rețele sociale. Se stabilește dacă este sigură schimbarea parolelor, dezactivarea localizării, deconectarea conturilor de pe alte dispozitive sau folosirea unui alt telefon. Acțiunile se fac numai dacă nu cresc riscul."
     },
     {
      "id": "q94",
      "text": "Măsuri pentru copii/persoane dependente — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește unde se află copiii sau persoanele dependente, dacă sunt în siguranță și cine îi poate prelua sau însoți. Dacă există risc pentru copil sau persoană dependentă, se sesizează autoritatea tutelară/autoritatea competentă și se stabilesc măsuri urgente."
     },
     {
      "id": "q95",
      "text": "Informare despre drepturi — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilesc instituțiile sau serviciile care trebuie contactate: poliția/112, serviciul de asistență socială, serviciul specializat pentru victimele violenței în familie, serviciul medical, autoritatea tutelară, asistență juridică, consiliere psihologică. Victima este informată despre măsurile de protecție disponibile, inclusiv ordin de restricție de urgență, ordonanță de protecție, plasament de urgență, asistență medicală, examinare medico-legală, consiliere și alte servicii relevante. Se stabilește ce măsură poate fi solicitată imediat."
     },
     {
      "id": "q96",
      "text": "Data revizuirii evaluării — decizie / acțiune, responsabil, termen",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "Se stabilește data și modalitatea sigură de contact pentru revizuirea planului de siguranță și a nivelului de risc. Revizuirea se face mai devreme dacă are loc un incident nou, dacă agresorul află despre măsuri sau dacă situația se agravează."
     },
     {
      "id": "q97",
      "text": "Observații ale managerului de caz",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q98",
      "text": "Planul a fost discutat cu victima",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q98_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q98_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q99",
      "text": "Motivul",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q98",
      "dependsValue": "Nu",
      "conditional": true,
      "tooltip": ""
     },
     {
      "id": "q100",
      "text": "Victima poate păstra în siguranță o copie a planului",
      "type": "Da/Nu",
      "required": false,
      "options": [
       {
        "id": "q100_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q100_o2",
        "text": "Nu",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s12",
    "title": "IX. Statutul cazului",
    "questions": [
     {
      "id": "q101",
      "text": "Caz de violență în familie",
      "type": "Alegere unica",
      "required": true,
      "options": [
       {
        "id": "q101_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q101_o2",
        "text": "Necesită verificare suplimentară",
        "score": 0
       },
       {
        "id": "q101_o3",
        "text": "Infirmat",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s13",
    "title": "X. Riscul evaluat",
    "questions": [
     {
      "id": "q102",
      "text": "Riscul evaluat",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q102_o1",
        "text": "Risc înalt",
        "score": 0
       },
       {
        "id": "q102_o2",
        "text": "Risc mediu",
        "score": 0
       },
       {
        "id": "q102_o3",
        "text": "Risc scăzut",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ],
  "statusQuestion": "q101"
 },
 {
  "id": "mon-risc-vi",
  "anexa": null,
  "name": "Evaluarea riscului: Victima infracțiunii",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "PiaExecution",
   "rule": {
    "type": "risk",
    "any": [
     "Victima infracțiunilor"
    ]
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s3",
    "title": "Riscul evaluat",
    "questions": [
     {
      "id": "q60",
      "text": "Care este nivelul riscului evaluat?",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q60_o1",
        "text": "Risc înalt",
        "score": 0
       },
       {
        "id": "q60_o2",
        "text": "Risc mediu",
        "score": 0
       },
       {
        "id": "q60_o3",
        "text": "Risc scăzut",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   }
  ]
 }
];
