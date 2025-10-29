import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/useStore';
import { SpeechBubble } from '../ui/SpeechBubble';
import { Button } from '../ui/Button';
import { SnowfallBackground } from '../ui/SnowfallBackground';

interface QuestionsScreenProps {
  onComplete: () => void;
  onBack: () => void;
}

const HOBBY_OPTIONS = ['reading', 'sports', 'drawing', 'music', 'gaming', 'dancing', 'coding', 'other'];
const PRAISE_OPTIONS = ['study', 'help', 'kindness', 'creativity', 'responsibility', 'other'];
const RELATION_OPTIONS = ['mom', 'dad', 'parents', 'grandma', 'grandpa', 'friend', 'family'];

export const QuestionsScreen = ({ onComplete, onBack }: QuestionsScreenProps) => {
  const { t } = useTranslation();
  const { currentAnswers, updateAnswers } = useStore();
  const [step, setStep] = useState(0);
  const [customHobby, setCustomHobby] = useState('');
  const [customPraise, setCustomPraise] = useState('');

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const canProceed = () => {
    switch (step) {
      case 0:
        return currentAnswers.recipientName && currentAnswers.recipientName.length > 0;
      case 3:
        return currentAnswers.fromName && currentAnswers.fromName.length > 0;
      default:
        return true;
    }
  };

  const toggleHobby = (hobby: string) => {
    const hobbies = currentAnswers.hobbies || [];
    const newHobbies = hobbies.includes(hobby)
      ? hobbies.filter((h) => h !== hobby)
      : [...hobbies, hobby].slice(0, 3);
    updateAnswers({ hobbies: newHobbies });
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 relative">
      <SnowfallBackground />

      <div className="relative z-10 max-w-2xl mx-auto w-full">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={handleBack}
              className="text-snow-white/70 hover:text-snow-white"
            >
              ← {t('common.back')}
            </button>
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`h-2 w-8 rounded-full ${
                    i <= step ? 'bg-gold' : 'bg-snow-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mb-8 flex justify-center">
          <div className="text-6xl animate-bounce-slow">🎅</div>
        </div>

        <div className="space-y-6 animate-slideInUp">
          {step === 0 && (
            <>
              <SpeechBubble>
                <p className="text-lg">{t('questions.recipientName.bubble')}</p>
              </SpeechBubble>
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('questions.recipientName.label')}
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder={t('questions.recipientName.placeholder')}
                  value={currentAnswers.recipientName || ''}
                  onChange={(e) => updateAnswers({ recipientName: e.target.value })}
                />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <SpeechBubble>
                <p className="text-lg">{t('questions.age.bubble')}</p>
              </SpeechBubble>
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('questions.age.label')}
                </label>
                <input
                  type="number"
                  className="input-field"
                  placeholder={t('questions.age.placeholder')}
                  value={currentAnswers.age || ''}
                  onChange={(e) => updateAnswers({ age: parseInt(e.target.value) || undefined })}
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <SpeechBubble>
                <p className="text-lg">{t('questions.hobbies.bubble', { hobby: '' })}</p>
              </SpeechBubble>
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('questions.hobbies.label')}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {HOBBY_OPTIONS.map((hobby) => (
                    <button
                      key={hobby}
                      onClick={() => {
                        if (hobby === 'other') {
                          if (customHobby) {
                            toggleHobby(customHobby);
                          }
                        } else {
                          toggleHobby(hobby);
                        }
                      }}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        currentAnswers.hobbies?.includes(hobby)
                          ? 'border-gold bg-gold/20 text-gold'
                          : 'border-snow-white/30 bg-white/5 text-snow-white'
                      }`}
                    >
                      {t(`questions.hobbies.options.${hobby}`)}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  className="input-field mt-3"
                  placeholder={t('questions.hobbies.options.other')}
                  value={customHobby}
                  onChange={(e) => setCustomHobby(e.target.value)}
                />
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <SpeechBubble>
                <p className="text-lg">{t('questions.from.bubble')}</p>
              </SpeechBubble>
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('questions.from.label')}
                </label>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  {RELATION_OPTIONS.map((relation) => (
                    <button
                      key={relation}
                      onClick={() => updateAnswers({ fromRelation: relation })}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        currentAnswers.fromRelation === relation
                          ? 'border-gold bg-gold/20 text-gold'
                          : 'border-snow-white/30 bg-white/5 text-snow-white'
                      }`}
                    >
                      {t(`questions.from.relations.${relation}`)}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  className="input-field"
                  placeholder={t('questions.from.namePlaceholder')}
                  value={currentAnswers.fromName || ''}
                  onChange={(e) => updateAnswers({ fromName: e.target.value })}
                />
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <SpeechBubble>
                <p className="text-lg">{t('questions.praise.bubble')}</p>
              </SpeechBubble>
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('questions.praise.label')}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {PRAISE_OPTIONS.map((praise) => (
                    <button
                      key={praise}
                      onClick={() => {
                        if (praise === 'other') {
                          if (customPraise) {
                            updateAnswers({ praise: customPraise });
                          }
                        } else {
                          updateAnswers({ praise });
                        }
                      }}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        currentAnswers.praise === praise
                          ? 'border-gold bg-gold/20 text-gold'
                          : 'border-snow-white/30 bg-white/5 text-snow-white'
                      }`}
                    >
                      {t(`questions.praise.options.${praise}`)}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  className="input-field mt-3"
                  placeholder={t('questions.praise.placeholder')}
                  value={customPraise}
                  onChange={(e) => setCustomPraise(e.target.value)}
                />
              </div>
            </>
          )}

          {step === 5 && (
            <>
              <SpeechBubble>
                <p className="text-lg">{t('questions.deliveryDate.bubble')}</p>
              </SpeechBubble>
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('questions.deliveryDate.label')}
                </label>
                <div className="space-y-3">
                  <button
                    onClick={() => updateAnswers({ deliveryDate: undefined })}
                    className={`w-full p-4 rounded-xl border-2 transition-all ${
                      !currentAnswers.deliveryDate
                        ? 'border-gold bg-gold/20 text-gold'
                        : 'border-snow-white/30 bg-white/5 text-snow-white'
                    }`}
                  >
                    {t('questions.deliveryDate.now')}
                  </button>
                  <div>
                    <input
                      type="date"
                      className="input-field"
                      value={currentAnswers.deliveryDate || ''}
                      onChange={(e) => updateAnswers({ deliveryDate: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="mt-8">
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="w-full"
          >
            {step < 5 ? t('common.next') : t('templates.title')} →
          </Button>
        </div>
      </div>
    </div>
  );
};
