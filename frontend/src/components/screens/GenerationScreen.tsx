import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/useStore';
import { ordersApi } from '../../api/client';
import { SnowfallBackground } from '../ui/SnowfallBackground';

interface GenerationScreenProps {
  onComplete: () => void;
}

const STAGES = ['text', 'voice', 'video', 'effects'];

export const GenerationScreen = ({ onComplete }: GenerationScreenProps) => {
  const { t } = useTranslation();
  const { currentOrder } = useStore();
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!currentOrder) return;

    const stageInterval = setInterval(() => {
      setCurrentStage((prev) => {
        if (prev < STAGES.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 3000);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) {
          return prev + 1;
        }
        return prev;
      });
    }, 600);

    const statusCheck = setInterval(async () => {
      try {
        const response = await ordersApi.getStatus(currentOrder.id);
        if (response.success && response.data?.status === 'done') {
          clearInterval(stageInterval);
          clearInterval(progressInterval);
          clearInterval(statusCheck);
          onComplete();
        }
      } catch (error) {
        console.error('Status check error:', error);
      }
    }, 5000);

    return () => {
      clearInterval(stageInterval);
      clearInterval(progressInterval);
      clearInterval(statusCheck);
    };
  }, [currentOrder, onComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      <SnowfallBackground />

      <div className="relative z-10 max-w-2xl w-full text-center">
        <div className="mb-8">
          <div className="text-8xl mb-6 animate-bounce-slow">🎅</div>
          <h1 className="text-4xl font-bold mb-4">
            {t('generation.title')}
          </h1>
          <p className="text-xl text-snow-white/70">
            {t('generation.subtitle')}
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-8 mb-8">
          <div className="mb-6">
            <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
              <div
                className="bg-gold h-full transition-all duration-300 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-snow-white/70 mt-2">{progress}%</p>
          </div>

          <div className="space-y-4">
            {STAGES.map((stage, index) => (
              <div
                key={stage}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                  index === currentStage
                    ? 'bg-gold/20 text-gold'
                    : index < currentStage
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-white/5 text-snow-white/50'
                }`}
              >
                <div className="text-2xl">
                  {index < currentStage ? '✅' : index === currentStage ? '⏳' : '⭕'}
                </div>
                <span className="text-lg">
                  {t(`generation.stages.${stage}`)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-snow-white/70">
          {t('generation.estimated', { minutes: '5-10' })}
        </p>

        <div className="mt-6 flex justify-center gap-4 text-4xl">
          <span className="animate-bounce" style={{ animationDelay: '0s' }}>❄️</span>
          <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>❄️</span>
          <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>❄️</span>
        </div>
      </div>
    </div>
  );
};
