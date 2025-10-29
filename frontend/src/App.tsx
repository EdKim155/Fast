import { useState, useEffect } from 'react';
import { useStore } from './store/useStore';
import { authApi } from './api/client';
import { IntroScreen } from './components/screens/IntroScreen';
import { QuestionsScreen } from './components/screens/QuestionsScreen';
import { TemplateSelectionScreen } from './components/screens/TemplateSelectionScreen';
import { SummaryScreen } from './components/screens/SummaryScreen';
import { GenerationScreen } from './components/screens/GenerationScreen';
import { ResultScreen } from './components/screens/ResultScreen';
import './i18n/config';

type Screen = 'intro' | 'questions' | 'templates' | 'summary' | 'generation' | 'result';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('intro');
  const { setUser, setError } = useStore();

  useEffect(() => {
    initializeTelegramApp();
  }, []);

  const initializeTelegramApp = async () => {
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();

      if (tg.initData) {
        try {
          const response = await authApi.verifyTelegram(tg.initData);
          if (response.success && response.data) {
            localStorage.setItem('authToken', response.data.token);
            setUser(response.data.user);
          }
        } catch (error) {
          console.error('Auth error:', error);
          setError('Ошибка авторизации');
        }
      }
    }
  };

  const handleReset = () => {
    setCurrentScreen('intro');
  };

  return (
    <div className="min-h-screen bg-deep-blue">
      {currentScreen === 'intro' && (
        <IntroScreen onStart={() => setCurrentScreen('questions')} />
      )}

      {currentScreen === 'questions' && (
        <QuestionsScreen
          onComplete={() => setCurrentScreen('templates')}
          onBack={() => setCurrentScreen('intro')}
        />
      )}

      {currentScreen === 'templates' && (
        <TemplateSelectionScreen
          onSelect={() => setCurrentScreen('summary')}
          onBack={() => setCurrentScreen('questions')}
        />
      )}

      {currentScreen === 'summary' && (
        <SummaryScreen
          onPaymentComplete={() => setCurrentScreen('generation')}
          onBack={() => setCurrentScreen('templates')}
        />
      )}

      {currentScreen === 'generation' && (
        <GenerationScreen onComplete={() => setCurrentScreen('result')} />
      )}

      {currentScreen === 'result' && (
        <ResultScreen onOrderAgain={handleReset} />
      )}
    </div>
  );
}

export default App;
