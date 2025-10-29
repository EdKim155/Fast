import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/useStore';
import { templatesApi } from '../../api/client';
import type { Template } from '../../types';
import { Button } from '../ui/Button';
import { SnowfallBackground } from '../ui/SnowfallBackground';

interface TemplateSelectionScreenProps {
  onSelect: () => void;
  onBack: () => void;
}

export const TemplateSelectionScreen = ({ onSelect, onBack }: TemplateSelectionScreenProps) => {
  const { t } = useTranslation();
  const { selectedTemplate, setSelectedTemplate, setLoading, setError } = useStore();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      const response = await templatesApi.getAll();
      if (response.success && response.data) {
        setTemplates(response.data);
      }
    } catch (error) {
      setError(t('errors.generic'));
    } finally {
      setLoading(false);
    }
  };

  const filteredTemplates = filter === 'all'
    ? templates
    : templates.filter((t) => t.category === filter);

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 relative">
      <SnowfallBackground />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <button
            onClick={onBack}
            className="text-snow-white/70 hover:text-snow-white mb-4"
          >
            ← {t('common.back')}
          </button>
          <h1 className="text-3xl font-bold text-center mb-2">
            {t('templates.title')}
          </h1>
          <p className="text-center text-snow-white/70">
            {t('templates.subtitle')}
          </p>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full whitespace-nowrap ${
              filter === 'all'
                ? 'bg-gold text-deep-blue'
                : 'bg-white/10 text-snow-white'
            }`}
          >
            Все
          </button>
          {['kids', 'neutral', 'humor', 'adult'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${
                filter === cat
                  ? 'bg-gold text-deep-blue'
                  : 'bg-white/10 text-snow-white'
              }`}
            >
              {t(`templates.categories.${cat}`)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className={`bg-white/10 backdrop-blur rounded-2xl p-6 cursor-pointer transition-all ${
                selectedTemplate?.id === template.id
                  ? 'ring-4 ring-gold'
                  : 'hover:bg-white/20'
              }`}
              onClick={() => setSelectedTemplate(template)}
            >
              {template.thumbnailUrl && (
                <div className="mb-4 rounded-xl overflow-hidden aspect-video bg-white/5">
                  <img
                    src={template.thumbnailUrl}
                    alt={template.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <h3 className="text-xl font-bold mb-2">{template.title}</h3>
              <p className="text-snow-white/70 text-sm mb-4">
                {template.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-snow-white/60">
                  {t('templates.duration', { seconds: template.durationSeconds })}
                </span>
                <span className="text-xl font-bold text-gold">
                  {template.price} ₽
                </span>
              </div>
            </div>
          ))}
        </div>

        {templates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-snow-white/70">
              {t('common.loading')}
            </p>
          </div>
        )}

        {selectedTemplate && (
          <Button onClick={onSelect} className="w-full">
            {t('common.next')} →
          </Button>
        )}
      </div>
    </div>
  );
};
