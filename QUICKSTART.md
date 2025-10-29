# Quick Start Guide - Ded Moroz Video Greeting App

## Prerequisites

- Node.js 20+
- PostgreSQL 15+ (or use Docker)
- Redis (or use Docker)
- Telegram Bot Token from [@BotFather](https://t.me/botfather)

## Option 1: Docker Compose (Recommended)

1. **Clone and navigate to project**
```bash
cd /path/to/project
```

2. **Set up environment variables**
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env and add your TELEGRAM_BOT_TOKEN

# Frontend
cp frontend/.env.example frontend/.env
```

3. **Start all services**
```bash
docker-compose up -d
```

4. **Seed the database**
```bash
docker-compose exec backend npm run seed
```

5. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Option 2: Local Development

### Backend Setup

1. **Install dependencies**
```bash
cd backend
npm install
```

2. **Set up environment**
```bash
cp .env.example .env
# Edit .env with your database and Telegram bot credentials
```

3. **Start PostgreSQL and Redis**
```bash
# Using Docker
docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=dedmoroz postgres:15-alpine
docker run -d -p 6379:6379 redis:7-alpine
```

4. **Seed the database**
```bash
npm run seed
```

5. **Start the backend**
```bash
npm run start:dev
```

Backend will be running at http://localhost:3000

### Frontend Setup

1. **Install dependencies**
```bash
cd frontend
npm install
```

2. **Set up environment**
```bash
cp .env.example .env
# Make sure VITE_API_BASE_URL points to your backend
```

3. **Start the frontend**
```bash
npm run dev
```

Frontend will be running at http://localhost:5173

## Testing in Telegram

1. **Create a Telegram Bot**
   - Message [@BotFather](https://t.me/botfather)
   - Send `/newbot` and follow instructions
   - Copy the bot token to your `.env` file

2. **Set up Mini App**
   - Send `/newapp` to @BotFather
   - Select your bot
   - Enter app name, description, and photo
   - For the Web App URL, use your deployed URL or ngrok tunnel

3. **Use ngrok for local testing**
```bash
ngrok http 5173
# Copy the https URL and set it as your Web App URL in BotFather
```

4. **Test the Mini App**
   - Open your bot in Telegram
   - Click the menu button or send any message
   - The Mini App should launch

## Verifying Everything Works

1. **Check backend health**
```bash
curl http://localhost:3000
```

2. **Check database connection**
```bash
# If using Docker
docker-compose exec postgres psql -U postgres -d dedmoroz -c "\dt"

# You should see: users, templates, orders, generation_jobs
```

3. **Check templates were seeded**
```bash
curl http://localhost:3000/api/templates
```

4. **Check Redis**
```bash
# If using Docker
docker-compose exec redis redis-cli ping
# Should return: PONG
```

## Common Issues

### Backend won't start
- Check PostgreSQL is running
- Verify DATABASE_URL in .env
- Check logs: `docker-compose logs -f backend`

### Frontend can't connect to backend
- Verify backend is running on port 3000
- Check VITE_API_BASE_URL in frontend/.env
- Check CORS settings in backend/src/main.ts

### Database connection errors
- Ensure PostgreSQL is running
- Check credentials in backend/.env
- Try: `docker-compose restart postgres`

### Redis connection errors
- Ensure Redis is running
- Check REDIS_HOST and REDIS_PORT in backend/.env
- Try: `docker-compose restart redis`

## Next Steps

1. **Customize Templates**
   - Edit `backend/src/database/seed.ts`
   - Add your own video templates
   - Run `npm run seed` again

2. **Add Real Video Generation**
   - Integrate D-ID, HeyGen, or similar API
   - Update `backend/src/jobs/video-generation.processor.ts`

3. **Set up Telegram Payments**
   - Follow Telegram Payments documentation
   - Update payment logic in `backend/src/orders/orders.service.ts`

4. **Deploy to Production**
   - Use a service like Railway, Render, or DigitalOcean
   - Set up proper environment variables
   - Configure SSL/TLS
   - Set up monitoring and logging

## Support

For issues or questions:
- Check the main README.md
- Review the technical specification
- Check the logs: `docker-compose logs -f`

Happy coding! 🎅🎄✨
