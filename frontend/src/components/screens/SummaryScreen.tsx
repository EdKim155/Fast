import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/useStore';
import { ordersApi } from '../../api/client';
import { Button } from '../ui/Button';
import { SnowfallBackground } from '../ui/SnowfallBackground';

interface SummaryScreenProps {
  onPaymentComplete: () => void;
  onBack: () => void;
}

export const SummaryScreen = ({ onPaymentComplete, onBack }: SummaryScreenProps) => {
  const { t } = useTranslation();
  const { currentAnswers, selectedTemplate, setCurrentOrder, setLoading, setError } = useStore();
  const [promoCode, setPromoCode] = useState('');
  const [discount] = useState(0);

  const handlePayment = async () => {
    if (!selectedTemplate) return;

    try {
      setLoading(true);
      
      const orderResponse = await ordersApi.create({
        templateId: selectedTemplate.id,
        answers: currentAnswers,
      });

      if (orderResponse.success && orderResponse.data) {
        setCurrentOrder(orderResponse.data);
        
        const paymentResponse = await ordersApi.createPayment(
          orderResponse.data.id,
          promoCode || undefined
        );

        if (paymentResponse.success && paymentResponse.data) {
          window.open(paymentResponse.data.paymentUrl, '_blank');
          onPaymentComplete();
        }
      }
    } catch (error) {
      setError(t('errors.payment'));
    } finally {
      setLoading(false);
    }
  };

  const finalPrice = selectedTemplate ? selectedTemplate.price * (1 - discount / 100) : 0;

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 relative">
      <SnowfallBackground />

      <div className="relative z-10 max-w-2xl mx-auto w-full">
        <div className="mb-8">
          <button
            onClick={onBack}
            className="text-snow-white/70 hover:text-snow-white mb-4"
          >
            ← {t('common.back')}
          </button>
          <h1 className="text-3xl font-bold text-center mb-2">
            {t('summary.title')}
          </h1>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-6 space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-snow-white/70">{t('summary.recipient')}</span>
            <span className="font-bold">{currentAnswers.recipientName}</span>
          </div>

          {currentAnswers.age && (
            <div className="flex justify-between items-start">
              <span className="text-snow-white/70">{t('summary.age')}</span>
              <span className="font-bold">{currentAnswers.age}</span>
            </div>
          )}

          {currentAnswers.hobbies && currentAnswers.hobbies.length > 0 && (
            <div className="flex justify-between items-start">
              <span className="text-snow-white/70">{t('summary.hobbies')}</span>
              <span className="font-bold text-right">
                {currentAnswers.hobbies.join(', ')}
              </span>
            </div>
          )}

          {currentAnswers.praise && (
            <div className="flex justify-between items-start">
              <span className="text-snow-white/70">{t('summary.praise')}</span>
              <span className="font-bold">{currentAnswers.praise}</span>
            </div>
          )}

          <div className="flex justify-between items-start">
            <span className="text-snow-white/70">{t('summary.from')}</span>
            <span className="font-bold">
              {currentAnswers.fromRelation && t(`questions.from.relations.${currentAnswers.fromRelation}`)}{' '}
              - {currentAnswers.fromName}
            </span>
          </div>

          {currentAnswers.deliveryDate && (
            <div className="flex justify-between items-start">
              <span className="text-snow-white/70">{t('summary.deliveryDate')}</span>
              <span className="font-bold">{currentAnswers.deliveryDate}</span>
            </div>
          )}

          <div className="border-t border-snow-white/20 pt-4 mt-4">
            <div className="flex justify-between items-start mb-2">
              <span className="text-snow-white/70">{t('summary.template')}</span>
              <span className="font-bold">{selectedTemplate?.title}</span>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-6">
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              className="input-field flex-1"
              placeholder={t('summary.promoPlaceholder')}
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />
            <Button variant="secondary" className="px-6">
              {t('summary.applyPromo')}
            </Button>
          </div>

          <div className="flex justify-between items-center text-2xl">
            <span className="font-bold">{t('summary.price')}</span>
            <span className="font-bold text-gold">
              {finalPrice.toFixed(2)} ₽
            </span>
          </div>
        </div>

        <Button onClick={handlePayment} className="w-full text-xl">
          {t('summary.payButton', { price: finalPrice.toFixed(2) })}
        </Button>
      </div>
    </div>
  );
};
