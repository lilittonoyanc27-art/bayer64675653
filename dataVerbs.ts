import { VerbPrepositionItem, Exercise } from './types';

export function generateExercisesForVerb(
  id: string,
  spanish: string,
  armenian: string,
  baseExamples: { es: string; hy: string }[]
): Exercise[] {
  const list: Exercise[] = [];
  const verbPart = spanish.split(' ')[0];
  const prepPart = spanish.split(' ').slice(1).join(' ');

  baseExamples.forEach((ex, idx) => {
    // Fill gap for preposition
    const gapSentence = ex.es.replace(prepPart ? ` ${prepPart} ` : ` ${verbPart} `, prepPart ? ' _____ ' : ' _____ ');
    list.push({
      id: `${id}-gap-${idx + 1}`,
      type: 'fill_gap',
      promptHy: `Լրացրեք բաց թողնված նախդիրը բայի համար. «${spanish}»`,
      sentenceEs: ex.es.replace(prepPart, '_____'),
      answerEs: prepPart || spanish,
      optionsEs: [prepPart, 'de', 'en', 'por', 'con', 'a'].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4),
      translationHy: ex.hy,
      explanationHy: `«${spanish}» կառույցում օգտագործվում է «${prepPart}» նախդիրը (թարգմ. «${armenian}»)։`
    });

    // Translate Hy -> Es
    list.push({
      id: `${id}-trans-hy-${idx + 1}`,
      type: 'translate_hy_es',
      promptHy: `Թարգմանեք իսպաներեն. «${ex.hy}»`,
      sentenceEs: `(...)`,
      answerEs: ex.es,
      translationHy: ex.hy,
      explanationHy: `«${spanish}» (=${armenian}) բայական կառույցի ճիշտ կիրառումն է։`
    });

    // Translate Es -> Hy
    list.push({
      id: `${id}-trans-es-${idx + 1}`,
      type: 'translate_es_hy',
      promptHy: `Թարգմանեք հայերեն. «${ex.es}»`,
      sentenceEs: ex.es,
      answerEs: ex.hy,
      translationHy: ex.hy,
      explanationHy: `«${spanish}» նշանակում է «${armenian}»։`
    });

    // Sentence builder
    const words = ex.es.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!¿¡]/g, '').split(' ');
    list.push({
      id: `${id}-build-${idx + 1}`,
      type: 'build_sentence',
      promptHy: `Հավաքեք նախադասությունը.`,
      sentenceEs: `[${words.join(' / ')}]`,
      answerEs: ex.es,
      wordsEs: [...words].sort(() => 0.5 - Math.random()),
      translationHy: ex.hy,
      explanationHy: `«${spanish}» կառույցով նախադասություն։`
    });

    // Voice practice
    list.push({
      id: `${id}-voice-${idx + 1}`,
      type: 'voice_read',
      promptHy: `Արտասանեք բարձրաձայն.`,
      sentenceEs: ex.es,
      answerEs: ex.es,
      translationHy: ex.hy,
      explanationHy: `«${spanish}» (=${armenian}) արտասանության վարժանք։`
    });
  });

  // Generate additional quiz & choice variations up to 30 items
  for (let i = 1; i <= 25; i++) {
    const exEs = baseExamples[i % baseExamples.length].es;
    const exHy = baseExamples[i % baseExamples.length].hy;

    if (i % 2 === 0) {
      list.push({
        id: `${id}-choice-${i}`,
        type: 'choice',
        promptHy: `Ընտրեք ճիշտ նախդիրը բայի համար. «${spanish}»`,
        sentenceEs: exEs.replace(prepPart, '______'),
        answerEs: prepPart,
        optionsEs: [prepPart, 'por', 'con', 'en', 'a', 'de'].filter((v, index, self) => self.indexOf(v) === index).slice(0, 4),
        translationHy: exHy,
        explanationHy: `«${spanish}» բայը պահանջում է «${prepPart}» նախդիրը (=${armenian})։`
      });
    } else {
      list.push({
        id: `${id}-fix-${i}`,
        type: 'fix_error',
        promptHy: `Ուղղեք սխալ նախդիրը.`,
        sentenceEs: exEs.replace(prepPart, prepPart === 'de' ? 'con' : 'de'),
        incorrectSentenceEs: exEs.replace(prepPart, prepPart === 'de' ? 'con' : 'de'),
        answerEs: exEs,
        translationHy: exHy,
        explanationHy: `«${verbPart}» բայի հետ ճիշտ է «${prepPart}»-ը, այլ ոչ թե այլ նախդիր։`
      });
    }
  }

  return list;
}

