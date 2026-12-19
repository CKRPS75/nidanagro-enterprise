import React from 'react';
import { Square, Volume2 } from 'lucide-react';
import { Language } from '../../types/agronomy';
import { SpeechStatus } from '../../hooks/useSpeechAdvisory';

interface ListenAdvisoryButtonProps {
  lang: Language;
  status: SpeechStatus;
  isActive?: boolean;
  onToggle: () => void;
  className?: string;
}

export const ListenAdvisoryButton: React.FC<ListenAdvisoryButtonProps> = ({
  lang,
  status,
  isActive = false,
  onToggle,
  className = ''
}) => {
  if (status === 'unsupported') {
    return null;
  }

  const isSpeaking = status === 'speaking' && isActive;
  const label = isSpeaking
    ? lang === 'mr'
      ? 'थांबवा'
      : 'Stop'
    : lang === 'mr'
    ? 'ऐका'
    : 'Listen';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-md text-xs font-bold transition-colors border ${
        isSpeaking
          ? 'bg-red-700 text-white border-red-800 hover:bg-red-800'
          : 'bg-forest text-white border-forest hover:bg-forest-hover'
      } ${className}`}
    >
      {isSpeaking ? (
        <Square className="w-4 h-4 fill-current animate-pulse" />
      ) : (
        <Volume2 className="w-4 h-4" />
      )}
      <span>{label}</span>
    </button>
  );
};
