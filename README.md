# Поздравление от Деда Мороза - Telegram Mini App

Telegram Mini App для создания персонализированных видео-поздравлений от Деда Мороза.

## 🎯 Описание проекта

Приложение позволяет пользователям:
- Ответить на короткие вопросы о получателе поздравления
- Выбрать стиль видео из готовых шаблонов
- Оплатить генерацию через Telegram Payments
- Получить персонализированное видео-поздравление

## 🏗️ Архитектура

Проект состоит из трех основных частей:

### Frontend (Telegram Mini App)
- **Технологии**: React, TypeScript, Vite, Tailwind CSS
- **Локация**: `/frontend`
- **Особенности**: 
  - Интеграция с Telegram WebApp SDK
  - Комикс-стиль UI с анимациями
  - Многошаговая форма вопросов
  - Предпросмотр и выбор шаблонов

### Backend (API)
- **Технологии**: NestJS, TypeScript, PostgreSQL, Redis, Bull
- **Локация**: `/backend`
- **Модули**:
  - Auth - аутентификация через Telegram
  - Templates - управление шаблонами видео
  - Orders - управление заказами
  - Jobs - обработка генерации видео

### База данных
- **PostgreSQL**: основное хранилище данных
- **Redis**: очереди задач и кеширование

## 🚀 Быстрый старт

### Предварительные требования
- Node.js 20+
- Docker и Docker Compose
- Telegram Bot Token (получить у [@BotFather](https://t.me/botfather))

### Установка

1. **Клонируйте репозиторий**
```bash
git clone <repository-url>
cd project
```

2. **Настройте переменные окружения**

Backend:
```bash
cp backend/.env.example backend/.env
```

Отредактируйте `backend/.env` и укажите:
- `TELEGRAM_BOT_TOKEN` - токен вашего бота
- `JWT_SECRET` - секретный ключ для JWT

Frontend:
```bash
cp frontend/.env.example frontend/.env
```

3. **Запустите через Docker Compose**
```bash
docker-compose up -d
```

Или запустите локально:

**Backend:**
```bash
cd backend
npm install
npm run start:dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 📋 API Endpoints

### Аутентификация
- `POST /api/auth/telegram` - Верификация Telegram пользователя

### Шаблоны
- `GET /api/templates` - Получить все активные шаблоны
- `GET /api/templates/:id` - Получить шаблон по ID

### Заказы
- `POST /api/orders` - Создать новый заказ
- `PUT /api/orders/:id` - Обновить заказ
- `GET /api/orders/:id` - Получить заказ
- `GET /api/orders/:id/status` - Статус генерации
- `GET /api/orders/:id/result` - Получить результат
- `POST /api/orders/:id/pay` - Создать платеж
- `POST /api/orders/:id/generate` - Запустить генерацию

## 🗄️ Структура базы данных

### Users
- Хранит информацию о пользователях Telegram

### Templates
- Шаблоны видео с настройками и ценами

### Orders
- Заказы пользователей со всеми данными

### GenerationJobs
- Задачи генерации видео и их статусы

## 🎨 Дизайн и UX

### Цветовая схема
- **Deep Blue** (#1a2332) - основной фон
- **Snow White** (#f8fafc) - текст
- **Gold** (#fbbf24) - акценты
- **Frost Red** (#dc2626) - кнопки действий

### Анимации
- Падающие снежинки на фоне
- Плавные переходы между экранами
- Комикс-стиль с облачками речи
- Bounce-анимации для эмодзи

## 📱 Screens (Экраны)

1. **Intro** - Приветственный экран с Дедом Морозом
2. **Questions** - 6 шагов с вопросами
3. **Templates** - Выбор шаблона видео
4. **Summary** - Проверка данных и оплата
5. **Generation** - Процесс создания видео
6. **Result** - Готовое видео с возможностью скачать/поделиться

## 🔐 Безопасность

- JWT токены для аутентификации
- Валидация Telegram initData
- Защищенные API endpoints
- CORS настроен корректно
- Защищенные ссылки на видео

## 🛠️ Разработка

### Команды для разработки

**Frontend:**
```bash
npm run dev          # Запуск dev-сервера
npm run build        # Сборка для production
npm run preview      # Предпросмотр production сборки
```

**Backend:**
```bash
npm run start:dev    # Запуск в dev режиме
npm run start:prod   # Запуск в prod режиме
npm run build        # Сборка TypeScript
```

### Структура проекта

```
.
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── screens/      # Экраны приложения
│   │   │   ├── ui/            # UI компоненты
│   │   │   └── layouts/       # Layouts
│   │   ├── api/               # API клиент
│   │   ├── store/             # Zustand store
│   │   ├── types/             # TypeScript types
│   │   ├── i18n/              # Локализация
│   │   └── utils/             # Утилиты
│   └── public/
├── backend/
│   └── src/
│       ├── auth/              # Модуль аутентификации
│       ├── templates/         # Модуль шаблонов
│       ├── orders/            # Модуль заказов
│       ├── jobs/              # Обработка задач
│       ├── entities/          # TypeORM entities
│       └── config/            # Конфигурация
└── docker-compose.yml
```

## 🚧 MVP Scope

### ✅ Реализовано
- Frontend с полным UI флоу
- Backend API со всеми endpoints
- Аутентификация через Telegram
- Управление заказами
- Система очередей для генерации
- Интеграция с БД

### 🔄 В процессе
- Реальная интеграция с video generation API (D-ID/HeyGen)
- Telegram Payments интеграция
- Telegram Bot для уведомлений
- S3 для хранения видео
- Admin панель

### 📝 Планируется
- Промокоды и скидки
- Отложенная доставка
- Дополнительные персонажи (Снегурочка)
- A/B тестирование
- Аналитика и метрики

## 🐛 Отладка

### Логи
```bash
# Backend логи
docker-compose logs -f backend

# Frontend логи
docker-compose logs -f frontend

# Postgres логи
docker-compose logs -f postgres

# Redis логи
docker-compose logs -f redis
```

### База данных
```bash
# Подключиться к PostgreSQL
docker-compose exec postgres psql -U postgres -d dedmoroz
```

## 📚 Документация

Полная техническая документация доступна в файлах:
- `docs/TECHNICAL_SPEC.md` - Техническое задание
- `docs/API.md` - API документация
- `docs/DEPLOYMENT.md` - Инструкции по развертыванию

## 🤝 Contributing

1. Fork проект
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📄 Лицензия

MIT License - см. [LICENSE](LICENSE)

## 👥 Команда

- Backend: NestJS + PostgreSQL + Redis
- Frontend: React + TypeScript + Tailwind
- Infrastructure: Docker + Docker Compose

## 📞 Контакты

Telegram: [@your_bot](https://t.me/your_bot)

---

**С Новым Годом! 🎄✨**
