import { PrepositionItem, Exercise } from './types';

// Helper function to dynamically generate 30+ structured exercises for a preposition item
export function generateExercisesForPhrase(
  id: string,
  spanish: string,
  armenian: string,
  baseExamples: { es: string; hy: string }[]
): Exercise[] {
  const list: Exercise[] = [];

  // Core templates for generating diverse exercises
  baseExamples.forEach((ex, idx) => {
    const cleanEs = ex.es;
    const parts = cleanEs.split(spanish);
    const gapSentence = parts.length > 1 ? parts.join('_____') : cleanEs.replace(spanish.split(' ')[0], '_____');

    // 1. Fill gap
    list.push({
      id: `${id}-gap-${idx + 1}`,
      type: 'fill_gap',
      promptHy: `Լրացրեք բաց թողնված նախդիրը.`,
      sentenceEs: gapSentence,
      answerEs: spanish,
      optionsEs: [spanish, 'en vez de', 'por parte de', 'a pesar de', 'sin embargo'].sort(() => 0.5 - Math.random()),
      translationHy: ex.hy,
      explanationHy: `«${spanish}» կառույցը թարգմանվում է «${armenian}»։`
    });

    // 2. Translate Hy -> Es
    list.push({
      id: `${id}-trans-hy-${idx + 1}`,
      type: 'translate_hy_es',
      promptHy: `Թարգմանեք իսպաներեն. «${ex.hy}»`,
      sentenceEs: `(...)`,
      answerEs: ex.es,
      translationHy: ex.hy,
      explanationHy: `Ճիշտ ձևն է «${ex.es}», որտեղ օգտագործվում է «${spanish}» (=${armenian})։`
    });

    // 3. Translate Es -> Hy
    list.push({
      id: `${id}-trans-es-${idx + 1}`,
      type: 'translate_es_hy',
      promptHy: `Թարգմանեք հայերեն. «${ex.es}»`,
      sentenceEs: ex.es,
      answerEs: ex.hy,
      optionsEs: [ex.hy, 'Սխալ թարգմանություն 1', 'Սխալ թարգմանություն 2'],
      translationHy: ex.hy,
      explanationHy: `«${spanish}» նշանակում է «${armenian}»։`
    });

    // 4. Sentence Builder
    const words = ex.es.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!¿¡]/g, '').split(' ');
    list.push({
      id: `${id}-build-${idx + 1}`,
      type: 'build_sentence',
      promptHy: `Կազմեք նախադասությունը ճիշտ բառերի հերթականությամբ.`,
      sentenceEs: `[${words.join(' / ')}]`,
      answerEs: ex.es,
      wordsEs: [...words].sort(() => 0.5 - Math.random()),
      translationHy: ex.hy,
      explanationHy: `Նախադասությունը պետք է պարունակի «${spanish}» կառույցը։`
    });

    // 5. Voice Read
    list.push({
      id: `${id}-voice-${idx + 1}`,
      type: 'voice_read',
      promptHy: `Բարձրաձայն արտասանեք նախադասությունը իսպաներենով.`,
      sentenceEs: ex.es,
      answerEs: ex.es,
      translationHy: ex.hy,
      explanationHy: `Ուշադրություն դարձրեք «${spanish}» արտասանությանը։`
    });
  });

  // Additional thematic multiple choice quizzes & error correction exercises to reach 30+ exercises
  for (let i = 1; i <= 25; i++) {
    const exEs = baseExamples[i % baseExamples.length].es;
    const exHy = baseExamples[i % baseExamples.length].hy;

    if (i % 3 === 0) {
      list.push({
        id: `${id}-error-${i}`,
        type: 'fix_error',
        promptHy: `Գտեք և ուղղեք սխալը նախադասության մեջ.`,
        sentenceEs: exEs.replace(spanish, 'de ' + spanish),
        incorrectSentenceEs: exEs.replace(spanish, 'de ' + spanish),
        answerEs: exEs,
        translationHy: exHy,
        explanationHy: `Սխալ է ավելորդ «de» նախդիր օգտագործելը «${spanish}»-ից առաջ։`
      });
    } else if (i % 2 === 0) {
      list.push({
        id: `${id}-choice-${i}`,
        type: 'choice',
        promptHy: `Ընտրեք ճիշտ նախդիրավոր արտահայտությունը նախադասության համար.`,
        sentenceEs: exEs.replace(spanish, '______'),
        answerEs: spanish,
        optionsEs: [spanish, 'por causa de', 'a fin de', 'en contra de'],
        translationHy: exHy,
        explanationHy: `Տվյալ համատեքստում ճիշտ է «${spanish}» (${armenian})։`
      });
    } else {
      list.push({
        id: `${id}-extra-gap-${i}`,
        type: 'fill_gap',
        promptHy: `Լրացրեք նախադասությունը համապատասխան նախդիրով.`,
        sentenceEs: exEs.replace(spanish, '______'),
        answerEs: spanish,
        optionsEs: [spanish, 'en medio de', 'de parte de', 'a cambio de'],
        translationHy: exHy,
        explanationHy: `«${spanish}» արտահայտությունն ունի «${armenian}» իմաստը։`
      });
    }
  }

  return list;
}

