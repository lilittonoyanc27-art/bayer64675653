import React, { useState } from 'react';
import { PrepositionItem, UserStats } from './types';
import { Mic, Volume2, CheckCircle, AlertCircle, RefreshCw, Award, Sparkles } from 'lucide-react';
import { speakSpanish, createSpeechRecognizer, compareSpeech } from './speechUtils';

interface VoicePracticeViewProps {
  phrases: PrepositionItem[];
  verbs: PrepositionItem[];
  stats: UserStats;
  onCompleteExercise: (exId: string, isCorrect: boolean) => void;
}

export const VoicePracticeView: React.FC<VoicePracticeViewProps> = ({
  phrases,
  verbs,
  stats,
  onCompleteExercise
}) => {
  const allItems = [...phrases, ...verbs];
  const [selectedItemId, setSelectedItemId] = useState<string>(allItems[0]?.id || '');
  const [exampleIdx, setExampleIdx] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<number>(0.9);

  const [isListening, setIsListening] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [matchDetails, setMatchDetails] = useState<{ word: string; matched: boolean }[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const currentItem = allItems.find((i) => i.id === selectedItemId) || allItems[0];
  const currentExample = currentItem?.examples[exampleIdx] || currentItem?.examples[0];

  const handleSpeak = () => {
    if (currentExample) {
      speakSpanish(currentExample.es, undefined, playbackRate);
    }
  };

  const handleStartListening = () => {
    setErrorMessage(null);
    setTranscript('');
    setAccuracy(null);

    const recognizer = createSpeechRecognizer(
      (res) => {
        setTranscript(res.transcript);
        if (currentExample) {
          const comp = compareSpeech(currentExample.es, res.transcript);
          setAccuracy(comp.accuracy);
          setMatchDetails(comp.matchDetails);

          const isPassed = comp.accuracy >= 70;
          onCompleteExercise(`voice-${currentItem.id}-${exampleIdx}`, isPassed);
        }
        setIsListening(false);
      },
      (err) => {
        setErrorMessage(err);
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );

    if (!recognizer) {
      setErrorMessage('Ձայնի ճանաչումը հասանելի չէ այս բրաուզերում։ Օգտագործեք Chrome/Edge բրաուզեր։');
      return;
    }

    try {
      setIsListening(true);
      recognizer.start();
    } catch (e) {
      setErrorMessage('Չհաջողվեց միացնել միկրոֆոնը։');
      setIsListening(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Voice Header */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-md text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 min-w-0 max-w-full">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Mic className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <span>Ձայնային վարժարան</span>
          </h2>
          <p className="text-slate-300 text-xs mt-1">
            Լսեք իսպաներեն ճիշտ արտասանությունը, կրկնեք միկրոֆոնով և ստացեք ճշգրտության գնահատական։
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xs font-bold text-slate-300">Արագություն:</span>
          <button
            onClick={() => setPlaybackRate(0.7)}
            className={`px-2.5 py-1 rounded-md text-xs font-bold ${
              playbackRate === 0.7 ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Դանդաղ (0.7x)
          </button>
          <button
            onClick={() => setPlaybackRate(1.0)}
            className={`px-2.5 py-1 rounded-md text-xs font-bold ${
              playbackRate === 1.0 ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Նորմալ (1.0x)
          </button>
        </div>
      </div>

      {/* Select Item */}
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
        <label className="text-xs font-bold text-slate-700 block mb-2">
          Ընտրեք ուսումնասիրվող նախդիրը կամ բայական կառույցը․
        </label>
        <select
          value={selectedItemId}
          onChange={(e) => {
            setSelectedItemId(e.target.value);
            setExampleIdx(0);
            setTranscript('');
            setAccuracy(null);
          }}
          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-2.5 text-slate-900 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          {allItems.map((item) => (
            <option key={item.id} value={item.id}>
              {item.spanish} — {item.armenian}
            </option>
          ))}
        </select>
      </div>

      {/* Voice Studio Card */}
      {currentExample && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6 text-center min-w-0 max-w-full overflow-hidden">
          <div className="break-words">
            <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded border border-blue-200 uppercase">
              Օրինակ {exampleIdx + 1} / {currentItem.examples.length}
            </span>
            <div className="mt-4 bg-slate-50 p-6 rounded-xl border border-slate-200 text-2xl font-serif font-bold text-slate-900 break-words">
              «{currentExample.es}»
            </div>
            <p className="text-slate-700 text-base font-semibold mt-2 break-words">
              🇦🇲 {currentExample.hy}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={handleSpeak}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <Volume2 className="w-5 h-5" />
              <span>Լսել ճիշտ արտասանությունը</span>
            </button>

            <button
              onClick={handleStartListening}
              disabled={isListening}
              className={`px-6 py-3 font-bold rounded-xl shadow-sm transition-all flex items-center gap-2 ${
                isListening
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              <Mic className="w-5 h-5" />
              <span>{isListening ? 'Լսում է... Խոսեք հիմա' : 'Արտասանել միկրոֆոնով'}</span>
            </button>

            {currentItem.examples.length > 1 && (
              <button
                onClick={() => {
                  setExampleIdx((exampleIdx + 1) % currentItem.examples.length);
                  setTranscript('');
                  setAccuracy(null);
                }}
                className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center gap-1.5 border border-slate-200"
              >
                <RefreshCw className="w-4 h-4 text-slate-600" />
                <span>Փոխել օրինակը</span>
              </button>
            )}
          </div>

          {/* Recognition Feedback */}
          {transcript && (
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-left space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600">Ձեր արտասանածը:</span>
                {accuracy !== null && (
                  <span
                    className={`text-sm font-bold px-3 py-1 rounded-full ${
                      accuracy >= 80
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : accuracy >= 50
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : 'bg-rose-100 text-rose-800 border border-rose-200'
                    }`}
                  >
                    Ճշգրտություն: {accuracy}%
                  </span>
                )}
              </div>

              <div className="text-lg font-semibold text-slate-900 bg-white p-3 rounded-lg border border-slate-200">
                "{transcript}"
              </div>

              {matchDetails.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {matchDetails.map((m, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                        m.matched
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-100 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {m.word} {m.matched ? '✓' : '✗'}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl text-rose-800 text-xs font-bold flex items-center gap-2 justify-center">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Armenian Voice Coach note */}
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 text-left text-xs text-slate-800 leading-relaxed font-medium">
            <span className="text-blue-900 font-bold">💡 Ձայնային մարզչի խորհուրդ: </span>
            Իսպաներեն նախդիրները արտասանելիս (օրինակ՝ «acerca de», «con respecto a», «enamorarse de») ուշադրություն դարձրեք ակցենտի բաշխմանը։ Նախդիրը կապվում է հաջորդող գոյականին՝ կազմելով մեկ միասնական ռիթմիկ խումբ։
          </div>
        </div>
      )}
    </div>
  );
};
