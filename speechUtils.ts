// Web Speech API utility functions for TTS and Speech Recognition

export function speakSpanish(text: string, onEnd?: () => void, rate: number = 0.9) {
  if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis is not supported in this browser.');
    if (onEnd) onEnd();
    return;
  }

  window.speechSynthesis.cancel(); // Stop any previous playback

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const esVoice = voices.find(v => v.lang.startsWith('es'));
  if (esVoice) {
    utterance.voice = esVoice;
  }

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = () => onEnd();
  }

  window.speechSynthesis.speak(utterance);
}

export function speakArmenian(text: string, onEnd?: () => void) {
  if (!('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'hy-AM';
  utterance.rate = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const hyVoice = voices.find(v => v.lang.startsWith('hy'));
  if (hyVoice) {
    utterance.voice = hyVoice;
  }

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = () => onEnd();
  }

  window.speechSynthesis.speak(utterance);
}

export interface SpeechRecognitionResult {
  transcript: string;
  confidence: number;
}

export function createSpeechRecognizer(
  onResult: (res: SpeechRecognitionResult) => void,
  onError: (err: string) => void,
  onEnd?: () => void
) {
  // Check browser SpeechRecognition support
  const SpeechRecognitionClass =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  if (!SpeechRecognitionClass) {
    return null;
  }

  const recognizer = new SpeechRecognitionClass();
  recognizer.continuous = false;
  recognizer.interimResults = false;
  recognizer.lang = 'es-ES';

  recognizer.onresult = (event: any) => {
    if (event.results && event.results[0]) {
      const transcript = event.results[0][0].transcript;
      const confidence = event.results[0][0].confidence;
      onResult({ transcript, confidence });
    }
  };

  recognizer.onerror = (event: any) => {
    onError(event.error || 'Ձայնի ճանաչման սխալ');
  };

  if (onEnd) {
    recognizer.onend = onEnd;
  }

  return recognizer;
}

// Compare target string and user speech to calculate accuracy percentage
export function compareSpeech(target: string, spoken: string): { accuracy: number; matchDetails: { word: string; matched: boolean }[] } {
  const clean = (s: string) => s.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!¿¡]/g, '').trim();
  const targetWords = clean(target).split(/\s+/);
  const spokenWords = clean(spoken).split(/\s+/);

  let matchedCount = 0;
  const matchDetails = targetWords.map(word => {
    const isMatched = spokenWords.includes(word);
    if (isMatched) matchedCount++;
    return { word, matched: isMatched };
  });

  const accuracy = Math.round((matchedCount / targetWords.length) * 100);
  return { accuracy, matchDetails };
}
