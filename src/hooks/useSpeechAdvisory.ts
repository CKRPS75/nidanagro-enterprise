import { useCallback, useEffect, useRef, useState } from 'react';
import { Language } from '../types/agronomy';

export type SpeechStatus = 'idle' | 'speaking' | 'unsupported';

interface AdvisorySpeechParams {
  lang: Language;
  cropName: string;
  riskScore: number;
  diseaseName: string;
  riskLevel: string;
  recommendedAction: string;
  sprayWindow: string;
}

export function buildAdvisorySpeechText({
  lang,
  cropName,
  riskScore,
  diseaseName,
  riskLevel,
  recommendedAction,
  sprayWindow
}: AdvisorySpeechParams): string {
  if (lang === 'mr') {
    return `${cropName} साठी सध्याचा रोग धोका ${riskScore} टक्के आहे. ${diseaseName} चा धोका ${riskLevel}. शिफारस: ${recommendedAction}. फवारणीसाठी सुरक्षित वेळ: ${sprayWindow}.`;
  }
  return `Current disease risk for ${cropName} is ${riskScore} percent. ${diseaseName} risk is ${riskLevel}. Recommendation: ${recommendedAction}. Safe spray window: ${sprayWindow}.`;
}

function selectVoice(voices: SpeechSynthesisVoice[], lang: Language): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  if (lang === 'mr') {
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith('mr-in')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('mr')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('hi-in')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
      null
    );
  }

  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en-us')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    null
  );
}

export function useSpeechAdvisory(resetKey?: string) {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState<SpeechStatus>(isSupported ? 'idle' : 'unsupported');
  const [activeId, setActiveId] = useState<string | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();

    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
      return () => {
        window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      };
    }
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setActiveId(null);
  }, [isSupported]);

  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported]);

  useEffect(() => {
    stop();
  }, [resetKey, stop]);

  const speak = useCallback(
    (text: string, lang: Language, id = 'default') => {
      if (!isSupported) return;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'mr' ? 'mr-IN' : 'en-IN';
      utterance.rate = 0.95;

      const availableVoices =
        voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
      const matchedVoice = selectVoice(availableVoices, lang);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onstart = () => {
        setStatus('speaking');
        setActiveId(id);
      };
      utterance.onend = () => {
        setStatus('idle');
        setActiveId(null);
      };
      utterance.onerror = () => {
        setStatus('idle');
        setActiveId(null);
      };

      setStatus('speaking');
      setActiveId(id);
      window.speechSynthesis.speak(utterance);
    },
    [isSupported]
  );

  return {
    status,
    activeId,
    isSupported,
    speak,
    stop
  };
}