export const VERB_PREPOSITIONS: VerbPrepositionItem[] = [
  {
    id: 'depender_de',
    spanish: 'depender de',
    verb: 'depender',
    preposition: 'de',
    armenian: 'կախված լինել (-ից)',
    russian: 'зависеть от',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Depender» բայը իսպաներենում ՄԻՇՏ պահանջում է «de» նախդիրը (ինչ-որ բանից կամ մեկից կախված լինել)։',
    whenUsedHy: '• Todo depende del tiempo (Ամեն ինչ կախված է եղանակից)։\n• Depende de ti (Քեզնից է կախված)։',
    differenceHy: 'Հայերենում ասում ենք «կախված լինել X-ից» (բացառական հոլով), իսպաներենում՝ «depender de»։',
    commonMistakesHy: '❌ Սխալ: «Depender en algo» / «Depender a ti»\n✅ Ճիշտ: «Depender de algo» / «Depender de ti».',
    examples: [
      { es: 'El viaje depende del tiempo que haga.', hy: 'Ճամփորդությունը կախված է եղանակից։' },
      { es: 'No quiero depender de nadie.', hy: 'Ես չեմ ուզում ոչ ոքից կախված լինել։' }
    ],
    dialogue: [
      { speaker: 'Ana', es: '¿Vamos a la playa mañana?', hy: 'Վաղը գնո՞ւմ ենք լողափ։' },
      { speaker: 'Luis', es: 'Depende del clima.', hy: 'Կախված է եղանակից։' }
    ],
    miniText: {
      titleEs: 'Independencia',
      titleHy: 'Անկախություն',
      textEs: 'Juan trabaja duro para no depender de sus padres económicamente.',
      textHy: 'Խուանը պինդ աշխատում է, որպեսզի ֆինանսապես կախված չլինի իր ծնողներից։',
      questions: [{ questionHy: 'Ինչո՞ւ է Խուանը աշխատում։', optionsHy: ['Ծնողներից կախված չլինելու համար', 'Ճամփորդելու համար', 'Ավտոմեքենա գնելու համար'], correctIndex: 0, explanationHy: '«para no depender de sus padres».' }]
    },
    exercises: []
  },
  {
    id: 'sonar_con',
    spanish: 'soñar con',
    verb: 'soñar',
    preposition: 'con',
    armenian: 'երազել (-ի մասին / հետ), երազ տեսնել',
    russian: 'мечтать о, видеть во сне',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Soñar» բայը իսպաներենում պահանջում է «con» նախդիրը (ոչ թե «de» կամ «sobre»)։',
    whenUsedHy: '• Anoche soñé contigo (Երեկ գիշեր երազումս քեզ տեսա)։\n• Sueño con viajar por el mundo (Երազում եմ աշխարհով մեկ ճամփորդելու մասին)։',
    differenceHy: 'Հայերենում ասում ենք «երազել X-ի մասին», բայց իսպաներենում ՄԻՇՏ «soñar CON» է։',
    commonMistakesHy: '❌ Սխալ: «Soñar de viajar» / «Soñar sobre ti»\n✅ Ճիշտ: «Soñar con viajar» / «Soñar contigo».',
    examples: [
      { es: 'Anoche soñé con un viaje increíble a España.', hy: 'Երեկ գիշեր երազումս տեսա հրաշալի ճամփորդություն դեպի Իսպանիա։' },
      { es: 'Todos soñamos con un mundo mejor.', hy: 'Բոլորս երազում ենք ավելի լավ աշխարհի մասին։' }
    ],
    dialogue: [
      { speaker: 'Marta', es: '¿Con qué soñaste anoche?', hy: 'Ի՞նչ ես երազումդ տեսել երեկ գիշեր։' },
      { speaker: 'Pablo', es: 'Soñé con volar sobre las montañas.', hy: 'Երազումս տեսա, թե թռչում եմ լեռների վրայով։' }
    ],
    miniText: {
      titleEs: 'El gran sueño',
      titleHy: 'Մեծ երազանքը',
      textEs: 'Desde niño, David sueña con ser médico y ayudar a la gente.',
      textHy: 'Մանկուց Դավիթը երազում է բժիշկ դառնալու և մարդկանց օգնելու մասին։',
      questions: [{ questionHy: 'Ինչի՞ մասին է երազում Դավիթը։', optionsHy: ['Բժիշկ դառնալու', 'Դերասան դառնալու', 'Ճարտարապետ դառնալու'], correctIndex: 0, explanationHy: '«sueña con ser médico».' }]
    },
    exercises: []
  },
  {
    id: 'pensar_en',
    spanish: 'pensar en',
    verb: 'pensar',
    preposition: 'en',
    armenian: 'մտածել (-ի մասին / ուղղությամբ)',
    russian: 'думать о',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Pensar en» նշանակում է մտքում պահել, մտածել որևէ մեկի կամ բանի մասին (կենտրոնանալ)։',
    whenUsedHy: '• Pienso en ti (Մտածում եմ քո մասին)։\n• Estoy pensando en comprar una casa (Մտածում եմ տուն գնելու մասին)։',
    differenceHy: '«Pensar en» (մտածել - մտքում ունենալ) vs «Pensar de» (կարծիք ունենալ որևէ բանի մասին)։',
    commonMistakesHy: '❌ Սխալ: «Pienso de ti» (երբ նկատի ունեք «մտածում եմ քո մասին»)\n✅ Ճիշտ: «Pienso en ti».',
    examples: [
      { es: 'Siempre pienso en mi futuro.', hy: 'Ես միշտ մտածում եմ իմ ապագայի մասին։' },
      { es: '¿En qué estás pensando?', hy: 'Ի՞նչի մասին ես մտածում։' }
    ],
    dialogue: [
      { speaker: 'Elena', es: 'Te ves distraído. ¿En qué piensas?', hy: 'Ցրված ես երևում։ Ի՞նչի մասին ես մտածում։' },
      { speaker: 'Carlos', es: 'Pienso en las vacaciones del mes que viene.', hy: 'Մտածում եմ հաջորդ ամսվա արձակուրդի մասին։' }
    ],
    miniText: {
      titleEs: 'Planes futuros',
      titleHy: 'Ապագա ծրագրեր',
      textEs: 'María está pensando en cambiar de trabajo este año.',
      textHy: 'Մարիան մտածում է այս տարի աշխատանքը փոխելու մասին։',
      questions: [{ questionHy: 'Ինչի՞ մասին է մտածում Մարիան։', optionsHy: ['Աշխատանքը փոխելու', 'Տունը վաճառելու', 'Մեքենա գնելու'], correctIndex: 0, explanationHy: '«pensando en cambiar de trabajo».' }]
    },
    exercises: []
  },
  {
    id: 'pensar_de',
    spanish: 'pensar de',
    verb: 'pensar',
    preposition: 'de',
    armenian: 'կարծիք ունենալ (-ի մասին), ի՞նչ կարծիքի լինել',
    russian: 'думать о (иметь мнение)',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Pensar de» օգտագործվում է կարծիք, գնահատական հարցնելիս կամ հայտնելիս։',
    whenUsedHy: '• ¿Qué piensas de este libro? (Ի՞նչ կարծիքի ես այս գրքի մասին)։',
    differenceHy: '«Pensar de» (կարծիք հարցնել) vs «Pensar en» (մտքում մտածել)։',
    commonMistakesHy: '❌ Սխալ: «¿Qué piensas en este coche?»\n✅ Ճիշտ: «¿Qué piensas de este coche?».',
    examples: [
      { es: '¿Qué piensas de la nueva película?', hy: 'Ի՞նչ ես կարծում նոր ֆիլմի մասին։' },
      { es: 'No sé qué pensar de su actitud.', hy: 'Չգիտեմ՝ ինչ մտածեմ (ինչ կարծիք ունենամ) նրա վերաբերմունքի մասին։' }
    ],
    dialogue: [
      { speaker: 'Laura', es: '¿Qué piensas de mi nuevo vestido?', hy: 'Ի՞նչ կարծիքի ես իմ նոր զգեստի մասին։' },
      { speaker: 'Sofia', es: '¡Pienso que te queda de maravilla!', hy: 'Կարծում եմ՝ քեզ հրաշալի է սազում։' }
    ],
    miniText: {
      titleEs: 'Una opinión sincera',
      titleHy: 'Անկեղծ կարծիք',
      textEs: 'Le pregunté a mi jefe qué pensaba de mi propuesta.',
      textHy: 'Ես հարցրեցի իմ ղեկավարին, թե ինչ էր մտածում իմ առաջարկի մասին։',
      questions: [{ questionHy: 'Ի՞նչ հարցրեց ղեկավարին։', optionsHy: ['Ինչ էր մտածում առաջարկի մասին', 'Երբ էր աշխատավարձը', 'Ուր էր գնում'], correctIndex: 0, explanationHy: '«qué pensaba de mi propuesta».' }]
    },
    exercises: []
  },
  {
    id: 'hablar_con',
    spanish: 'hablar con',
    verb: 'hablar',
    preposition: 'con',
    armenian: 'խոսել (մեկի հետ)',
    russian: 'говорить с',
    level: 'B1',
    category: 'verb',
    explanationHy: 'Օգտագործվում է, երբ խոսում եք որևէ անձնավորության հետ (զրուցակից)։',
    whenUsedHy: '• Hablé con el médico (Խոսեցի բժշկի հետ)։',
    differenceHy: '«Hablar con» (ում հետ) vs «Hablar de / sobre» (ինչի մասին)։',
    commonMistakesHy: '❌ Սխալ: «Hablar a mi amigo» (զրուցելու իմաստով)\n✅ Ճիշտ: «Hablar con mi amigo».',
    examples: [
      { es: 'Necesito hablar con el director.', hy: 'Ես պետք է խոսեմ տնօրենի հետ։' },
      { es: 'Hablé con María por teléfono.', hy: 'Ես հեռախոսով խոսեցի Մարիայի հետ։' }
    ],
    dialogue: [
      { speaker: 'Juan', es: '¿Hablaste con el profesor?', hy: 'Խոսեցի՞ր ուսուցչի հետ։' },
      { speaker: 'Pedro', es: 'Sí, hablé con él esta mañana.', hy: 'Այո, խոսեցի նրա հետ այս առավոտ։' }
    ],
    miniText: {
      titleEs: 'Una cita importante',
      titleHy: 'Կարևոր հանդիպում',
      textEs: 'Mañana hablaré con el abogado para solucionar el problema.',
      textHy: 'Վաղը ես կխոսեմ փաստաբանի հետ՝ խնդիրը լուծելու համար։',
      questions: [{ questionHy: 'Ո՞ւմ հետ է խոսելու վաղը։', optionsHy: ['Փաստաբանի հետ', 'Բժշկի հետ', 'Հարևանի հետ'], correctIndex: 0, explanationHy: '«hablaré con el abogado».' }]
    },
    exercises: []
  },
  {
    id: 'acordarse_de',
    spanish: 'acordarse de',
    verb: 'acordarse',
    preposition: 'de',
    armenian: 'հիշել (-ին / -ը)',
    russian: 'помнить о, вспоминать',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Acordarse» անդրադարձ բայը ՄԻՇՏ պահանջում է «de» նախդիրը։',
    whenUsedHy: '• Me acuerdo de ti (Հիշում եմ քեզ)։\n• ¿Te acuerdas de la cita? (Հիշո՞ւմ ես հանդիպումը)։',
    differenceHy: '«Acordarse de» (de-ով) vs «Recordar» (ԱՌԱՆՑ նախդիրի: Recordar algo)։',
    commonMistakesHy: '❌ Սխալ: «Me acuerdo tu nombre» / «Me acuerdo a ti»\n✅ Ճիշտ: «Me acuerdo de tu nombre» / «Recuerdo tu nombre».',
    examples: [
      { es: 'No me acuerdo de su nombre.', hy: 'Ես չեմ հիշում նրա անունը։' },
      { es: '¿Te acuerdas de cuando fuimos a Madrid?', hy: 'Հիշո՞ւմ ես, երբ գնացինք Մադրիդ։' }
    ],
    dialogue: [
      { speaker: 'Sara', es: '¿Te acuerdas de comprar el pan?', hy: 'Հիշեցի՞ր հաց գնելը։' },
      { speaker: 'David', es: '¡Uy! No me acordé de eso.', hy: 'Վայ, դա չհիշեցի։' }
    ],
    miniText: {
      titleEs: 'Recuerdos de infancia',
      titleHy: 'Մանկության հուշեր',
      textEs: 'Siempre me acuerdo de los veranos que pasaba en el pueblo de mis abuelos.',
      textHy: 'Միշտ հիշում եմ այն ամառները, որ անցկացնում էի տատիկ-պապիկիս գյուղում։',
      questions: [{ questionHy: 'Ի՞նչն է միշտ հիշում։', optionsHy: ['Գյուղում անցկացրած ամառները', 'Դպրոցական տարիները', 'Աշխատանքը'], correctIndex: 0, explanationHy: '«me acuerdo de los veranos».' }]
    },
    exercises: []
  },
  {
    id: 'olvidarse_de',
    spanish: 'olvidarse de',
    verb: 'olvidarse',
    preposition: 'de',
    armenian: 'մոռանալ (-ը / -ի մասին)',
    russian: 'забывать о',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Olvidarse» անդրադարձ բայը պահանջում է «de» նախդիրը։',
    whenUsedHy: '• Me olvidé de las llaves (Մոռացա բանալիները)։',
    differenceHy: '«Olvidarse de algo» (de-ով) vs «Olvidar algo» (առանց de-ի)։',
    commonMistakesHy: '❌ Սխալ: «Me olvidé las llaves» (առանց de-ի անդրադարձ ձևում)\n✅ Ճիշտ: «Me olvidé de las llaves» կամ «Olvidé las llaves».',
    examples: [
      { es: 'Se olvidó de cerrar la puerta con llave.', hy: 'Նա մոռացավ դուռը բանալիով փակել։' },
      { es: 'No te olvides de llamarme cuando llegues.', hy: 'Չմոռանաս ինձ զանգել, երբ հասնես։' }
    ],
    dialogue: [
      { speaker: 'Madre', es: '¿Llevas el pasaporte?', hy: 'Անձնագիրդ վերցրե՞լ ես։' },
      { speaker: 'Hijo', es: '¡Casi me olvido de él!', hy: 'Գրեթե մոռացել էի դրա մասին։' }
    ],
    miniText: {
      titleEs: 'Un despiste',
      titleHy: 'Անուշադրություն',
      textEs: 'Carlos se olvidó de la cita médica y tuvo que pedir otra hora.',
      textHy: 'Կառլոսը մոռացավ բժշկի այցելությունը և ստիպված եղավ նոր ժամ խնդրել։',
      questions: [{ questionHy: 'Ի՞նչը մոռացավ Կառլոսը։', optionsHy: ['Բժշկի այցելությունը', 'Դեղերը', 'Փաստաթղթերը'], correctIndex: 0, explanationHy: '«se olvidó de la cita médica».' }]
    },
    exercises: []
  },
  {
    id: 'enamorarse_de',
    spanish: 'enamorarse de',
    verb: 'enamorarse',
    preposition: 'de',
    armenian: 'սիրահարվել (մեկին)',
    russian: 'влюбляться в',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Enamorarse» բայը իսպաներենում ՄԻՇՏ պահանջում է «de» նախդիրը (ոչ թե «en»)։',
    whenUsedHy: '• Se enamoró de ella (Սիրահարվեց նրան)։',
    differenceHy: 'Հայերենում ասում ենք «սիրահարվել X-ին» (տրական), իսկ իսպաներենում՝ «enamorarse DE»։',
    commonMistakesHy: '❌ Սխալ: «Se enamoró en ella» / «Enamorarse a alguien»\n✅ Ճիշտ: «Se enamoró de ella».',
    examples: [
      { es: 'Se enamoró de la ciudad nada más llegar.', hy: 'Նա սիրահարվեց քաղաքին հենց ժամանելուն պես։' },
      { es: 'Pedro se enamoró de su compañera de trabajo.', hy: 'Պետրոն սիրահարվեց իր աշխատակցուհուն։' }
    ],
    dialogue: [
      { speaker: 'Beatriz', es: '¿Conoces a la novia de Juan?', hy: 'Ճանաչո՞ւմ ես Խուանի ընկերուհուն։' },
      { speaker: 'Elena', es: 'Sí, él se enamoró de ella locamente.', hy: 'Այո, նա խենթորեն սիրահարվեց նրան։' }
    ],
    miniText: {
      titleEs: 'Amor a primera vista',
      titleHy: 'Սեր առաջին հայացքից',
      textEs: 'Se enamoraron de jóvenes y llevan cincuenta años juntos.',
      textHy: 'Նրանք սիրահարվեցին երիտասարդ տարիքում և հիսուն տարի միասին են։',
      questions: [{ questionHy: 'Քանի՞ տարի են միասին։', optionsHy: ['Հիսուն տարի', 'Քսան տարի', 'Տասը տարի'], correctIndex: 0, explanationHy: '«llevan cincuenta años juntos».' }]
    },
    exercises: []
  },
  {
    id: 'confiar_en',
    spanish: 'confiar en',
    verb: 'confiar',
    preposition: 'en',
    armenian: 'վստահել (մեկին / բանին)',
    russian: 'доверять, полагаться на',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Confiar» բայը պահանջում է «en» նախդիրը։',
    whenUsedHy: '• Confío en ti (Վստահում եմ քեզ)։',
    differenceHy: 'Հայերենում ասում ենք «վստահել X-ին» (տրական), իսկ իսպաներենում՝ «confiar EN»։',
    commonMistakesHy: '❌ Սխալ: «Confiar a ti»\n✅ Ճիշտ: «Confiar en ti».',
    examples: [
      { es: 'Puedes confiar en mí, no se lo diré a nadie.', hy: 'Կարող ես վստահել ինձ, ոչ ոքի չեմ ասի։' },
      { es: 'Confío en que todo saldrá bien.', hy: 'Վստահ եմ (հույս ունեմ), որ ամեն ինչ լավ կստացվի։' }
    ],
    dialogue: [
      { speaker: 'Mario', es: 'Tengo miedo del resultado.', hy: 'Վախենում եմ արդյունքից։' },
      { speaker: 'Lucía', es: 'Confía en tu capacidad, lo harás genial.', hy: 'Վստահիր քո կարողությանը, հրաշալի կանես։' }
    ],
    miniText: {
      titleEs: 'Un amigo fiel',
      titleHy: 'Հավատարիմ ընկեր',
      textEs: 'Roberto es una persona en la que siempre puedes confiar.',
      textHy: 'Ռոբերտոն մի մարդ է, ում վրա միշտ կարող ես վստահել։',
      questions: [{ questionHy: 'Ինչպիսի՞ մարդ է Ռոբերտոն։', optionsHy: ['Վստահելի', 'Անվստահելի', 'Ծույլ'], correctIndex: 0, explanationHy: '«en la que siempre puedes confiar».' }]
    },
    exercises: []
  },
  {
    id: 'creer_en',
    spanish: 'creer en',
    verb: 'creer',
    preposition: 'en',
    armenian: 'հավատալ (մեկին / բանին / Աստծուն)',
    russian: 'верить в',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Creer en» նշանակում է հավատալ որևէ բանի կամ մեկի գոյությանը կամ ուժին (գաղափար, Աստված, ինքդ քեզ)։',
    whenUsedHy: '• Creo en Dios (Հավատում եմ Աստծուն)։\n• Tienes que creer en ti mismo (Պետք է հավատաս ինքդ քեզ)։',
    differenceHy: '«Creer en» (հավատալ գոյությանը/ուժին) vs «Creer que» (կարծել, որ...)։',
    commonMistakesHy: '❌ Սխալ: «Creer a ti mismo»\n✅ Ճիշտ: «Creer en ti mismo».',
    examples: [
      { es: 'No creo en los fantasmas.', hy: 'Ես չեմ հավատում ուրվականներին։' },
      { es: 'Para tener éxito, debes creer en tus posibilidades.', hy: 'Հաջողության հասնելու համար պետք է հավատաս քո հնարավորություններին։' }
    ],
    dialogue: [
      { speaker: 'Jorge', es: '¿Crees en la suerte?', hy: 'Հավատո՞ւմ ես հաջողությանը (բախտին)։' },
      { speaker: 'Ana', es: 'No, creo en el trabajo duro.', hy: 'Ոչ, հավատում եմ ծանր աշխատանքին։' }
    ],
    miniText: {
      titleEs: 'Confianza personal',
      titleHy: 'Անձնական վստահություն',
      textEs: 'Si no crees en ti mismo, nadie más lo hará por ti.',
      textHy: 'Եթե ինքդ քեզ չհավատաս, ուրիշ ոչ ոք դա քո փոխարեն չի անի։',
      questions: [{ questionHy: 'Ո՞ւմ պետք է հավատաս առաջին հերթին։', optionsHy: ['Ինքդ քեզ', 'Ուրիշներին', 'Բախտին'], correctIndex: 0, explanationHy: '«crees en ti mismo».' }]
    },
    exercises: []
  },
  {
    id: 'insistir_en',
    spanish: 'insistir en',
    verb: 'insistir',
    preposition: 'en',
    armenian: 'պնդել, համառել (-ի վրա)',
    russian: 'настаивать на',
    level: 'B2',
    category: 'verb',
    explanationHy: '«Insistir» բայը պահանջում է «en» նախդիրը։',
    whenUsedHy: '• Insiste en pagar la cuenta (Պնդում է հաշիվը վճարել)։',
    differenceHy: '«Insistir en + infinitivo» / «Insistir en que + subjuntivo»։',
    commonMistakesHy: '❌ Սխալ: «Insistir sobre pagar»\n✅ Ճիշտ: «Insistir en pagar».',
    examples: [
      { es: 'Insistió en invitar a cenar a todos.', hy: 'Նա պնդեց բոլորին ընթրիքի հրավիրել։' },
      { es: 'Mi madre insiste en que estudie medicina.', hy: 'Մայրս պնդում է, որ ես բժշկություն սովորեմ։' }
    ],
    dialogue: [
      { speaker: 'Camarero', es: 'Son 40 euros en total.', hy: 'Ընդհանուր 40 եվրո է։' },
      { speaker: 'Pablo', es: 'Yo pago. Insisto en pagar yo.', hy: 'Ես եմ վճարում։ Պնդում եմ, որ ես վճարեմ։' }
    ],
    miniText: {
      titleEs: 'La persistencia',
      titleHy: 'Համառությունը',
      textEs: 'El cliente insistió en ver al gerente inmediatamente.',
      textHy: 'Հաճախորդը պնդեց անմիջապես տեսնել կառավարչին։',
      questions: [{ questionHy: 'Ո՞ւմ էր պնդում տեսնել։', optionsHy: ['Կառավարչին', 'Աշխատակցին', 'Ոստիկանին'], correctIndex: 0, explanationHy: '«insistió en ver al gerente».' }]
    },
    exercises: []
  },
  {
    id: 'preocuparse_por',
    spanish: 'preocuparse por',
    verb: 'preocuparse',
    preposition: 'por',
    armenian: 'մտահոգվել, մտահոգ լինել (-ի համար/մասին)',
    russian: 'беспокоиться о, переживать за',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Preocuparse» անդրադարձ բայը իսպաներենում պահանջում է «por» նախդիրը (կամ երբեմն «de»)։',
    whenUsedHy: '• Me preocupo por tu salud (Մտահոգվում եմ քո առողջության համար)։',
    differenceHy: '«Preocuparse por» (մտահոգվել X-ի համար) vs «Alegrarse por» (ուրախանալ X-ի համար)։',
    commonMistakesHy: '❌ Սխալ: «Preocuparse de que» (por-ն ավելի տարածված է)\n✅ Ճիշտ: «Preocuparse por ti».',
    examples: [
      { es: 'No te preocupes por los detalles.', hy: 'Մի մտահոգվիր մանրուքների համար։' },
      { es: 'Se preocupa mucho por el futuro de sus hijos.', hy: 'Նա շատ է մտահոգվում իր երեխաների ապագայի համար։' }
    ],
    dialogue: [
      { speaker: 'Sofia', es: 'Tengo mucho trabajo.', hy: 'Շատ աշխատանք ունեմ։' },
      { speaker: 'Lucas', es: 'Tranquila, no te preocupes por eso ahora.', hy: 'Հանգիստ, մի մտահոգվիր դրա համար հիմա։' }
    ],
    miniText: {
      titleEs: 'Apoyo familiar',
      titleHy: 'Ընտանեկան աջակցություն',
      textEs: 'Mis padres siempre se preocupan por mi bienestar.',
      textHy: 'Ծնողներս միշտ մտահոգվում են իմ բարօրության համար։',
      questions: [{ questionHy: 'Ինչի՞ համար են մտահոգվում ծնողները։', optionsHy: ['Բարօրության համար', 'Փողի համար', 'Եղանակի համար'], correctIndex: 0, explanationHy: '«se preocupan por mi bienestar».' }]
    },
    exercises: []
  },
  {
    id: 'acostumbrarse_a',
    spanish: 'acostumbrarse a',
    verb: 'acostumbrarse',
    preposition: 'a',
    armenian: 'սովորել, վարժվել (-ին)',
    russian: 'привыкать к',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Acostumbrarse» բայը պահանջում է «a» նախդիրը։',
    whenUsedHy: '• Me acostumbré al clima frío (Վարժվեցի ցուրտ եղանակին)։',
    differenceHy: '«Acostumbrarse a» (+ sustantivo / infinitivo)։',
    commonMistakesHy: '❌ Սխալ: «Acostumbrarse con el horario»\n✅ Ճիշտ: «Acostumbrarse al horario».',
    examples: [
      { es: 'Me costó acostumbrarme al horario de trabajo.', hy: 'Ինձ համար դժվար էր վարժվել աշխատանքային ժամանակացույցին։' },
      { es: 'Pronto te acostumbrarás a vivir aquí.', hy: 'Շուտով կվարժվես այստեղ ապրելուն։' }
    ],
    dialogue: [
      { speaker: 'Elena', es: '¿Qué tal la nueva ciudad?', hy: 'Ինչպե՞ս է նոր քաղաքը։' },
      { speaker: 'Mateo', es: 'Bien, ya me he acostumbrado al ritmo de vida.', hy: 'Լավ, արդեն վարժվել եմ կյանքի ռիթմին։' }
    ],
    miniText: {
      titleEs: 'El cambio de clima',
      titleHy: 'Եղանակի փոփոխությունը',
      textEs: 'Al principio fue difícil, pero se acostumbró al frío del invierno.',
      textHy: 'Սկզբում դժվար էր, բայց նա վարժվեց ձմռան ցրտին։',
      questions: [{ questionHy: 'Ինչի՞ն վարժվեց նա։', optionsHy: ['Ձմռան ցրտին', 'Ամռան տաքին', 'Աղմուկին'], correctIndex: 0, explanationHy: '«se acostumbró al frío».' }]
    },
    exercises: []
  },
  {
    id: 'empezar_a',
    spanish: 'empezar a',
    verb: 'empezar',
    preposition: 'a',
    armenian: 'սկսել (գործողություն անել)',
    russian: 'начинать (делать что-то)',
    level: 'B1',
    category: 'verb',
    explanationHy: 'Երբ «Empezar» բայից հետո գալիս է անորոշ դերբայ (infinitivo), ապա պարտադիր դրվում է «a» նախդիրը։',
    whenUsedHy: '• Empezó a llover (Անձրև սկսեց գալ)։',
    differenceHy: '«Empezar a + infinitivo» (սկսել անել) vs «Empezar por» (սկսել X-ից/առաջին հերթին անել)։',
    commonMistakesHy: '❌ Սխալ: «Empezó cantar» (առանց a-ի)\n✅ Ճիշտ: «Empezó a cantar».',
    examples: [
      { es: 'Mañana empezaré a estudiar para los exámenes.', hy: 'Վաղը կսկսեմ սովորել քննությունների համար։' },
      { es: 'El niño empezó a hablar muy temprano.', hy: 'Երեխան շատ վաղ սկսեց խոսել։' }
    ],
    dialogue: [
      { speaker: 'Sara', es: '¿Cuándo empieza la clase?', hy: 'Ե՞րբ է սկսվում դասը։' },
      { speaker: 'David', es: 'Empezará a las nueve en punto.', hy: 'Կսկսվի ուղիղ ժամը վեցին/իննին։' }
    ],
    miniText: {
      titleEs: 'Nuevo año',
      titleHy: 'Նոր տարի',
      textEs: 'En enero, María empezó a ir al gimnasio todos los días.',
      textHy: 'Հունվարին Մարիան սկսեց ամեն օր մարզասրահ գնալ։',
      questions: [{ questionHy: 'Ի՞նչ սկսեց անել Մարիան։', optionsHy: ['Մարզասրահ գնալ', 'Լողալ', 'Վազել'], correctIndex: 0, explanationHy: '«empezó a ir al gimnasio».' }]
    },
    exercises: []
  },
  {
    id: 'acabar_de',
    spanish: 'acabar de',
    verb: 'acabar',
    preposition: 'de',
    armenian: 'հենց նոր (գործողություն ավարտած լինել)',
    russian: 'только что (сделать algo)',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Acabar de + infinitivo» կառույցը ցույց է տալիս, որ գործողությունը ՀԵՆՑ ՆՈՐ է ավարտվել։',
    whenUsedHy: '• Acabo de llegar (Հենց նոր հասա)։\n• Acabamos de comer (Հենց նոր կերանք)։',
    differenceHy: '«Acabar de + infinitivo» (հենց նոր անել) vs «Acabar con» (վերջ դնել / ոչնչացնել)։',
    commonMistakesHy: '❌ Սխալ: «Acabo llegar» (առանց de-ի)\n✅ Ճիշտ: «Acabo de llegar».',
    examples: [
      { es: 'Acabo de recibir tu mensaje.', hy: 'Հենց նոր ստացա քո հաղորդագրությունը։' },
      { es: 'La película acaba de terminar.', hy: 'Ֆիլմը հենց նոր ավարտվեց։' }
    ],
    dialogue: [
      { speaker: 'Pedro', es: '¿Quieres comer algo?', hy: 'Ուզո՞ւմ ես որևէ բան ուտել։' },
      { speaker: 'Juan', es: 'No, gracias, acabo de almorzar.', hy: 'Ոչ, շնորհակալություն, հենց նոր ճաշեցի։' }
    ],
    miniText: {
      titleEs: 'Noticias frescas',
      titleHy: 'Թարմ նորություններ',
      textEs: 'El tren acaba de llegar a la estación con diez minutos de adelanto.',
      textHy: 'Գնացքը հենց նոր ժամանեց կայարան տասը րոպե շուտ։',
      questions: [{ questionHy: 'Ե՞րբ ժամանեց գնացքը։', optionsHy: ['Հենց նոր', 'Երկու ժամ առաջ', 'Վաղը'], correctIndex: 0, explanationHy: '«acaba de llegar».' }]
    },
    exercises: []
  },
  {
    id: 'contar_con',
    spanish: 'contar con',
    verb: 'contar',
    preposition: 'con',
    armenian: 'հույս դնել (մեկի վրա), հաշվի առնել / ունենալ (ռեսուրս)',
    russian: 'рассчитывать на, располагать',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Contar con» ունի երկու իմաստ՝ 1) Հույս դնել մեկի վրա (Puedes contar conmigo = Կարող ես իմ վրա հույս դնել), 2) Ունենալ/տիրապետել (El hotel cuenta con piscina)։',
    whenUsedHy: '• Puedes contar conmigo (Հույսդ դիր ինձ վրա)։',
    differenceHy: '«Contar con» (հույս դնել/ունենալ) vs «Contar algo» (պատմել կամ հաշվել)։',
    commonMistakesHy: '❌ Սխալ: «Contar en ti»\n✅ Ճիշտ: «Contar con ti (conmigo, contigo)».',
    examples: [
      { es: 'Siempre puedes contar con tu familia.', hy: 'Դու միշտ կարող ես հույսդ դնել ընտանիքիդ վրա։' },
      { es: 'El proyecto cuenta con un presupuesto alto.', hy: 'Նախագիծն ունի (հույս ունի) բարձր բյուջե։' }
    ],
    dialogue: [
      { speaker: 'Ana', es: '¿Necesitas ayuda para la mudanza?', hy: 'Օգնություն պե՞տք է տեղափոխության համար։' },
      { speaker: 'Luis', es: 'Sí, ¿puedo contar contigo?', hy: 'Այո, կարո՞ղ եմ հույսս դնել քեզ վրա։' }
    ],
    miniText: {
      titleEs: 'Un equipo fuerte',
      titleHy: 'Ուժեղ թիմ',
      textEs: 'La empresa cuenta con los mejores profesionales del sector.',
      textHy: 'Ընկերությունը ունի ոլորտի լավագույն մասնագետները։',
      questions: [{ questionHy: 'Ո՞ւմ ունի ընկերությունը։', optionsHy: ['Լավագույն մասնագետներին', 'Անվճար աշխատողների', 'Ոչ ոքի'], correctIndex: 0, explanationHy: '«cuenta con los mejores profesionales».' }]
    },
    exercises: []
  },
  {
    id: 'ayudar_a',
    spanish: 'ayudar a',
    verb: 'ayudar',
    preposition: 'a',
    armenian: 'օգնել (մեկին գործողություն անել)',
    russian: 'помогать (hacer algo)',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Ayudar» բայը, երբ հաջորդում է անորոշ դերբայ կամ անձ, պահանջում է «a» նախդիրը։',
    whenUsedHy: '• Te ayudo a limpiar (Օգնում եմ քեզ մաքրել)։',
    differenceHy: '«Ayudar a + infinitivo» (օգնել անել)։',
    commonMistakesHy: '❌ Սխալ: «Ayudar en hacer»\n✅ Ճիշտ: «Ayudar a hacer».',
    examples: [
      { es: 'Me ayudó a llevar las maletas.', hy: 'Նա օգնեց ինձ տանել ճամպրուկները։' },
      { es: 'Debemos ayudar a los ancianos a cruzar la calle.', hy: 'Մենք պետք է օգնենք տարեցներին փողոցն անցնել։' }
    ],
    dialogue: [
      { speaker: 'Madre', es: '¿Me ayudas a cocinar?', hy: 'Կօգնե՞ս ինձ եփել։' },
      { speaker: 'Hijo', es: 'Sí, mamá, ya voy a ayudarte a cortar las verduras.', hy: 'Այո, մայրիկ, արդեն գալիս եմ օգնելու քեզ կտրատել բանջարեղենը։' }
    ],
    miniText: {
      titleEs: 'Solidaridad',
      titleHy: 'Համերաշխություն',
      textEs: 'Los voluntarios ayudaron a reconstruir las casas dañadas.',
      textHy: 'Կամավորները օգնեցին վերակառուցել վնասված տները։',
      questions: [{ questionHy: 'Ի՞նչ օգնեցին անել կամավորները։', optionsHy: ['Վերակառուցել տները', 'Նոր տուն գնել', 'Քանդել տները'], correctIndex: 0, explanationHy: '«ayudaron a reconstruir las casas».' }]
    },
    exercises: []
  },
  {
    id: 'aprender_a',
    spanish: 'aprender a',
    verb: 'aprender',
    preposition: 'a',
    armenian: 'սովորել (գործողություն անել)',
    russian: 'учиться (делать что-то)',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Aprender» բայից հետո անորոշ դերբայ դնելիս ՄԻՇՏ օգտագործվում է «a» նախդիրը։',
    whenUsedHy: '• Aprendí a conducir (Սովորեցի մեքենա վարել)։',
    differenceHy: '«Aprender a + infinitivo» (սովորել անել) vs «Aprender español» (սովորել իսպաներեն - գոյականով առանց a-ի)։',
    commonMistakesHy: '❌ Սխալ: «Aprender nadar» (առանց a-ի)\n✅ Ճիշտ: «Aprender a nadar».',
    examples: [
      { es: 'Quiero aprender a tocar la guitarra.', hy: 'Ուզում եմ սովորել կիտառ նվագել։' },
      { es: 'Aprendió a nadar cuando tenía cinco años.', hy: 'Նա սովորեց լողալ, երբ հինգ տարեկան էր։' }
    ],
    dialogue: [
      { speaker: 'Lucas', es: '¿Qué haces este verano?', hy: 'Ի՞նչ ես անում այս ամառ։' },
      { speaker: 'Mateo', es: 'Voy a aprender a surfear.', hy: 'Պատրաստվում եմ սովորել սերֆինգ անել։' }
    ],
    miniText: {
      titleEs: 'Nuevas habilidades',
      titleHy: 'Նոր հմտություններ',
      textEs: 'Nunca es tarde para aprender a hablar un nuevo idioma.',
      textHy: 'Երբեք ուշ չէ նոր լեզվով խոսել սովորելու համար։',
      questions: [{ questionHy: 'Ե՞րբ է ուշ նոր լեզու սովորելու համար։', optionsHy: ['Երբեք', '40 տարեկանից հետո', '80 տարեկանից հետո'], correctIndex: 0, explanationHy: '«Nunca es tarde».' }]
    },
    exercises: []
  },
  {
    id: 'servir_para',
    spanish: 'servir para',
    verb: 'servir',
    preposition: 'para',
    armenian: 'ծառայել, պիտանի լինել (ինչ-որ նպատակի համար)',
    russian: 'служить para, годиться para',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Servir para» ցույց է տալիս առարկայի կամ գործողության նպատակը կամ օգտակարությունը։',
    whenUsedHy: '• ¿Para qué sirve esto? (Ինչի՞ համար է սա պիտանի/ծառայում)։',
    differenceHy: '«Servir para + infinitivo» (պիտանի լինել անելու համար)։',
    commonMistakesHy: '❌ Սխալ: «Servir por abrir»\n✅ Ճիշտ: «Servir para abrir».',
    examples: [
      { es: 'Esta herramienta sirve para cortar madera.', hy: 'Այս գործիքը ծառայում է փայտ կտրելու համար։' },
      { es: 'El curso sirve para mejorar el currículum.', hy: 'Դասընթացը ծառայում է ինքնակենսագրականը բարելավելու համար։' }
    ],
    dialogue: [
      { speaker: 'Cliente', es: '¿Para qué sirve este botón?', hy: 'Ինչի՞ համար է այս կոճակը։' },
      { speaker: 'Vendedor', es: 'Sirve para apagar el aparato rápidamente.', hy: 'Ծառայում է սարքը արագ անջատելու համար։' }
    ],
    miniText: {
      titleEs: 'Tecnología útil',
      titleHy: 'Օգտակար տեխնոլոգիա',
      textEs: 'Esta aplicación sirve para aprender vocabulario de forma divertida.',
      textHy: 'Այս հավելվածը ծառայում է զվարճալի ձևով բառապաշար սովորելու համար։',
      questions: [{ questionHy: 'Ինչի՞ համար է ծառայում հավելվածը։', optionsHy: ['Բառապաշար սովորելու համար', 'Խաղեր խաղալու համար', 'Ֆիլմ նայելու համար'], correctIndex: 0, explanationHy: '«sirve para aprender vocabulario».' }]
    },
    exercises: []
  },
  {
    id: 'luchar_por',
    spanish: 'luchar por',
    verb: 'luchar',
    preposition: 'por',
    armenian: 'պայքարել (նպատակի / արդարության համար)',
    russian: 'бороться за',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Luchar» բայը պահանջում է «por» նախդիրը, երբ խոսքը նպատակի կամ արժեքների համար պայքարելու մասին է։',
    whenUsedHy: '• Luchar por los derechos (Պայքարել իրավունքների համար)։\n• Luchar por un sueño (Պայքարել երազանքի համար)։',
    differenceHy: '«Luchar por» (հանուն/համար) vs «Luchar contra» (դեմ)։',
    commonMistakesHy: '❌ Սխալ: «Luchar para la libertad»\n✅ Ճիշտ: «Luchar por la libertad».',
    examples: [
      { es: 'Hay que luchar por lo que uno quiere.', hy: 'Պետք է պայքարել նրա համար, ինչ ուզում ես։' },
      { es: 'Lucharon por la independencia de su país.', hy: 'Նրանք պայքարեցին իրենց երկրի անկախության համար։' }
    ],
    dialogue: [
      { speaker: 'Elena', es: 'El camino es difícil.', hy: 'Ճանապարհը դժվար է։' },
      { speaker: 'Carlos', es: 'Sí, pero vale la pena luchar por nuestros objetivos.', hy: 'Այո, բայց արժե պայքարել մեր նպատակների համար։' }
    ],
    miniText: {
      titleEs: 'Un héroe histórico',
      titleHy: 'Պատմական հերոս',
      textEs: 'Luchó toda su vida por la paz y los derechos humanos.',
      textHy: 'Նա իր ամբողջ կյանքը պայքարեց խաղաղության և մարդու իրավունքների համար։',
      questions: [{ questionHy: 'Ինչի՞ համար պայքարեց նա։', optionsHy: ['Խաղաղության և իրավունքների համար', 'Փողի համար', 'Իշխանության համար'], correctIndex: 0, explanationHy: '«luchó por la paz».' }]
    },
    exercises: []
  },
  {
    id: 'cuidar_de',
    spanish: 'cuidar de',
    verb: 'cuidar',
    preposition: 'de',
    armenian: 'խնամել, հոգ տանել (-ի մասին/վրա)',
    russian: 'заботиться о, опекать',
    level: 'B1',
    category: 'verb',
    explanationHy: '«Cuidar de» ցույց է տալիս հոգատարություն կամ խնամք որևէ անձի կամ առարկայի նկատմամբ։',
    whenUsedHy: '• Cuidar de los niños (Խնամել երեխաներին)։',
    differenceHy: '«Cuidar de alguien» (de-ով) vs «Cuidar a alguien» (a-ով անմիջական օբյեկտ)։ Երկուսն էլ ճիշտ են։',
    commonMistakesHy: '❌ Սխալ: «Cuidar en los animales»\n✅ Ճիշտ: «Cuidar de los animales».',
    examples: [
      { es: 'La enfermera cuida de los pacientes con mucho cariño.', hy: 'Բուժքույրը խնամում է հիվանդներին մեծ սիրով։' },
      { es: 'Tienes que cuidar de tu salud.', hy: 'Դու պետք է հոգ տանես քո առողջության մասին։' }
    ],
    dialogue: [
      { speaker: 'Padre', es: '¿Puedes cuidar de tu hermano un rato?', hy: 'Կարո՞ղ ես մի փոքր խնամել եղբորդ։' },
      { speaker: 'Hijo', es: 'Claro, papá, jugaremos juntos.', hy: 'Իհարկե, հայրիկ, միասին կխաղանք։' }
    ],
    miniText: {
      titleEs: 'Amor por las mascotas',
      titleHy: 'Սեր ընտանի կենդանիների հանդեպ',
      textEs: 'Marta cuida de su perro viejito como si fuera su hijo.',
      textHy: 'Մարտան խնամում է իր ծեր շանը, ասես դա իր երեխան լինի։',
      questions: [{ questionHy: 'Ո՞ւմ է խնամում Մարտան։', optionsHy: ['Իր ծեր շանը', 'Կատվին', 'Թռչունին'], correctIndex: 0, explanationHy: '«cuida de su perro».' }]
    },
    exercises: []
  }
];

// Populate 30+ exercises dynamically for all verb items
VERB_PREPOSITIONS.forEach(item => {
  if (!item.exercises || item.exercises.length < 30) {
    item.exercises = generateExercisesForVerb(
      item.id,
      item.spanish,
      item.armenian,
      item.examples
    );
  }
});
