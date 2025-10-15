# INDI - Brand Archetype Assessment App

> A premium mobile brand archetype assessment application for content creators, built with Expo + React Native + NativeWind v4

---

## 🤖 For AI Assistants / Developers

**→ [READ THIS FIRST: AI Assistant Comprehensive Guide](./AI_ASSISTANT_GUIDE.md)**

If you're an AI assistant or CLI tool (Cursor, Copilot, etc.) working on this codebase, the **AI_ASSISTANT_GUIDE.md** contains:
- Detailed architecture breakdown with responsibilities
- Code-level explanations of key files
- Common tasks & how-to guides  
- State management & navigation flows
- Troubleshooting & debugging strategies
- Extension points for new features

**For quick human onboarding**, continue reading below.

---

## 🎯 Overview

INDI is a mobile-first brand archetype assessment app inspired by Co-Star's aesthetic. It helps content creators discover their primary and secondary brand archetypes based on Carl Jung's 12 archetypes through a comprehensive 72-question Likert-scale assessment.

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- Expo SDK 54 with React Native 0.81.4
- TypeScript
- Expo Router (file-based routing)
- NativeWind v4 (Tailwind CSS for React Native)
- Zustand (state management with AsyncStorage persistence)
- expo-blur & expo-linear-gradient (glassmorphism effects)
- react-native-reanimated (animations)
- react-native-svg (icons & circular gauge)

**Backend:**
- FastAPI (Python)
- MongoDB (database)
- OpenAI API (AI-powered celebrity matching via Emergent LLM Key)

