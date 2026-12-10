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
    "title": "Situații de dificultate privind capacitatea de auto-deservire",
    "questions": [
     {
      "id": "q1",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s2",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q3",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s3",
    "title": "Situații de dificultate privind dezvoltarea și funcționalitatea copilului",
    "questions": [
     {
      "id": "q5",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s4",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q7",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s5",
    "title": "Situații de dificultate privind sănătatea mintală și comportamentul copilului",
    "questions": [
     {
      "id": "q9",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s6",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q11",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s7",
    "title": "Situații de dificultate privind dependențele nocive",
    "questions": [
     {
      "id": "q13",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s8",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q15",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s9",
    "title": "Situații de dificultate referitoare la situația și incluziunea educațională a copilului cu necesități speciale",
    "questions": [
     {
      "id": "q17",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s10",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q19",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s11",
    "title": "Situații de dificultate referitoare la adaptabilitatea locuinței la necesitățile copilului",
    "questions": [
     {
      "id": "q21",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q21_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s12",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q23",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s13",
    "title": "Recomandări de măsuri de intervenție propuse pentru PIA",
    "questions": [
     {
      "id": "q25",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "Test 1",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Test 2",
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
    "id": "s14",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q26",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q27",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q27_o1",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q27_o2",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q27_o3",
        "text": "Copil în dificultate",
        "score": 0,
        "risc": null
       },
       {
        "id": "q27_o4",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q27_o5",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q27_o6",
        "text": "Refugiați",
        "score": 0,
        "risc": "Refugiat"
       }
      ],
      "conditional": true,
      "dependsOn": "q26",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s15",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q28",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Copil cu dizabilitate” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q28_o2",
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
      "id": "q29",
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
      "id": "q30",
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
    "title": "Situații de dificultate aferente siguranței copilului",
    "questions": [
     {
      "id": "q1",
      "text": "Numărul total de copii (0 - 17 ani) în familia beneficiarului",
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
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s2",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q4",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s3",
    "title": "Situații de dificultate aferente sănătății copilului",
    "questions": [
     {
      "id": "q6",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s4",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q8",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s5",
    "title": "Situații de dificultate aferente realizărilor copilului",
    "questions": [
     {
      "id": "q10",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s6",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q12",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s7",
    "title": "Situații de dificultate în asigurarea îngrijirii și a sprijinului afectiv necesar copilului",
    "questions": [
     {
      "id": "q14",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s8",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q16",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s9",
    "title": "Situații de dificultate privind participarea copilului și exprimarea opiniei sale (Activismul)",
    "questions": [
     {
      "id": "q18",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s10",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q20",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q21_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s11",
    "title": "Situații de dificultate privind tratament demn și nediscriminatoriu a copilului (Respectul)",
    "questions": [
     {
      "id": "q22",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s12",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q24",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s13",
    "title": "Situații de dificultate privind autonomia și comportamentul corect al copilului (Responsabilitatea)",
    "questions": [
     {
      "id": "q26",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q27_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s14",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q28",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q29_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s15",
    "title": "Situații de dificultate privind asigurarea acceptării și integrării copilului (Incluziunea)",
    "questions": [
     {
      "id": "q30",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q30_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q31_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s16",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q32",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q33_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s17",
    "title": "Recomandări de măsuri de intervenție propuse pentru PIA",
    "questions": [
     {
      "id": "q34",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "Test 1",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Test 2",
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
    "id": "s18",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q35",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q36",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q36_o1",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q36_o2",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q36_o3",
        "text": "Copii în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q36_o4",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q36_o5",
        "text": "Copil în situație defavorizată",
        "score": 0,
        "risc": "Copil în situație defavorizată"
       },
       {
        "id": "q36_o6",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q36_o7",
        "text": "Refugiat",
        "score": 0,
        "risc": "Refugiat"
       }
      ],
      "conditional": true,
      "dependsOn": "q35",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s19",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q37",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Copil în situație de dificultate” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q37_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q37_o2",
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
      "id": "q38",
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
      "id": "q39",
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
    "title": "Situații de dificultate privind capacitatea de auto-deservire",
    "questions": [
     {
      "id": "q1",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s2",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q3",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s3",
    "title": "Situații de dificultate privind limitările vizibile de funcționalitate",
    "questions": [
     {
      "id": "q5",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s4",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q7",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s5",
    "title": "Situații de dificultate privind sănătatea mintală",
    "questions": [
     {
      "id": "q9",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s6",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q11",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s7",
    "title": "Situații de dificultate privind dependențele nocive",
    "questions": [
     {
      "id": "q13",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s8",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q15",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s9",
    "title": "Situații de dificultate referitoare la starea emoțională persoanei",
    "questions": [
     {
      "id": "q17",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s10",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q19",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s11",
    "title": "Situații de dificultate referitoare la veniturile și rețeaua de suport",
    "questions": [
     {
      "id": "q21",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q21_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s12",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q23",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s13",
    "title": "Situații de dificultate referitoare la adaptabilitatea locuinței la necesitățile persoanei",
    "questions": [
     {
      "id": "q25",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s14",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q27",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q27_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s15",
    "title": "Situații de dificultate referitoare la deplasarea și accesul în instituții",
    "questions": [
     {
      "id": "q29",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q29_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q30_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s16",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q31",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q31_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s17",
    "title": "Situații de dificultate referitoare la drepturile și securitatea persoanei",
    "questions": [
     {
      "id": "q33",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q33_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s18",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q35",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q35_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q35_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q36_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s19",
    "title": "Recomandări de măsuri de intervenție propuse pentru PIA",
    "questions": [
     {
      "id": "q37",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q37_o1",
        "text": "Test 1",
        "score": 0
       },
       {
        "id": "q37_o2",
        "text": "Test 2",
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
    "id": "s20",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q38",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q39",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q39_o1",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q39_o2",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q39_o3",
        "text": "Copil în dificultate",
        "score": 0,
        "risc": null
       },
       {
        "id": "q39_o4",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q39_o5",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q39_o6",
        "text": "Refugiați",
        "score": 0,
        "risc": "Refugiat"
       }
      ],
      "conditional": true,
      "dependsOn": "q38",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s21",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q40",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Dizabilitate și/sau etate” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q40_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q40_o2",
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
      "id": "q41",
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
      "id": "q42",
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
    "title": "Situații de dificultate aferente stării de sănătate fizică și emoțională a victimei violenței în familie",
    "questions": [
     {
      "id": "q1",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s2",
    "title": "Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q3",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s3",
    "title": "Situații de dificultate aferente dependenței financiară a victimei violenței în familie față de agresor",
    "questions": [
     {
      "id": "q5",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s4",
    "title": "Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q7",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s5",
    "title": "Situații de dificultate aferente dependenței emoționale și psihologice a victimei violenței în familie față de agresor",
    "questions": [
     {
      "id": "q9",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s6",
    "title": "Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q11",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s7",
    "title": "Situații de dificultate aferente fricii victimei violenței în familie de represalii sau de escaladare a violenței",
    "questions": [
     {
      "id": "q13",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s8",
    "title": "Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q15",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s9",
    "title": "Situații de dificultate referitoare la copii și responsabilitățile parentale ale victimei violenței în familie",
    "questions": [
     {
      "id": "q17",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s10",
    "title": "Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q19",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s11",
    "title": "Situații de dificultate referitoare la presiunile sociale, culturale sau familiale asupra victimei violenței în familie",
    "questions": [
     {
      "id": "q21",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q21_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q22_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q22_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s12",
    "title": "Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q23",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q23_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q24_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s13",
    "title": "Situații de dificultate referitoare la încrederea victimei violenței în familie în autorități și instituții",
    "questions": [
     {
      "id": "q25",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q25_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q25_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q26_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q26_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s14",
    "title": "Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q27",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q27_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q27_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q28_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q28_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s15",
    "title": "Situații de dificultate referitoare la locuință alternativă / adăpostul victimei violenței în familie",
    "questions": [
     {
      "id": "q29",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q29_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q29_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q30_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q30_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s16",
    "title": "Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q31",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q31_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q31_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q32_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q32_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s17",
    "title": "Situații de dificultate referitoare la tolerarea și justificarea violenței în familie de către victima violenței în familie",
    "questions": [
     {
      "id": "q33",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q33_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q33_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q34_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q34_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s18",
    "title": "Necesitățile victimei violenței în familie în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q35",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q35_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q35_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q36_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q36_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s19",
    "title": "Recomandări de măsuri de intervenție propuse pentru PIA",
    "questions": [
     {
      "id": "q37",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q37_o1",
        "text": "Test 1",
        "score": 0
       },
       {
        "id": "q37_o2",
        "text": "Test 2",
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
    "id": "s20",
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q38",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q39",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q39_o1",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q39_o2",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q39_o3",
        "text": "Copil în dificultate",
        "score": 0,
        "risc": null
       },
       {
        "id": "q39_o4",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q39_o5",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q39_o6",
        "text": "Refugiați",
        "score": 0,
        "risc": "Refugiat"
       }
      ],
      "conditional": true,
      "dependsOn": "q38",
      "dependsValue": "Da",
      "tooltip": "",
      "effect": "addRisk"
     }
    ]
   },
   {
    "id": "s21",
    "title": "Concluziile managerului de caz și ale membrilor EMD",
    "questions": [
     {
      "id": "q40",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Violență în familie” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q40_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q40_o2",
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
      "id": "q41",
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
      "id": "q42",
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
    "title": "Situații de dificultate aferente veniturilor",
    "questions": [
     {
      "id": "q1",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q1_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q1_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q2_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s2",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q3",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q3_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q4_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s3",
    "title": "Situații de dificultate aferente statutului ocupațional și posibilitățile de integrare în muncă",
    "questions": [
     {
      "id": "q5",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q5_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q5_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q6_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q6_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s4",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q7",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q7_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q7_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q8_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q8_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s5",
    "title": "Situații de dificultate aferente stării sănătății și dependențele care prezintă dificultăți de integrare",
    "questions": [
     {
      "id": "q9",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q9_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q9_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q10_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q10_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s6",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q11",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q11_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q11_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q12_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q12_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s7",
    "title": "Situații de dificultate aferente locuinței și gospodăriei",
    "questions": [
     {
      "id": "q13",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q13_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q13_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q14_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q14_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s8",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q15",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q15_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q15_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q16_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q16_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s9",
    "title": "Situații de dificultate referitoare la asigurarea alimentației",
    "questions": [
     {
      "id": "q17",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q17_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q17_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q18_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q18_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s10",
    "title": "Necesitățile beneficiarului în raport cu situațiile de dificultate stabilite",
    "questions": [
     {
      "id": "q19",
      "text": "Test 1",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q19_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q19_o2",
        "text": "Nu-i aplicabil",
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
      "text": "Test 2",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q20_o1",
        "text": "S-a stabilit",
        "score": 0
       },
       {
        "id": "q20_o2",
        "text": "Nu-i aplicabil",
        "score": 0
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ],
    "part": "Evaluarea situațiilor de dificultate și a necesităților"
   },
   {
    "id": "s11",
    "title": "Recomandări de măsuri de intervenție propuse pentru PIA",
    "questions": [
     {
      "id": "q21",
      "text": "Se propune",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q21_o1",
        "text": "Test 1",
        "score": 0
       },
       {
        "id": "q21_o2",
        "text": "Test 2",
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
    "title": "Alte riscuri de vulnerabilitate",
    "questions": [
     {
      "id": "q22",
      "text": "Au fost identificate și alte riscuri de vulnerabilități (persoane în situație) de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q23",
      "text": "Bifați vulnerabilitatea corespunzătoare",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q23_o1",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q23_o2",
        "text": "Victimă a infracțiunii",
        "score": 0,
        "risc": "Victima infracțiunilor"
       },
       {
        "id": "q23_o3",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q23_o4",
        "text": "Copil în dificultate",
        "score": 0,
        "risc": null
       },
       {
        "id": "q23_o5",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q23_o6",
        "text": "Dizabilitate și etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q23_o7",
        "text": "Refugiați",
        "score": 0,
        "risc": "Refugiat"
       }
      ],
      "conditional": true,
      "dependsOn": "q22",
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
      "id": "q24",
      "text": "Managementul de caz a fost inițiat pentru vulnerabilitatea ”Venituri mici” care s-a:",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q24_o1",
        "text": "Confirmat",
        "score": 0
       },
       {
        "id": "q24_o2",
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
      "id": "q25",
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
      "id": "q26",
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
