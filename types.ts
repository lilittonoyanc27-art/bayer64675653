export type ModuleType = 'phrases' | 'verbs' | 'comparisons' | 'practice' | 'voice' | 'quests' | 'bookmarks';

export type ExerciseType =
  | 'fill_gap'
  | 'translate_hy_es'
  | 'translate_es_hy'
  | 'fix_error'
  | 'build_sentence'
  | 'choice'
  | 'voice_read';

export interface Exercise {
  id: string;
  type: ExerciseType;
  promptHy: string;             // Armenian prompt or instruction
  sentenceEs: string;           // Spanish sentence (may contain ___ for gaps)
  answerEs: string;             // Correct Spanish answer or complete phrase
  optionsEs?: string[];         // Options for multiple choice or gaps
  wordsEs?: string[];           // Scrambled words for sentence builder
  translationHy: string;        // Full Armenian translation
  explanationHy: string;        // Armenian explanation of why this preposition/structure is used
  incorrectSentenceEs?: string; // Sentence with error (for fix_error type)
}

export interface DialogueLine {
  speaker: string;
  es: string;
  hy: string;
  highlightPhrase?: string;
}

export interface MiniText {
  titleEs: string;
  titleHy: string;
  textEs: string;
  textHy: string;
  questions: {
    questionHy: string;
    optionsHy: string[];
    correctIndex: number;
    explanationHy: string;
  }[];
}

export interface PrepositionItem {
  id: string;
  spanish: string;              // e.g., "acerca de"
  armenian: string;             // e.g., "մասին, վերաբերյալ"
  russian: string;              // e.g., "о, насчет"
  explanationHy: string;        // Explanation in Armenian
  whenUsedHy: string;           // Detailed rules on usage
  differenceHy: string;         // Difference from similar constructions
  commonMistakesHy: string;     // Typical mistakes
  level: 'B1' | 'B2' | 'C1';
  category: 'phrase' | 'verb';
  examples: {
    es: string;
    hy: string;
    noteHy?: string;
  }[];
  dialogue: DialogueLine[];
  miniText: MiniText;
  exercises: Exercise[];
}

export interface VerbPrepositionItem extends PrepositionItem {
  verb: string;                 // e.g., "depender"
  preposition: string;          // e.g., "de"
  conjugationNoteHy?: string;   // Notes on verb nuances in Armenian
}

export interface ComparisonTopic {
  id: string;
  titleEs: string;              // e.g. "por / para"
  titleHy: string;              // e.g. "Por vs Para տարբերությունը"
  summaryHy: string;            // Quick overview in Armenian
  item1: {
    nameEs: string;
    rulesHy: string[];
    examples: { es: string; hy: string }[];
  };
  item2: {
    nameEs: string;
    rulesHy: string[];
    examples: { es: string; hy: string }[];
  };
  item3?: {
    nameEs: string;
    rulesHy: string[];
    examples: { es: string; hy: string }[];
  };
  keyDifferencesHy: string[];   // Key distinction rules in Armenian
  trickyCasesHy: string[];      // Special cases
  quizzes: Exercise[];
}

export interface QuestStep {
  id: string;
  storyEs: string;
  storyHy: string;
  questionHy: string;
  options: {
    textEs: string;
    explanationHy: string;
    isCorrect: boolean;
    nextStepId?: string;
  }[];
}

export interface Quest {
  id: string;
  titleEs: string;
  titleHy: string;
  descriptionHy: string;
  steps: QuestStep[];
}

export interface UserStats {
  completedExerciseIds: string[];
  bookmarkedIds: string[];
  streakDays: number;
  lastPracticeDate: string;
  score: number;
}