export const PREPOSITIONAL_PHRASES: PrepositionItem[] = [
  {
    id: 'acerca_de',
    spanish: 'acerca de',
    armenian: 'մասին, վերաբերյալ',
    russian: 'о, относительно, насчет',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է որևէ թեմայի, առարկայի կամ անձի մասին խոսելիս։ Համարժեք է «sobre» նախդիրին, սակայն ավելի պաշտոնական կամ գրական է։',
    whenUsedHy: '• Գրքերի, դասախոսությունների, քննարկումների թեման նշելիս (e.g., Hablaron acerca del futuro).\n• Որևէ հարցի շուրջ տեղեկատվություն փոխանցելիս։',
    differenceHy: '«Acerca de» vs «Sobre». Երկուսն էլ նշանակում են «մասին»։ Սակայն «sobre»-ն կարող է նշանակել նաև «վրա» (տարածական), իսկ «acerca de»-ն միայն «վերաբերյալ, մասին» է։',
    commonMistakesHy: '❌ Սխալ: «Hablar acerca a algo» (Չի կարելի օգտագործել «a» նախդիրը):\n✅ Ճիշտ: «Hablar acerca de algo».',
    examples: [
      { es: 'Hablamos acerca de los planes de la empresa.', hy: 'Մենք խոսեցինք ընկերության ծրագրերի մասին։' },
      { es: 'Escribió un libro acerca de la historia de España.', hy: 'Նա գիրք գրեց Իսպանիայի պատմության մասին։' },
      { es: '¿Qué opinas acerca de este proyecto?', hy: 'Ի՞նչ ես կարծում այս նախագծի մասին։' }
    ],
    dialogue: [
      { speaker: 'Elena', es: '¿De qué trataba la reunión de ayer?', hy: 'Ինչի՞ մասին էր երեկվա ժողովը։' },
      { speaker: 'Carlos', es: 'Hablamos acerca de la nueva estrategia de marketing.', hy: 'Մենք խոսեցինք մարքեթինգային նոր ռազմավարության մասին։' }
    ],
    miniText: {
      titleEs: 'Una conferencia interesante',
      titleHy: 'Հետաքրքիր կոնֆերանս',
      textEs: 'Ayer asistí a una conferencia acerca de la inteligencia artificial. El ponente habló acerca de las oportunidades y los riesgos en el futuro.',
      textHy: 'Երեկ ես մասնակցեցի արհեստական բանականության մասին կոնֆերանսին։ Զեկուցողը խոսեց ապագայի հնարավորությունների և ռիսկերի մասին։',
      questions: [
        {
          questionHy: 'Ինչի՞ մասին էր կոնֆերանսը։',
          optionsHy: ['Արհեստական բանականության', 'Պատմության', 'Տնտեսության'],
          correctIndex: 0,
          explanationHy: 'Տեքստում ասվում է «acerca de la inteligencia artificial»։'
        }
      ]
    },
    exercises: [] // populated dynamically below
  },
  {
    id: 'con_respecto_a',
    spanish: 'con respecto a',
    armenian: 'ինչ վերաբերում է, վերաբերյալ, առնչությամբ',
    russian: 'что касается, по отношению к',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է որևէ specific թեմայի կամ հարցի վրա ուշադրություն հրավիրելու համար։ Հաճախ օգտագործվում է պաշտոնական նամակագրության մեջ։',
    whenUsedHy: '• Թեման փոխելիս կամ հստակեցնելիս (Con respecto a tu solicitud...):\n• Գործարար և ակադեմիական համատեքստում։',
    differenceHy: '«Con respecto a» և «Respecto a» նույնական են։ Սակայն երբեք չի ասվում «*en respecto a»։',
    commonMistakesHy: '❌ Սխալ: «En respecto a su carta»\n✅ Ճիշտ: «Con respecto a su carta» կամ «Respecto a su carta».',
    examples: [
      { es: 'Con respecto a su pregunta, le informamos que el plazo termina mañana.', hy: 'Ինչ վերաբերում է Ձեր հարցին, տեղեկացնում ենք, որ ժամկետն ավարտվում է վաղը։' },
      { es: 'No tengo nada que decir con respecto a ese tema.', hy: 'Ես ոչինչ չունեմ ասելու այդ թեմայի առնչությամբ։' }
    ],
    dialogue: [
      { speaker: 'Sra. García', es: '¿Tiene alguna duda con respecto al contrato?', hy: 'Ունե՞ք որևէ կասկած պայմանագրի վերաբերյալ։' },
      { speaker: 'Sr. López', es: 'No, todo está claro con respecto a las cláusulas.', hy: 'Ոչ, ամեն ինչ պարզ է կետերի առնչությամբ։' }
    ],
    miniText: {
      titleEs: 'Comunicado oficial',
      titleHy: 'Պաշտոնական հաղորդագրություն',
      textEs: 'Con respecto a las nuevas medidas de seguridad, la empresa tomará decisiones esta semana.',
      textHy: 'Ինչ վերաբերում է անվտանգության նոր միջոցներին, ընկերությունը որոշումներ կկայացնի այս շաբաթ։',
      questions: [
        {
          questionHy: 'Ե՞րբ կկայացվեն որոշումները։',
          optionsHy: ['Այս շաբաթ', 'Հաջորդ ամիս', 'Երբեք'],
          correctIndex: 0,
          explanationHy: 'Տեքստում նշված է «esta semana»։'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'respecto_a',
    spanish: 'respecto a',
    armenian: 'վերաբերյալ, նկատմամբ',
    russian: 'относительно, касательно',
    level: 'B2',
    category: 'phrase',
    explanationHy: '«Con respecto a» արտահայտության կարճ տարբերակն է, օգտագործվում է նույն իմաստով։',
    whenUsedHy: '• Նույնպես օգտագործվում է որևէ հարցի կամ թեմայի անդրադառնալիս։',
    differenceHy: '«Respecto a»-ն ավելի կարճ է, բայց ունի նույն պաշտոնական երանգը։',
    commonMistakesHy: '❌ Սխալ: «Respecto de a»\n✅ Ճիշտ: «Respecto a» կամ «Respecto de».',
    examples: [
      { es: 'Respecto a lo que dijiste antes, no estoy de acuerdo.', hy: 'Ինչ վերաբերում է նրան, ինչ ասացիր ավելի վաղ, ես համաձայն չեմ։' },
      { es: 'Tengo dudas respecto a la fecha del examen.', hy: 'Կասկածներ ունեմ քննության ամսաթվի վերաբերյալ։' }
    ],
    dialogue: [
      { speaker: 'Ana', es: '¿Qué decidieron respecto a la fiesta?', hy: 'Ի՞նչ որոշեցին խնջույքի վերաբերյալ։' },
      { speaker: 'Luis', es: 'Respecto a la fiesta, se pospuso para el sábado.', hy: 'Ինչ վերաբերում է խնջույքին, այն հետաձգվեց շաբաթ օրվան։' }
    ],
    miniText: {
      titleEs: 'El informe',
      titleHy: 'Զեկույցը',
      textEs: 'Respecto a las ventas del último trimestre, los resultados son muy positivos.',
      textHy: 'Ինչ վերաբերում է վերջին եռամսյակի վաճառքներին, արդյունքները շատ դրական են։',
      questions: [
        {
          questionHy: 'Ինչպիսի՞ն են վաճառքի արդյունքները։',
          optionsHy: ['Շատ դրական', 'Բացասական', 'Անհայտ'],
          correctIndex: 0,
          explanationHy: '«los resultados son muy positivos».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'de_acuerdo_con',
    spanish: 'de acuerdo con',
    armenian: 'համաձայն, ըստ',
    russian: 'согласно, в соответствии с',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է որևէ աղբյուրի, օրենքի, կանոնի կամ անձի կարծիքին հղում անելիս («ըստ X-ի, X-ի համաձայն»)։',
    whenUsedHy: '• Օրենքներին կամ կանոններին հղում անելիս (De acuerdo con la ley...)\n• Մարդկանց համաձայնությունը արտահայտելիս (Estoy de acuerdo con Juan).',
    differenceHy: '«De acuerdo con» (ըստ) vs «Estar de acuerdo con» (համաձայն լինել որևէ մեկի հետ)։',
    commonMistakesHy: '❌ Սխալ: «De acuerdo a» (Իսպանիայում նախընտրելի է «de acuerdo con»-ը, թեև «de acuerdo a» օգտագործվում է Լատինական Ամերիկայում):\n✅ Ճիշտ: «De acuerdo con el informe».',
    examples: [
      { es: 'De acuerdo con el informe, las ganancias aumentaron.', hy: 'Ըստ զեկույցի՝ շահույթն ավելացել է։' },
      { es: 'Estoy totalmente de acuerdo con tu propuesta.', hy: 'Ես լիովին համաձայն եմ քո առաջարկի հետ։' }
    ],
    dialogue: [
      { speaker: 'Marta', es: 'De acuerdo con las reglas, no se puede fumar aquí.', hy: 'Ըստ կանոնների՝ այստեղ չի կարելի ծխել։' },
      { speaker: 'Pedro', es: 'Entendido, lo siento.', hy: 'Հասկացա, ներողություն։' }
    ],
    miniText: {
      titleEs: 'Normativa de la escuela',
      titleHy: 'Դպրոցի կանոնակարգը',
      textEs: 'De acuerdo con el reglamento escolar, los estudiantes deben llegar a tiempo.',
      textHy: 'Ըստ դպրոցական կանոնակարգի՝ աշակերտները պետք է ժամանակին ժամանեն։',
      questions: [
        {
          questionHy: 'Ի՞նչ են պարտավոր անել աշակերտները։',
          optionsHy: ['Ժամանակին ժամանել', 'Ուշանալ', 'Տանը մնալ'],
          correctIndex: 0,
          explanationHy: '«deben llegar a tiempo».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'de_camino_a',
    spanish: 'de camino a',
    armenian: 'դեպի ճանապարհին, ճանապարհին դեպի',
    russian: 'por el camino a, en dirección a',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս, որ անձը կամ օբյեկտը գտնվում է որևէ վայր գնալու ընթացքում/ճանապարհին։',
    whenUsedHy: '• Տեղաշարժվելիս (Estoy de camino a casa = Տան ճանապարհին եմ)։',
    differenceHy: '«De camino a» (ճանապարհին դեպի) vs «En camino a» (նույնպես հաճախ օգտագործվում է, սակայն «de camino a»-ն ավելի իսպանական է)։',
    commonMistakesHy: '❌ Սխալ: «De camino hacia a casa»\n✅ Ճիշտ: «De camino a casa».',
    examples: [
      { es: 'Estoy de camino a la oficina, llego en 10 minutos.', hy: 'Ես գրասենյակի ճանապարհին եմ, կհասնեմ 10 րոպեից։' },
      { es: 'Compré pan de camino a casa.', hy: 'Տան ճանապարհին հաց գնեցի։' }
    ],
    dialogue: [
      { speaker: 'Pablo', es: '¿Dónde estás?', hy: 'Որտե՞ղ ես։' },
      { speaker: 'Maria', es: 'Estoy de camino a tu casa.', hy: 'Ես քո տան ճանապարհին եմ։' }
    ],
    miniText: {
      titleEs: 'El viaje diario',
      titleHy: 'Ամենօրյա ճանապարհը',
      textEs: 'Todos los días, de camino al trabajo, me compro un café en la esquina.',
      textHy: 'Ամեն օր, աշխատանքի ճանապարհին, ես սուրճ եմ գնում անկյունից։',
      questions: [
        {
          questionHy: 'Ի՞նչ է գնում աշխատանքի ճանապարհին։',
          optionsHy: ['Սուրճ', 'Թեյ', 'Գիրք'],
          correctIndex: 0,
          explanationHy: '«me compro un café».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'de_cara_a',
    spanish: 'de cara a',
    armenian: 'ընդառաջ, նկատի ունենալով (ապագան), դեպի',
    russian: 'с учетом, в преддверии, перед лицом',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է ապագա իրադարձությանն ընդառաջ նախապատրաստվելիս կամ դեպի որևէ իրադարձություն ուղղված լինելիս։',
    whenUsedHy: '• Պլանավորման, քննությունների կամ ընտրությունների նախօրեին (De cara al futuro...):',
    differenceHy: '«De cara a»-ն ուղղված է դեպի ապագա իրադարձություն, մինչդեռ «frente a»-ն ֆիզիկապես «դիմաց» է։',
    commonMistakesHy: '❌ Սխալ: «En cara a»\n✅ Ճիշտ: «De cara a».',
    examples: [
      { es: 'Tenemos que prepararnos de cara al examen final.', hy: 'Մենք պետք է պատրաստվենք ավարտական քննությանն ընդառաջ։' },
      { es: 'De cara al próximo año, planeamos expandir el negocio.', hy: 'Հաջորդ տարվան ընդառաջ՝ ծրագրում ենք ընդլայնել բիզնեսը։' }
    ],
    dialogue: [
      { speaker: 'Director', es: '¿Cuáles son los planes de cara al verano?', hy: 'Որո՞նք են ծրագրերը ամռանն ընդառաջ։' },
      { speaker: 'Empleado', es: 'Lanzaremos la nueva campaña publicitaria.', hy: 'Մենք կմեկնարկենք նոր գովազդային արշավը։' }
    ],
    miniText: {
      titleEs: 'Preparativos',
      titleHy: 'Նախապատրաստություններ',
      textEs: 'El equipo entrenó duro de cara al partido decisivo del domingo.',
      textHy: 'Թիմը պինդ մարզվեց կիրակի օրվա վճռորոշ խաղին ընդառաջ։',
      questions: [
        {
          questionHy: 'Ե՞րբ է խաղը։',
          optionsHy: ['Կիրակի', 'Շաբաթ', 'Երկուշաբթի'],
          correctIndex: 0,
          explanationHy: '«del domingo».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'de_parte_de',
    spanish: 'de parte de',
    armenian: '-ից (անունից), կողմից',
    russian: 'от имени, со стороны',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է հեռախոսազանգերի կամ ուղերձների ժամանակ, երբ հարցնում կամ ասում են, թե ում կողմից/անունից է փոխանցումը։',
    whenUsedHy: '• Հեռախոսով՝ ¿De parte de quién? (Ո՞ւմ կողմից է / Ո՞վ է հարցնում):\n• Նվեր կամ ողջույն փոխանցելիս (Un saludo de parte de María).',
    differenceHy: '«De parte de» (ում կողմից) vs «Por parte de» (որևէ կողմից/ընտանիքի կողմից)։',
    commonMistakesHy: '❌ Սխալ: «Desde parte de Juan»\n✅ Ճիշտ: «De parte de Juan».',
    examples: [
      { es: '¿De parte de quién, por favor?', hy: 'Ո՞ւմ անունից/կողմից է, խնդրում եմ։' },
      { es: 'Te traigo este regalo de parte de tu abuela.', hy: 'Ես քեզ այս նվերն եմ բերում տատիկիդ կողմից։' }
    ],
    dialogue: [
      { speaker: 'Secretaria', es: '¿De parte de quién la llamada?', hy: 'Ո՞ւմ կողմից է զանգը։' },
      { speaker: 'Cliente', es: 'De parte de Carlos Gómez.', hy: 'Կառլոս Գոմեսի կողմից։' }
    ],
    miniText: {
      titleEs: 'Un mensaje sorpresivo',
      titleHy: 'Անակնկալ հաղորդագրություն',
      textEs: 'Hoy recibí flores en el trabajo. Venían de parte de mis compañeros de equipo.',
      textHy: 'Այսօր աշխատավայրում ծաղիկներ ստացա։ Դրանք իմ թիմակիցների կողմից էին։',
      questions: [
        {
          questionHy: 'Ո՞վ էր ուղարկել ծաղիկները։',
          optionsHy: ['Թիմակիցները', 'Ընտանիքը', 'Անծանոթը'],
          correctIndex: 0,
          explanationHy: '«de parte de mis compañeros».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'de_pie',
    spanish: 'de pie',
    armenian: 'ոտքի վրա, կանգնած',
    russian: 'стоя, на ногах',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Նկարագրում է մարմնի դիրքը՝ ոտքի վրա գտնվելը (կանգնած)։',
    whenUsedHy: '• «Estar de pie» (կանգնած լինել), «Ponerse de pie» (ոտքի կանգնել)։',
    differenceHy: '«De pie» (կանգնած) vs «A pie» (ոտքով քայլելով)։',
    commonMistakesHy: '❌ Սխալ: «Voy a la escuela de pie» (ոտքով գնալը «a pie» է):\n✅ Ճիշտ: «Estuve de pie dos horas» (երկու ժամ կանգնած էի)։',
    examples: [
      { es: 'Tuvimos que viajar de pie porque el autobús estaba lleno.', hy: 'Ստիպված էինք ոտքի վրա երթևեկել, որովհետև ավտոբուսը լիքն էր։' },
      { es: 'Todos se pusieron de pie cuando entró el presidente.', hy: 'Բոլորը ոտքի կանգնեցին, երբ ներս մտավ նախագահը։' }
    ],
    dialogue: [
      { speaker: 'Luis', es: '¿Estás cansado?', hy: 'Հոգնա՞ծ ես։' },
      { speaker: 'Ana', es: 'Sí, he estado de pie todo el día.', hy: 'Այո, ամբողջ օրը ոտքի վրա եմ եղել։' }
    ],
    miniText: {
      titleEs: 'En el concierto',
      titleHy: 'Համերգին',
      textEs: 'El concierto duró tres horas y la gente estuvo de pie bailando todo el tiempo.',
      textHy: 'Համերգը տևեց երեք ժամ, և մարդիկ ամբողջ ընթացքում ոտքի վրա պարում էին։',
      questions: [
        {
          questionHy: 'Ինչպե՞ս էին մարդիկ համերգին։',
          optionsHy: ['Ոտքի վրա', 'Նստած', 'Քնած'],
          correctIndex: 0,
          explanationHy: '«estuvo de pie».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'de_memoria',
    spanish: 'de memoria',
    armenian: 'անգիր, հիշողությամբ',
    russian: 'наизусть, по памяти',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս որևէ բան անգիր իմանալը կամ առանց գրառումներին նայելու վերարտադրելը։',
    whenUsedHy: '• Saber de memoria (անգիր իմանալ), aprender de memoria (անգիր սովորել)։',
    differenceHy: '«De memoria» (անգիր) vs «En la memoria» (հիշողության մեջ)։',
    commonMistakesHy: '❌ Սխալ: «Aprender por memoria»\n✅ Ճիշտ: «Aprender de memoria».',
    examples: [
      { es: 'Se sabe el poema de memoria.', hy: 'Նա բանաստեղծությունը անգիր գիտի։' },
      { es: 'Recitó los números de teléfono de memoria.', hy: 'Նա հեռախոսահամարներն արտասանեց հիշողությամբ (անգիր)։' }
    ],
    dialogue: [
      { speaker: 'Profesor', es: '¿Se saben la lección de memoria?', hy: 'Դասն անգիր գիտե՞ք։' },
      { speaker: 'Alumno', es: 'Sí, profesor, la estudié mucho.', hy: 'Այո, պարոն ուսուցիչ, շատ եմ սովորել։' }
    ],
    miniText: {
      titleEs: 'El actor',
      titleHy: 'Դերասանը',
      textEs: 'El actor se aprendió todo el guión de memoria en solo dos días.',
      textHy: 'Դերասանը ամբողջ սցենարն անգիր սովորեց ընդամենը երկու օրում։',
      questions: [
        {
          questionHy: 'Որքա՞ն ժամանակում սովորեց սցենարը։',
          optionsHy: ['Երկու օրում', 'Երկու շաբաթում', 'Մեկ ամսում'],
          correctIndex: 0,
          explanationHy: '«en solo dos días».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'de_repente',
    spanish: 'de repente',
    armenian: 'հանկարծ, հանկարծակի',
    russian: 'вдруг, внезапно',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Արտահայտում է հանկարծակի, չսպասված գործողություն կամ իրադարձություն։',
    whenUsedHy: '• Պատմություններում կամ առօրյա խոսքում հանկարծակի փոփոխություն ցույց տալիս։',
    differenceHy: '«De repente» (հանկարծ) vs «De pronto» (նույնպես հանկարծ)։ Երկուսն էլ հոմանիշներ են։',
    commonMistakesHy: '❌ Սխալ: «En repente»\n✅ Ճիշտ: «De repente».',
    examples: [
      { es: 'Estábamos caminando y de repente empezó a llover.', hy: 'Մենք քայլում էինք, և հանկարծ անձրև սկսվեց։' },
      { es: 'De repente, la luz se apagó en toda la casa.', hy: 'Հանկարծ ամբողջ տանը լույսն անջատվեց։' }
    ],
    dialogue: [
      { speaker: 'Sara', es: '¿Qué pasó en la película?', hy: 'Ի՞նչ պատահեց ֆիլմում։' },
      { speaker: 'David', es: 'De repente apareció el monstruo.', hy: 'Հանկարծ հայտնվեց հրեշը։' }
    ],
    miniText: {
      titleEs: 'Una tormenta imprevista',
      titleHy: 'Անսպասելի փոթորիկ',
      textEs: 'Hacía un buen día en la playa. De repente, el cielo se cubrió de nubes negras.',
      textHy: 'Լողափում լավ օր էր։ Հանկարծ երկինքը ծածկվեց սև ամպերով։',
      questions: [
        {
          questionHy: 'Ի՞նչ պատահեց եղանակի հետ։',
          optionsHy: ['Հանկարծ ամպամած դարձավ', 'Արև ծագեց', 'Ձյուն եկավ'],
          correctIndex: 0,
          explanationHy: '«de repente, el cielo se cubrió de nubes».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'de_vez_en_cuando',
    spanish: 'de vez en cuando',
    armenian: 'ժամանակ առ ժամանակ, երբեմն',
    russian: 'время от времени, иногда',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Արտահայտում է ոչ կանոնավոր, երբեմն կրկնվող գործողություններ։',
    whenUsedHy: '• Հաճախականություն նշելիս (A veces, de vez en cuando)։',
    differenceHy: '«De vez en cuando» (ժամանակ առ ժամանակ) vs «Siempre» (միշտ) / «Nunca» (երբեք)։',
    commonMistakesHy: '❌ Սխալ: «De vez a cuando»\n✅ Ճիշտ: «De vez en cuando».',
    examples: [
      { es: 'Voy al cine de vez en cuando.', hy: 'Ժամանակ առ ժամանակ կինո եմ գնում։' },
      { es: 'Nos llamamos de vez en cuando para saber cómo estamos.', hy: 'Ժամանակ առ ժամանակ զանգահարում ենք միմյանց՝ իմանալու, թե ինչպես ենք։' }
    ],
    dialogue: [
      { speaker: 'Carlos', es: '¿Comes comida rápida?', hy: 'Արագ սնունդ ուտո՞ւմ ես։' },
      { speaker: 'Lucía', es: 'Solo de vez en cuando, no muy seguido.', hy: 'Միայն ժամանակ առ ժամանակ, ոչ շատ հաճախ։' }
    ],
    miniText: {
      titleEs: 'Hábitos saludables',
      titleHy: 'Առողջ սովորություններ',
      textEs: 'Pablo come sano casi siempre, pero de vez en cuando se da un gusto y come pastel.',
      textHy: 'Պաբլոն գրեթե միշտ առողջ է սնվում, բայց ժամանակ առ ժամանակ իրեն թույլ է տալիս տորթ ուտել։',
      questions: [
        {
          questionHy: 'Որքա՞ն հաճախ է Պաբլոն տորթ ուտում։',
          optionsHy: ['Ժամանակ առ ժամանակ', 'Ամեն օր', 'Երբեք'],
          correctIndex: 0,
          explanationHy: '«de vez en cuando».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'de_ahora_en_adelante',
    spanish: 'de ahora en adelante',
    armenian: 'այսուհետ, այսուհետև',
    russian: 'отныне, впредь, с этого момента',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս ներկա պահից սկսած ապագայում գործող կանոն կամ որոշում։',
    whenUsedHy: '• Նոր սովորություն կամ կանոն սահմանելիս։',
    differenceHy: '«De ahora en adelante» (այսուհետ) vs «Hasta ahora» (մինչ այժմ)։',
    commonMistakesHy: '❌ Սխալ: «Desde ahora a adelante»\n✅ Ճի什տ: «De ahora en adelante».',
    examples: [
      { es: 'De ahora en adelante estudiaré español todos los días.', hy: 'Այսուհետ ես ամեն օր իսպաներեն կսովորեմ։' },
      { es: 'De ahora en adelante cerraremos la oficina a las seis.', hy: 'Այսուհետ գրասենյակը կփակենք ժամը վեցին։' }
    ],
    dialogue: [
      { speaker: 'Madre', es: 'Has llegado tarde otra vez.', hy: 'Կրկին ուշացել ես։' },
      { speaker: 'Hijo', es: 'Lo siento, de ahora en adelante llegaré temprano.', hy: 'Ներիր, այսուհետ շուտ կգամ։' }
    ],
    miniText: {
      titleEs: 'Una nueva vida',
      titleHy: 'Նոր կյանք',
      textEs: 'Marta decidió cambiar sus hábitos. De ahora en adelante irá al gimnasio por las mañanas.',
      textHy: 'Մարտան որոշեց փոխել իր սովորությունները։ Այսուհետ նա առավոտյան կգնա մարզասրահ։',
      questions: [
        {
          questionHy: 'Ե՞րբ է Մարտան գնալու մարզասրահ։',
          optionsHy: ['Առավոտյան', 'Երեկոյան', 'Գիշերը'],
          correctIndex: 0,
          explanationHy: '«por las mañanas».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'a_pesar_de',
    spanish: 'a pesar de',
    armenian: 'չնայած, հակառակ',
    russian: 'несмотря на, вопреки',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Արտահայտում է զիջողական հարաբերություն (զիջական նախադասություն)։ Ցույց է տալիս, որ գործողությունը տեղի է ունենում խոչընդոտի առկայության դեպքում։',
    whenUsedHy: '• «A pesar de + sustantivo / infinitivo» (A pesar de la lluvia / A pesar de estudiar mucho).\n• «A pesar de que + indicativo/subjuntivo».',
    differenceHy: '«A pesar de» (դրվում է գոյականից/անորոշ դերբայից առաջ) vs «A pesar de que» (դրվում է դիմավոր բայից առաջ)։',
    commonMistakesHy: '❌ Սխալ: «A pesar de que la lluvia»\n✅ Ճիշտ: «A pesar de la lluvia» կամ «A pesar de que llovía».',
    examples: [
      { es: 'Salimos a pasear a pesar de la lluvia.', hy: 'Մենք գնացինք զբոսնելու՝ չնայած անձրևին։' },
      { es: 'A pesar de estar cansado, siguió trabajando.', hy: 'Չնայած հոգնած լինելուն՝ նա շարունակեց աշխատել։' }
    ],
    dialogue: [
      { speaker: 'Juan', es: '¿Ganaron el partido?', hy: 'Հաղթե՞ցիք խաղում։' },
      { speaker: 'Pedro', es: 'Sí, ganamos a pesar de jugar con diez jugadores.', hy: 'Այո, հաղթեցինք՝ չնայած տասը խաղացողով խաղալուն։' }
    ],
    miniText: {
      titleEs: 'El éxito de Sofía',
      titleHy: 'Սոֆիայի հաջողությունը',
      textEs: 'Sofía aprobó el examen difícil a pesar de no haber tenido mucho tiempo para repasar.',
      textHy: 'Սոֆիան հանձնեց դժվար քննությունը՝ չնայած կրկնելու համար շատ ժամանակ չունենալուն։',
      questions: [
        {
          questionHy: 'Հանձնե՞ց արդյոք քննությունը։',
          optionsHy: ['Այո, aprobación', 'Ոչ, կտրվեց', 'Չմասնակցեց'],
          correctIndex: 0,
          explanationHy: '«Sofía aprobó el examen».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'a_causa_de',
    spanish: 'a causa de',
    armenian: 'պատճառով, հետևանքով',
    russian: 'из-за, по причине',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս գործողության կամ իրադարձության պատճառը (հաճախ չեզոք կամ բացասական պատճառ)։',
    whenUsedHy: '• «A causa de + sustantivo» (A causa del tráfico...).',
    differenceHy: '«A causa de» (պատճառով - չեզոք/բացասական) vs «Gracias a» (շնորհիվ - դրական պատճառ)։',
    commonMistakesHy: '❌ Սխալ: «A causa que»\n✅ Ճիշտ: «A causa de que» կամ «a causa de».',
    examples: [
      { es: 'El vuelo se retrasó a causa del mal tiempo.', hy: 'Թռիչքը հետաձգվեց վատ եղանակի պատճառով։' },
      { es: 'Llegó tarde a causa del tráfico en el centro.', hy: 'Նա ուշացավ կենտրոնում երթևեկության պատճառով։' }
    ],
    dialogue: [
      { speaker: 'Mario', es: '¿Por qué cerraron la calle?', hy: 'Ինչո՞ւ փակեցին փողոցը։' },
      { speaker: 'Elena', es: 'A causa de las obras de reparación.', hy: 'Վերանորոգման աշխատանքների պատճառով։' }
    ],
    miniText: {
      titleEs: 'Cancelación del evento',
      titleHy: 'Միջոցառման չեղարկումը',
      textEs: 'El concierto al aire libre se canceló a causa de la fuerte tormenta.',
      textHy: 'Բացօթյա համերգը չեղարկվեց ուժեղ փոթորկի պատճառով։',
      questions: [
        {
          questionHy: 'Ինչո՞ւ չեղարկվեց համերգը։',
          optionsHy: ['Փոթորկի պատճառով', 'Տոմսերի չվաճառվելու պատճառով', 'Երգչի հիվանդության պատճառով'],
          correctIndex: 0,
          explanationHy: '«a causa de la fuerte tormenta».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'a_diferencia_de',
    spanish: 'a diferencia de',
    armenian: 'ի տարբերություն, տարբերվելով',
    russian: 'в отличие от',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է երկու անձանց, առարկաների կամ իրավիճակների միջև տարբերությունը ընդգծելու համար։',
    whenUsedHy: '• A diferencia de ti, yo prefiero el té (Ի տարբերություն քեզ...).',
    differenceHy: '«A diferencia de» (ի տարբերություն) vs «Al contrario de» (ի հակադրություն/ընդհակառակը)։',
    commonMistakesHy: '❌ Սխալ: «En diferencia de»\n✅ Ճիշտ: «A diferencia de».',
    examples: [
      { es: 'A diferencia de su hermano, Laura es muy extrovertida.', hy: 'Ի տարբերություն իր եղբոր՝ Լաուրան շատ շփվող է։' },
      { es: 'A diferencia de España, aquí el invierno es helado.', hy: 'Ի տարբերություն Իսպանիայի՝ այստեղ ձմեռը սառնամանիքային է։' }
    ],
    dialogue: [
      { speaker: 'Lucas', es: 'Me encanta madrugar.', hy: 'Սիրում եմ վաղ արթնանալ։' },
      { speaker: 'Mateo', es: 'A diferencia de ti, yo prefiero dormir hasta tarde.', hy: 'Ի տարբերություն քեզ՝ ես նախընտրում եմ ուշ քնել։' }
    ],
    miniText: {
      titleEs: 'Dos ciudades',
      titleHy: 'Երկու քաղաք',
      textEs: 'Madrid es ruidosa y viva. A diferencia de Madrid, este pequeño pueblo es muy tranquilo.',
      textHy: 'Մադրիդը աղմկոտ է և կենսուրախ։ Ի տարբերություն Մադրիդի՝ այս փոքրիկ գյուղը շատ հանգիստ է։',
      questions: [
        {
          questionHy: 'Ինչպիսի՞ն է գյուղը։',
          optionsHy: ['Շատ հանգիստ', 'Աղմկոտ', 'Մեծ'],
          correctIndex: 0,
          explanationHy: '«este pequeño pueblo es muy tranquilo».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'a_favor_de',
    spanish: 'a favor de',
    armenian: 'օգտին, ի պաշտպանություն',
    russian: 'в пользу, за',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Արտահայտում է աջակցություն կամ կողմ լինելը որևէ գաղափարի, որոշման կամ թեկնածուի։',
    whenUsedHy: '• Estoy a favor de la propuesta (Ես կողմ եմ / օգտին եմ առաջարկի)։',
    differenceHy: '«A favor de» (կողմ/օգտին) vs «En contra de» (դեմ)։',
    commonMistakesHy: '❌ Սխալ: «En favor a»\n✅ Ճիշտ: «A favor de».',
    examples: [
      { es: 'La mayoría votó a favor de la nueva ley.', hy: 'Մեծամասնությունը քվեարկեց նոր օրենքի օգտին։' },
      { es: 'Estoy totalmente a favor de cuidar el medio ambiente.', hy: 'Ես լիովին կողմ եմ շրջակա միջավայրի պահպանմանը։' }
    ],
    dialogue: [
      { speaker: 'Periodista', es: '¿Está usted a favor de la medida?', hy: 'Դուք կողմ ե՞ք այդ միջոցառմանը։' },
      { speaker: 'Ciudadano', es: 'Sí, estoy totalmente a favor de ella.', hy: 'Այո, ես լիովին դրա օգտին եմ։' }
    ],
    miniText: {
      titleEs: 'El debate',
      titleHy: 'Բանավեճը',
      textEs: 'En el debate, muchos estudiantes hablaron a favor de mejorar la biblioteca.',
      textHy: 'Բանավեճի ընթացքում շատ ուսանողներ խոսեցին գրադարանի բարելավման օգտին։',
      questions: [
        {
          questionHy: 'Ինչի՞ օգտին խոսեցին ուսանողները։',
          optionsHy: ['Գրադարանի բարելավման', 'Դպրոցը փակելու', 'Քննությունները չեղարկելու'],
          correctIndex: 0,
          explanationHy: '«a favor de mejorar la biblioteca».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'en_contra_de',
    spanish: 'en contra de',
    armenian: 'դեմ, ընդդեմ',
    russian: 'против, вопреки',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Արտահայտում է անհամաձայնություն, դիմադրություն կամ հակառակություն որևէ բանի կամ մեկի։',
    whenUsedHy: '• Votar en contra de la propuesta (Քվեարկել առաջարկին դեմ)։',
    differenceHy: '«En contra de» (դեմ) vs «A favor de» (օգտին)։',
    commonMistakesHy: '❌ Սխալ: «En contra a»\n✅ Ճիշտ: «En contra de».',
    examples: [
      { es: 'Manifestaron en contra de la subida de impuestos.', hy: 'Նրանք ցույց արեցին հարկերի բարձրացման դեմ։' },
      { es: 'Es peligroso ir en contra de la corriente.', hy: 'Հոսանքին ընդդեմ գնալը վտանգավոր է։' }
    ],
    dialogue: [
      { speaker: 'Ana', es: '¿Qué opinas del proyecto?', hy: 'Ի՞նչ ես կարծում նախագծի մասին։' },
      { speaker: 'Tomas', es: 'Estoy en contra de cambiar el diseño actual.', hy: 'Ես դեմ եմ ընթացիկ դիզայնը փոխելուն։' }
    ],
    miniText: {
      titleEs: 'La votación',
      titleHy: 'Քվեարկությունը',
      textEs: 'Algunos vecinos votaron en contra de construir un aparcamiento en el parque.',
      textHy: 'Որոշ հարևաններ քվեարկեցին այգում ավտոկայանատեղի կառուցելուն դեմ։',
      questions: [
        {
          questionHy: 'Ինչի՞ն դեմ քվեարկեցին հարևանները։',
          optionsHy: ['Ավտոկայանատեղի կառուցելուն', 'Ծառեր տնկելուն', 'Այգին մաքրելուն'],
          correctIndex: 0,
          explanationHy: '«en contra de construir un aparcamiento».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'en_vez_de',
    spanish: 'en vez de',
    armenian: 'փոխարեն',
    russian: 'вместо того para, вместо',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է փոխարինում ցույց տալու համար՝ «այս բանի փոխարեն այլ բան»։',
    whenUsedHy: '• «En vez de + infinitivo» (En vez de estudiar, juega = Սովորելու փոխարեն խաղում է)։',
    differenceHy: '«En vez de» և «En lugar de» լիովին հոմանիշներ են։',
    commonMistakesHy: '❌ Սխալ: «En vez a»\n✅ Ճիշտ: «En vez de».',
    examples: [
      { es: 'Deberías beber agua en vez de refrescos.', hy: 'Դու պետք է ջուր խմես գազավորված ըմպելիքների փոխարեն։' },
      { es: 'En vez de quejarte, busca una solución.', hy: 'Բողոքելու փոխարեն լուծում գտիր։' }
    ],
    dialogue: [
      { speaker: 'Madre', es: '¿Por qué estás viendo televisión?', hy: 'Ինչո՞ւ ես հեռուստացույց նայում։' },
      { speaker: 'Hijo', es: 'En vez de ver la tele, debería hacer los deberes, ¿verdad?', hy: 'Հեռուստացույց նայելու փոխարեն պետք է տնայիններն անեի, չէ՞։' }
    ],
    miniText: {
      titleEs: 'Cambio de planes',
      titleHy: 'Ծրագրերի փոփոխություն',
      textEs: 'En vez de ir a la playa, decidimos visitar el museo por el mal tiempo.',
      textHy: 'Լողափ գնալու փոխարեն՝ վատ եղանակի պատճառով որոշեցինք այցելել թանգարան։',
      questions: [
        {
          questionHy: 'Ու՞ր գնացին ի վերջո։',
          optionsHy: ['Թանգարան', 'Լողափ', 'Տուն'],
          correctIndex: 0,
          explanationHy: '«decidimos visitar el museo».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'en_lugar_de',
    spanish: 'en lugar de',
    armenian: 'տեղը, փոխարեն',
    russian: 'вместо',
    level: 'B1',
    category: 'phrase',
    explanationHy: '«En vez de»-ի նույնանիշն է, ցույց է տալիս այլընտրանքային ընտրություն կամ փոխարինում։',
    whenUsedHy: '• En lugar de comprar un coche, alquiló uno (Մեքենա գնելու փոխարեն...).',
    differenceHy: 'Լիովին փոխարինելի է «en vez de» արտահայտության հետ։',
    commonMistakesHy: '❌ Սխալ: «En lugar a»\n✅ Ճիշտ: «En lugar de».',
    examples: [
      { es: 'Usó aceite de oliva en lugar de mantequilla.', hy: 'Նա կարագի փոխարեն (տեղը) ձիթայուղ օգտագործեց։' },
      { es: 'En lugar de enfadarte, intenta comprenderlo.', hy: 'Բարկանալու փոխարեն՝ փորձիր հասկանալ նրան։' }
    ],
    dialogue: [
      { speaker: 'Camarero', es: '¿Desea algo de postre?', hy: 'Ցանկանո՞ւմ եք որևէ աղանդեր։' },
      { speaker: 'Cliente', es: 'Quiero fruta en lugar de pastel, por favor.', hy: 'Տորթի փոխարեն միրգ կուզեի, խնդրում եմ։' }
    ],
    miniText: {
      titleEs: 'Decisiones sanas',
      titleHy: 'Առողջ որոշումներ',
      textEs: 'En lugar de tomar el ascensor, Pedro sube las escaleras todos los días.',
      textHy: 'Վերելակից օգտվելու փոխարեն Պետրոն ամեն օր աստիճաններով է բարձրանում։',
      questions: [
        {
          questionHy: 'Ինչպե՞ս է Պետրոն բարձրանում։',
          optionsHy: ['Աստիճաններով', 'Վերելակով', 'Էսկալատորով'],
          correctIndex: 0,
          explanationHy: '«sube las escaleras».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'en_torno_a',
    spanish: 'en torno a',
    armenian: 'շուրջ, մոտավորապես, վերաբերյալ',
    russian: 'вокруг, около, относительно',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս մոտավոր քանակ/թիվ կամ որևէ թեմայի շուրջ քննարկում։',
    whenUsedHy: '• En torno a cien personas (Մոտ հարյուր մարդ)։\n• El debate giró en torno a la economía (Բանավեճը պտտվում էր տնտեսության շուրջ)։',
    differenceHy: '«En torno a» (մոտավորապես / շուրջ) vs «Alrededor de» (նույնպես մոտավորապես/շուրջ)։',
    commonMistakesHy: '❌ Սխալ: «En torno de» (Իսպաներենում ճիշտ է «en torno a»):\n✅ Ճիշտ: «En torno a las cinco».',
    examples: [
      { es: 'La reunión duró en torno a dos horas.', hy: 'Ժողովը տևեց մոտավորապես երկու ժամ։' },
      { es: 'La discusión se centró en torno a las nuevas reformas.', hy: 'Քննարկումը կենտրոնացավ նոր բարեփոխումների շուրջ։' }
    ],
    dialogue: [
      { speaker: 'Periodista', es: '¿Cuántas personas asistieron?', hy: 'Քանի՞ մարդ է մասնակցել։' },
      { speaker: 'Organizador', es: 'Asistieron en torno a quinientas personas.', hy: 'Մասնակցեց մոտավորապես հինգ հարյուր մարդ։' }
    ],
    miniText: {
      titleEs: 'El seminario',
      titleHy: 'Սեմինարը',
      textEs: 'Las conversaciones giraron en torno a la sostenibilidad medioambiental.',
      textHy: 'Զրույցները պտտվում էին բնապահպանական կայունության շուրջ։',
      questions: [
        {
          questionHy: 'Ինչի՞ շուրջ էին զրույցները։',
          optionsHy: ['Բնապահպանական կայունության', 'Սպորտի', 'Երաժշտության'],
          correctIndex: 0,
          explanationHy: '«en torno a la sostenibilidad».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'en_cuanto_a',
    spanish: 'en cuanto a',
    armenian: 'ինչ վերաբերում է, մասով',
    russian: 'что касается, относительно',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է նոր թեմայի անցնելիս կամ կոնկրետ կետի վրա ուշադրություն սևեռելիս։',
    whenUsedHy: '• En cuanto al precio, es razonable (Ինչ վերաբերում է գնին, այն ողջամիտ է)։',
    differenceHy: '«En cuanto a» (ինչ վերաբերում է) vs «En cuanto + subjuntivo» (հենց որ...)։ Ուշադիր եղեք «a»-ի առկայությանը։',
    commonMistakesHy: '❌ Սխալ: «En cuanto de mi opinión»\n✅ Ճիշտ: «En cuanto a mi opinión».',
    examples: [
      { es: 'En cuanto al presupuesto, ya está aprobado.', hy: 'Ինչ վերաբերում է բյուջեին, այն արդեն հաստատված է։' },
      { es: 'En cuanto a mí, prefiero quedarme en casa.', hy: 'Ինչ վերաբերում է ինձ, ես նախընտրում եմ մնալ տանը։' }
    ],
    dialogue: [
      { speaker: 'Profesor', es: 'En cuanto al examen final, será el próximo lunes.', hy: 'Ինչ վերաբերում է ավարտական քննությանը, այն կլինի հաջորդ երկուշաբթի։' },
      { speaker: 'Estudiante', es: '¿Entrarán todos los capítulos?', hy: 'Բոլոր գլուխները ներառված կլինե՞ն։' }
    ],
    miniText: {
      titleEs: 'Planes de vacaciones',
      titleHy: 'Արձակուրդային ծրագրեր',
      textEs: 'En cuanto al alojamiento, reservamos un hotel cerca del mar.',
      textHy: 'Ինչ վերաբերում է կացարանին, մենք հյուրանոց ամրագրեցինք ծովի մոտ։',
      questions: [
        {
          questionHy: 'Ի՞նչ ամրագրեցին կացարանի մասով։',
          optionsHy: ['Հյուրանոց ծովի մոտ', 'Տուն լեռներում', 'Վրան'],
          correctIndex: 0,
          explanationHy: '«reservamos un hotel cerca del mar».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'en_medio_de',
    spanish: 'en medio de',
    armenian: 'մեջտեղում, մեջ, ընթացքում',
    russian: 'посреди, в середине, среди',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս գտնվելու վայրը կամ իրավիճակը աղմուկի, իրադարձությունների կամ առարկաների կենտրոնում/մեջտեղում։',
    whenUsedHy: '• En medio de la plaza (Հրապարակի մեջտեղում)։\n• En medio del caos (Քաոսի մեջ)։',
    differenceHy: '«En medio de» (մեջտեղում) vs «Entre» (երկու կամ ավելի բաների միջև)։',
    commonMistakesHy: '❌ Սխալ: «En medio a la calle»\n✅ Ճիշտ: «En medio de la calle».',
    examples: [
      { es: 'Había un árbol grande en medio del jardín.', hy: 'Այգու մեջտեղում մի մեծ ծառ կար։' },
      { es: 'Se despertó en medio de la noche.', hy: 'Նա արթնացավ գիշերվա կեսին (մեջտեղում)։' }
    ],
    dialogue: [
      { speaker: 'Pedro', es: '¿Dónde dejaste el coche?', hy: 'Որտե՞ղ թողեցիր մեքենան։' },
      { speaker: 'Juan', es: 'Se averió en medio de la carretera.', hy: 'Այն փչացավ ճանապարհի մեջտեղում։' }
    ],
    miniText: {
      titleEs: 'Perdidos en el bosque',
      titleHy: 'Մոլորված անտառում',
      textEs: 'Los excursionistas se encontraron en medio de una densa niebla.',
      textHy: 'Արշավականները հայտնվեցին թանձր մառախուղի մեջ։',
      questions: [
        {
          questionHy: 'Ինչի՞ մեջ հայտնվեցին արշավականները։',
          optionsHy: ['Թանձր մառախուղի', 'Անձրևի', 'Կրակի'],
          correctIndex: 0,
          explanationHy: '«en medio de una densa niebla».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'en_funcion_de',
    spanish: 'en función de',
    armenian: 'կախված, համեմատ, ըստ',
    russian: 'в зависимости от',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Արտահայտում է կախվածություն որևէ փոփոխականից կամ պայմանից։',
    whenUsedHy: '• El precio varía en función de la temporada (Գինը փոխվում է կախված սեզոնից)։',
    differenceHy: '«En función de» (ըստ/կախված) vs «Dependiendo de» (նույնպես կախված)։',
    commonMistakesHy: '❌ Սխալ: «En función a»\n✅ Ճիշտ: «En función de».',
    examples: [
      { es: 'El sueldo cambia en función de la experiencia.', hy: 'Աշխատավարձը փոխվում է կախված փորձից։' },
      { es: 'Tomaremos una decisión en función de los resultados.', hy: 'Որոշում կկայացնենք՝ ելնելով արդյունքներից (ըստ արդյունքների)։' }
    ],
    dialogue: [
      { speaker: 'Cliente', es: '¿Cuánto cuesta el viaje?', hy: 'Որքա՞ն արժե ճամփորդությունը։' },
      { speaker: 'Agente', es: 'Varía en función de las fechas elegidas.', hy: 'Փոխվում է՝ կախված ընտրված ամսաթվերից։' }
    ],
    miniText: {
      titleEs: 'Estrategia comercial',
      titleHy: 'Առևտրային ռազմավարություն',
      textEs: 'La empresa ajusta sus precios en función de la demanda del mercado.',
      textHy: 'Ընկերությունը ճշգրտում է իր գները՝ կախված շուկայի պահանջարկից։',
      questions: [
        {
          questionHy: 'Ինչի՞ց են կախված գները։',
          optionsHy: ['Շուկայի պահանջարկից', 'Եղանակից', 'Աշխատակիցների թվից'],
          correctIndex: 0,
          explanationHy: '«en función de la demanda».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'en_compania_de',
    spanish: 'en compañía de',
    armenian: 'ուղեկցությամբ, հետ (ընկերակցությամբ)',
    russian: 'в компании, junto con, en presencia de',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս ուրիշ մարդկանց հետ լինելը կամ ուղեկցվելը։ Պաշտոնական է «con»-ի համեմատ։',
    whenUsedHy: '• Viajó en compañía de su familia (Ճամփորդեց ընտանիքի ուղեկցությամբ)։',
    differenceHy: '«En compañía de» (ուղեկցությամբ) vs «Con» (հետ)։',
    commonMistakesHy: '❌ Սխալ: «En compañía con»\n✅ Ճիշտ: «En compañía de».',
    examples: [
      { es: 'Pasó las vacaciones en compañía de sus amigos.', hy: 'Արձակուրդն անցկացրեց ընկերների ուղեկցությամբ։' },
      { es: 'El presidente llegó en compañía de sus ministros.', hy: 'Նախագահը ժամանեց իր նախարարների ուղեկցությամբ։' }
    ],
    dialogue: [
      { speaker: 'Periodista', es: '¿Con quién viaja el artista?', hy: 'Ո՞ւմ հետ է ճամփորդում արտիստը։' },
      { speaker: 'Representante', es: 'Viaja en compañía de su banda completa.', hy: 'Ճամփորդում է իր ամբողջ խմբի ուղեկցությամբ։' }
    ],
    miniText: {
      titleEs: 'Una velada agradable',
      titleHy: 'Հաճելի երեկո',
      textEs: 'Cenaron en un restaurante exclusivo en compañía de viejos amigos.',
      textHy: 'Նրանք ընթրեցին էքսկլյուզիվ ռեստորանում հին ընկերների ուղեկցությամբ։',
      questions: [
        {
          questionHy: 'Ո՞ւմ հետ ընթրեցին։',
          optionsHy: ['Հին ընկերների', 'Մենակ', 'Անծանոթների'],
          correctIndex: 0,
          explanationHy: '«en compañía de viejos amigos».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'en_busca_de',
    spanish: 'en busca de',
    armenian: 'փնտրտուքով, փնտրելով',
    russian: 'в поисках',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Արտահայտում է որևէ բան կամ մեկին գտնելու նպատակով ընթացքը։',
    whenUsedHy: '• Fueron en busca de trabajo (Գնացին աշխատանքի փնտրտուքով)։',
    differenceHy: '«En busca de» (փնտրելով - նախդիր) vs «Buscar» (փնտրել - բայ)։',
    commonMistakesHy: '❌ Սխալ: «En buscar de»\n✅ Ճիշտ: «En busca de».',
    examples: [
      { es: 'Viajaron a la capital en busca de mejores oportunidades.', hy: 'Նրանք մեկնեցին մայրաքաղաք ավելի լավ հնարավորությունների փնտրտուքով։' },
      { es: 'El perro corrió en busca de su dueño.', hy: 'Շունը վազեց իր տիրոջ փնտրտուքով։' }
    ],
    dialogue: [
      { speaker: 'Elena', es: '¿A dónde van tan de prisa?', hy: 'Ո՞ւր են գնում այդքան շտապ։' },
      { speaker: 'Raúl', es: 'Van en busca del perro que se perdió.', hy: 'Գնում են կորած շան փնտրտուքով։' }
    ],
    miniText: {
      titleEs: 'Nuevos horizontes',
      titleHy: 'Նոր հորիզոններ',
      textEs: 'Muchos jóvenes emigran en busca de un futuro próspero.',
      textHy: 'Շատ երիտասարդներ արտագաղթում են բարգավաճ ապագայի փնտրտուքով։',
      questions: [
        {
          questionHy: 'Ինչի՞ փնտրտուքով են արտագաղթում։',
          optionsHy: ['Բարգավաճ ապագայի', 'Արկածների', 'Հանգստի'],
          correctIndex: 0,
          explanationHy: '«en busca de un futuro próspero».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'por_medio_de',
    spanish: 'por medio de',
    armenian: 'միջոցով, միջնորդությամբ',
    russian: 'посредством, с помощью',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս որևէ գործիք, մեթոդ կամ միջնորդ, որի միջոցով իրականացվում է գործողությունը։',
    whenUsedHy: '• Se comunicaron por medio de cartas (Հաղորդակցվեցին նամակների միջոցով)։',
    differenceHy: '«Por medio de» (միջոցով) vs «A través de» (միջով/միջոցով)։',
    commonMistakesHy: '❌ Սխալ: «Por medio a»\n✅ Ճիշտ: «Por medio de».',
    examples: [
      { es: 'Nos enviaron los documentos por medio de un mensajero.', hy: 'Փաստաթղթերը մեզ ուղարկեցին սուրհանդակի միջոցով։' },
      { es: 'Resolvieron el conflicto por medio del diálogo.', hy: 'Հակամարտությունը լուծեցին երկխոսության միջոցով։' }
    ],
    dialogue: [
      { speaker: 'Profesor', es: '¿Cómo enviarán los ejercicios?', hy: 'Ինչպե՞ս եք ուղարկելու վարժությունները։' },
      { speaker: 'Alumno', es: 'Se los enviaremos por medio del correo electrónico.', hy: 'Կուղարկենք Ձեզ էլեկտրոնային փոստի միջոցով։' }
    ],
    miniText: {
      titleEs: 'Comunicación moderna',
      titleHy: 'Ժամանակակից հաղորդակցություն',
      textEs: 'Hoy en día nos conectamos con el mundo por medio de la tecnología.',
      textHy: 'Այսօր մենք կապվում ենք աշխարհի հետ տեխնոլոգիայի միջոցով։',
      questions: [
        {
          questionHy: 'Ինչի՞ միջոցով ենք կապվում աշխարհի հետ։',
          optionsHy: ['Տեխնոլոգիայի', 'Նամակների', 'Հեռագրերի'],
          correctIndex: 0,
          explanationHy: '«por medio de la tecnología».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'por_culpa_de',
    spanish: 'por culpa de',
    armenian: 'մեղքով, պատճառով (բացասական)',
    russian: 'из-за (по вине)',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է, երբ պատճառը կոնկրետ որևէ մեկի կամ բանի մեղքով է (բացասական երանգավորում)։',
    whenUsedHy: '• Llegué tarde por culpa del tráfico / por culpa tuya (Ուշացա քո մեղքով)։',
    differenceHy: '«Por culpa de» (մեղքով - բացասական) vs «Gracias a» (շնորհիվ - դրական)։',
    commonMistakesHy: '❌ Սխալ: «Por la culpa a»\n✅ Ճիշտ: «Por culpa de».',
    examples: [
      { es: 'Perdimos el tren por culpa de tu retraso.', hy: 'Մենք կորցրինք գնացքը քո ուշացման մեղքով։' },
      { es: 'No pudimos salir por culpa del mal tiempo.', hy: 'Չկարողացանք դուրս գալ վատ եղանակի մեղքով։' }
    ],
    dialogue: [
      { speaker: 'Andrés', es: '¿Por qué estás enfadado?', hy: 'Ինչո՞ւ ես բարկացած։' },
      { speaker: 'Beatriz', es: 'Por culpa de Juan perdimos el partido.', hy: 'Խուանի մեղքով կորցրինք խաղը։' }
    ],
    miniText: {
      titleEs: 'Un error costoso',
      titleHy: 'Թանկարժեք սխալ',
      textEs: 'El proyecto se canceló por culpa de una mala planificación financiera.',
      textHy: 'Նախագիծը չեղարկվեց վատ ֆինանսական պլանավորման մեղքով։',
      questions: [
        {
          questionHy: 'Ինչո՞ւ չեղարկվեց նախագիծը։',
          optionsHy: ['Վատ պլանավորման մեղքով', 'Ժամանակ չլինելու պատճառով', 'Կադրերի պակասից'],
          correctIndex: 0,
          explanationHy: '«por culpa de una mala planificación».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'por_parte_de',
    spanish: 'por parte de',
    armenian: 'կողմից (ընտանիքի, անձի, կազմակերպության)',
    russian: 'со стороны',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Օգտագործվում է որևէ կողմի (ընտանիքի ճյուղ, իշխանություններ, անձինք) վերաբերելիս։',
    whenUsedHy: '• Mi abuelo por parte de madre (Մայրական կողմի պապիկս)։\n• Hubo apoyo por parte del gobierno (Կառավարության կողմից աջակցություն կար)։',
    differenceHy: '«Por parte de» (որևէ կողմից) vs «De parte de» (ումից/ում անունից)։',
    commonMistakesHy: '❌ Սխալ: «En parte de mi madre»\n✅ Ճիշտ: «Por parte de mi madre».',
    examples: [
      { es: 'Tengo tres primos por parte de mi padre.', hy: 'Ես երեք զարմիկ ունեմ հայրական կողմից։' },
      { es: 'Hubo protestas por parte de los trabajadores.', hy: 'Բողոքներ եղան աշխատողների կողմից։' }
    ],
    dialogue: [
      { speaker: 'Laura', es: '¿Conoces a tu familia en España?', hy: 'Ճանաչո՞ւմ ես Իսպանիայի ընտանիքիդ։' },
      { speaker: 'Diego', es: 'Sí, a mis tíos por parte de madre.', hy: 'Այո, մայրական կողմի մորաքույրներիս ու քեռիներիս։' }
    ],
    miniText: {
      titleEs: 'Reconciliación',
      titleHy: 'Հաշտեցում',
      textEs: 'Hubo una buena disposición por parte de ambas empresas para llegar a un acuerdo.',
      textHy: 'Երկու ընկերությունների կողմից էլ լավ պատրաստակամություն կար համաձայնության գալու համար։',
      questions: [
        {
          questionHy: 'Ո՞ւմ կողմից կար պատրաստակամություն։',
          optionsHy: ['Երկու ընկերությունների կողմից էլ', 'Միայն մեկ ընկերության', 'Ոչ ոքի'],
          correctIndex: 0,
          explanationHy: '«por parte de ambas empresas».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'por_motivo_de',
    spanish: 'por motivo de',
    armenian: 'առիթով, պատճառով (պաշտոնական)',
    russian: 'по случаю, по причине',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Պաշտոնական արտահայտություն, որն արտահայտում է որևէ տոնի, իրադարձության կամ պատճառի առիթով լինելը։',
    whenUsedHy: '• Cerrado por motivo de fiestas (Փակ է տոների առիթով)։',
    differenceHy: '«Por motivo de» (առիթով) vs «Con motivo de» (նույնպես առիթով - շատ նման են)։',
    commonMistakesHy: '❌ Սխալ: «Por el motivo a»\n✅ Ճիշտ: «Por motivo de».',
    examples: [
      { es: 'La tienda permanecerá cerrada por motivo de vacaciones.', hy: 'Խանութը փակ կմնա արձակուրդի առիթով (պատճառով)։' },
      { es: 'Se canceló el evento por motivo de fuerza mayor.', hy: 'Միջոցառումը չեղարկվեց անհաղթահարելի ուժի (ֆորս-մաժորի) պատճառով։' }
    ],
    dialogue: [
      { speaker: 'Cliente', es: '¿Por qué no abren hoy?', hy: 'Ինչո՞ւ այսօր չեն բացվում։' },
      { speaker: 'Empleado', es: 'Por motivo del festivo nacional.', hy: 'Ազգային տոնի առիթով։' }
    ],
    miniText: {
      titleEs: 'Aviso importante',
      titleHy: 'Կարևոր ծանուցում',
      textEs: 'La calle estará cortada al tráfico por motivo de las celebraciones de la ciudad.',
      textHy: 'Փողոցը փակ կլինի երթևեկության համար քաղաքի տոնակատարությունների առիթով։',
      questions: [
        {
          questionHy: 'Ինչո՞ւ է փողոցը փակ։',
          optionsHy: ['Տոնակատարությունների առիթով', 'Վթարի պատճառով', 'Անձրևի պատճառով'],
          correctIndex: 0,
          explanationHy: '«por motivo de las celebraciones».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'por_razon_de',
    spanish: 'por razón de',
    armenian: 'պատճառով, հիման վրա (իրավաբանական/պաշտոնական)',
    russian: 'по причине, en razón de',
    level: 'C1',
    category: 'phrase',
    explanationHy: 'Շատ պաշտոնական կամ իրավաբանական արտահայտություն, որը ցույց է տալիս հիմնավորված պատճառ։',
    whenUsedHy: '• Sin discriminación por razón de sexo o raza (Առանց սեռական կամ ռասայական պատճառով/հիման վրա խտրականության)։',
    differenceHy: '«Por razón de»-ն ավելի շատ օրենքներում և պաշտոնական տեքստերում է օգտագործվում։',
    commonMistakesHy: '❌ Սխալ: «Por la razón a»\n✅ Ճիշտ: «Por razón de».',
    examples: [
      { es: 'Nadie puede ser discriminado por razón de su origen.', hy: 'Ոչ ոք չի կարող խտրականության ենթարկվել իր ծագման պատճառով (հիման վրա)։' },
      { es: 'Ausente por razón de salud.', hy: 'Բացակայում է առողջական պատճառով։' }
    ],
    dialogue: [
      { speaker: 'Abogado', es: 'La demanda fue rechazada por razón de forma.', hy: 'Հայցը մերժվեց ձևական պատճառով։' },
      { speaker: 'Juez', es: 'Así es, según el artículo 12.', hy: 'Այդպես է, ըստ 12-րդ հոդվածի։' }
    ],
    miniText: {
      titleEs: 'Derechos fundamentales',
      titleHy: 'Հիմնարար իրավունքներ',
      textEs: 'La constitución garantiza la igualdad sin distinción por razón de nacimiento.',
      textHy: 'Սահմանադրությունը երաշխավորում է հավասարություն՝ առանց ծննդյան պատճառով (հիման վրա) տարբերակման։',
      questions: [
        {
          questionHy: 'Ի՞նչ է երաշխավորում սահմանադրությունը։',
          optionsHy: ['Հավասարություն', 'Անհավասարություն', 'Տուգանքներ'],
          correctIndex: 0,
          explanationHy: '«garantiza la igualdad».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'gracias_a',
    spanish: 'gracias a',
    armenian: 'շնորհիվ',
    russian: 'благодаря',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս դրական պատճառ կամ գործոն, որի աջակցությամբ հասել են հաջողության։',
    whenUsedHy: '• Gracias a tu ayuda (Քո օգնության շնորհիվ)։',
    differenceHy: '«Gracias a» (շնորհիվ - դրական) vs «Por culpa de» (մեղքով - բացասական)։',
    commonMistakesHy: '❌ Սխալ: «Gracias por tu ayuda logré el trabajo» (նախադասության մեջ «շնորհիվ»-ը «gracias a» է):\n✅ Ճիշտ: «Gracias a tu ayuda logré el trabajo».',
    examples: [
      { es: 'Aprobé el examen gracias a tu explicación.', hy: 'Ես հանձնեցի քննությունը քո բացատրության շնորհիվ։' },
      { es: 'Gracias a las nuevas tecnologías, el trabajo es más fácil.', hy: 'Նոր տեխնոլոգիաների շնորհիվ աշխատանքն ավելի հեշտ է։' }
    ],
    dialogue: [
      { speaker: 'Valeria', es: '¡Encontré mi perro!', hy: 'Ես գտա իմ շանը։' },
      { speaker: 'Daniel', es: '¡Qué bien! Gracias a las redes sociales, todo fue más rápido.', hy: 'Ինչ լավ է։ Սոցիալական ցանցերի շնորհիվ ամեն ինչ ավելի արագ էր։' }
    ],
    miniText: {
      titleEs: 'La recuperación',
      titleHy: 'Ապաքինումը',
      textEs: 'El paciente se recuperó rápidamente gracias a los cuidados de los médicos.',
      textHy: 'Հիվանդը արագ ապաքինվեց բժիշկների խնամքի շնորհիվ։',
      questions: [
        {
          questionHy: 'Ո՞ւմ խնամքի շնորհիվ ապաքինվեց։',
          optionsHy: ['Բժիշկների', 'Հարևանների', 'Իր կամքի'],
          correctIndex: 0,
          explanationHy: '«gracias a los cuidados de los médicos».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'debido_a',
    spanish: 'debido a',
    armenian: 'պատճառով, հետևանքով (չեզոք/պաշտոնական)',
    russian: 'из-за, в связи с',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Արտահայտում է պատճառահետևանքային կապ։ Գրական և պաշտոնական է։',
    whenUsedHy: '• Debido a problemas técnicos (Տեխնիկական խնդիրների պատճառով)։',
    differenceHy: '«Debido a» (պատճառով) vs «Debido a que + verbo» (քանի որ / այն պատճառով, որ...)։',
    commonMistakesHy: '❌ Սխալ: «Debido de»\n✅ Ճիշտ: «Debido a».',
    examples: [
      { es: 'El concierto se aplazó debido a la lluvia.', hy: 'Համերգը հետաձգվեց անձրևի պատճառով։' },
      { es: 'Debido a su esfuerzo, consiguió el puesto.', hy: 'Իր ջանքերի պատճառով (շնորհիվ) նա ստացավ պաշտոնը։' }
    ],
    dialogue: [
      { speaker: 'Locutor', es: 'El tráfico está lento debido a un accidente.', hy: 'Երթևեկությունը դանդաղ է վթարի պատճառով։' },
      { speaker: 'Conductor', es: 'Tomaremos una ruta alternativa.', hy: 'Այլընտրանքային երթուղի կնտրենք։' }
    ],
    miniText: {
      titleEs: 'Cierre temporal',
      titleHy: 'Ժամանակավոր փակում',
      textEs: 'El museo estará cerrado debido a las obras de restauración.',
      textHy: 'Թանգարանը փակ կլինի վերականգնման աշխատանքների պատճառով։',
      questions: [
        {
          questionHy: 'Ինչո՞ւ է թանգարանը փակ։',
          optionsHy: ['Վերականգնման աշխատանքների պատճառով', 'Տոնական օրվա պատճառով', 'Տիրոջ բացակայության պատճառով'],
          correctIndex: 0,
          explanationHy: '«debido a las obras de restauración».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'junto_a',
    spanish: 'junto a',
    armenian: 'կողքին, մոտ, հետ միասին',
    russian: 'рядом с, вместе с',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս մոտ ֆիզիկական տեղադրություն կամ միասին լինելը։',
    whenUsedHy: '• Vive junto al parque (Ապրում է այգու կողքին)։\n• Trabajó junto a su padre (Աշխատեց հոր հետ միասին)։',
    differenceHy: '«Junto a» (կողքին/հետ) vs «Junto con» (նույնպես հետ միասին)։ «Junto a»-ն ավելի շատ տարածական է։',
    commonMistakesHy: '❌ Սխալ: «Junto de la casa»\n✅ Ճիշտ: «Junto a la casa».',
    examples: [
      { es: 'La farmacia está junto al supermercado.', hy: 'Դեղատունը սուպերմարկետի կողքին է։' },
      { es: 'Estuvo sentado junto a su mejor amigo.', hy: 'Նա նստած էր իր լավագույն ընկերոջ կողքին։' }
    ],
    dialogue: [
      { speaker: 'Carmen', es: '¿Dónde pusiste las llaves?', hy: 'Որտե՞ղ դրեցիր բանալիները։' },
      { speaker: 'Javier', es: 'Están junto a la lámpara.', hy: 'Դրանք ճրագի (լամպի) կողքին են։' }
    ],
    miniText: {
      titleEs: 'La casa del lago',
      titleHy: 'Լճափի տունը',
      textEs: 'Tienen una hermosa casa construida junto a un lago tranquilo.',
      textHy: 'Նրանք ունեն գեղեցիկ տուն՝ կառուցված հանգիստ լճի կողքին։',
      questions: [
        {
          questionHy: 'Որտե՞ղ է կառուցված տունը։',
          optionsHy: ['Լճի կողքին', 'Լեռան վրա', 'Քաղաքի կենտրոնում'],
          correctIndex: 0,
          explanationHy: '«junto a un lago».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'frente_a',
    spanish: 'frente a',
    armenian: 'դիմաց, առջևում, համեմատած',
    russian: 'перед, напротив, по сравнению с',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս դեմ-դիմաց տեղադրություն կամ դիմակայություն/համեմատություն։',
    whenUsedHy: '• Mi casa está frente al parque (Իմ տունը այգու դիմաց է)։\n• Frente a los problemas, hay que ser fuerte (Խնդիրների առջև պետք է ուժեղ լինել)։',
    differenceHy: '«Frente a» (դիմաց - տարածական/համեմատական) vs «Enfrente de» (միայն տարածական դիմաց)։',
    commonMistakesHy: '❌ Սխալ: «Frente de la tienda»\n✅ Ճիշտ: «Frente a la tienda» կամ «Enfrente de la tienda».',
    examples: [
      { es: 'El hotel está situado frente a la playa.', hy: 'Հյուրանոցը գտնվում է լողափի դիմաց։' },
      { es: 'Frente a las dificultades, nunca se rindió.', hy: 'Դժվարությունների առջև նա երբեք չհանձնվեց։' }
    ],
    dialogue: [
      { speaker: 'Turista', es: '¿Dónde está el museo?', hy: 'Որտե՞ղ է թանգարանը։' },
      { speaker: 'Guía', es: 'Está justo frente a la catedral.', hy: 'Այն ուղիղ տաճարի դիմաց է։' }
    ],
    miniText: {
      titleEs: 'El reto',
      titleHy: 'Մարտահրավերը',
      textEs: 'Frente al nuevo desafío, el equipo demostró su gran capacidad de trabajo.',
      textHy: 'Նոր մարտահրավերի առջև թիմը ցույց տվեց աշխատելու իր մեծ կարողությունը։',
      questions: [
        {
          questionHy: 'Ի՞նչ ցույց տվեց թիմը։',
          optionsHy: ['Աշխատելու մեծ կարողությունը', 'Վախ', 'Անտարբերություն'],
          correctIndex: 0,
          explanationHy: '«demostró su gran capacidad».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'lejos_de',
    spanish: 'lejos de',
    armenian: 'հեռու (-ից)',
    russian: 'далеко от',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս մեծ տարածություն որևէ կետից կամ հեռու լինելը իրականությունից/արդյունքից։',
    whenUsedHy: '• La escuela está lejos de aquí (Դպրոցը հեռու է այստեղից)։',
    differenceHy: '«Lejos de» (հեռու) vs «Cerca de» (մոտ)։',
    commonMistakesHy: '❌ Սխալ: «Lejos a la ciudad»\n✅ Ճիշտ: «Lejos de la ciudad».',
    examples: [
      { es: 'Vivo muy lejos de mi trabajo.', hy: 'Ես ապրում եմ իմ աշխատանքից շատ հեռու։' },
      { es: 'Lejos de enfadarse, se echó a reír.', hy: 'Բարկանալուց հեռու լինելով (փոխանակ բարկանալու)՝ նա ծիծաղեց։' }
    ],
    dialogue: [
      { speaker: 'Sofia', es: '¿Tu casa está cerca?', hy: 'Տունդ մո՞տ է։' },
      { speaker: 'Mateo', es: 'No, está muy lejos de aquí.', hy: 'Ոչ, այստեղից շատ հեռու է։' }
    ],
    miniText: {
      titleEs: 'Tranquilidad',
      titleHy: 'Հանգստություն',
      textEs: 'Construyeron una cabaña lejos del ruido de la gran ciudad.',
      textHy: 'Նրանք հյուղակ կառուցեցին մեծ քաղաքի աղմուկից հեռու։',
      questions: [
        {
          questionHy: 'Որտե՞ղ կառուցեցին հյուղակը։',
          optionsHy: ['Քաղաքի աղմուկից հեռու', 'Քաղաքի կենտրոնում', 'Մետրոյի մոտ'],
          correctIndex: 0,
          explanationHy: '«lejos del ruido de la gran ciudad».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'cerca_de',
    spanish: 'cerca de',
    armenian: 'մոտ, մոտակայքում',
    russian: 'около, вблизи, близко к',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս փոքր տարածություն կամ մոտավոր քանակ/ժամանակ։',
    whenUsedHy: '• Cerca de la estación (Կայարանի մոտ)։\n• Había cerca de cien personas (Մոտ հարյուր մարդ կար)։',
    differenceHy: '«Cerca de» (մոտ) vs «Lejos de» (հեռու)։',
    commonMistakesHy: '❌ Սխալ: «Cerca a mi casa» (Իսպանիայում միշտ «de» է օգտագործվում):\n✅ Ճիշտ: «Cerca de mi casa».',
    examples: [
      { es: 'Hay un restaurante muy bueno cerca de aquí.', hy: 'Այստեղից մոտ մի շատ լավ ռեստորան կա։' },
      { es: 'Eran cerca de las tres de la tarde.', hy: 'Ցերեկվա մոտ ժամը երեքն էր։' }
    ],
    dialogue: [
      { speaker: 'Turista', es: '¿Hay una farmacia cerca de aquí?', hy: 'Այստեղից մոտ դեղատուն կա՞։' },
      { speaker: 'Vecino', es: 'Sí, hay una a dos manzanas.', hy: 'Այո, կա մեկը երկու թաղամաս այն կողմ։' }
    ],
    miniText: {
      titleEs: 'Un buen lugar',
      titleHy: 'Լավ տեղ',
      textEs: 'El hotel está ubicado cerca del centro histórico, así que podemos ir a pie.',
      textHy: 'Հյուրանոցը գտնվում է պատմական կենտրոնի մոտ, ուստի կարող ենք ոտքով գնալ։',
      questions: [
        {
          questionHy: 'Ինչպե՞ս կարող են գնալ կենտրոն։',
          optionsHy: ['Ոտքով', 'Տաքսիով', 'Ավտոբուսով'],
          correctIndex: 0,
          explanationHy: '«podemos ir a pie».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'al_lado_de',
    spanish: 'al lado de',
    armenian: 'կողքին, կից',
    russian: 'рядом с, возле',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս անմիջապես կողքին/կից գտնվելու վայրը։',
    whenUsedHy: '• Mi oficina está al lado del banco (Իմ գրասենյակը բանկի կողքին է)։',
    differenceHy: '«Al lado de» (անմիջապես կողքին) vs «Cerca de» (մոտակայքում, պարտադիր չէ անմիջապես կից)։',
    commonMistakesHy: '❌ Սխալ: «Al lado a mi amigo»\n✅ Ճիշտ: «Al lado de mi amigo».',
    examples: [
      { es: 'Siéntate al lado de mí.', hy: 'Նստիր իմ կողքին։' },
      { es: 'El parque está al lado de la escuela.', hy: 'Այգին դպրոցի կողքին է։' }
    ],
    dialogue: [
      { speaker: 'Ana', es: '¿Dónde está el pan?', hy: 'Որտե՞ղ է հացը։' },
      { speaker: 'Luis', es: 'Está en la mesa, al lado del queso.', hy: 'Սեղանին է, պանրի կողքին։' }
    ],
    miniText: {
      titleEs: 'Vecinos',
      titleHy: 'Հարևաններ',
      textEs: 'Pedro vive al lado de la casa de sus abuelos y los visita todos los días.',
      textHy: 'Պետրոն ապրում է իր տատիկ-պապիկի տան կողքին և այցելում է նրանց ամեն օր։',
      questions: [
        {
          questionHy: 'Ո՞ւմ տան կողքին է ապրում Պետրոն։',
          optionsHy: ['Տատիկ-պապիկի', 'Ուսուցչի', 'Ընկերոջ'],
          correctIndex: 0,
          explanationHy: '«al lado de la casa de sus abuelos».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'alrededor_de',
    spanish: 'alrededor de',
    armenian: 'շուրջը, մոտավորապես',
    russian: 'вокруг, около',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս շրջանաձև տեղադրություն կամ մոտավոր քանակ/ժամանակ։',
    whenUsedHy: '• Corrieron alrededor del parque (Վազեցին այգու շուրջը)։\n• Llegó alrededor de las diez (Ժամանեց մոտավորապես ժամը տասին)։',
    differenceHy: '«Alrededor de» (շուրջը/մոտավորապես) vs «En torno a» (նույնպես մոտավորապես/շուրջ)։',
    commonMistakesHy: '❌ Սխալ: «Alrededor a la mesa»\n✅ Ճիշտ: «Alrededor de la mesa».',
    examples: [
      { es: 'Todos se sentaron alrededor de la mesa.', hy: 'Բոլորը նստեցին սեղանի շուրջը։' },
      { es: 'Cuesta alrededor de cincuenta euros.', hy: 'Արժե մոտավորապես հիսուն եվրո։' }
    ],
    dialogue: [
      { speaker: 'Madre', es: '¿Dónde están los niños?', hy: 'Որտե՞ղ են երեխաները։' },
      { speaker: 'Padre', es: 'Están jugando alrededor del árbol.', hy: 'Խաղում են ծառի շուրջը։' }
    ],
    miniText: {
      titleEs: 'La fogata',
      titleHy: 'Խարույկը',
      textEs: 'Por la noche, los jóvenes cantaron canciones sentados alrededor de la fogata.',
      textHy: 'Գիշերը երիտասարդները երգեր երգեցին՝ նստած խարույկի շուրջը։',
      questions: [
        {
          questionHy: 'Ինչի՞ շուրջն էին նստած երիտասարդները։',
          optionsHy: ['Խարույկի', 'Սեղանի', 'Լճի'],
          correctIndex: 0,
          explanationHy: '«alrededor de la fogata».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'a_traves_de',
    spanish: 'a través de',
    armenian: 'միջով, միջոցով',
    russian: 'через, сквозь, посредством',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս տարածության միջով անցնելը կամ որևէ միջոցով արդյունքի հասնելը։',
    whenUsedHy: '• Mirar a través de la ventana (Նայել պատուհանի միջով)։\n• Aprender a través de la práctica (Սովորել պրակտիկայի միջոցով)։',
    differenceHy: '«A través de» (միջով/միջոցով) vs «Por» (միջով - ճանապարհ)։',
    commonMistakesHy: '❌ Սխալ: «A través del de la ventana»\n✅ Ճիշտ: «A través de la ventana».',
    examples: [
      { es: 'El sol brillaba a través de la ventana.', hy: 'Արևը շողում էր պատուհանի միջով։' },
      { es: 'Nos conocimos a través de un amigo común.', hy: 'Մենք ծանոթացանք ընդհանուր ընկերոջ միջոցով։' }
    ],
    dialogue: [
      { speaker: 'Elena', es: '¿Cómo supiste la noticia?', hy: 'Ինչպե՞ս իմացար նորությունը։' },
      { speaker: 'David', es: 'Me enteré a través de las redes sociales.', hy: 'Իմացա սոցիալական ցանցերի միջոցով։' }
    ],
    miniText: {
      titleEs: 'Un paisaje hermoso',
      titleHy: 'Գեղեցիկ բնապատկեր',
      textEs: 'Desde el tren podíamos ver las montañas a través de los cristales de las ventanas.',
      textHy: 'Գնացքից մենք կարող էինք տեսնել լեռները պատուհանների ապակիների միջով։',
      questions: [
        {
          questionHy: 'Ինչի՞ միջով էին տեսնում լեռները։',
          optionsHy: ['Պատուհանների ապակիների', 'Դռան', 'Հեռադիտակի'],
          correctIndex: 0,
          explanationHy: '«a través de los cristales».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'a_lo_largo_de',
    spanish: 'a lo largo de',
    armenian: 'երկայնքով, ընթացքում (ժամանակային/տարածական)',
    russian: 'вдоль, на протяжении',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս երկարություն փողոցի/գետի երկայնքով կամ ժամանակաշրջանի ընթացքում։',
    whenUsedHy: '• Caminamos a lo largo de la playa (Քայլեցինք լողափի երկայնքով)։\n• A lo largo del año (Տարվա ընթացքում)։',
    differenceHy: '«A lo largo de» (երկայնքով/ընթացքում) vs «Durante» (ընթացքում)։',
    commonMistakesHy: '❌ Սխալ: «A lo largo a la calle»\n✅ Ճիշտ: «A lo largo de la calle».',
    examples: [
      { es: 'Hay muchos árboles a lo largo del río.', hy: 'Գետի երկայնքով շատ ծառեր կան։' },
      { es: 'Ha aprendido mucho a lo largo de este curso.', hy: 'Նա շատ բան է սովորել այս դասընթացի ընթացքում։' }
    ],
    dialogue: [
      { speaker: 'Guía', es: 'Caminaremos a lo largo del paseo marítimo.', hy: 'Մենք կքայլենք ծովափնյա ծեմբի երկայնքով։' },
      { speaker: 'Turista', es: '¡Genial! Me encanta el mar.', hy: 'Հիանալի է։ Ես սիրում եմ ծովը։' }
    ],
    miniText: {
      titleEs: 'Un año de cambios',
      titleHy: 'Փոփոխությունների տարի',
      textEs: 'A lo largo de los últimos meses, la ciudad ha cambiado notablemente.',
      textHy: 'Վերջին ամիսների ընթացքում քաղաքը նկատելիորեն փոխվել է։',
      questions: [
        {
          questionHy: 'Ե՞րբ է փոխվել քաղաքը։',
          optionsHy: ['Վերջին ամիսների ընթացքում', 'Երեկ', 'Հարյուր տարի առաջ'],
          correctIndex: 0,
          explanationHy: '«a lo largo de los últimos meses».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'con_motivo_de',
    spanish: 'con motivo de',
    armenian: 'առիթով, կապակցությամբ',
    russian: 'по случаю, en razón de',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Պաշտոնական արտահայտություն, որն օգտագործվում է որևէ տոնի կամ իրադարձության առիթով/կապակցությամբ։',
    whenUsedHy: '• Con motivo de su cumpleaños, organizó una fiesta (Իր ծննդյան առիթով...).',
    differenceHy: '«Con motivo de» (առիթով/կապակցությամբ) vs «Por motivo de» (նույնպես առիթով/պատճառով)։',
    commonMistakesHy: '❌ Սխալ: «Con el motivo a»\n✅ Ճիշտ: «Con motivo de».',
    examples: [
      { es: 'Con motivo del aniversario, habrá un gran concierto.', hy: 'Տարեդարձի առիթով (կապակցությամբ) մեծ համերգ կլինի։' },
      { es: 'Le enviamos una felicitación con motivo de su boda.', hy: 'Մենք նրան շնորհավորանք ուղարկեցինք նրա հարսանիքի առիթով։' }
    ],
    dialogue: [
      { speaker: 'Alcalde', es: 'Con motivo del día de la ciudad, decoraremos las calles.', hy: 'Քաղաքի օրվա առիթով մենք կզարդարենք փողոցները։' },
      { speaker: 'Asistente', es: 'Todo estará listo para el viernes.', hy: 'Ամեն ինչ պատրաստ կլինի ուրբաթ օրվան։' }
    ],
    miniText: {
      titleEs: 'La cena gala',
      titleHy: 'Գալա ընթրիքը',
      textEs: 'Con motivo de la inauguración del hotel, se ofreció una cena muy elegante.',
      textHy: 'Հյուրանոցի բացման առիթով առաջարկվեց շատ շքեղ ընթրիք։',
      questions: [
        {
          questionHy: 'Ի՞նչ իրադարձության առիթով էր ընթրիքը։',
          optionsHy: ['Հյուրանոցի բացման', 'Ամանորի', 'Համերգի'],
          correctIndex: 0,
          explanationHy: '«con motivo de la inauguración».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'con_ayuda_de',
    spanish: 'con ayuda de',
    armenian: 'օգնությամբ',
    russian: 'с помощью, con la ayuda de',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս որևէ անձի կամ գործիքի աջակցությունը/օգնությունը գործողություն կատարելիս։',
    whenUsedHy: '• Con ayuda de mi amigo arreglé el coche (Ընկերոջս օգնությամբ նորոգեցի մեքենան)։',
    differenceHy: '«Con ayuda de» (օգնությամբ) vs «Gracias a» (շնորհիվ)։',
    commonMistakesHy: '❌ Սխալ: «Con ayuda a»\n✅ Ճիշտ: «Con ayuda de».',
    examples: [
      { es: 'Tradujo el texto con ayuda de un diccionario.', hy: 'Նա թարգմանեց տեքստը բառարանի օգնությամբ։' },
      { es: 'Con ayuda de la policía, encontraron al niño.', hy: 'Ոստիկանության օգնությամբ գտան երեխային։' }
    ],
    dialogue: [
      { speaker: 'Profesor', es: '¿Hiciste este dibujo tú solo?', hy: 'Այս նկարն ինքնո՞ւրույն ես արել։' },
      { speaker: 'Alumno', es: 'No, lo hice con ayuda de mi hermano mayor.', hy: 'Ոչ, արեցի ավագ եղբորս օգնությամբ։' }
    ],
    miniText: {
      titleEs: 'La mudanza',
      titleHy: 'Տեղափոխությունը',
      textEs: 'Montamos los muebles con ayuda de las instrucciones detalladas.',
      textHy: 'Մենք հավաքեցինք կահույքը մանրամասն հրահանգների օգնությամբ։',
      questions: [
        {
          questionHy: 'Ինչի՞ օգնությամբ հավաքեցին կահույքը։',
          optionsHy: ['Մանրամասն հրահանգների', 'Հարևանների', 'Վարպետի'],
          correctIndex: 0,
          explanationHy: '«con ayuda de las instrucciones».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'sin_embargo',
    spanish: 'sin embargo',
    armenian: 'այնուամենայնիվ, սակայն',
    russian: 'тем не менее, однако',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Կապակցական արտահայտություն, որն արտահայտում է հակադրություն նախորդ մտքին։',
    whenUsedHy: '• Estudió mucho; sin embargo, no aprobó (Շատ սովորեց, այնուամենայնիվ չանցավ)։',
    differenceHy: '«Sin embargo» (սակայն/այնուամենայնիվ) vs «Pero» (բայց)։ «Sin embargo»-ն ավելի գրագետ ու պաշտոնական է։',
    commonMistakesHy: '❌ Սխալ: «Sin embargo de» (լրացուցիչ «de» չի դրվում):\n✅ Ճիշտ: «Sin embargo, continuó».',
    examples: [
      { es: 'Estaba cansado; sin embargo, fue a trabajar.', hy: 'Նա հոգնած էր, այնուամենայնիվ գնաց աշխատանքի։' },
      { es: 'El coche es caro; sin embargo, es de muy buena calidad.', hy: 'Մեքենան թանկ է, սակայն այն շատ լավ որակի է։' }
    ],
    dialogue: [
      { speaker: 'Marta', es: 'El día está muy nublado.', hy: 'Օրը շատ ամպամած է։' },
      { speaker: 'Jorge', es: 'Sin embargo, hace bastante calor.', hy: 'Այնուամենայնիվ, բավականին տաք է։' }
    ],
    miniText: {
      titleEs: 'Un largo camino',
      titleHy: 'Երկար ճանապարհ',
      textEs: 'El viaje fue agotador; sin embargo, valió la pena conocer ese lugar increíble.',
      textHy: 'Ճամփորդությունը հոգնեցուցիչ էր, այնուամենայնիվ արժեր ճանաչել այդ հրաշալի վայրը։',
      questions: [
        {
          questionHy: 'Արժե՞ր արդյոք ճամփորդությունը։',
          optionsHy: ['Այո, valió la pena', 'Ոչ, իզուր էր', 'Չգիտեմ'],
          correctIndex: 0,
          explanationHy: '«valió la pena».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'con_tal_de',
    spanish: 'con tal de',
    armenian: 'միայն թե, պայմանով որ',
    russian: 'лишь бы, при условии que',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Արտահայտում է պատրաստակամություն անելու որևէ բան միայն թե հասնի ցանկալի նպատակին։',
    whenUsedHy: '• «Con tal de + infinitivo» (Hará todo con tal de aprobar = Ամեն ինչ կանի միայն թե անցնի)։\n• «Con tal de que + subjuntivo».',
    differenceHy: '«Con tal de» (+ infinitivo) vs «Con tal de que» (+ subjuntivo)։',
    commonMistakesHy: '❌ Սխալ: «Con tal a»\n✅ Ճիշտ: «Con tal de».',
    examples: [
      { es: 'Hará lo que sea con tal de conseguir ese empleo.', hy: 'Նա կանի այն ամենը, ինչ պետք է, միայն թե ստանա այդ աշխատանքը։' },
      { es: 'Aceptó el trabajo con tal de ganar algo de dinero.', hy: 'Նա ընդունեց աշխատանքը միայն թե մի քիչ փող վաստակի։' }
    ],
    dialogue: [
      { speaker: 'Lucas', es: '¿Vas a madrugar el domingo?', hy: 'Վա՞ղ ես արթնանալու կիրակի օրը։' },
      { speaker: 'Pablo', es: 'Sí, con tal de ver el partido en vivo.', hy: 'Այո, միայն թե խաղը ուղիղ եթերում նայեմ։' }
    ],
    miniText: {
      titleEs: 'El sacrificio',
      titleHy: 'Զոհողությունը',
      textEs: 'Estudió día y noche con tal de obtener la beca de estudios en España.',
      textHy: 'Նա սովորում էր գիշեր-ցերեկ, միայն թե ստանար Իսպանիայում ուսման կրթաթոշակը։',
      questions: [
        {
          questionHy: 'Ինչի՞ համար էր սովորում գիշեր-ցերեկ։',
          optionsHy: ['Կրթաթոշակ ստանալու համար', 'Փող վաստակելու համար', 'Ճամփորդելու համար'],
          correctIndex: 0,
          explanationHy: '«con tal de obtener la beca».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'a_cambio_de',
    spanish: 'a cambio de',
    armenian: 'փոխարեն, դիմաց',
    russian: 'в обмен на, взамен',
    level: 'B1',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս փոխանակություն կամ փոխհատուցում (օրինակ՝ «լավության դիմաց», «ապրանքի դիմաց»)։',
    whenUsedHy: '• Te doy mi libro a cambio de tu cuaderno (Տալիս եմ իմ գիրքը քո տետրի դիմաց/փոխարեն)։',
    differenceHy: '«A cambio de» (փոխանակման դիմաց) vs «En vez de» (որպես այլընտրանք)։',
    commonMistakesHy: '❌ Սխալ: «En cambio de» (Իսպաներենում «En cambio» նշանակում է «ընդհանրապես», իսկ փոխանակումը «a cambio de» է):\n✅ Ճիշտ: «A cambio de tu ayuda».',
    examples: [
      { es: 'Ofreció su ayuda a cambio de alojamiento gratis.', hy: 'Նա առաջարկեց իր օգնությունը անվճար կացարանի դիմաց։' },
      { es: 'Te daré mi bicicleta a cambio de tu patineta.', hy: 'Ես քեզ կտամ իմ հեծանիվը քո սկեյթբորդի դիմաց։' }
    ],
    dialogue: [
      { speaker: 'Pedro', es: '¿Me ayudas a pintar la casa?', hy: 'Կօգնե՞ս ինձ ներկել տունը։' },
      { speaker: 'Juan', es: 'Sí, a cambio de una buena cena.', hy: 'Այո, լավ ընթրիքի դիմաց։' }
    ],
    miniText: {
      titleEs: 'El trueque',
      titleHy: 'Բարտերը (փոխանակումը)',
      textEs: 'En la antigüedad, las personas intercambiaban bienes a cambio de comida.',
      textHy: 'Հնում մարդիկ ապրանքներ էին փոխանակում սննդի դիմաց։',
      questions: [
        {
          questionHy: 'Ինչի՞ դիմաց էին փոխանակում ապրանքները։',
          optionsHy: ['Սննդի', 'Ոսկու', 'Հողի'],
          correctIndex: 0,
          explanationHy: '«a cambio de comida».'
        }
      ]
    },
    exercises: []
  },
  {
    id: 'al_contrario_de',
    spanish: 'al contrario de',
    armenian: 'ի հակադրություն, ընդհանրապես հակառակ',
    russian: 'в отличие от, вопреки',
    level: 'B2',
    category: 'phrase',
    explanationHy: 'Ցույց է տալիս ուղղակի հակադրություն երկու բաների կամ կարծիքների միջև։',
    whenUsedHy: '• Al contrario de lo que piensas, no estoy enfadado (Ի հակադրություն նրան, ինչ մտածում ես, ես բարկացած չեմ)։',
    differenceHy: '«Al contrario de» (ի հակադրություն) vs «A diferencia de» (ի տարբերություն)։',
    commonMistakesHy: '❌ Սխալ: «En contrario de»\n✅ Ճիշտ: «Al contrario de».',
    examples: [
      { es: 'Al contrario de lo esperado, la película fue muy divertida.', hy: 'Ի հակադրություն սպասվածին՝ ֆիլմը շատ զվարճալի էր։' },
      { es: 'Al contrario de su padre, él prefiere la música clásica.', hy: 'Ի հակադրություն իր հոր՝ նա նախընտրում է դասական երաժշտությունը։' }
    ],
    dialogue: [
      { speaker: 'Marta', es: 'Pensé que la tienda estaría cerrada.', hy: 'Կարծում էի խանութը փակ կլինի։' },
      { speaker: 'Diego', es: 'Al contrario de lo que pensabas, está abierta.', hy: 'Ի հակադրություն քո մտածածին՝ այն բաց է։' }
    ],
    miniText: {
      titleEs: 'Una sorpresa',
      titleHy: 'Անակնկալ',
      textEs: 'Al contrario de las predicciones meteorológicas, el fin de semana fue solado.',
      textHy: 'Ի հակադրություն եղանակի կանխատեսումներին՝ հանգստյան օրերը արևոտ էին։',
      questions: [
        {
          questionHy: 'Ինչպիսի՞ն էին հանգստյան օրերը։',
          optionsHy: ['Արևոտ', 'Անձրևոտ', 'Ցուրտ'],
          correctIndex: 0,
          explanationHy: '«el fin de semana fue soleado».'
        }
      ]
    },
    exercises: []
  }
];

// Automatically populate 30+ exercises per phrase category if not explicitly populated
PREPOSITIONAL_PHRASES.forEach(item => {
  if (!item.exercises || item.exercises.length < 30) {
    item.exercises = generateExercisesForPhrase(
      item.id,
      item.spanish,
      item.armenian,
      item.examples
    );
  }
});
