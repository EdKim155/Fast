import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { SnowfallBackground } from '../ui/SnowfallBackground';

interface IntroScreenProps {
  onStart: () => void;
}

export const IntroScreen = ({ onStart }: IntroScreenProps) => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      <SnowfallBackground />
      
      <div className="relative z-10 text-center animate-fadeIn">
        <div className="mb-8">
          <div className="text-8xl mb-4 animate-bounce-slow">🎅</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gold">
            {t('intro.title')}
          </h1>
          <p className="text-xl md:text-2xl text-snow-white/80">
            {t('intro.subtitle')}
          </p>
        </div>

        <div className="mt-12">
          <Button onClick={onStart} className="text-xl px-12 py-4">
            {t('intro.startButton')} ✨
          </Button>
        </div>

        <div className="mt-8 flex justify-center gap-4 text-4xl">
          <span className="animate-bounce-slow" style={{ animationDelay: '0.1s' }}>❄️</span>
          <span className="animate-bounce-slow" style={{ animationDelay: '0.2s' }}>🎄</span>
          <span className="animate-bounce-slow" style={{ animationDelay: '0.3s' }}>⭐</span>
        </div>
      </div>
    </div>
  );
};
