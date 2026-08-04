import { Quest } from './types';

export const QUESTS: Quest[] = [
  {
    id: 'mision_madrid',
    titleEs: 'Misión en Madrid',
    titleHy: 'Առաքելություն Մադրիդում',
    descriptionHy: 'Ճամփորդեք Մադրիդով, կայացրեք ճիշտ որոշումներ՝ օգտագործելով համապատասխան նախդիրավոր կառույցները։',
    steps: [
      {
        id: 'step1',
        storyEs: 'Has llegado a la estación de Atocha en Madrid. Tienes que llegar al hotel para dejar las maletas.',
        storyHy: 'Դուք հասել եք Մադրիդի Ատոչա կայարան։ Պետք է հասնեք հյուրանոց՝ ճամպրուկները թողնելու համար։',
        questionHy: 'Ինչպե՞ս կասեք տաքսիստին, որ հյուրանոցի ճանապարհին եք։',
        options: [
          {
            textEs: 'Estoy de camino al hotel, por favor lleve este itinerario.',
            explanationHy: '«De camino a» նշանակում է «դեպի ճանապարհին»։ Ճիշտ ընտրություն։',
            isCorrect: true,
            nextStepId: 'step2'
          },
          {
            textEs: 'Estoy en camino por el hotel.',
            explanationHy: '«Por el hotel» սխալ է տվյալ համատեքստում։',
            isCorrect: false
          }
        ]
      },
      {
        id: 'step2',
        storyEs: 'El recepcionista te pregunta si quieres una habitación frente al parque o cerca del metro.',
        storyHy: 'Ընդունարանի աշխատակիցը հարցնում է, թե ցանկանո՞ւմ եք սենյակ այգու դիմաց, թե՞ մետրոյի մոտ։',
        questionHy: 'Ընտրեք ճիշտ արտահայտությունը այգու դիմաց սենյակ պատվիրելու համար.',
        options: [
          {
            textEs: 'Prefiero una habitación frente al parque.',
            explanationHy: '«Frente al parque» ճիշտ է նշանակում «այգու դիմաց»։',
            isCorrect: true,
            nextStepId: 'step3'
          },
          {
            textEs: 'Prefiero una habitación delante el parque.',
            explanationHy: '«Delante el parque» սխալ է (պետք է լիներ delante del...)։',
            isCorrect: false
          }
        ]
      },
      {
        id: 'step3',
        storyEs: 'Te invitan a una reunión de negocios con socios españoles. Tienes que dar tu opinión sobre el nuevo acuerdo.',
        storyHy: 'Ձեզ հրավիրում են բիզնես հանդիպման իսպանացի գործընկերների հետ։ Պետք է կարծիք հայտնեք նոր համաձայնագրի վերաբերյալ։',
        questionHy: 'Ինչպե՞ս կասեք «Ինչ վերաբերում է պայմանագրին, մենք համաձայն ենք».',
        options: [
          {
            textEs: 'Con respecto al contrato, estamos de acuerdo con las condiciones.',
            explanationHy: '«Con respecto a» + «de acuerdo con» կատարյալ, պաշտոնական իսպաներեն է։',
            isCorrect: true
          },
          {
            textEs: 'En respecto del contrato, estamos en acuerdo a las condiciones.',
            explanationHy: 'Սխալ նախդիրներ («En respecto»-ն գոյություն չունի)։',
            isCorrect: false
          }
        ]
      }
    ]
  }
];
