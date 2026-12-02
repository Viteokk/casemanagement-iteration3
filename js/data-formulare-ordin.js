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
        "text": "Situație 1",
        "score": 0
       },
       {
        "id": "q2_o2",
        "text": "Situație 2",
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
        "text": "Situație 1",
        "score": 0
       },
       {
        "id": "q3_o2",
        "text": "Situație 2",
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
        "text": "Situație 1",
        "score": 0
       },
       {
        "id": "q4_o2",
        "text": "Situație 2",
        "score": 0
       }
      ],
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
      "id": "q5",
      "text": "Informarea",
      "type": "Alegere multipla",
      "required": true,
      "options": [
       {
        "id": "q5_o1",
        "text": "Material informativ înmânat persoanei.",
        "score": 0
       },
       {
        "id": "q5_o2",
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
   }
  ]
 },
 {
  "id": "anexa-6",
  "anexa": 6,
  "name": "Evaluare complexă a vulnerabilității dizabilitate și/sau etate",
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
    "id": "s3",
    "title": "Capacitatea de a se alimenta",
    "questions": [
     {
      "id": "q1",
      "text": " persoana se alimentează independent (poate pregăti și consuma hrana în mod independent)?",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q1_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q1_o2",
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
      "id": "q2",
      "text": " persoana se alimentează cu independență parțială (mănâncă singur dar nugătește bucate singur)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": " persoana se alimentează, doar fiind asistat de altă persoană (nu mănâncă independent)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": " persoana necesită alimentație adaptată necesităților funcționale sau medicale (☐piure, ☐lichide?)",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s4",
    "title": "Capacitatea de a asigura igiena personală",
    "questions": [
     {
      "id": "q5",
      "text": " persoana își menține igiena personală independent (se spală, îmbracă în mod independent)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": " persoana își menține igiena personală cu ajutor parțial sau utilizând mijloace tehnice de asistare?",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q7",
      "text": " persoana își menține igiena personală doar fiind asistat de altă persoană?",
      "required": false,
      "type": "Da/Nu",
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
      "text": " persoana necesită încurajare sau ghidare verbală pentru realizarea igienei personale.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": " persoana utilizează toaleta independent?",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q10",
      "text": " persoana utilizează toaleta cu mijloace tehnice de asistare (☐scaun de toaletă, ☐cadru de sprijin)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": " persoana utilizează toaleta doar fiind asistat în totalitate de o altă persoană?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": " persoana utilizează produse/dispozitive pentru managementul incontinenței? (ex. absorbante, scutece pentru adulți, ☐ cateter, ☐ alte______________)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": " persoana necesită asistare completă pentru menținerea igienei după utilizarea toaletei.",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s5",
    "title": "Capacitate de mobilitate",
    "questions": [
     {
      "id": "q14",
      "text": " persoana se deplasează independent (în locuință și în afara ei în mod independent)?",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q15",
      "text": " persoana se deplasează cu ajutorul mijloacelor tehnice de asistare?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": " persoana se deplasează în scaunul cu rotile, doar fiind asistat de altă persoană?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": " persoana este imobilizată la pat?",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s6",
    "title": "Capacitatea de a realiza activități de rutină",
    "questions": [
     {
      "id": "q18",
      "text": " persoana realizează independent toate activitățile de rutină?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": " persoana realizează independent unele activități de rutină ?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": " persoana este inaptă pentru a realiza activități de rutină independent?",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Aspecte privind limitările vizibile de funcționalitate a persoanei:",
    "questions": [
     {
      "id": "q21",
      "text": "Afecțiuni fizice (locomotori.)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Afecțiuni senzoriale (Auzul; Văzul)",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Afecțiuni intelectuale și psihosociale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Probleme de sănătate mintală",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Necesită suport pentru obținerea și/sau stabilirea gradului de dizabilitate",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Aspecte privind sănătatea mintală care pot amplifica vulnerabilitatea persoanei, inclusiv:",
    "questions": [
     {
      "id": "q26",
      "text": " persoana a avut tentative de suicid sau manifestă comportament de autovătămare?",
      "required": false,
      "type": "Da/Nu",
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
      "text": " persoana manifestă comportament agresiv fizic sau verbal față de alte persoane?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": " persoana prezintă episoade de comportament necontrolat, crize de furie, râs, plâns neadecvat, distrugerea obiectelor?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": " persoana manifestă comportamente sociale inadecvate (dezbracatul în public, expunere inadecvată)?",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Aspecte privind dependențele care pot amplifică vulnerabilitatea persoanei, inclusiv:",
    "questions": [
     {
      "id": "q30",
      "text": " persoana prezintă semne că face abuz de alcool?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": " persoana prezintă semne că face abuz de substanțe interzise?",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Aspecte privind starea emoțională a persoanei, inclusiv:",
    "questions": [
     {
      "id": "q32",
      "text": " Prezența stărilor de stres, anxietate sau îngrijorare excesivă.",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": " Prezența simptomelor depresive care afectează funcționarea cotidiană.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": " Persoana prezintă motivație și inițiativă în desfășurarea activităților zilnice. ?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": " Persoana este capabilă să își exprime și să comunice emoțiile și trăirile personale ?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Persoana are capacitatea de a se adapta la schimbări și de a gestiona situații dificile sau stresante ?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s11",
    "title": "Aspecte privind veniturile și rețeaua de suport a persoanei:",
    "questions": [
     {
      "id": "q37",
      "text": "persoana are venituri personale?: (☐ salariu, ☐ pensie de dizabilitate, ☐ alocație socială, ☐ alocație de îngrijire, însoțire și supraveghere, ☐ compensarea serviciilor de transport, ☐ fără venit)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "persoana beneficiază de suportul material și/sau financiar al rețelei de suport?: (☐familia apropiată, ☐nepot/nepoată, ☐ familia extinsă, ☐prieteni, ☐vecini, ☐alta situație ______)",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s12",
    "title": "Aspecte privind adaptabilitatea locuinței la necesitățile persoanei:",
    "questions": [
     {
      "id": "q39",
      "text": " persoana are acces la locuință? ☐ proprie ☐ închiriată ☐ socială ☐ la rude sau terți ☐ fără locuință",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": " starea locuinței este satisfăcătoare pentru locuit?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": " locuința este conectată la utilități? (☐apă și canalizare, ☐energie electrică, ☐gaze, ☐încălzire centralizată, ☐încălzire pe gaz, ☐încălzire pe lemne)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": " persoana are posibilitate să se deplaseze prin locuință în mod independent ?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": " Toaleta / baia este accesibilă și utilizabilă în mod independent de către persoană?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": " Bucătăria este accesibilă și poate fi folosită în mod independent de către persoană?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": " Spațiul de odihnă este accesibilă și poate fi folosit în mod independent de către persoană?",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s13",
    "title": "Aspecte privind suportul familial care pot amplifică vulnerabilitatea persoanei, inclusiv:",
    "questions": [
     {
      "id": "q46",
      "text": " persoana locuiește împreună cu membrii familiei? (☐părinți, ☐partener, ☐copii, ☐nepoți, ☐alte)",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": " persoana locuiește singur?",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s14",
    "title": "Aspecte legate de comunicare",
    "questions": [
     {
      "id": "q48",
      "text": " persoană cu dificultăți de comunicare duce lipsă de interpret (limbaj mimico-gestual / altă formă)",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": " acces limitat la informații în format accesibil (Braille, ușor de citit, audio etc.)",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s15",
    "title": "Aspecte privind deplasarea și accesul în instituții (dacă e cazul)",
    "questions": [
     {
      "id": "q50",
      "text": " persoana are acces limitat la servicii medicale din cauza infrastructurii insuficient adaptate?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": " persoana are acces limitat la servicii educaționale din cauza infrastructurii insuficient adaptate?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": " persoana are acces limitat la servicii ocupaționale din cauza infrastructurii insuficient adaptate?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": " persoana întâmpină dificultăți de mobilitate și acces fizic la instituțiile publice și private de profil?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": " persoana are acces limitat la transportul public persoanelor cu dizabilități?",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s16",
    "title": "Aspecte privind drepturile și securitatea",
    "questions": [
     {
      "id": "q55",
      "text": "persoana deține acte de identitate valabile?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q56",
      "text": "persoana cunoaște drepturile și serviciile de care poate beneficia?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "există riscuri că persoana este neglijată, abuzată, exploatată sau discriminată?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "persoana necesită suport în procesul de luare a deciziilor?",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s17",
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea persoanei evaluate — Necesități",
    "questions": [
     {
      "id": "q59",
      "text": "Necesitatea dotării cu dispozitive asistive și tehnologii de suport adaptate necesităților funcționale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "Necesitatea pregătirii beneficiarului pentru protezare",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Necesitatea accesului la servicii de recuperare, reabilitare și terapii specializate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q62",
      "text": "Necesitatea recuperării / adaptării persoanelor recent protezate ( adaptarea la protez)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "Necesitatea adaptării locuinței pentru siguranță și autonomie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "Necesitatea îmbunătățirii condițiilor de trai și asigurarea accesului la utilități de bază",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q65",
      "text": "Necesitatea sprijinului pentru activitățile de rutină",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q66",
      "text": "Necesitatea îngrijirii și supravegherii permanentă pentru asigurarea calității vieții",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q67",
      "text": "Necesitatea informării și facilitării pentru accesarea prestațiilor și serviciilor sociale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q68",
      "text": "Necesitatea reabilitării profesionale prin facilitarea accesului la formare și integrare pe piața muncii",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Necesitatea restabilirii echilibrului emoțional și gestionarea stărilor afective",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q70",
      "text": "Necesitatea consolidării motivației pentru dezvoltarea autonomiei și integrarea socială",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q71",
      "text": "Necesitatea suportului psihologic pentru depășirea stărilor de stres, anxietate și depresie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q72",
      "text": "Necesitatea facilitării accesului la servicii de sănătate mintală și suport psiho-social",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q73",
      "text": "Necesitatea facilitării accesului serviciilor medicale, investigații și consultații de specialitate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q74",
      "text": "Necesitatea facilitării accesului în sistemul educațional (grădiniță, școală etc.)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q75",
      "text": "Necesitatea facilitării accesului la activități sociale, comunitare, educaționale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q76",
      "text": "Necesitatea stabilirii sau reevaluarea gradului de dizabilitate și perfectarea actelor",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q77",
      "text": "Necesitatea facilitării accesului la rețeaua socială și restabilirii relațiilor familiale și comunitare.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q78",
      "text": "Necesitatea instruirii pentru familie/îngrijitor în îngrijirea persoanei cu dizabilitate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q79",
      "text": "Necesitatea protecției împotriva neglijării, abuzului, exploatării și discriminării",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q80",
      "text": "Necesitatea asistenței juridice și inițierii/revizuirii măsurilor de ocrotire, după caz",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Recomandări de măsuri de asistență propuse",
    "questions": [
     {
      "id": "q81",
      "text": "Consilierea informațională a persoanei și membrilor familiei",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q82",
      "text": "Consilierea emoțională a persoanei și membrilor familiei",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q83",
      "text": "Consiliere pentru dezvoltarea autonomiei și integrare socială",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q84",
      "text": "Consiliere psihologică a persoanei",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q85",
      "text": "Facilitarea accesului persoanei pentru obținerea certificatului de dizabilitate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q86",
      "text": "Referirea către sistemul medical și de recuperare",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q86_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q86_o2",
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
      "id": "q87",
      "text": "Referirea către sistemul educațional",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q87_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q87_o2",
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
      "id": "q88",
      "text": "Referirea persoanei către ANOFM (reabilitarea profesională, ocupațional)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q88_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q88_o2",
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
      "id": "q89",
      "text": "Referirea pentru angajarea rudei persoanei în funcție de ”Asistent personal”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q89_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q89_o2",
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
      "id": "q90",
      "text": "Referirea la serviciul social ”Protezare și ortopedie”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q90_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q90_o2",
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
      "id": "q91",
      "text": "Referirea la serviciul social ”Echipa mobilă”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q91_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q91_o2",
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
      "id": "q92",
      "text": "Referirea la serviciul social ”Asistență personală”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q92_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q92_o2",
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
      "id": "q93",
      "text": "Referirea la serviciul social ”Locuință protejată”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q93_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q93_o2",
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
      "id": "q94",
      "text": "Referirea la serviciul social ”Plasament familial pentru adulți”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q94_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q94_o2",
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
      "id": "q95",
      "text": "Referirea la serviciul social ”Respiro”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q95_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q95_o2",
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
      "id": "q96",
      "text": "Referirea la serviciul social ”Centru de zi pentru persoane cu dizabilități”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q96_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q96_o2",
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
      "id": "q97",
      "text": "Referirea la serviciul social ”Centru de zi pentru persoane vârstnice”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q97_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q97_o2",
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
      "id": "q98",
      "text": "Referirea la serviciul social ”Casă comunitară”",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Referirea la serviciul social ”Serviciul de îngrijire socială la domiciliu”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q99_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q99_o2",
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
      "id": "q100",
      "text": "Servicii de interpretare în limbajul mimico-gestual (LSM)",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q101",
      "text": "Facilitarea accesului la prestații sociale conform gradului de dizabilitate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q101_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q101_o2",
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
      "id": "q102",
      "text": "Facilitarea instituirii măsurilor de ocrotire judiciară și contractuale",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q102_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q102_o2",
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
      "id": "q103",
      "text": "Facilitarea pentru accesul la servicii juridice / asistență juridică garantată de stat",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q103_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q103_o2",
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
      "id": "q104",
      "text": "Referirea la serviciul social ”Centrul de plasament pentru persoane vârstnice și persoane cu dizabilități”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q104_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q104_o2",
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
      "id": "q105",
      "text": "Referirea la serviciul social ” Spălătorie socială",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q105_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q105_o2",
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
      "id": "q106",
      "text": "Referirea la serviciul social de sprijin alimentar",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q106_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q106_o2",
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
    "id": "s19",
    "title": "Modalitatea de acordare a serviciilor sociale",
    "questions": [
     {
      "id": "q107",
      "text": "Modalitatea de acordare",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q107_o1",
        "text": "gratuit",
        "score": 0
       },
       {
        "id": "q107_o2",
        "text": "cu plată parțială",
        "score": 0
       },
       {
        "id": "q107_o3",
        "text": "cu plată integrală",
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
    "title": "Alte riscuri de vulnerabilitate identificate",
    "questions": [
     {
      "id": "q108",
      "text": "Au fost identificate și alte riscuri de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": true,
      "options": [
       {
        "id": "q108_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q108_o2",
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
      "id": "q109",
      "text": "Vulnerabilitatea identificată",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q109_o1",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q109_o2",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q109_o3",
        "text": "Copil în dificultate",
        "score": 0,
        "risc": null
       },
       {
        "id": "q109_o4",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q109_o5",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q109_o6",
        "text": "Refugiați",
        "score": 0,
        "risc": "Refugiat"
       }
      ],
      "dependsOn": "q108",
      "dependsValue": "Da",
      "effect": "addRisk",
      "conditional": true,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "anexa-7",
  "anexa": 7,
  "name": "Evaluare complexă a copilului cu dizabilitate",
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
    "id": "s3",
    "title": "Capacitatea de a se alimenta",
    "questions": [
     {
      "id": "q1",
      "text": " Copilul se alimentează independent, corespunzător vârstei.?",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q1_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q1_o2",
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
      "id": "q2",
      "text": " Copilul se alimentează cu suport parțial din partea adultului (pregătirea hranei, supraveghere).?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": " Copilul necesită asistare completă pentru alimentare.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": " Copilul necesită alimentație adaptată necesităților funcționale/medicale: (☐piure, ☐lichide dense?",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s4",
    "title": "Capacitatea de a asigura igiena personală",
    "questions": [
     {
      "id": "q5",
      "text": "Copilul realizează activități de igienă personală independent, corespunzător vârstei.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Copilul necesită ghidare verbală, supraveghere sau încurajare pentru realizarea igienei personale.",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q7",
      "text": "Copilul necesită ajutor parțial pentru igienă personală.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Copilul necesită asistare completă pentru igienă personală.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Copilul utilizează toaleta independent, corespunzător vârstei.",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q10",
      "text": "Copilul utilizează toaleta cu suport sau mijloace tehnice de asistare:",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Copilul necesită asistare completă pentru utilizarea toaletei.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": " Copilul utilizează produse/dispozitive pentru managementul incontinenței? (ex. absorbante, scutece pentru adulți, ☐ cateter, ☐ alte______________)",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Mobilitate și autonomie funcțională",
    "questions": [
     {
      "id": "q13",
      "text": "Copilul se deplasează independent, corespunzător vârstei.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Copilul se deplasează cu ajutorul dispozitivelor asistive/tehnologiilor de suport.",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q15",
      "text": "Copilul necesită sprijinul unei persoane pentru deplasare.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Copilul utilizează scaun rulant sau alte mijloace de mobilitate.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Copilul este imobilizat și necesită îngrijire și supraveghere permanentă.",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s6",
    "title": "Activități zilnice și participare",
    "questions": [
     {
      "id": "q18",
      "text": "Copilul realizează activități zilnice corespunzător vârstei.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Copilul realizează unele activități cu sprijinul adultului.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Copilul necesită suport permanent pentru activitățile zilnice.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Copilul necesită supraveghere pentru siguranță și prevenirea riscurilor.",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Aspecte privind dezvoltarea și funcționalitatea copilului",
    "questions": [
     {
      "id": "q22",
      "text": "Dificultăți fizice/locomotorii care afectează funcționarea zilnică.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Afecțiuni senzoriale (☐Auzul; ☐Văzul; ☐ vorbire)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Dificultăți cognitive, intelectuale sau de dezvoltare.",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Dificultăți de comunicare și exprimare.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Dificultăți de relaționare și adaptare socială.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Probleme de sănătate mintală sau tulburări de comportament care afectează funcționarea zilnică.",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Aspecte privind sănătatea mintală și comportamentul copilului care pot amplifica vulnerabilitatea",
    "questions": [
     {
      "id": "q28",
      "text": "Copilul manifestă comportamente de autovătămare (de exemplu: se lovește, se mușcă, se zgârie, își provoacă leziuni) sau alte comportamente care îi pot pune în pericol siguranța?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Copilul manifestă comportamente agresive fizice sau verbale față de alte persoane (lovește, împinge, mușcă, țipă, jignește etc.)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Copilul prezintă episoade de comportament dificil de gestionat (crize de furie, reacții emoționale intense, plâns/râs neadecvat situației, distrugerea obiectelor sau alte manifestări necontrolate)?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Copilul manifestă comportamente sociale neadaptate situației (nerespectarea limitelor sociale, dezbrăcare în public, expunere neadecvată, comportamente nepotrivite în relația cu alte persoane)?",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Aspecte privind dependențele care pot amplifică vulnerabilitatea copilului",
    "questions": [
     {
      "id": "q32",
      "text": "Copilul prezintă semne de consum a alcoolului (în funcție de vârstă și situație)?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Copilul prezintă semne de consum sau utilizare a substanțelor interzise/substanțelor psihoactive?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Există riscul ca copilul să aibă acces la alcool sau substanțe interzise în mediul de viață?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Copilul este expus consumului problematic de alcool sau substanțe de către membrii familiei/persoanele de îngrijire, situație care poate afecta siguranța, îngrijirea și dezvoltarea acestuia?",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s10",
    "title": "Aspecte privind sănătatea emoțională și comportamentală",
    "questions": [
     {
      "id": "q36",
      "text": "Copilul prezintă stări de anxietate, frică, stres sau dificultăți emoționale.",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Copilul prezintă comportamente agresive sau autoagresive.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Copilul prezintă episoade de comportament necontrolat/crize emoționale.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Copilul prezintă dificultăți de adaptare la schimbări sau situații noi.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Copilul necesită suport psihologic/psiho-social.",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s11",
    "title": "Situația educațională a copilului",
    "questions": [
     {
      "id": "q41",
      "text": "Copilul este înscris și frecventează: instituție de educație timpurie (creșă/grădiniță)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Copilul este încadrat în învățământ: ☐ învățământ primar ☐ învățământ gimnazial☐ învățământ liceal☐ altă formă educațională ___________",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Copilul nu frecventează instituția educațională din cauza dizabilității ☐ locomotorii, senzoriale (☐Auz; ☐Văz), ☐ intelectuale sau psiho-sociale sau altor bariere.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Incluziune educațională",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "Copilul beneficiază de educație incluzivă.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Copilul beneficiază de Plan Educațional Individualizat (PEI).",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "Copilul beneficiază de suport educațional: ☐ cadru didactic de sprijin☐ psiholog☐ logoped☐ alte servicii ___________",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Copilul necesită adaptarea procesului educațional la necesitățile sale.",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Copilul întâmpină dificultăți de participare la activități educaționale.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Copilul prezintă risc de excluziune sau abandon educațional.",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Accesibilitatea și participarea copilului la instituția educațională",
    "questions": [
     {
      "id": "q51",
      "text": "Copilul poate accesa și frecventa instituția educațională fără bariere semnificative.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Copilul întâmpină dificultăți de acces fizic în instituția educațională (lipsa rampelor, acces dificil în săli, grup sanitar neadaptat, alte bariere).",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "Copilul întâmpină dificultăți de deplasare către instituția educațională din cauza lipsei transportului adaptat sau a distanței.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "Copilul necesită sprijin pentru transportul și însoțirea către/de la instituția educațională.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Copilul întâmpină bariere de comunicare sau acces la informație în procesul educațional.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q56",
      "text": "Copilul necesită materiale educaționale adaptate (format accesibil, suport vizual, metode alternative de comunicare etc.).",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Aspecte privind familia și rețeaua de suport",
    "questions": [
     {
      "id": "q57",
      "text": "Părinții/reprezentantul legal asigură îngrijirea și suportul necesar copilului.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Familia necesită suport și instruire privind îngrijirea copilului cu dizabilitate.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q59",
      "text": "Familia nu dispune de rețea de suport familial sau comunitar adecvată.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "Îngrijitorul principal este absent temporar, bolnav sau nu poate asigura îngrijirea copilului.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Copilul este expus riscului de neglijare, abuz, exploatare sau discriminare.",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Condiții locative și accesibilitatea spațiului",
    "questions": [
     {
      "id": "q62",
      "text": "Tipul locuinței: ☐ proprie ☐ închiriată ☐ socială ☐ la rude sau terți ☐ fără locuință",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "Starea locuinței: ☐ bună ☐ satisfăcătoare ☐ precară ☐ avariată ☐ improprie pentru locuit",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "Acces la utilități de bază: ☐ apă potabilă ☐ energie electrică ☐ încălzire ☐ canalizare",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q65",
      "text": "locuința permite deplasarea copilului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q66",
      "text": "Grad de dotare: ☐ adecvată (mobilier și electrocasnice de bază) ☐ parțială ☐ insuficientă",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q67",
      "text": "Necesită adaptări pentru siguranță și autonomie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q68",
      "text": "Acces limitat la spațiile necesare copilului",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s15",
    "title": "Aspecte legate de comunicare",
    "questions": [
     {
      "id": "q69",
      "text": "Lipsa interpretului (limbaj mimico-gestual / altă formă de comunicare)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q70",
      "text": "Acces limitat la informații în format accesibil (Braille, ușor de citit, audio etc.)",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s16",
    "title": "Acces la servicii și drepturi",
    "questions": [
     {
      "id": "q71",
      "text": "Copilul are acces limitat la servicii medicale, sociale, educaționale sau de recuperare.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q72",
      "text": "Există bariere fizice, financiare sau informaționale în accesarea serviciilor.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q73",
      "text": "Familia necesită suport pentru accesarea prestațiilor și serviciilor disponibile.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q74",
      "text": "Copilul necesită măsuri de protecție pentru prevenirea discriminării și garantarea drepturilor.",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s17",
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea persoanei evaluate — Necesități",
    "questions": [
     {
      "id": "q75",
      "text": "Necesitatea dotării cu dispozitive asistive și tehnologii de suport adaptate necesităților funcționale ale copilului.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q76",
      "text": "Necesitatea accesării serviciilor de recuperare, reabilitare și terapii specializate (kinetoterapie, logopedie, terapie ocupațională, alte terapii).",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q77",
      "text": "Necesitatea pregătirii copilului pentru protezare și/sau adaptarea copilului la utilizarea protezei (după caz).",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q78",
      "text": "Necesitatea adaptării locuinței și a mediului de viață pentru siguranța, accesibilitatea și dezvoltarea autonomiei copilului.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q79",
      "text": "Necesitatea îmbunătățirii condițiilor de trai și asigurării accesului la utilități de bază (apă, energie electrică, încălzire, canalizare).",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q80",
      "text": "Necesitatea sprijinului pentru realizarea activităților zilnice și dezvoltarea abilităților de autonomie personală (alimentare, igienă, îmbrăcare, utilizarea toaletei etc.).",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q81",
      "text": "Necesitatea îngrijirii și supravegherii permanente sau periodice pentru asigurarea siguranței și calității vieții copilului.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q82",
      "text": "Necesitatea accesării serviciilor medicale, investigațiilor și consultațiilor de specialitate.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q83",
      "text": "Necesitatea accesului la servicii de sănătate mintală, suport psihologic și psiho-social pentru copil și familie (după caz).",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q84",
      "text": "Necesitatea sprijinului pentru dezvoltarea comunicării, relaționării și adaptării sociale a copilului.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q85",
      "text": "Necesitatea accesului și participării copilului în sistemul educațional (grădiniță, școală, alte forme de educație).",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q86",
      "text": "Necesitatea asigurării incluziunii educaționale prin adaptarea procesului educațional, elaborarea și implementarea Planului Educațional Individualizat (PEI), după caz.",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q86_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q86_o2",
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
      "id": "q87",
      "text": "Necesitatea accesului la servicii de suport educațional (cadru didactic de sprijin, psiholog, logoped, alte servicii specializate).",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q87_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q87_o2",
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
      "id": "q88",
      "text": "Necesitatea facilitării participării copilului la activități sociale, comunitare, recreative și educaționale.",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q88_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q88_o2",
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
      "id": "q89",
      "text": "Necesitatea prevenirii izolării sociale și menținerii relațiilor familiale și comunitare ale copilului.",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q89_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q89_o2",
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
      "id": "q90",
      "text": "Necesitatea informării și facilitării accesării prestațiilor sociale și serviciilor destinate copilului cu dizabilitate.",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q90_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q90_o2",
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
      "id": "q91",
      "text": "Necesitatea stabilirii, menținerii sau reevaluării gradului de dizabilitate și perfectării actelor necesare.",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q91_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q91_o2",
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
      "id": "q92",
      "text": "Necesitatea sprijinului și instruirii familiei/îngrijitorului privind îngrijirea, dezvoltarea și susținerea copilului cu dizabilitate.",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q92_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q92_o2",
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
      "id": "q93",
      "text": "Necesitatea sprijinului pentru accesarea serviciilor sociale specializate (asistență personală, echipă mobilă, centre de zi, alte servicii).",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q93_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q93_o2",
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
      "id": "q94",
      "text": "Necesitatea protecției copilului împotriva neglijării, abuzului, exploatării, discriminării sau altor forme de violență.",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q94_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q94_o2",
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
      "id": "q95",
      "text": "Necesitatea monitorizării periodice și reevaluării necesităților copilului și familiei.",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q95_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q95_o2",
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
      "id": "q96",
      "text": "Necesitatea sprijinului financiar/material al familiei pentru asigurarea necesităților copilului cu dizabilitate (după caz).",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q96_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q96_o2",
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
    "id": "s18",
    "title": "Recomandări de măsuri de asistență propuse",
    "questions": [
     {
      "id": "q97",
      "text": "Consilierea informațională (după vârstă și capacitate) și membrilor familiei/reprezentantului legal",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q97_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q97_o2",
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
      "id": "q98",
      "text": "Consilierea emoțională și suport psiho-social pentru copil și familie",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Consiliere pentru dezvoltarea autonomiei personale, abilităților de viață și integrarea socială a copilului",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q99_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q99_o2",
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
      "id": "q100",
      "text": "Consiliere psihologică pentru copil și/sau familie",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q101",
      "text": "Facilitarea accesului pentru stabilirea, menținerea sau reevaluarea gradului de dizabilitate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q101_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q101_o2",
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
      "id": "q102",
      "text": "Servicii medicale, de recuperare și reabilitare (consultații, terapii specializate, recuperare)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q102_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q102_o2",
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
      "id": "q103",
      "text": "Servicii de sănătate mintală și suport psihologic/psiho-social, după caz",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q103_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q103_o2",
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
      "id": "q104",
      "text": "Servicii educaționale și de incluziune educațională",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q104_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q104_o2",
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
      "id": "q105",
      "text": "Facilitarea accesului la instituția educațională și asigurarea participării copilului la educație",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q105_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q105_o2",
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
      "id": "q106",
      "text": "Facilitarea elaborării și implementării Planului Educațional Individualizat (PEI), după caz",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q106_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q106_o2",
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
      "id": "q107",
      "text": "Referirea către servicii de suport educațional (cadru didactic de sprijin, logoped, psiholog, psihopedagog etc.)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q107_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q107_o2",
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
      "id": "q108",
      "text": "Referirea la serviciul social ”Protezare și ortopedie”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q108_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q108_o2",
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
      "id": "q109",
      "text": "Referirea la serviciul social ”Echipa mobilă”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q109_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q109_o2",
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
      "id": "q110",
      "text": "Referirea la serviciul social ”Asistență personală”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q110_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q110_o2",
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
      "id": "q111",
      "text": "Referirea la serviciul social ”Locuință protejată”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q111_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q111_o2",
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
      "id": "q112",
      "text": "Referirea la serviciul social ”Respiro”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q112_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q112_o2",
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
      "id": "q113",
      "text": "Referirea la serviciul social ”Centru de zi pentru copii cu dizabilități”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q113_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q113_o2",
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
      "id": "q114",
      "text": "Referirea la serviciul social ”Casă comunitară”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q114_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q114_o2",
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
      "id": "q115",
      "text": "Referirea la serviciul social ”Serviciul de îngrijire socială la domiciliu”",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q115_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q115_o2",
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
      "id": "q116",
      "text": "Servicii de interpretare în limbajul mimico-gestual (LSM)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q116_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q116_o2",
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
      "id": "q117",
      "text": "Facilitarea accesului la prestații sociale și măsuri de suport destinate copilului cu dizabilitate și familiei",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q117_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q117_o2",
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
      "id": "q118",
      "text": "Sprijin pentru părinți/reprezentant legal privind îngrijirea, dezvoltarea și incluziunea copilului",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q118_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q118_o2",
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
      "id": "q119",
      "text": "Facilitarea instituirii măsurilor de ocrotire judiciară și contractuale",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q119_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q119_o2",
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
      "id": "q120",
      "text": "Referire către autoritatea publică locală pentru soluționarea necesităților identificate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q120_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q120_o2",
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
      "id": "q121",
      "text": "Facilitarea pentru accesul la servicii juridice / asistență juridică garantată de stat (după caz)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q121_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q121_o2",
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
      "id": "q122",
      "text": "Referirea la serviciul social ”Spălătorie socială,,",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q122_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q122_o2",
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
      "id": "q123",
      "text": "Referirea la serviciul social de sprijin alimentar",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q123_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q123_o2",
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
    "id": "s19",
    "title": "Modalitatea de acordare a serviciilor sociale",
    "questions": [
     {
      "id": "q124",
      "text": "Modalitatea de acordare",
      "type": "Alegere unica",
      "required": false,
      "options": [
       {
        "id": "q124_o1",
        "text": "gratuit",
        "score": 0
       },
       {
        "id": "q124_o2",
        "text": "cu plată parțială",
        "score": 0
       },
       {
        "id": "q124_o3",
        "text": "cu plată integrală",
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
    "title": "Alte riscuri de vulnerabilitate identificate",
    "questions": [
     {
      "id": "q125",
      "text": "Au fost identificate și alte riscuri de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": true,
      "options": [
       {
        "id": "q125_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q125_o2",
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
      "id": "q126",
      "text": "Vulnerabilitatea identificată",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q126_o1",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q126_o2",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q126_o3",
        "text": "Copil în dificultate",
        "score": 0,
        "risc": null
       },
       {
        "id": "q126_o4",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q126_o5",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q126_o6",
        "text": "Refugiați",
        "score": 0,
        "risc": "Refugiat"
       }
      ],
      "dependsOn": "q125",
      "dependsValue": "Da",
      "effect": "addRisk",
      "conditional": true,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "anexa-8",
  "anexa": 8,
  "name": "Evaluare complexă a vulnerabilității Copil în situație de dificultate",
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
    "id": "s2",
    "title": "1. Siguranță → protejează copilul de pericole, abuz și neglijare — Situație identificată",
    "questions": [
     {
      "id": "q1",
      "text": "Familia copilului are deschis caz activ de ”violență în familie” sau au fost primite sesizări de violență în familie, însă victima refuză conlucrarea cu asistentul social?",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q1_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q1_o2",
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
      "id": "q2",
      "text": "Sursele cu risc înalt de accident sunt ținute sub control de către îngrijitorii copilului (sobă, plită, rețea electrică, fântână, veceu, medicamente, chimicale, animale, instrumente, etc.)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Copilul este supus discriminării de către copii / adulți la școală / grădiniță / în comunitate?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Copilul este în grija și supravegherea a unui părinte / îngrijitor?",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s3",
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea copilului — Necesități",
    "questions": [
     {
      "id": "q5",
      "text": "Prevenirea expunerii la violență în familie a copilului și a traumelor indirecte",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Capacitatea părinților/îngrijitorilor referitor la cerințele de securizarea a surselor de risc (sobă, plită, rețea electrică, fântână, veceu, medicamente, animale, instrumente, etc.)",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q7",
      "text": "Protecție împotriva violenței și discriminării, suport psihologic, integrare socială sigură și monitorizare în mediul educațional / comunitar",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Sprijin emoțional pentru părintele/îngrijitorul unic",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Acoperirea nevoilor de bază ale copilului",
      "required": false,
      "type": "Da/Nu",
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
    "title": "2. Sănătate → asigură dezvoltarea fizică și psihică armonioasă — Situație identificată",
    "questions": [
     {
      "id": "q10",
      "text": "Condițiile locuinței sunt periculoase pentru creșterea și dezvoltarea sănătoasă a copilului (este conexiune la electricitate, se încălzește, sunt condiții conforme pentru masă, somn și igienă)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Copilul are alimentație neechilibrată și/sau deficitară (mai puțin de 2 mese pe zi)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Copilul cu probleme de sănătate, necesită tratament permanent, iar familia nu asigura continuitatea tratamentului, sau copilul nu are deprinderi pentru respectarea tratamentului?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Părinții/îngrijitorii ignoră igiena personală, curățenia locuinței și a hainelor copilului?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Părinții/îngrijitorii ignoră monitorizarea medicală regulată a copilului?",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea copilului — Necesități",
    "questions": [
     {
      "id": "q15",
      "text": "Îmbunătățirea condițiilor de locuit ale familiei",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Acoperirea nevoilor de bază ale copilului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Dezvoltarea deprinderilor de aplicare permanentă a tratamentului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Dezvoltarea capacităților parentale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Formarea deprinderilor de menținere a igienei la copil",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s6",
    "title": "3. Realizări → dezvoltă abilitățile și potențialul copilului — Situație identificată",
    "questions": [
     {
      "id": "q20",
      "text": "Copilul nu este înmatriculat într-o instituție educațională?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Copilul duce lipsă de haine / rechizite, din această cauză lipsește frecvent de la școală / risc de abandon școlar?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Condițiile locuinței sunt insuficiente pentru pregătirea temelor/ învățare/ joacă/ dezvoltare?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Copilul este antrenat în activități gospodărești / casnice, încât nu reușește să-și pregătească temele / învețe / joace / citească?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Copilul este lăsat să se distreze fără limită, încât nu reușește să-și facă temele / citească?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Părinții/îngrijitorii evită susținerea copilului ca să-și facă temele / să deprindă abilități?",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea copilului — Necesități",
    "questions": [
     {
      "id": "q26",
      "text": "Înscrierea copilului într-o instituție educațională potrivită vârstei",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Suport educațional suplimentar pentru adaptare și recuperarea perioadei de neșcolarizare",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Acoperirea nevoilor de bază ale copilului",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Îmbunătățirea condițiilor de locuit al familiei",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Dezvoltarea capacităților parentale",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Formarea deprinderilor de gestionare a timpului",
      "required": false,
      "type": "Da/Nu",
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
    "title": "4. Îngrijire cu afecțiune → oferă suport emoțional și relații stabile — Situație identificată",
    "questions": [
     {
      "id": "q32",
      "text": "Copilul este atașat de cel puțin un părinte / îngrijitor?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Copilul beneficiază de afecțiune din partea părinților / îngrijitorilor (îmbrățișări, căldură emoțională, mângâieri)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Copilul are aspect îngrijit (îmbrăcăminte curată și potrivită anotimpului, pieptănat, tuns)?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Copilul are încredere în părinții / îngrijitorii săi, este optimist, comunicabil și pozitiv?",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s9",
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea copilului — Necesități",
    "questions": [
     {
      "id": "q36",
      "text": "Dezvoltarea unei relații stabile de atașament cu un adult de referință",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Dezvoltarea capacităților parentale",
      "required": false,
      "type": "Da/Nu",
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
    "title": "5. Activism → încurajează exprimarea opiniei și participarea copilului — Situație identificată",
    "questions": [
     {
      "id": "q38",
      "text": "Copilul petrece activ timpul liber (sport, dans, muzică, etc.)?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Părinții/îngrijitorii încurajează petrecerea activă a timpului liber (sport, dans, muzică, etc.)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Copilul este antrenat în activități gospodărești / casnice, încât nu reușește să participe în activități de petrecere a timpului liber (odihnă, sport, dans, muzică, etc.)?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s11",
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea copilului — Necesități",
    "questions": [
     {
      "id": "q41",
      "text": "Dezvoltarea capacităților parentale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Identificarea intereselor copilului și antrenarea în activități active",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s12",
    "title": "6. Respect → garantează tratament demn și nediscriminatoriu — Situație identificată",
    "questions": [
     {
      "id": "q43",
      "text": "Părinții/îngrijitorii întreabă, consideră și respectă părerea copilului?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Copilul este susținut de părinți/îngrijitori să-şi exprime opinia?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "Părinții/îngrijitorii respectă intimitatea şi spațiul personal al copilului?",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s13",
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea copilului — Necesități",
    "questions": [
     {
      "id": "q46",
      "text": "Dezvoltarea capacităților parentale",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s14",
    "title": "Responsabilitatea → dezvoltă autonomia și comportamentul corect — Situație identificată",
    "questions": [
     {
      "id": "q47",
      "text": "Copilul își asumă sarcini potrivite vârstei acasă sau la școală?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Respectă regulile stabilite de familie și instituția de învățământ?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Își poate controla emoțiile și comportamentul în situații dificile?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Înțelege consecințele acțiunilor sale?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Manifestă inițiativă în realizarea sarcinilor?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Își finalizează sarcinile începute?",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s15",
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea copilului — Necesități",
    "questions": [
     {
      "id": "q53",
      "text": "Oportunități de implicare în activități zilnice (sarcini simple, roluri clare)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "Stabilirea unor reguli clare și consecvente",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Sprijin în dezvoltarea autocontrolului și educație emoțională",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q56",
      "text": "Ghidare și feedback din partea adulților",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "Încurajare și motivare pozitivă",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Dezvoltarea perseverenței și a responsabilității personale",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s16",
    "title": "Incluziunea → asigură acceptarea și integrarea copilului — Situație identificată",
    "questions": [
     {
      "id": "q59",
      "text": "Copilul este acceptat de colegi și adulți fără discriminare?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "Participă activ la activități școlare și comunitare?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Se simte valorizat și respectat în grup?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q62",
      "text": "Are acces egal la educație și resurse?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "Există situații de excludere sau marginalizare?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "Este încurajat să-și exprime opinia?",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s17",
    "title": "Evaluarea circumstanțelor care pot afecta bunăstarea copilului — Necesități",
    "questions": [
     {
      "id": "q65",
      "text": "Mediu sigur și nediscriminatoriu",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q66",
      "text": "Oportunități egale de participare",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q67",
      "text": "Susținere emoțională și recunoaștere",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q68",
      "text": "Eliminarea barierelor (economice, fizice, sociale)",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Intervenții pentru prevenirea discriminării",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q70",
      "text": "Promovarea participării și a libertății de exprimare",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Recomandări de măsuri de asistență propuse copilului în situație de dificultate",
    "questions": [
     {
      "id": "q71",
      "text": "Setarea măsurilor de siguranță pentru copil (în caz de incident)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q72",
      "text": "Consiliere psihologică pentru gestionarea stresului / fricii copilului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q73",
      "text": "Monitorizarea stării emoționale și comportamentale a copilului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q74",
      "text": "Instruirea părinților/îngrijitorilor privind riscurile casnice",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q75",
      "text": "Înlăturarea sau securizarea surselor de risc din mediul copilului (ex.: acoperirea fântânii, securizarea veceului etc.)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q76",
      "text": "Identificarea și limitarea contactului copilului cu potențiali agresori",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q77",
      "text": "Sprijin pentru reintegrarea pozitivă în colectiv și promovarea relațiilor sănătoase cu colegii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q78",
      "text": "Aplicarea procedurilor anti-bullying și anti-discriminare și monitorizarea copilului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q79",
      "text": "Centru de zi pentru copii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q80",
      "text": "Serviciul social de sprijin pentru familiile cu copii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q81",
      "text": "Asistență medicală primară",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q82",
      "text": "Elaborarea și monitorizarea planului de tratament (doze, orar) de către medicul de familie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q83",
      "text": "Suport psihologic pentru acceptarea tratamentului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q84",
      "text": "Educație parentală",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q85",
      "text": "Suport educațional pentru copilul",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q86",
      "text": "Consiliere psihologică a părinților/îngrijitorilor",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q86_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q86_o2",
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
      "id": "q87",
      "text": "Suport emoțional pentru părinți/îngrijitori",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q87_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q87_o2",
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
      "id": "q88",
      "text": "Consiliere familială",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q88_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q88_o2",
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
    "id": "s19",
    "title": "Alte riscuri de vulnerabilitate identificate",
    "questions": [
     {
      "id": "q89",
      "text": "Au fost identificate și alte riscuri de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": true,
      "options": [
       {
        "id": "q89_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q89_o2",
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
      "id": "q90",
      "text": "Vulnerabilitatea identificată",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q90_o1",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q90_o2",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q90_o3",
        "text": "Copii în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q90_o4",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q90_o5",
        "text": "Copil în situație defavorizată",
        "score": 0,
        "risc": null
       },
       {
        "id": "q90_o6",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q90_o7",
        "text": "Refugiat",
        "score": 0,
        "risc": null
       }
      ],
      "dependsOn": "q89",
      "dependsValue": "Da",
      "effect": "addRisk",
      "conditional": true,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "anexa-9",
  "anexa": 9,
  "name": "Evaluare complexă a vulnerabilității venituri mici",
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
    "title": "Veniturile familiei beneficiarului — Situație identificată",
    "questions": [
     {
      "id": "q1",
      "text": "Veniturile sunt suficiente pentru acoperirea nevoile de bază ale familiei?",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q1_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q1_o2",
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
      "id": "q2",
      "text": "Veniturile sunt suficiente pentru acoperirea nevoilor de educație a copiilor (după caz)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Veniturile sunt suficiente pentru acoperirea cheltuielilor pentru întreținere și utilitățile?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Veniturile sunt suficiente pentru acoperirea cheltuielilor de sănătate (medicamente)?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Familia are datorii pentru utilități (☐energie electrică, ☐gaz, ☐apă)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Familia beneficiarului beneficiază de ajutor social în momentul acestei evaluări?",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q7",
      "text": "În familie sunt (☐1, ☐2, ☐3, ☐4, ☐5, ☐6) adulți care nu au surse stabile de venituri?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "În familie sunt (☐1, ☐2, ☐3, ☐4, ☐5, ☐6) adulți care nu au surse ocazionale de venit?",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Veniturile familiei beneficiarului — Necesități",
    "questions": [
     {
      "id": "q9",
      "text": "Necesitatea informării despre condițiile de obținere a prestației ”Ajutor social”",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q10",
      "text": "Necesitate de ajutor material pentru acoperirea nevoilor de bază",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Statutul ocupațional și posibilitățile de integrare în muncă a beneficiarului — Situație identificată",
    "questions": [
     {
      "id": "q11",
      "text": "Beneficiarul deține statut ocupațional (☐angajat, ☐antreprenor, ☐pensionar, ☐șomer, ☐altul)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Beneficiarul are o sursă stabilă de venit (☐salariu, ☐pensie, ☐bursă, ☐dare în chirie, ☐alta)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Beneficiarul realizează venituri ocazionale (☐munca de zilier, ☐remitențe, ☐alte)?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Beneficiarul este înregistrat la ANOFM (☐în căutarea unui loc de muncă, ☐șomer, ☐altele)?",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q15",
      "text": "Familia include ambii părinți care îngrijesc (☐1, ☐2, ☐3, ☐4, ☐5, ☐6) copii minori?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Familia este monoparentală, în care sunt îngrijiți (☐1, ☐2, ☐3, ☐4, ☐5, ☐6) copii minori?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Beneficiarul îngrijește (☐1, ☐2, ☐3) persoane cu dizabilități, însă nu este Asistent personal?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Beneficiarul are o calificare profesională confirmată documentar?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Beneficiarul are o calificare profesională neconfirmată documentar (obținută din experiență)?",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Statutul ocupațional și posibilitățile de integrare în muncă a beneficiarului — Necesități",
    "questions": [
     {
      "id": "q20",
      "text": "Necesitatea informării despre măsurile ocupaționale prestate de ANOFM",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Necesitatea suportului pentru angajare în câmpul muncii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Necesitatea informării despre condițiile de angajare ca Asistent personal",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Necesitatea suportului pentru angajare în funcție de Asistent personal",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Necesitatea suportului pentru obținerea statutului ocupațional ”Îngrijitor în familie”",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Necesitatea calificării profesională / recalificarea beneficiarului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Necesitatea certificării calificărilor obținute din experiență?",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s5",
    "title": "Starea sănătății și dependențele care prezintă dificultăți de integrare a beneficiarului — Situație identificată",
    "questions": [
     {
      "id": "q27",
      "text": "Beneficiarul are grad de dizabilitate certificată (☐sever, ☐accentuat, ☐mediu)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Beneficiarul prezintă semne evidente de dizabilitate însă nu are certificat de dizabilitate?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Beneficiarul este în incapacitate temporară de muncă (☐boală acută, ☐traumatism, ☐intervenție chirurgicală, ☐sarcină, ☐post-natal, ☐boală contagioasă, ☐altă)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Beneficiarul prezintă semne că abuzează de alcool sau substanțe interzise?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Beneficiarul are probleme de sănătate asociate cu excluziunea socială (☐SIDA, ☐TB, ☐altă)?",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s6",
    "title": "Starea sănătății și dependențele care prezintă dificultăți de integrare a beneficiarului — Necesități",
    "questions": [
     {
      "id": "q32",
      "text": "Necesitate informării despre modul de obținere a certificatului de dizabilitate",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Necesitatea facilitării pentru obținerea certificatului de dizabilitate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Necesitatea facilitării luării la evidență la medicul de familie",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Necesitatea informării despre Centrului social regional pentru asistența persoanelor infectate HIV/SIDA și a membrilor familiilor acestora",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s7",
    "title": "Locuința, terenurile și alte proprietăți ale beneficiarului — Situație identificată",
    "questions": [
     {
      "id": "q36",
      "text": "Familia beneficiarului au o locuința stabilă (☐din proprietate, ☐închiriată, ☐alta)?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Locuința corespunde cerințelor de trai?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Locuința este conectată la utilități (☐energie electrică, ☐gaz, ☐apă)?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Locuința are sistem de încălzire funcțional (☐centralizat; ☐combustibil solid; ☐gaze)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "Locuința este dotată cu spații pentru odihnă a tuturor membrilor familiei?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Locuința este dotată cu sistem de preparare a hranei?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Locuința este dotată cu depozit/frigider pentru păstrarea proviziilor alimentare?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Familia au în dotare o grădină?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "Familia au în dotare spații pentru creșterea păsărilor / animalelor domestice de consum?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s8",
    "title": "Locuința, terenurile și alte proprietăți ale beneficiarului — Necesități",
    "questions": [
     {
      "id": "q45",
      "text": "Necesitatea adăpostului temporar pentru familie",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Necesitatea îmbunătățirii condițiilor de locuit ale familiei",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "Necesitatea conectării la utilități (☐energie electrică, ☐gaz, ☐apă)",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s9",
    "title": "Alimentația — Situație identificată",
    "questions": [
     {
      "id": "q48",
      "text": "Membrii familiei au mese de cel puțin de 2 ori pe zi?",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Au fost zile în care membrii familiei nu iau masa nici o singură dată?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Familia cultivă legume și fructe pentru consum propriu?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Familia crește animale și păsări domestice pentru consum propriu?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Familia beneficiarul este ajutată de rude, vecini, ON, APL cu produse alimentare?",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Alimentația — Necesități",
    "questions": [
     {
      "id": "q53",
      "text": "Necesitatea de îmbunătățire a alimentației",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "Necesitatea suportului pentru inițierea cultivării legumelor și fructelor pentru consum propriu?",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Necesitatea suportului pentru inițierea creșterii animalelor și păsărilor domestice pentru consum propriu",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Recomandări de măsuri de asistență propuse copilului în situație de dificultate",
    "questions": [
     {
      "id": "q56",
      "text": "Consilierea informațională a beneficiarului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "Referirea beneficiarului către ANOFM",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Referirea familiei beneficiarului la prestația ”Ajutor social”",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q59",
      "text": "Referirea pentru angajarea persoanei în funcție de Asistent personal",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "Facilitarea pentru obținerea statutului ocupațional ”Îngrijitor în familie”",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Facilitarea beneficiarului pentru obținerea certificatului de dizabilitate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q62",
      "text": "Referirea către medicul de familie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "Referirea la serviciul social ” Spălătorie socială",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "Referirea la serviciul social de sprijin alimentar",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Alte riscuri de vulnerabilitate identificate",
    "questions": [
     {
      "id": "q65",
      "text": "Au fost identificate și alte riscuri de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": true,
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q66",
      "text": "Vulnerabilitatea identificată",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q66_o1",
        "text": "Violență în familie",
        "score": 0,
        "risc": "Violență în familie"
       },
       {
        "id": "q66_o2",
        "text": "Victimă a infracțiunii",
        "score": 0,
        "risc": null
       },
       {
        "id": "q66_o3",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q66_o4",
        "text": "Copil în dificultate",
        "score": 0,
        "risc": null
       },
       {
        "id": "q66_o5",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q66_o6",
        "text": "Dizabilitate și etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q66_o7",
        "text": "Refugiați",
        "score": 0,
        "risc": "Refugiat"
       }
      ],
      "dependsOn": "q65",
      "dependsValue": "Da",
      "effect": "addRisk",
      "conditional": true,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "anexa-10",
  "anexa": 10,
  "name": "Evaluare complexă a vulnerabilității violență în familie",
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
    "id": "s3",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q1",
      "text": "Victima VF are leziuni fizice vizibile sau declară direct/indirect că are dureri urmare a agresiunii",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q1_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q1_o2",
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
      "id": "q2",
      "text": "Victima VF declară agravarea unei afecțiuni cronice",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Victima VF declară că se simte rău (indiferent de simptome)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Victima VF stă la pat și declară că nu poate să se ridice sau să se scoale, să meargă",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Victima VF plânge, este închisă în sine, are gânduri suicidale, este furioasă, îi este frică, este pierdută",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Victima VF are tensiunea/temperatura mărită",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q7",
      "text": "Victima VF dorește să facă investigații medicale",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s4",
    "title": "b. Necesitățile victimei VF în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q8",
      "text": "Îngrijiri medicale de urgență",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Examinarea de către medicină legală",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q10",
      "text": "Investigare medicală de rutină",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Tratament medical ambalator",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Tratament medical, în staționar",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Plasament de urgență în centru",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Ordin de restricție",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q15",
      "text": "Consiliere psihologică",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s6",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q16",
      "text": "Victima VF nu este angajată în câmpul muncii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Victima VF nu are studii profesionale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Victima VF nu are experiență de muncă în trecut",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Veniturile victimei VF sunt administrate de agresor",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Agresorul interzice / limitează angajarea victimei în câmpul muncii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Familia are credite (ipotecă, leasing) în care victima este garant",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Agresorul este solicitant de bază pentru ajutorul social în familie",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Agresorul este unicul generator de venit în familie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Agresorul achită tratamentul medical sau îngrijirea victimei",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Victima VF nu are rețea de sprijin financiar alternativ (familie, prieteni)",
      "required": false,
      "type": "Da/Nu",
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
    "title": "b. Necesitățile victimei VF în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q26",
      "text": "adăpost / locuință temporară",
      "required": false,
      "type": "Da/Nu",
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
      "text": "ajutor material (produse, medicamente)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "acces la prestații sociale (ajutor social)",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "formare profesională/recalificare",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "angajare în câmpul muncii",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "consiliere juridică (drepturi, partajare bunuri, măsuri de protecție legală)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q32",
      "text": "acces la servicii medicale compensate",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "informare privind drepturile victimei",
      "required": false,
      "type": "Da/Nu",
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
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q34",
      "text": "Atașament afectiv față de agresor",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Frica să fie părăsită de agresor",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Speranța că agresorul își va schimba comportamentul",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Sentimente de vinovăție sau auto învinovățire",
      "required": false,
      "type": "Da/Nu",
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
    "title": "b. Necesitățile victimei VF în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q38",
      "text": "suport psihologic pentru depășirea fricii, vinovăției și manipulării emoționale",
      "required": false,
      "type": "Da/Nu",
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
      "text": "informare privind ciclul violenței în familie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "dezvoltarea stimei de sine și a personalității",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s12",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q41",
      "text": "frica de răzbunare din partea agresorului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "lipsa încrederii că măsurile de protecție împotriva agresorului vor fi respectate sau aplicate",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s13",
    "title": "b. Necesitățile victimei VF în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q43",
      "text": "informarea despre măsurile legale de protecție și drepturi",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q44",
      "text": "dezvoltarea abilităților individuale de protecție",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "plasare în centru / familie extinsă",
      "required": false,
      "type": "Da/Nu",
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
      "text": "protecție față de agresor",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "însoțire la instanță, poliție, servicii medicale",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s15",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q48",
      "text": "Victima este mamă cu copii minori",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Teama de a fi lipsită de drepturile părintești",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Dorința de a menține „familia unită”",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Dependența copiilor de agresor (materială, emoțională)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Presiunea copiilor sau a rudelor",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "Frica de traumatizarea suplimentară a copiilor)",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s16",
    "title": "b. Necesitățile victimei VF în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q54",
      "text": "informarea despre măsurile legale de protecție și drepturi",
      "required": false,
      "type": "Da/Nu",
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
      "text": "informare privind ciclul violenței în familie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q56",
      "text": "dezvoltarea stimei de sine și a personalității",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "ajutor material (produse, medicamente)",
      "required": false,
      "type": "Da/Nu",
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
      "text": "acces la prestații sociale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q59",
      "text": "consiliere juridică (drepturi locative, credite, partajare bunuri, protecție legală)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "suport psihologic pentru depășirea fricii, vinovăției și manipulării emoționale",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s18",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q61",
      "text": "Stigmatizarea socială a divorțului/separării",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q62",
      "text": "Presiuni din partea familiei extinse",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "Norme culturale sau religioase restrictive",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "Rușine, frica de judecata comunității",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q65",
      "text": "Teama de pierderea reputației sau statutului social",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s19",
    "title": "b. Necesitățile victimei VF în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q66",
      "text": "informare privind ciclul violenței în familie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q67",
      "text": "dezvoltarea stimei de sine și a personalității",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q68",
      "text": "suport psihologic pentru depășirea fricii, vinovăției și manipulării emoționale",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s21",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q69",
      "text": "Experiențe negative anterioare cu poliția/justiția",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q70",
      "text": "Percepția că violența nu este luată în serios",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q71",
      "text": "Frica de birocrație sau proceduri complicate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q72",
      "text": "Necunoașterea drepturilor legale",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s22",
    "title": "b. Necesitățile victimei VF în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q73",
      "text": "informarea despre măsurile legale de protecție și drepturi",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q74",
      "text": "informare privind ciclul violenței în familie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q75",
      "text": "dezvoltarea stimei de sine și a personalității",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s24",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q76",
      "text": "Lipsa locuinței proprii / de alternativă",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q77",
      "text": "Agresorul este unicul proprietar legal al locuinței",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q78",
      "text": "Imposibilitatea de a locui temporar la rude/prieteni",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s25",
    "title": "b. Necesitățile victimei VF în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q79",
      "text": "Adăpost / locuință temporară",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s27",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q80",
      "text": "victima VF percepe violența ca o „normalitate”",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q81",
      "text": "victima VF are experiențe anterioare de VF",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q82",
      "text": "victima VF are experiențe anterioare de TFU",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q83",
      "text": "victima VF se află la evidența organelor de drept",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q84",
      "text": "victima VF minimalizează gravitatea VF",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q85",
      "text": "victima VF nu recunoaște statutul său de victimă",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s28",
    "title": "b. Necesitățile victimei VF în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q86",
      "text": "informare privind ciclul violenței în familie",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q86_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q86_o2",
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
      "id": "q87",
      "text": "dezvoltarea stimei de sine și a personalității",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q87_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q87_o2",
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
      "id": "q88",
      "text": "informarea despre măsurile legale de protecție și drepturi",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q88_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q88_o2",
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
    "id": "s29",
    "title": "Recomandări de măsuri de asistență propuse",
    "questions": [
     {
      "id": "q89",
      "text": "Referirea în centru de reabilitare a victimelor VF (cu plasament)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q89_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q89_o2",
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
      "id": "q90",
      "text": "Suport pentru obținerea măsurilor de protecție (Ordin de restricție, Ordonanță de protecție)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q90_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q90_o2",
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
      "id": "q91",
      "text": "Consilierea informațională",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q91_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q91_o2",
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
      "id": "q92",
      "text": "Elaborarea planului personalizat de siguranță",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q92_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q92_o2",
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
      "id": "q93",
      "text": "Consilierea juridică",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q93_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q93_o2",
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
      "id": "q94",
      "text": "Consilierea psihologică",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q94_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q94_o2",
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
      "id": "q95",
      "text": "Referirea la ANOFM pentru formare profesională/recalificare/ angajare în câmpul muncii",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q95_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q95_o2",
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
      "id": "q96",
      "text": "Referirea în centru de reabilitare a victimelor VF (fără plasament)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q96_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q96_o2",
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
    "id": "s30",
    "title": "Alte riscuri de vulnerabilitate identificate",
    "questions": [
     {
      "id": "q97",
      "text": "Au fost identificate și alte riscuri de vulnerabilitate în cadrul evaluării complexe?",
      "type": "Da/Nu",
      "required": true,
      "options": [
       {
        "id": "q97_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q97_o2",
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
      "id": "q98",
      "text": "Vulnerabilitatea identificată",
      "type": "Alegere multipla",
      "required": false,
      "options": [
       {
        "id": "q98_o1",
        "text": "Dizabilitate și/sau etate",
        "score": 0,
        "risc": "Dizabilitate și etate"
       },
       {
        "id": "q98_o2",
        "text": "Copil cu dizabilități",
        "score": 0,
        "risc": "Copil cu dizabilități"
       },
       {
        "id": "q98_o3",
        "text": "Copil în dificultate",
        "score": 0,
        "risc": null
       },
       {
        "id": "q98_o4",
        "text": "Copil în situație de risc",
        "score": 0,
        "risc": "Copil în situație de risc"
       },
       {
        "id": "q98_o5",
        "text": "Venituri mici",
        "score": 0,
        "risc": "Venituri Mici"
       },
       {
        "id": "q98_o6",
        "text": "Refugiați",
        "score": 0,
        "risc": "Refugiat"
       }
      ],
      "dependsOn": "q97",
      "dependsValue": "Da",
      "effect": "addRisk",
      "conditional": true,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "anexa-11",
  "anexa": 11,
  "name": "Evaluare complexă a victimei/prezumatei victime a traficului de ființe umane",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "ComplexEvaluation",
   "rule": {
    "type": "risk",
    "any": [
     "Victimele TFU"
    ]
   }
  },
  "document": "EC",
  "sections": [
   {
    "id": "s7",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q1",
      "text": "Persoana prezintă leziuni fizice asociate exploatării",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q1_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q1_o2",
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
      "id": "q2",
      "text": "Persoana declară dureri sau probleme de sănătate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Persoana declară agravarea unei afecțiuni cronice",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "Persoana prezintă simptome de anxietate",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Persoana prezintă simptome de depresie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Persoana manifestă frică persistentă",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q7",
      "text": "Persoana manifestă rușine sau sentimente de vinovăție",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Persoana este izolată social",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Persoana are tulburări de somn",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q10",
      "text": "Persoana prezintă simptome asociate traumei",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q11",
      "text": "Persoana are gânduri suicidare sau comportamente de autovătămare",
      "required": false,
      "type": "Da/Nu",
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
    "title": "b. Necesitățile persoanei în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q12",
      "text": "Îngrijiri medicale de urgență",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Examinare medicală specializată",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Tratament medical ambulatoriu",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q15",
      "text": "Tratament medical în staționar",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Consiliere psihologică",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Psihoterapie",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Plasament într-un serviciu specializat",
      "required": false,
      "type": "Da/Nu",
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
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q19",
      "text": "Persoana nu este angajată în câmpul muncii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Persoana nu dispune de venituri proprii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Veniturile sunt insuficiente pentru necesitățile de bază",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Persoana are datorii",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Persoana nu are calificare profesională",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Persoana nu are experiență profesională",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Persoana este dependentă financiar de alte persoane",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Persoana nu dispune de resurse pentru locuință",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s11",
    "title": "b. Necesitățile persoanei în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q27",
      "text": "Ajutor material",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Acces la prestații sociale",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Formare profesională",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Recalificare profesională",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Angajare în câmpul muncii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q32",
      "text": "Consiliere profesională",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Mediere pe piața muncii",
      "required": false,
      "type": "Da/Nu",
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
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q34",
      "text": "Persoana justifică comportamentul exploatatorului",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Persoana manifestă atașament față de exploatator",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Persoana minimalizează experiența de exploatare",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q37",
      "text": "Persoana nu se percepe ca victimă",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "Persoana intenționează să reia contactul cu exploatatorul",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Persoana se teme să întrerupă relația cu exploatatorul",
      "required": false,
      "type": "Da/Nu",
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
    "title": "b. Necesitățile persoanei în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q40",
      "text": "Consiliere psihologică",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "Dezvoltarea stimei de sine",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "Dezvoltarea abilităților de autoprotecție",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "Informare privind traficul de ființe umane și exploatarea",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s16",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q44",
      "text": "Persoana nu conștientizează riscurile exploatării",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "Persoana intenționează să plece din nou peste hotare fără măsuri de siguranță",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Persoana nu are rețea de sprijin",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "Exploatatorul contactează persoana",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Exploatatorul cunoaște locul aflării persoanei",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "Există amenințări sau intimidări",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q50",
      "text": "Există presiuni asupra membrilor familiei",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "Persoana se teme de represalii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "Persoana a mai fost victimă a traficului de ființe umane",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s17",
    "title": "b. Necesitățile persoanei în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q53",
      "text": "Elaborarea planului individual de siguranță",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "Consiliere privind migrația sigură",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Măsuri de protecție",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q56",
      "text": "Monitorizarea cazului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "Plasament într-un serviciu specializat",
      "required": false,
      "type": "Da/Nu",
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
     }
    ]
   },
   {
    "id": "s19",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q58",
      "text": "Persoana are copii minori în întreținere",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q59",
      "text": "Copiii au fost afectați de situația de trafic",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "Există risc pentru copii",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Copiii necesită măsuri de protecție",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q62",
      "text": "Persoana se teme de separarea de copii",
      "required": false,
      "type": "Da/Nu",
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
    "title": "b. Necesitățile persoanei în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q63",
      "text": "Protecția copilului",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "Consiliere parentală",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q65",
      "text": "Consiliere psihologică pentru copii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q66",
      "text": "Acces la servicii educaționale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q67",
      "text": "Ajutor material",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s22",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q68",
      "text": "Persoana nu dispune de locuință sigură",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Persoana nu poate reveni la domiciliu",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q70",
      "text": "Persoana nu are sprijin familial",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q71",
      "text": "Persoana este izolată social",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q72",
      "text": "Persoana nu are persoane de încredere",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s23",
    "title": "b. Necesitățile persoanei în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q73",
      "text": "Adăpost / locuință temporară",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q74",
      "text": "Identificarea unei locuințe",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q75",
      "text": "Consolidarea rețelei de suport",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q76",
      "text": "Mediere familială",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s25",
    "title": "a. Situații stabilite în cadrul evaluării complexe",
    "questions": [
     {
      "id": "q77",
      "text": "Persoana nu deține acte de identitate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q78",
      "text": "Persoana necesită restabilirea documentelor",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q79",
      "text": "Persoana nu cunoaște drepturile sale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q80",
      "text": "Persoana necesită reprezentare juridică",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q81",
      "text": "Persoana este parte vătămată în proces penal",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q82",
      "text": "Persoana este cetățean străin și necesită reglementarea șederii",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s26",
    "title": "b. Necesitățile persoanei în raport cu situațiile stabilite",
    "questions": [
     {
      "id": "q83",
      "text": "Consiliere juridică",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q84",
      "text": "Restabilirea actelor de identitate",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q85",
      "text": "Informare privind drepturile",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q86",
      "text": "Reprezentare juridică",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q86_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q86_o2",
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
      "id": "q87",
      "text": "Sprijin pentru repararea prejudiciului",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q87_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q87_o2",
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
    "id": "s28",
    "title": "Denumirea măsurii de intervenție",
    "questions": [
     {
      "id": "q88",
      "text": "Referirea în serviciu specializat pentru victimele/prezumatele victime ale TFU (cu plasament)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q88_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q88_o2",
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
      "id": "q89",
      "text": "Referirea în serviciu specializat pentru victimele/prezumatele victime ale TFU (fără plasament)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q89_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q89_o2",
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
      "id": "q90",
      "text": "Consilierea informațională",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q90_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q90_o2",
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
      "id": "q91",
      "text": "Elaborarea planului individual de siguranță",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q91_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q91_o2",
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
      "id": "q92",
      "text": "Consilierea juridică",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q92_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q92_o2",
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
      "id": "q93",
      "text": "Consilierea psihologică",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q93_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q93_o2",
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
      "id": "q94",
      "text": "Asistență medicală",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q94_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q94_o2",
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
      "id": "q95",
      "text": "Restabilirea actelor de identitate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q95_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q95_o2",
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
      "id": "q96",
      "text": "Repatriere asistată",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q96_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q96_o2",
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
      "id": "q97",
      "text": "Referirea către ANOFM pentru formare profesională/recalificare/angajare în câmpul muncii",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q97_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q97_o2",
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
      "id": "q98",
      "text": "Referirea către servicii de protecție a copilului",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Acces la prestații și servicii sociale",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q99_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q99_o2",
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
   }
  ]
 },
 {
  "id": "anexa-12",
  "anexa": 12,
  "name": "Evaluare complexă a vulnerabilității refugiat",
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
    "id": "s8",
    "title": "Situația familială a beneficiarului",
    "questions": [
     {
      "id": "q1",
      "text": "Beneficiarul are alți membri de familiei în Republica Moldova",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q1_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q1_o2",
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
      "id": "q2",
      "text": "În familie sunt copii minori? Dacă răspunsul este „Da”, bifați nr. (☐1, ☐2, ☐3, ☐4, ☐5, ☐6)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "În familie sunt femei însărcinate sau mame cu copii mici",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q4",
      "text": "În cadrul familiei sunt copii care au grad de dizabilitate, nevoie speciale? Dacă DA, indicați gradul de dizabilitate _______________________",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Familia este separată din cauza conflictelor armate sau dezastrelor",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q6",
      "text": "Există necesitatea reunificării familiale",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q7",
      "text": "În ce măsură este implicat beneficiarul în educația și îngrijirea copilului/copiilor",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Sunt dificultăți în asigurarea necesităților de bază ale copilului/copiilor (hrană, îmbrăcăminte, igienă)",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q9",
      "text": "Beneficiarul are membri de familie, rude în țara de origine",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q10",
      "text": "Beneficiarul ține legătura cu membrii familiei din țara de origine",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Motivele încadrării persoanei în vulnerabilitatea ”Refugiat”:",
    "questions": [
     {
      "id": "q11",
      "text": "Lipsa unui document care confirmă dreptul de ședere pe teritoriul Republicii Moldova;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q12",
      "text": "Lipsa sau insuficiența veniturilor pentru asigurarea necesităților de bază;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q13",
      "text": "Lipsa unei locuințe stabile sau condiții locative necorespunzătoare;",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Pierderea mijloacelor de trai ca urmare a conflictelor armate sau dezastrelor;",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q15",
      "text": "Lipsa accesului la servicii medicale și medicamente;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q16",
      "text": "Lipsa accesului la servicii sociale specializate;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q17",
      "text": "Bariere lingvistice care limitează accesul la informații și servicii;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q18",
      "text": "Lipsa documentelor necesare pentru accesarea drepturilor și serviciilor;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q19",
      "text": "Izolarea socială și lipsa rețelelor de suport familial și comunitar;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q20",
      "text": "Expunerea la traumă, violență, abuz, exploatare sau trafic de persoane;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q21",
      "text": "Probleme de sănătate fizică sau psihică asociate experienței de refugiu;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q22",
      "text": "Prezența unei boli acute sau cronice care necesită monitorizare medicală și tratament continuu;",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Existența unei dizabilități fizice, senzoriale, intelectuale sau psihosociale;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q24",
      "text": "Responsabilitatea pentru întreținerea și îngrijirea copiilor (familii monoparentale);",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q25",
      "text": "Necesitatea accesului permanent la medicamente, dispozitive medicale sau servicii specializate;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q26",
      "text": "Dependența de alcool, droguri sau alte substanțe psihoactive;",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Prezența copiilor minori în întreținere;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q28",
      "text": "Prezența persoanelor vârstnice aflate în întreținere;",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q29",
      "text": "Prezența persoanelor cu dizabilități în familie;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q30",
      "text": "Persoană pensionară, cu dizabilități, venituri reduse și condiții nefavorabile;",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q31",
      "text": "Persoana se simte în risc de excluziune socială și marginalizare;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q32",
      "text": "Lipsa accesului la educație pentru copii și tineri;",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q33",
      "text": "Stare generală de sănătate deteriorată ca urmare a lipsei accesului la servicii medicale și alimentație adecvată sau condiții de trai corespunzătoare;",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q34",
      "text": "Existența unui grad ridicat de dependență față de alte persoane pentru satisfacerea necesităților de bază din cauza stării de sănătate;",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q35",
      "text": "Dependența de ajutor umanitar pentru satisfacerea necesităților de bază;",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Șomajul sau dificultăți de integrare pe piața muncii.",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     }
    ]
   },
   {
    "id": "s12",
    "title": "Aspecte privind starea de sănătate fizică",
    "questions": [
     {
      "id": "q37",
      "text": "persoana prezintă o afecțiune medicală care necesită tratament continuu",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q38",
      "text": "persoana are nevoie de medicamente pe care nu le poate procura în mod regulat",
      "required": false,
      "type": "Da/Nu",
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
      "text": "persoana prezintă limitări funcționale care îi afectează autonomia",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q40",
      "text": "persoana necesită îngrijiri medicale specializate sau recuperare",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q41",
      "text": "starea de sănătate afectează capacitatea persoanei de a se întreține sau deplasa independent",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q42",
      "text": "afecțiuni care limitează capacitatea persoanei de a desfășura activități zilnice în mod independent",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q43",
      "text": "persoana are grad de dizabilitate stabilit",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Sănătatea mintală și bunăstarea psihologică",
    "questions": [
     {
      "id": "q44",
      "text": "persoana prezintă semne de stres sever, anxietate sau depresie",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q45",
      "text": "persoana a fost expusă unor experiențe traumatice (conflict armat, violență etc.)",
      "required": false,
      "type": "Da/Nu",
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
      "text": "persoana întâmpină dificultăți de adaptare la noul mediu de trai",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q47",
      "text": "starea emoțională afectează funcționarea zilnică a persoanei",
      "required": false,
      "type": "Da/Nu",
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
      "text": "persoana manifestă comportamente de dependență de alcool, droguri sau alte substanțe psihoactive și necesită tratament specializat",
      "required": false,
      "type": "Da/Nu",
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
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q49",
      "text": "persoana necesită includerea în programe de tratament substitutiv sau alte programe de reducere a riscurilor",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Condiții de locuire",
    "questions": [
     {
      "id": "q50",
      "text": "persoana dispune de o locuință sigură și stabilă",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q51",
      "text": "condițiile de trai sunt necorespunzătoare pentru sănătate și siguranță",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q52",
      "text": "există risc de pierdere a locuinței în perioada următoare",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q53",
      "text": "spațiul locativ este supraaglomerat",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q54",
      "text": "persoana locuiește (☐în familie gazdă, ☐la rude, ☐la chirie, ☐altă situație ______)",
      "required": false,
      "type": "Da/Nu",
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
      "text": "persoana dispune de o locuință proprie pe teritoriul Republicii Moldova",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s15",
    "title": "Situația social - economică",
    "questions": [
     {
      "id": "q56",
      "text": "persoana nu dispune de venituri suficiente pentru necesitățile de bază",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q57",
      "text": "persoana nu are acces la surse stabile de venit",
      "required": false,
      "type": "Da/Nu",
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
      "text": "persoana întâmpină dificultăți în procurarea alimentelor, medicamentelor sau produselor de igienă",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q59",
      "text": "persoana depinde integral de ajutor umanitar sau de alte forme de asistență",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q60",
      "text": "persoana deține surse de venit în țara de origine ocazională/temporară (inclusiv munca la distanță). Dacă răspunsul este „Da”, indicați suma în lei: __________________.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "persoana deține surse de venit în țara de origine prin angajare oficială (inclusiv munca la distanță) Dacă răspunsul este „Da”, indicați suma în lei: __________________.",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s16",
    "title": "persoana deține surse de venit din ajutoare acordate din sistemul de protecție din țara de origine (pensie de dizabilitate, pensie de vârstă, alocație pentru copii, ajutor social etc.)",
    "questions": [
     {
      "id": "q62",
      "text": "Dacă răspunsul este „Da”, indicați suma în lei: __________________.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q63",
      "text": "persoana deține surse de venit din angajare ocazională/temporară în Moldova. Dacă răspunsul este „Da”, indicați suma în lei: __________________.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q64",
      "text": "persoana deține surse de venit din angajare oficială în Moldova. Dacă răspunsul este „Da”, indicați suma în lei: __________________.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q65",
      "text": "persoana deține surse de venit din ajutoare acordate din sistemul național de protecție socială din Moldova (pensii de dizabilitate, alocații pentru copii, etc.).",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q66",
      "text": "persoana deține surse de venit din asistență financiară din partea organizațiilor internaționale, alte organizații necomerciale. Specificați denumirea acesteia ___________ și indicați suma în lei: __________________.",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q67",
      "text": "veniturile lunare ale familiei sunt suficiente pentru acoperirea necesităților de bază ale tuturor membrilor familiei?",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s17",
    "title": "veniturile lunare ale familiei beneficiarului constituie:",
    "questions": [
     {
      "id": "q68",
      "text": "□ sub 4000 lei; □ între 4000 – 6000 lei; □ între 6000 – 8000 lei; □ peste 8000 lei.",
      "required": false,
      "type": "Da/Nu",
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
      "text": "beneficiarul dispune de autoturism",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Statutul ocupațional și posibilitățile de integrare în muncă a beneficiarului",
    "questions": [
     {
      "id": "q70",
      "text": "beneficiarul deține statut ocupațional (☐angajat, ☐antreprenor, ☐pensionar, ☐șomer, ☐altul _____________)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q71",
      "text": "beneficiarul are o sursă stabilă de venit (☐salariu, ☐pensie, ☐bursă, ☐alta __________)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q72",
      "text": "beneficiarul realizează venituri ocazionale (☐munca de zilier, ☐remitențe, ☐alte _____)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q73",
      "text": "beneficiarul este înregistrat la ANOFM (☐în căutarea unui loc de muncă, ☐șomer, ☐altele ______________________)?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q74",
      "text": "familia include ambii părinți care îngrijesc (☐1, ☐2, ☐3, ☐4, ☐5, ☐6) copii minori?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q75",
      "text": "familia este monoparentală, în care sunt îngrijiți (☐1, ☐2, ☐3, ☐4, ☐5, ☐6) copii minori?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q76",
      "text": "persoana îngrijește (☐1, ☐2, ☐3) persoane cu dizabilități, însă nu este Asistent personal?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q77",
      "text": "persoana are o calificare profesională confirmată documentar?",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q78",
      "text": "persoana are o calificare profesională neconfirmată documentar (obținută din experiență)?",
      "required": false,
      "type": "Da/Nu",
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
    "id": "s19",
    "title": "Protecția și siguranța personală",
    "questions": [
     {
      "id": "q79",
      "text": "persoana este expusă riscului de violență, exploatare sau abuz",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q80",
      "text": "persoana a fost victimă a traficului de ființe umane sau a altor forme de exploatare",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q81",
      "text": "există preocupări privind siguranța persoanei sau a membrilor familiei sale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q82",
      "text": "persoana nu cunoaște mecanismele de protecție și suport disponibile",
      "required": false,
      "type": "Da/Nu",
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
    "title": "Situația familială și rețeaua de suport",
    "questions": [
     {
      "id": "q83",
      "text": "persoana este separată de membrii familiei sale",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q84",
      "text": "persoana este părinte unic sau îngrijește singură copii",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q85",
      "text": "persoana nu beneficiază de sprijin familial sau comunitar",
      "required": false,
      "type": "Da/Nu",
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q86",
      "text": "există persoane dependente de îngrijirea sa (copii, persoane vârstnice, persoane cu dizabilități)",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q86_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q86_o2",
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
      "id": "q87",
      "text": "copiii sunt înscriși la grădiniță/școală",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q87_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q87_o2",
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
      "id": "q88",
      "text": "persoana este implicată activ în educația și îngrijirea copilului/copiilor",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q88_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q88_o2",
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
      "id": "q89",
      "text": "Accesul la servicii și integrarea socială",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q89_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q89_o2",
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
      "id": "q90",
      "text": "persoana întâmpină dificultăți lingvistice care limitează accesul la servicii",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q90_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q90_o2",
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
      "id": "q91",
      "text": "persoana nu este informată despre drepturile și serviciile disponibile",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q91_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q91_o2",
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
      "id": "q92",
      "text": "persoana întâmpină dificultăți în accesarea serviciilor medicale, sociale sau educaționale",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q92_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q92_o2",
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
      "id": "q93",
      "text": "persoana se confruntă cu izolare socială sau dificultăți de integrare profesională",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q93_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q93_o2",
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
      "id": "q94",
      "text": "persoana poate duce o viață independentă în comunitate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q94_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q94_o2",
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
      "id": "q95",
      "text": "persoana este dispus să ducă o viață independentă în comunitate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q95_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q95_o2",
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
    "id": "s21",
    "title": "b. Necesități",
    "questions": [
     {
      "id": "q96",
      "text": "Suport pentru accesarea serviciilor de sănătate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q96_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q96_o2",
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
      "id": "q97",
      "text": "Acces la tratament medicamentos continuu;",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q97_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q97_o2",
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
      "id": "q98",
      "text": "Compensarea limitărilor funcționale prin mijloace asistive și dispozitive de suport pentru creșterea autonomiei personale",
      "required": false,
      "type": "Da/Nu",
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
      "text": "Suport psihologic pentru depășirea traumelor asociate experienței de refugiu",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q99_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q99_o2",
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
      "id": "q100",
      "text": "Acces la servicii specializate pentru tratamentul dependențelor",
      "required": false,
      "type": "Da/Nu",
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
     },
     {
      "id": "q101",
      "text": "Sprijin pentru menținerea locuinței actuale",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q101_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q101_o2",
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
      "id": "q102",
      "text": "Produse alimentare și alte bunuri de strictă necesitate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q102_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q102_o2",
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
      "id": "q103",
      "text": "Produse de igienă personală și menajeră",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q103_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q103_o2",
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
      "id": "q104",
      "text": "Asistență financiară pentru acoperirea necesităților de bază",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q104_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q104_o2",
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
      "id": "q105",
      "text": "Sprijin pentru identificarea unei surse stabile de venit",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q105_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q105_o2",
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
      "id": "q106",
      "text": "Sprijin pentru angajare și integrare pe piața muncii",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q106_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q106_o2",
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
      "id": "q107",
      "text": "Acces la servicii de orientare profesională și/sau recalificare",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q107_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q107_o2",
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
      "id": "q108",
      "text": "Informare privind drepturile, obligațiile și serviciile disponibile",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q108_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q108_o2",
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
      "id": "q109",
      "text": "Măsuri de protecție împotriva violenței, abuzului, neglijării sau exploatării",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q109_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q109_o2",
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
      "id": "q110",
      "text": "Sprijin pentru reunificarea familiei",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q110_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q110_o2",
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
      "id": "q111",
      "text": "Sprijin pentru înscrierea copilului la grădiniță sau școală",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q111_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q111_o2",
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
      "id": "q112",
      "text": "Suport parental și dezvoltarea competențelor parentale",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q112_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q112_o2",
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
      "id": "q113",
      "text": "Sprijin pentru identificarea și accesarea serviciilor de îngrijiri paliative sau a serviciilor de îngrijire de lungă durată",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q113_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q113_o2",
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
      "id": "q114",
      "text": "Sprijin pentru dezvoltarea deprinderilor de viață independentă și integrarea în comunitate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q114_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q114_o2",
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
      "id": "q115",
      "text": "Asigurarea plasamentului temporar",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q115_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q115_o2",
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
      "id": "q116",
      "text": "Suport la identificarea unui loc de muncă.",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q116_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q116_o2",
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
    "id": "s22",
    "title": "Recomandări de măsuri de asistență propuse",
    "questions": [
     {
      "id": "q117",
      "text": "Consilierea informațională a beneficiarului",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q117_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q117_o2",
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
      "id": "q118",
      "text": "Referirea beneficiarului către ANOFM",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q118_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q118_o2",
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
      "id": "q119",
      "text": "Serviciului social Centrul de plasament temporar p/upersoane strămutate de pe teritoriul altor state",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q119_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q119_o2",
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
      "id": "q120",
      "text": "Facilitarea beneficiarului pentru obținerea certificatului de dizabilitate",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q120_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q120_o2",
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
      "id": "q121",
      "text": "Referirea către medicul de familie",
      "required": false,
      "type": "Da/Nu",
      "options": [
       {
        "id": "q121_o1",
        "text": "Da",
        "score": 0
       },
       {
        "id": "q121_o2",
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
   }
  ]
 },
 {
  "id": "anexa-1",
  "anexa": 1,
  "name": "Acord de colaborare între Beneficiar și Manager de caz",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "PiaPreparation",
   "rule": {
    "type": "always"
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s2",
    "title": "Semnarea",
    "questions": [
     {
      "id": "q1",
      "text": "Data",
      "type": "Data",
      "required": true,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": "1) Beneficiarul și, după caz, reprezentantul legal sau responsabilul legal a participat la evaluarea situației și la elaborarea Planului Individualizat de Asistență (PIA) și își exprimă acordul de a participa activ la realizarea măsurilor stabilite în acesta.\n2) Managerul de caz a informat beneficiarul cu privire la scopul managementului de caz, etapele procesului, drepturile și responsabilitățile părților, precum și măsurile planificate pentru depășirea situației de dificultate.\n3) Beneficiarul se obligă: a) să participe activ la implementarea măsurilor prevăzute în PIA; b) să furnizeze informații complete și veridice referitoare la situația sa; c) să informeze managerul de caz despre orice schimbare semnificativă care poate influența implementarea PIA; d) să coopereze cu specialiștii și profesioniștii implicați în implementarea măsurilor prevăzute în PIA.\n4) Beneficiarul își exprimă acordul ca informațiile relevante privind situația sa să fie examinate și utilizate de către specialiștii și profesioniștii implicați în managementul de caz, exclusiv în scopul evaluării situației, planificării, implementării și monitorizării măsurilor de suport, cu respectarea legislației privind protecția datelor cu caracter personal.\n5) Managerul de caz se obligă: a) să respecte drepturile, demnitatea și interesul beneficiarului; b) să asigure confidențialitatea informațiilor obținute în procesul de management de caz; c) să informeze beneficiarul despre măsurile planificate și evoluția implementării acestora; d) să faciliteze accesul beneficiarului la servicii sociale, prestații sociale și alte forme de suport relevante.\n6) Beneficiarul confirmă că a fost informat despre faptul că refuzul repetat de colaborare, neparticiparea nejustificată la activitățile stabilite sau neîndeplinirea angajamentelor asumate pot determina revizuirea măsurilor prevăzute în PIA și, după caz, închiderea cazului, în conformitate cu prevederile procedurii de management de caz."
     },
     {
      "id": "q2",
      "text": "Acordul a fost semnat de beneficiar",
      "type": "Da/Nu",
      "required": true,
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
       }
      ],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q3",
      "text": "Motivul refuzului",
      "type": "Text deschis",
      "required": false,
      "options": [],
      "dependsOn": "q2",
      "dependsValue": "Nu",
      "conditional": true,
      "tooltip": ""
     }
    ]
   }
  ]
 },
 {
  "id": "anexa-14",
  "anexa": 14,
  "name": "Fișă de referire externă",
  "domain": "",
  "status": "Activ",
  "display": {
   "stage": "PiaExecution",
   "rule": {
    "type": "measure",
    "any": [
     "Referire la alte servicii"
    ]
   }
  },
  "document": null,
  "sections": [
   {
    "id": "s1",
    "title": "Date privind referirea",
    "questions": [
     {
      "id": "q1",
      "text": "Data referirii",
      "type": "Data",
      "required": true,
      "options": [],
      "conditional": false,
      "dependsOn": null,
      "dependsValue": null,
      "tooltip": ""
     },
     {
      "id": "q2",
      "text": "Motivul referirii",
      "type": "Text deschis",
      "required": true,
      "options": [],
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
