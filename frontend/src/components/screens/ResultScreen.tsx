import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/useStore';
import { ordersApi } from '../../api/client';
import { Button } from '../ui/Button';
import { SnowfallBackground } from '../ui/SnowfallBackground';

interface ResultScreenProps {
  onOrderAgain: () => void;
}

export const ResultScreen = ({ onOrderAgain }: ResultScreenProps) => {
  const { t } = useTranslation();
  const { currentOrder, setError } = useStore();
  const [videoUrl, setVideoUrl] = useState<string>('');

  useEffect(() => {
    if (currentOrder) {
      loadResult();
    }
  }, [currentOrder]);

  const loadResult = async () => {
    if (!currentOrder) return;

    try {
      const response = await ordersApi.getResult(currentOrder.id);
      if (response.success && response.data) {
        setVideoUrl(response.data.url);
      }
    } catch (error) {
      setError(t('errors.generic'));
    }
  };

  const handleDownload = () => {
    if (videoUrl) {
      window.open(videoUrl, '_blank');
    }
  };

  const handleShare = async () => {
    if (navigator.share && videoUrl) {
      try {
        await navigator.share({
          title: t('result.title'),
          text: t('result.subtitle'),
          url: videoUrl,
        });
      } catch (error) {
        console.error('Share error:', error);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 relative">
      <SnowfallBackground />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-4xl font-bold mb-2">
            {t('result.title')}
          </h1>
          <p className="text-xl text-snow-white/70">
            {t('result.subtitle')}
          </p>
        </div>

        {videoUrl && (
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-8">
            <div className="aspect-video bg-black rounded-xl overflow-hidden mb-6">
              <video
                src={videoUrl}
                controls
                className="w-full h-full"
                poster={currentOrder?.resultThumbnail}
              >
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <Button variant="secondary" onClick={handleDownload}>
                ⬇️ {t('result.downloadButton')}
              </Button>
              <Button variant="secondary" onClick={handleShare}>
                🔗 {t('result.shareButton')}
              </Button>
              <Button onClick={onOrderAgain}>
                ✨ {t('result.orderAgainButton')}
              </Button>
            </div>
          </div>
        )}

        {!videoUrl && (
          <div className="text-center py-12">
            <div className="animate-spin text-6xl mb-4">⏳</div>
            <p className="text-xl text-snow-white/70">
              {t('common.loading')}
            </p>
          </div>
        )}

        <div className="text-center mt-8">
          <p className="text-snow-white/70">
            Поделитесь радостью с близкими! 🎄
          </p>
        </div>
      </div>
    </div>
  );
};
