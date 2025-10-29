import type { ReactNode } from 'react';

interface SpeechBubbleProps {
  children: ReactNode;
  className?: string;
  animated?: boolean;
}

export const SpeechBubble = ({ children, className = '', animated = true }: SpeechBubbleProps) => {
  return (
    <div
      className={`speech-bubble ${animated ? 'animate-slideInUp' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