**Design System:**
- Dark glassmorphism (#0a0a0a backgrounds)
- Blur effects, gradients, grain textures
- 12 archetype-specific colors
- Premium glass UI components

## 📁 Project Structure

```
/app
├── backend/
│   ├── server.py              # FastAPI server with AI matching endpoint
│   ├── requirements.txt       # Python dependencies
│   └── .env                   # Environment variables (Emergent LLM Key)
│
├── frontend/
│   ├── app/                   # Expo Router screens (file-based routing)
│   │   ├── _layout.tsx        # Root layout with global styles
│   │   ├── index.tsx          # Hero/welcome screen (white bg)
│   │   ├── onboarding.tsx     # 3-step user profile setup
│   │   ├── pre-assessment-dashboard.tsx  # Pre-assessment info
│   │   ├── assessment-prep.tsx          # Assessment guidelines
│   │   ├── assessment.tsx     # 72 Likert-scale questions
│   │   ├── processing.tsx     # Loading & AI matching
│   │   ├── results.tsx        # Complete archetype analysis
│   │   ├── admin.tsx          # Admin panel (standalone)
│   │   └── (tabs)/            # Tab navigation
│   │       ├── _layout.tsx    # Custom blur tab bar
│   │       ├── index.tsx      # Dashboard with circular gauge
│   │       ├── library.tsx    # 12 archetype carousel
│   │       ├── compatibility.tsx  # Archetype comparison
│   │       └── profile.tsx    # User profile & settings
│   │
│   ├── components/            # Reusable components
│   │   ├── GlassmorphismBackground.tsx  # App background
│   │   ├── GlassCard.tsx      # Glass effect container
│   │   ├── Button.tsx         # Glassmorphic button
│   │   ├── ArchetypeIcon.tsx  # Archetype symbol display
│   │   └── AdminFloatingButton.tsx  # Floating admin popup
│   │
│   ├── data/                  # Static data
│   │   ├── archetypes.ts      # 12 archetype definitions
│   │   └── questions.ts       # 72 Likert questions
│   │
│   ├── store/                 # State management
│   │   └── useAppStore.ts     # Zustand store with persistence
│   │
│   ├── types/                 # TypeScript types
│   │   └── index.ts           # All type definitions
│   │
│   ├── utils/                 # Helper functions
│   │   └── assessmentScoring.ts  # Ipsatization algorithm
│   │
│   ├── assets/images/         # Images & icons
│   │   ├── INDI logo.png
│   │   └── [12 archetype symbols]
│   │
│   ├── global.css             # Tailwind imports & grain texture
│   ├── tailwind.config.js     # NativeWind v4 config
│   ├── metro.config.js        # Metro bundler config
│   ├── babel.config.js        # Babel with NativeWind preset
│   └── package.json           # Dependencies
│
└── README.md                  # This file
```

## 📚 Documentation

| Document | Purpose | Audience |
|----------|---------|----------|
| **[QUICKSTART.md](./QUICKSTART.md)** | Get running in 5 minutes | New developers |
| **[AI_ASSISTANT_GUIDE.md](./AI_ASSISTANT_GUIDE.md)** | Deep technical context & patterns | AI assistants, CLI tools |
| **[SITEMAP.md](./SITEMAP.md)** | Visual architecture & data flow | All developers |
| **[ARCHITECTURE.md](./ARCHITECTURE.md)** | Design decisions & rationale | Technical leads |
| **README.md** (this file) | Complete feature documentation | Everyone |

---

## 🚀 Quick Start

**→ [See QUICKSTART.md for full setup guide](./QUICKSTART.md)**

### TL;DR

```bash
# 1. Install
cd frontend && yarn install
cd ../backend && pip install -r requirements.txt

# 2. Configure .env files (see QUICKSTART.md)

# 3. Start services
sudo supervisorctl start backend
sudo supervisorctl start expo

# 4. Access
# Web: https://your-domain.preview.emergentagent.com
# Mobile: Scan QR code in Expo Go app
# Admin: Tap purple floating button (bottom-right)
```

## 🎨 Design System

### Colors (Tailwind)
```javascript
background: '#0a0a0a'           // Main dark background
primary: '#8B5CF6'              // Purple accent
success: '#10B981'
error: '#EF4444'
warning: '#F59E0B'

// 12 Archetype Colors
innocent: '#FFD93D'
explorer: '#FF6B35'
sage: '#6BCB77'
hero: '#C1121F'
outlaw: '#4D4C7D'
magician: '#9D4EDD'
lover: '#FF006E'
caregiver: '#FFA69E'
creator: '#F72585'
jester: '#FFBE0B'
everyman: '#8AC926'
ruler: '#4361EE'
```

### Spacing (8pt Grid)
```
xxs: 4px,  xs: 8px,   s: 12px,  m: 16px
l: 24px,   xl: 32px,  xxl: 48px
```

### Typography
```
caption: 12px,    body-small: 14px,  body: 16px
body-large: 18px, h4: 20px,         h3: 24px
h2: 32px,         h1: 40px
```

### Glassmorphism Pattern
```tsx
<BlurView intensity={20} tint="dark">
  <LinearGradient
    colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.05)', 'rgba(255,255,255,0.15)']}
    // ...
  />
  <View style={{
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)'
  }}>
    {children}
  </View>
</BlurView>
```

## 📊 Assessment System

### Question Types
- **72 Likert Scale Questions** (7-point scale: 1=Strongly Disagree to 7=Strongly Agree)
- 24 reverse-coded items for validity
- 6 sections: Creative Philosophy (24), Work Style (12), Collaboration (12), Performance (12), Growth (6), Legacy (6)

### Scoring Algorithm
1. Raw scores calculated per archetype (6 questions each)
2. **Ipsatization** applied (within-person standardization)
3. Z-scores converted to percentiles (0-100 scale)
4. Top 2 archetypes identified as primary & secondary
5. Confidence calculated based on score gap

### 12 Archetypes
1. **The Innocent** - Pure, Authentic, Optimistic
2. **The Explorer** - Free, Adventurous, Boundary-Breaking
3. **The Sage** - Wise, Knowledgeable, Truth-Seeking
4. **The Hero** - Courageous, Bold, Determined
5. **The Outlaw** - Rebellious, Disruptive, Revolutionary
6. **The Magician** - Transformative, Visionary, Mystical
7. **The Lover** - Passionate, Sensual, Intimate
8. **The Caregiver** - Nurturing, Compassionate, Generous
9. **The Creator** - Innovative, Artistic, Imaginative
10. **The Jester** - Playful, Humorous, Joyful
11. **The Everyman** - Relatable, Down-to-Earth, Authentic
12. **The Ruler** - Powerful, Authoritative, Leader

## 🔌 API Endpoints

### Backend (FastAPI)

**Health Check**
```bash
GET /api/
Response: {"message": "Hello World"}
```

**AI Celebrity Matching**
```bash
POST /api/generate-matches

Body:
{
  "primary_archetype": "creator",
  "secondary_archetype": "explorer",
  "user_profile": {
    "creativeType": "musician",
    "genres": ["Hip-Hop", "R&B"],
    "goals": ["Build my brand"]
  }
}

Response: [
  {
    "name": "Kanye West",
    "category": "artist",
    "description": "Visionary approach to music",
    "matchReason": "Uncompromising artistic vision",
    "confidence": "high"
  },
  // ... 4 more matches
]
```

## 🛠️ Key Features

### User Flow
1. **Hero Screen** → White background, INDI logo, "Get Started" button
2. **Onboarding** → 3-step form (name, creative type, genres/goals)
3. **Pre-Assessment** → Info about why to take assessment
4. **Assessment Prep** → Guidelines (honest answers, 10-12 mins)
5. **Assessment** → 72 questions with progress tracking & auto-save
6. **Processing** → AI generates celebrity matches (3-5 seconds)
7. **Results** → Complete archetype analysis with confetti 🎉
8. **Dashboard** → Circular SVG gauge, daily insights, strengths
9. **Library** → Swipeable carousel of all 12 archetypes
10. **Compatibility** → Compare any two archetypes
11. **Profile** → View results, retake assessment

### Admin Panel
- **Access**: Tap floating purple button (bottom-right, always visible)
- **Features**: Navigate to any screen, view status, reset data
- **Sitemap**: Complete list of all 11 screens organized by category

### State Management
```typescript
// Zustand store with AsyncStorage persistence
const useAppStore = create(persist(
  (set) => ({
    user: UserProfile | null,
    assessmentProgress: AssessmentProgress | null,
    assessmentResult: AssessmentResult | null,
    // ... setters
  }),
  { name: 'indi-storage', storage: AsyncStorage }
));
```

## 🐛 Troubleshooting

### "Cannot use import.meta outside a module" Error
**Fix**: Add to `metro.config.js`:
```javascript
config.resolver.unstable_enablePackageExports = false;
```

### NativeWind Styles Not Applying
**Fix**: Ensure babel.config.js has correct preset order:
```javascript
presets: [
  ["babel-preset-expo", { jsxImportSource: "nativewind" }],
  "nativewind/babel",  // As PRESET, not plugin!
]
```

### Clear Cache
```bash
cd frontend
rm -rf .expo .metro-cache node_modules/.cache
npx expo start --clear
```

## 📝 Code Conventions

### File Naming
- Components: PascalCase (e.g., `GlassCard.tsx`)
- Screens: camelCase (e.g., `onboarding.tsx`)
- Utils: camelCase (e.g., `assessmentScoring.ts`)

### Component Structure
```tsx
import React from 'react';
import { View, Text } from 'react-native';

interface Props {
  // Type definitions
}

export default function ComponentName({ props }: Props) {
  // Hooks
  // Handlers
  // Render
  return (
    <View className="...">
      {/* JSX */}
    </View>
  );
}
```

### Styling
- Use NativeWind classes: `className="bg-white text-black px-m py-l"`
- For complex styles: Inline styles with `style={{...}}`
- Glassmorphism: Use `<GlassCard>` component
- Buttons: Use `<Button variant="primary|secondary|ghost">`

## 🔐 Environment Variables

### Backend (.env)
```
MONGO_URL="mongodb://localhost:27017"
DB_NAME="indi_database"
EMERGENT_LLM_KEY="sk-emergent-..."
```

### Frontend (.env)
```
EXPO_TUNNEL_SUBDOMAIN=indi-archetype
EXPO_PUBLIC_BACKEND_URL=https://glassmorph-indi.preview.emergentagent.com
```

## 🧪 Testing

### Manual Testing Flow
1. Open admin panel (purple floating button)
2. Navigate through each screen
3. Complete onboarding flow
4. Answer a few assessment questions
5. Check progress auto-saves
6. View results screen
7. Test tab navigation

### Backend Testing
```bash
# Health check
curl http://localhost:8001/api/

# AI matching
curl -X POST http://localhost:8001/api/generate-matches \
  -H "Content-Type: application/json" \
  -d '{"primary_archetype":"creator","secondary_archetype":"explorer","user_profile":{"creativeType":"musician","genres":["Hip-Hop"],"goals":["Build my brand"]}}'
```

## 📦 Dependencies

### Key Frontend Packages
```json
{
  "expo": "~54.0.0",
  "expo-router": "~6.0.12",
  "react-native": "0.81.4",
  "nativewind": "^4.1.19",
  "tailwindcss": "3.3.2",
  "zustand": "^5.0.8",
  "expo-blur": "~15.0.9",
  "expo-linear-gradient": "~15.0.7",
  "react-native-reanimated": "~3.16.3",
  "react-native-svg": "^16.7.0"
}
```

### Key Backend Packages
```
fastapi
uvicorn
motor (MongoDB async driver)
pydantic
httpx (OpenAI API calls)
python-dotenv
```

## 🎯 Future Enhancements

- [ ] Social sharing of results
- [ ] Archetype evolution tracking over time
- [ ] Daily archetype-specific challenges
- [ ] Collaboration matching between users
- [ ] Voice analysis for archetype assessment
- [ ] Push notifications for daily insights
- [ ] In-app purchases for premium features

## 📄 License

Proprietary - All rights reserved

## 👥 Support

For questions or issues, contact the development team.

---

**Built with ❤️ using Expo + NativeWind + FastAPI**