# 🚀 INDI Quick Start Guide

> Get the INDI app running in 5 minutes

---

## Prerequisites

- Node.js 18+ and Yarn
- Python 3.9+
- MongoDB running locally
- Expo Go app on your phone (for mobile testing)

---

## Step 1: Install Dependencies

```bash
# Frontend
cd frontend
yarn install

# Backend
cd ../backend
pip install -r requirements.txt
```

---

## Step 2: Configure Environment

### Backend Environment (`backend/.env`)
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=indi_database
EMERGENT_LLM_KEY=your-emergent-key-here
```

### Frontend Environment (`frontend/.env`)
```env
EXPO_TUNNEL_SUBDOMAIN=indi-archetype
EXPO_PUBLIC_BACKEND_URL=https://your-domain.preview.emergentagent.com
EXPO_PACKAGER_PROXY_URL=http://localhost:3000
EXPO_PACKAGER_HOSTNAME=localhost
```

---

## Step 3: Start Services

### Option A: Using Supervisor (Production/Container)
```bash
sudo supervisorctl start backend
sudo supervisorctl start expo
sudo supervisorctl status  # Check if both are running
```

### Option B: Manual (Development)
```bash
# Terminal 1 - Backend
cd backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload

# Terminal 2 - Frontend
cd frontend
npx expo start
```

---

## Step 4: Access the App

### Web Preview
Open: `https://your-domain.preview.emergentagent.com`

### Mobile (Expo Go)
1. Open Expo Go app on your phone
2. Scan the QR code from terminal
3. App should load in 5-10 seconds

### Backend API
Test: `curl http://localhost:8001/api/`  
Expected: `{"message": "Hello World"}`

---

## Step 5: Test the Flow

1. **Hero Screen** → Tap "Get Started"
2. **Onboarding** → Fill name, creative type, genres
3. **Pre-Assessment** → Tap "Start Assessment"
4. **Assessment** → Answer a few questions (or all 72)
5. **Processing** → Wait 3-5 seconds for AI matching
6. **Results** → View your archetype + celebrity matches
7. **Dashboard** → Explore tabs (Library, Compatibility, Profile)

### Quick Navigation (Admin Panel)
- Tap the **purple floating button** (bottom-right corner)
- Jump directly to any screen
- Reset data to test fresh flow

---

## Common Issues

### Issue: "Cannot find module 'nativewind'"
```bash
cd frontend
rm -rf node_modules
yarn install
```

### Issue: "Metro bundler failed to start"
```bash
cd frontend
rm -rf .expo .metro-cache node_modules/.cache
npx expo start --clear
```

### Issue: "Backend API returns 404"
- Check backend is running: `sudo supervisorctl status backend`
- Verify route starts with `/api/`
- Check logs: `sudo supervisorctl tail -f backend`

### Issue: "Styles not showing"
```bash
# Restart Expo
sudo supervisorctl restart expo
# OR
npx expo start --clear
```

---

## Project Structure (High-Level)

```
/app
├── backend/
│   ├── server.py           # FastAPI app (2 endpoints)
│   └── .env                # API keys
│
├── frontend/
│   ├── app/                # 📱 All screens (Expo Router)
│   │   ├── index.tsx       # Hero
│   │   ├── onboarding.tsx  # 3-step form
│   │   ├── assessment.tsx  # 72 questions
│   │   ├── results.tsx     # Archetype reveal
│   │   └── (tabs)/         # Main app (Dashboard/Library/Compatibility/Profile)
│   │
│   ├── components/         # Reusable UI (GlassCard, Button, etc.)
│   ├── data/               # 12 archetypes + 72 questions
│   ├── store/              # Zustand (global state)
│   └── utils/              # Scoring algorithm
│
└── README.md               # Full documentation
```

---

## Next Steps

### For Human Developers
- Read `README.md` for full feature documentation
- Check `ARCHITECTURE.md` for design decisions
- Review `DEVELOPMENT_GUIDELINES.md` for coding standards

### For AI Assistants
- **Read `AI_ASSISTANT_GUIDE.md`** for deep technical context
- Understand state flow, navigation, and common tasks
- Learn about protected files and modification rules

---

## Key Commands

```bash
# Restart services
sudo supervisorctl restart backend
sudo supervisorctl restart expo

# View logs
sudo supervisorctl tail -f backend
sudo supervisorctl tail -f expo

# Clear cache
cd frontend && rm -rf .expo .metro-cache node_modules/.cache

# Test backend
curl http://localhost:8001/api/
curl -X POST http://localhost:8001/api/generate-matches -H "Content-Type: application/json" -d '{"primary_archetype":"creator","secondary_archetype":"explorer","user_profile":{"creativeType":"musician"}}'
```

---

## Architecture at a Glance

**Frontend**: Expo + React Native + TypeScript + NativeWind v4 (Tailwind) + Zustand (state)  
**Backend**: FastAPI + MongoDB + OpenAI API (Emergent LLM Key)  
**Design**: Dark glassmorphism, 8pt grid, 12 archetype colors  
**Navigation**: File-based routing (Expo Router)  
**State**: Persistent via AsyncStorage (Zustand middleware)

---

## Tech Stack Versions

```json
{
  "expo": "~54.0.0",
  "react-native": "0.81.4",
  "nativewind": "^4.1.19",
  "zustand": "^5.0.8",
  "fastapi": "latest",
  "motor": "latest"
}
```

---

## Support

- **Documentation**: `README.md`, `AI_ASSISTANT_GUIDE.md`
- **Testing**: `TESTING_PLAN.md`, `test_result.md`
- **Issues**: Check logs with `sudo supervisorctl tail -f [service]`

---

**Built with ❤️ for content creators**  
**Powered by Expo + FastAPI + OpenAI**
