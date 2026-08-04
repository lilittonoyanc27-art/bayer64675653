import { ComparisonTopic, Exercise } from './types';

export const COMPARISON_TOPICS: ComparisonTopic[] = [
  {
    id: 'por_vs_para',
    titleEs: 'Por vs Para',
    titleHy: 'Por և Para նախդիրների տարբերությունը',
    summaryHy: '«Por»-ն արտահայտում է պատճառ, միջոց, անցնող տարածություն, ժամանակահատված կամ փոխանակում։ «Para»-ն արտահայտում է վերջնական նպատակ, ստացող, վերջնաժամկետ (deadline) կամ ուղղություն։',
    item1: {
      nameEs: 'POR',
      rulesHy: [
        'Պատճառ / Շարժառիթ (Causa/Motivo): Lo hice por ti (Քեզ համար/պատճառով արեցի)։',
        'Անցման վայր / Միջով (Lugar de tránsito): Caminar por el parque (Այգով քայլել)։',
        'Միջոց / Գործիք (Medio): Enviar por correo (Փոստով ուղարկել)։',
        'Ժամանակահատված (Tiempo aproximado): Por la mañana (Առավոտյան)։',
        'Փոխանակում / Գին (Intercambio/Precio): Compré el libro por 10 euros (Գնեցի 10 եվրոյով)։'
      ],
      examples: [
        { es: 'No salimos por la lluvia.', hy: 'Չդուրս եկանք անձրևի պատճառով։' },
        { es: 'El perro corrió por el jardín.', hy: 'Շունը վազեց այգով (այգու միջով)։' }
      ]
    },
    item2: {
      nameEs: 'PARA',
      rulesHy: [
        'Վերջնական նպատակ (Finalidad/Objetivo): Estudiar para aprender (Սովորել սովորելու համար)։',
        'Ստացող անձ (Destinatario): Este regalo es para ti (Այս նվերը քեզ համար է)։',
        'Վերջնաժամկետ / Ժամկետ (Fecha límite): La tarea es para el lunes (Տնայինը երկուշաբթվա համար է)։',
        'Ուղղություն / Նպատակակետ (Dirección): El tren sale para Madrid (Գնացքը մեկնում է դեպի Մադրիդ)։',
        'Կարծիք (Opinión personal): Para mí, es una buena idea (Իմ կարծիքով լավ գաղափար է)։'
      ],
      examples: [
        { es: 'Estudio español para viajar a España.', hy: 'Սովորում եմ իսպաներեն Իսպանիա ճամփորդելու համար։' },
        { es: 'Este informe es para el jefe.', hy: 'Այս զեկույցը ղեկավարի համար է։' }
      ]
    },
    keyDifferencesHy: [
      'Por = ՊԱՏՃԱՌ / ԱՆՑՅԱԼ (Ինչո՞ւ) | Para = ՆՊԱՏԱԿ / ԱՊԱԳԱ (Ինչի՞ համար)',
      'Por la mañana (որոշակի ժամանակահատվածում) vs Para mañana (մինչև վաղը՝ deadline)',
      'Gracias por la ayuda (Շնորհակալություն օգնության համար) vs Una herramienta para trabajar (Աշխատանքի համար գործիք)'
    ],
    trickyCasesHy: [
      '«Trabajar por alguien» = Աշխատել մեկի փոխարեն (նրան փոխարինել)։',
      '«Trabajar para alguien» = Աշխատել մեկի մոտ (լինել նրա աշխատակիցը)։'
    ],
    quizzes: [
      {
        id: 'por_para_q1',
        type: 'fill_gap',
        promptHy: 'Ընտրեք «por» կամ «para». «Estudio mucho _____ aprobar el examen.»',
        sentenceEs: 'Estudio mucho _____ aprobar el examen.',
        answerEs: 'para',
        optionsEs: ['para', 'por'],
        translationHy: 'Շատ եմ սովորում քննությունը հանձնելու համար (նպատակ)։',
        explanationHy: 'Նպատակ ցույց տալիս օգտագործվում է «para»-ն։'
      },
      {
        id: 'por_para_q2',
        type: 'fill_gap',
        promptHy: 'Ընտրեք «por» կամ «para». «Gracias _____ invitarme a tu fiesta.»',
        sentenceEs: 'Gracias _____ invitarme a tu fiesta.',
        answerEs: 'por',
        optionsEs: ['por', 'para'],
        translationHy: 'Շնորհակալություն ինձ խնջույքիդ հրավիրելու համար (պատճառ)։',
        explanationHy: 'Շնորհակալության պատճառի համար օգտագործվում է «por»-ը։'
      }
    ]
  },
  {
    id: 'a_vs_en',
    titleEs: 'A vs En',
    titleHy: 'A և En նախդիրների տարբերությունը',
    summaryHy: '«A»-ն արտահայտում է շարժում դեպի ուղղություն (նպատակակետ), իսկ «En»-ը արտահայտում է գտնվելու վայր (ստատիկ դիրք) կամ փոխադրամիջոց։',
    item1: {
      nameEs: 'A (Շարժում)',
      rulesHy: [
        'Ուղղություն / Շարժում (Movimiento hacia): Voy a la escuela (Գնում եմ դպրոց)։',
        'Անձնական ուղիղ խնդիր (A personal): Veo a Pedro (Տեսնում եմ Պետրոյին)։',
        'Ժամ (Hora): A las cinco (Ժամը հինգին)։'
      ],
      examples: [
        { es: 'Mañana iremos a Barcelona.', hy: 'Վաղը կգնանք Բարսելոնա։' }
      ]
    },
    item2: {
      nameEs: 'EN (Ստատիկ / Փոխադրամիջոց)',
      rulesHy: [
        'Գտնվելու վայր (Lugar estático): Estoy en casa (Տանն եմ)։',
        'Փոխադրամիջոց (Medio de transporte): Viajar en coche / tren (Մեքենայով / գնացքով)։',
        'Ամիսներ և տարիներ (Meses y años): En verano / En 2024 (Ամռանը / 2024-ին)։'
      ],
      examples: [
        { es: 'El libro está en la mesa.', hy: 'Գիրքը սեղանին է։' }
      ]
    },
    keyDifferencesHy: [
      'Voy A la ciudad (Գնում եմ քաղաք - շարժում) vs Estoy EN la ciudad (Քաղաքում եմ - ստատիկ)',
      'Ir A pie (Ոտքով գնալ - բացառություն «a»-ով) vs Ir EN coche (Մեքենայով գնալ - «en»-ով)'
    ],
    trickyCasesHy: [
      '«Entrar EN un lugar» (Իսպաներենում «մտնել» բայը պահանջում է EN, ոչ թե A! e.g., Entró en la habitación).'
    ],
    quizzes: [
      {
        id: 'a_en_q1',
        type: 'fill_gap',
        promptHy: 'Ընտրեք «a» կամ «en». «Voy _____ la farmacia a comprar medicina.»',
        sentenceEs: 'Voy _____ la farmacia a comprar medicina.',
        answerEs: 'a',
        optionsEs: ['a', 'en'],
        translationHy: 'Գնում եմ դեղատուն դեղ գնելու համար։',
        explanationHy: 'Շարժում դեպի վայր պահանջում է «a»։'
      }
    ]
  },
  {
    id: 'sobre_vs_acerca_de',
    titleEs: 'Sobre vs Acerca de',
    titleHy: 'Sobre և Acerca de նախդիրների տարբերությունը',
    summaryHy: 'Երկուսն էլ նշանակում են «մասին, վերաբերյալ»։ Սակայն «sobre»-ն ունի նաև տարածական իմաստ («վրա, վերևում»), իսկ «acerca de»-ն միայն թեմատիկ «մասին» է։',
    item1: {
      nameEs: 'SOBRE',
      rulesHy: [
        '1. Վերաբերյալ / Մասին: Un libro sobre historia (Գիրք պատմության մասին)։',
        '2. Վրա (տարածական): El vaso está sobre la mesa (Բաժակը սեղանի վրա է)։',
        '3. Մոտավորապես: Llegó sobre las tres (Ժամանեց մոտավորապես ժամը երեքին)։'
      ],
      examples: [{ es: 'Hablamos sobre la película.', hy: 'Խոսեցինք ֆիլմի մասին։' }]
    },
    item2: {
      nameEs: 'ACERCA DE',
      rulesHy: [
        'ՄԻԱՅՆ «մասին/վերաբերյալ» իմաստով (ավելի պաշտոնական): Una discusión acerca de la economía.'
      ],
      examples: [{ es: 'Escribió una tesis acerca de la lingüística.', hy: 'Նա ատենախոսություն գրեց լեզվաբանության մասին։' }]
    },
    keyDifferencesHy: [
      '«El libro está sobre la mesa» (Գիրքը սեղանին է) - ՉԻ ԿԱՐԵԼԻ ասել «*acerca de la mesa»!',
      'Թեմայի մասին խոսելիս երկուսն էլ հավասարապես ճիշտ են։'
    ],
    trickyCasesHy: [],
    quizzes: []
  },
  {
    id: 'pensar_en_vs_pensar_de',
    titleEs: 'Pensar en vs Pensar de',
    titleHy: 'Pensar en vs Pensar de տարբերությունը',
    summaryHy: '«Pensar en» = Մտքում ունենալ, մտածել X-ի մասին (կենտրոնանալ)։ «Pensar de» = Կարծիք/գնահատական ունենալ X-ի վերաբերյալ։',
    item1: {
      nameEs: 'Pensar EN (Մտածել)',
      rulesHy: ['Pienso en ti todo el día (Ամբողջ օրը մտածում եմ քո մասին)։'],
      examples: [{ es: 'Estoy pensando en viajar.', hy: 'Մտածում եմ ճամփորդելու մասին։' }]
    },
    item2: {
      nameEs: 'Pensar DE (Կարծիք)',
      rulesHy: ['¿Qué piensas de este plan? (Ի՞նչ կարծիքի ես այս ծրագրի մասին)։'],
      examples: [{ es: '¿Qué piensas de él?', hy: 'Ի՞նչ ես կարծում նրա մասին։' }]
    },
    keyDifferencesHy: [
      '«¿En qué piensas?» = Ի՞նչի մասին ես մտածում (մտքերդ որտե՞ղ են)։',
      '«¿Qué piensas de esto?» = Ի՞նչ է քո կարծիքը սրա վերաբերյալ։'
    ],
    trickyCasesHy: [],
    quizzes: []
  },
  {
    id: 'alegrarse_de_vs_por',
    titleEs: 'Alegrarse de vs Alegrarse por',
    titleHy: 'Alegrarse de vs Alegrarse por տարբերությունը',
    summaryHy: '«Alegrarse de» օգտագործվում է, երբ ուրախանում ես սեփական կամ ընդհանուր իրադարձության համար։ «Alegrarse por» օգտագործվում է, երբ ուրախանում ես ՈՒՐԻՇԻ հաջողության համար (ուրիշի փոխարեն)։',
    item1: {
      nameEs: 'Alegrarse DE',
      rulesHy: ['Me alegro de verte (Ուրախ եմ քեզ տեսնելու համար)։'],
      examples: [{ es: 'Me alegro de estar aquí.', hy: 'Ուրախ եմ այստեղ լինելու համար։' }]
    },
    item2: {
      nameEs: 'Alegrarse POR',
      rulesHy: ['Me alegro por ti (Ուրախ եմ քեզ համար / քո հաջողության համար)։'],
      examples: [{ es: 'Conseguiste el trabajo, ¡me alegro mucho por ti!', hy: 'Ստացար աշխատանքը, շատ ուրախ եմ քեզ համար։' }]
    },
    keyDifferencesHy: [
      'Me alegro DE (գործողություն) vs Me alegro POR ti (անձի համար)'
    ],
    trickyCasesHy: [],
    quizzes: []
  }
];
