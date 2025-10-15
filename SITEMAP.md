# 🗺️ INDI App Sitemap & Architecture

> Visual guide to app structure, user flow, and data architecture

---

## 📱 User Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         APP LAUNCH                               │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
                    ┌────────────────┐
                    │  HERO SCREEN   │ (index.tsx)
                    │  White BG      │
                    │  INDI Logo     │
                    │ "Get Started"  │
                    └────────┬───────┘
                             │
                             ▼
                    ┌────────────────┐
                    │  ONBOARDING    │ (onboarding.tsx)
                    │  Step 1: Name  │
                    │  Step 2: Type  │
                    │  Step 3: Goals │
                    └────────┬───────┘
                             │
                        [Saves user profile to store]
                             │
                             ▼
                ┌────────────────────────┐
                │ PRE-ASSESSMENT DASH    │ (pre-assessment-dashboard.tsx)
                │ "Why take this?"       │
                │ Educational content    │
                └────────┬───────────────┘
                         │
                         ▼
                ┌────────────────────────┐
                │  ASSESSMENT PREP       │ (assessment-prep.tsx)
                │  Guidelines            │
                │  "Be honest"           │
                │  "10-12 minutes"       │
                └────────┬───────────────┘
                         │
                         ▼
                ┌────────────────────────┐
                │  ASSESSMENT (72Q)      │ (assessment.tsx)
                │  Likert Scale 1-7      │
                │  Progress: 23/72       │
                │  [Auto-save answers]   │
                └────────┬───────────────┘
                         │
                    [Can resume if interrupted]
                         │
                         ▼
                ┌────────────────────────┐
                │  PROCESSING            │ (processing.tsx)
                │  "Analyzing..."        │
                │  • Calculate scores    │
                │  • Call AI API         │
                │  • Generate matches    │
                └────────┬───────────────┘
                         │
                    [Saves result to store]
                         │
                         ▼
                ┌────────────────────────┐
                │  RESULTS 🎉            │ (results.tsx)
                │  Primary Archetype     │
                │  Secondary Archetype   │
                │  5 Celebrity Matches   │
                │  [Confetti Animation]  │
                └────────┬───────────────┘
                         │
                         ▼
        ┌────────────────────────────────────────┐
        │        TAB NAVIGATION (Main App)       │
        └────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┬──────────────┐
        │                │                │              │
        ▼                ▼                ▼              ▼
┌───────────┐   ┌────────────┐   ┌────────────┐   ┌──────────┐
│ DASHBOARD │   │  LIBRARY   │   │COMPATIBIL. │   │ PROFILE  │
│ (index)   │   │ (library)  │   │(compat.)   │   │(profile) │
├───────────┤   ├────────────┤   ├────────────┤   ├──────────┤
│• Circular │   │• 12 Arch.  │   │• Pick 2    │   │• User    │
│  Gauge    │   │  Carousel  │   │  Archetypes│   │  Info    │
│• Daily    │   │• Tap card  │   │• Compare   │   │• Results │
│  Insight  │   │  → Detail  │   │  Scores    │   │  Summary │
│• Strengths│   │            │   │• Match %   │   │• Retake  │
└───────────┘   └────────────┘   └────────────┘   └──────────┘
                       │
                       ▼
              ┌────────────────┐
              │ARCHETYPE DETAIL│ (archetype/[id].tsx)
              │• Full Info     │
              │• Strengths     │
              │• Shadows       │
              │• Celebrities   │
              │• Brands        │
              └────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    ADMIN PANEL (Floating)                        │
│  [Purple Button] → admin.tsx                                     │
│  • Navigate to any screen                                        │
│  • View state                                                    │
│  • Reset data                                                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🗂️ File Structure Map

```
/app
│
├── backend/
│   └── server.py ──────────────────────┐
│       • GET  /api/                     │ FastAPI Endpoints
│       • POST /api/generate-matches ────┤
│                                        │
│   ├── .env                             │
│   │   • EMERGENT_LLM_KEY ──────────────┼─► OpenAI API
│   │   • MONGO_URL                      │
│   │                                    │
│   └── requirements.txt                 │
│       • fastapi, motor, httpx          │
│                                        │
├── frontend/                            │
│   │                                    │
│   ├── app/ (Expo Router) ◄─────────────┘
│   │   │
│   │   ├── _layout.tsx ────────────────────► Root Layout
│   │   │   • Imports global.css               (grain texture)
│   │   │   • <Stack> wrapper                  (navigation)
│   │   │   • AdminFloatingButton               (persistent)
│   │   │
│   │   ├── index.tsx ────────────────────────► Hero Screen (/)
│   │   │   • White background
│   │   │   • INDI logo
│   │   │   • Get Started button
│   │   │
│   │   ├── onboarding.tsx ───────────────────► Onboarding (/onboarding)
│   │   │   • 3 steps (name, type, goals)
│   │   │   • useAppStore.setUser()
│   │   │
│   │   ├── pre-assessment-dashboard.tsx ─────► Pre-Assessment
│   │   │   • Educational content
│   │   │
│   │   ├── assessment-prep.tsx ──────────────► Assessment Prep
│   │   │   • Guidelines
│   │   │
│   │   ├── assessment.tsx ───────────────────► Assessment (/assessment)
│   │   │   • 72 Likert questions
│   │   │   • Progress tracking
│   │   │   • Auto-save answers
│   │   │   • Resume logic
│   │   │   │
│   │   │   └──► data/questions.ts ───────────► LIKERT_QUESTIONS[]
│   │   │        • 72 questions × 12 archetypes
│   │   │        • 6 questions per archetype
│   │   │
│   │   ├── processing.tsx ───────────────────► Processing (/processing)
│   │   │   • Calculate scores
│   │   │   │
│   │   │   ├──► utils/assessmentScoring.ts ──► Algorithm
│   │   │   │    • Ipsatization
│   │   │   │    • Z-scores → Percentiles
│   │   │   │
│   │   │   └──► POST /api/generate-matches ──► AI Matching
│   │   │
│   │   ├── results.tsx ──────────────────────► Results (/results)
│   │   │   • Display archetype
│   │   │   • Show celebrity matches
│   │   │   • Confetti animation
│   │   │
│   │   ├── admin.tsx ────────────────────────► Admin Panel
│   │   │   • Sitemap navigation
│   │   │   • Reset data
│   │   │
│   │   ├── (tabs)/ ──────────────────────────► Tab Group
│   │   │   │
│   │   │   ├── _layout.tsx ──────────────────► Tab Bar
│   │   │   │   • Custom blur tab bar
│   │   │   │   • 4 tabs
│   │   │   │
│   │   │   ├── index.tsx ────────────────────► Dashboard (/)
│   │   │   │   • Circular gauge (SVG)
│   │   │   │   • Daily insight
│   │   │   │   • Top strengths
│   │   │   │
│   │   │   ├── library.tsx ──────────────────► Library (/library)
│   │   │   │   • 12 archetype cards
│   │   │   │   │
│   │   │   │   └──► data/archetypes.ts ──────► ARCHETYPES[]
│   │   │   │        • 12 archetype definitions
│   │   │   │        • Colors, traits, celebrities
│   │   │   │
│   │   │   ├── compatibility.tsx ────────────► Compatibility
│   │   │   │   • Pick 2 archetypes
│   │   │   │   • Compare scores
│   │   │   │
│   │   │   └── profile.tsx ──────────────────► Profile
│   │   │       • User info
│   │   │       • Retake button
│   │   │
│   │   └── archetype/
│   │       └── [id].tsx ─────────────────────► Archetype Detail
│   │           • Dynamic route
│   │           • Full archetype info
│   │
│   ├── components/
│   │   ├── GlassmorphismBackground.tsx ──────► Background
│   │   │   • Grain texture
│   │   │   • #0a0a0a dark
│   │   │
│   │   ├── GlassCard.tsx ────────────────────► Glass Container
│   │   │   • BlurView
│   │   │   • LinearGradient
│   │   │   • Border
│   │   │
│   │   ├── Button.tsx ───────────────────────► Button
│   │   │   • Glassmorphic style
│   │   │   • 3 variants
│   │   │
│   │   ├── ArchetypeIcon.tsx ────────────────► Icon Display
│   │   │   • Loads from assets/
│   │   │
│   │   └── AdminFloatingButton.tsx ──────────► Floating Button
│   │       • Bottom-right
│   │       • Opens admin panel
│   │
│   ├── store/
│   │   └── useAppStore.ts ───────────────────► Global State
│   │       • user: UserProfile
│   │       • assessmentProgress: {...}
│   │       • assessmentResult: {...}
│   │       • Persisted to AsyncStorage
│   │
│   ├── types/
│   │   └── index.ts ─────────────────────────► TypeScript Types
│   │       • UserProfile
│   │       • AssessmentProgress
│   │       • AssessmentResult
│   │       • Archetype
│   │
│   ├── data/
│   │   ├── archetypes.ts ────────────────────► 12 Archetypes
│   │   └── questions.ts ─────────────────────► 72 Questions
│   │
│   ├── utils/
│   │   └── assessmentScoring.ts ─────────────► Scoring Algorithm
│   │
│   ├── assets/images/
│   │   ├── indi-logo.png
│   │   └── archetypes/ ──────────────────────► 12 Symbol PNGs
│   │       • innocent.png, explorer.png, ...
│   │
│   ├── global.css ───────────────────────────► Global Styles
│   │   • Tailwind imports
│   │   • Grain texture
│   │
│   ├── tailwind.config.js ───────────────────► Tailwind Config
│   │   • 12 archetype colors
│   │   • 8pt spacing grid
│   │
│   ├── metro.config.js ──────────────────────► Metro Config
│   │   • NativeWind integration
│   │   • ⚠️ DO NOT MODIFY
│   │
│   └── babel.config.js ──────────────────────► Babel Config
│       • NativeWind preset
│
└── Documentation
    ├── README.md ────────────────────────────► Main Docs
    ├── AI_ASSISTANT_GUIDE.md ────────────────► AI Deep Dive
    ├── QUICKSTART.md ────────────────────────► 5-min Setup
    ├── ARCHITECTURE.md ──────────────────────► Design Decisions
    └── test_result.md ───────────────────────► Testing Log
```

---

## 📊 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INPUT                               │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  ONBOARDING     │
                    │  User fills:    │
                    │  • Name         │
                    │  • Type         │
                    │  • Goals        │
                    └────────┬────────┘
                             │
                        useAppStore
                         .setUser()
                             │
                             ▼
                    ┌─────────────────┐
                    │  ZUSTAND STORE  │
                    │  user: {        │
                    │    name: "John" │
                    │    type: "..."  │
                    │  }              │
                    └────────┬────────┘
                             │
                    AsyncStorage (persist)
                             │
                             ▼
                    ┌─────────────────┐
                    │  ASSESSMENT     │
                    │  User answers:  │
                    │  Q1: 5, Q2: 3   │
                    │  ...            │
                    └────────┬────────┘
                             │
                   After each answer
                             │
                             ▼
                    ┌─────────────────┐
                    │  ZUSTAND STORE  │
                    │  progress: {    │
                    │    index: 23    │
                    │    answers: {   │
                    │      0: 5,      │
                    │      1: 3, ...  │
                    │    }            │
                    │  }              │
                    └────────┬────────┘
                             │
                    AsyncStorage (persist)
                    [Can resume later]
                             │
                     All 72 answered
                             │
                             ▼
                    ┌─────────────────┐
                    │  PROCESSING     │
                    │  1. Load answers│
                    │  2. Calculate   │
                    └────────┬────────┘
                             │
                             ▼
               ┌─────────────────────────┐
               │ assessmentScoring.ts    │
               │ • Raw scores per arch   │
               │ • Ipsatization          │
               │ • Z-scores → Percentiles│
               │ • Top 2 archetypes      │
               │ • Confidence level      │
               └────────┬────────────────┘
                        │
                        │ { primary: 'creator',
                        │   secondary: 'explorer',
                        │   scores: {...} }
                        │
                        ▼
               ┌─────────────────────────┐
               │  POST /api/generate-    │
               │  matches                │
               │  Body: {                │
               │    primary: "creator",  │
               │    secondary: "...",    │
               │    user_profile: {...}  │
               │  }                      │
               └────────┬────────────────┘
                        │
                        ▼
               ┌─────────────────────────┐
               │  FASTAPI BACKEND        │
               │  • Receives request     │
               │  • Builds AI prompt     │
               │  • Calls OpenAI API     │
               │    (with Emergent Key)  │
               │  • Parses response      │
               └────────┬────────────────┘
                        │
                        ▼
               ┌─────────────────────────┐
               │  OpenAI GPT-4o          │
               │  Returns JSON:          │
               │  [                      │
               │    {                    │
               │      name: "Kanye West",│
               │      category: "artist",│
               │      matchReason: "..." │
               │    },                   │
               │    ... 4 more           │
               │  ]                      │
               └────────┬────────────────┘
                        │
                        ▼
               ┌─────────────────────────┐
               │  PROCESSING SCREEN      │
               │  Combines:              │
               │  • Archetype scores     │
               │  • Celebrity matches    │
               └────────┬────────────────┘
                        │
                   useAppStore
                 .setAssessmentResult()
                        │
                        ▼
               ┌─────────────────────────┐
               │  ZUSTAND STORE          │
               │  result: {              │
               │    primary: {...},      │
               │    secondary: {...},    │
               │    matches: [...],      │
               │    confidence: "high"   │
               │  }                      │
               └────────┬────────────────┘
                        │
               AsyncStorage (persist)
                        │
                        ▼
               ┌─────────────────────────┐
               │  RESULTS SCREEN         │
               │  • Display archetype    │
               │  • Show matches         │
               │  • Confetti 🎉          │
               └────────┬────────────────┘
                        │
                        ▼
               ┌─────────────────────────┐
               │  DASHBOARD/PROFILE      │
               │  Read from store:       │
               │  • result.primary       │
               │  • result.matches       │
               │  • user.name            │
               └─────────────────────────┘
```

---

## 🎨 Component Hierarchy

```
App (_layout.tsx)
│
├─ <Stack> (Navigation Container)
│  │
│  ├─ Hero Screen (index.tsx)
│  │  └─ <View> (white bg, no GlassmorphismBackground)
│  │     └─ <Button>
│  │
│  ├─ Onboarding (onboarding.tsx)
│  │  └─ <GlassmorphismBackground>
│  │     └─ <ScrollView>
│  │        ├─ <GlassCard> (Step indicator)
│  │        └─ <Button> (Next/Submit)
│  │
│  ├─ Assessment (assessment.tsx)
│  │  └─ <GlassmorphismBackground>
│  │     └─ <View>
│  │        ├─ Progress Bar
│  │        ├─ Question Text
│  │        └─ 7 × <Button> (Likert scale)
│  │
│  ├─ Processing (processing.tsx)
│  │  └─ <GlassmorphismBackground>
│  │     └─ <ActivityIndicator>
│  │
│  ├─ Results (results.tsx)
│  │  └─ <GlassmorphismBackground>
│  │     ├─ <ConfettiCannon>
│  │     ├─ <GlassCard> (Primary archetype)
│  │     ├─ <GlassCard> (Secondary archetype)
│  │     └─ 5 × <GlassCard> (Celebrity matches)
│  │
│  ├─ Tabs (_layout.tsx)
│  │  │
│  │  ├─ Dashboard (index.tsx)
│  │  │  └─ <GlassmorphismBackground>
│  │  │     └─ <ScrollView>
│  │  │        ├─ <Svg> (Circular gauge)
│  │  │        ├─ <GlassCard> (Daily insight)
│  │  │        └─ <GlassCard> (Strengths)
│  │  │
│  │  ├─ Library (library.tsx)
│  │  │  └─ <GlassmorphismBackground>
│  │  │     └─ <ScrollView horizontal>
│  │  │        └─ 12 × <GlassCard>
│  │  │              └─ <ArchetypeIcon>
│  │  │
│  │  ├─ Compatibility (compatibility.tsx)
│  │  │  └─ <GlassmorphismBackground>
│  │  │     └─ <ScrollView>
│  │  │        ├─ 2 × Archetype Picker
│  │  │        └─ <GlassCard> (Comparison)
│  │  │
│  │  └─ Profile (profile.tsx)
│  │     └─ <GlassmorphismBackground>
│  │        └─ <ScrollView>
│  │           ├─ <GlassCard> (User info)
│  │           ├─ <GlassCard> (Result summary)
│  │           └─ <Button> (Retake)
│  │
│  └─ Admin (admin.tsx)
│     └─ <GlassmorphismBackground>
│        └─ <ScrollView>
│           └─ 11 × <Button> (Sitemap links)
│
└─ <AdminFloatingButton> (Persistent)
   └─ <TouchableOpacity>
      └─ <Ionicons> (Settings icon)
```

---

## 🔄 State Persistence Flow

```
User Action → useAppStore.setX() → Zustand State → AsyncStorage
                                         ↓
                               All screens can read
                                         ↓
                              App restart/reload
                                         ↓
                           AsyncStorage → Zustand
                                         ↓
                              State restored 🎉
```

**Persisted Data**:
- `user` → Name, creative type, genres, goals
- `assessmentProgress` → Current question index, all answers
- `assessmentResult` → Primary/secondary archetypes, matches, scores

**Why AsyncStorage?**
- Survives app restarts
- Enables "Resume Assessment" feature
- Keeps user logged in (no re-onboarding)

---

## 🌐 API Architecture

```
Frontend (React Native)
    │
    │ fetch(EXPO_PUBLIC_BACKEND_URL + '/api/...')
    │
    ▼
Kubernetes Ingress
    │
    │ Routes all /api/* to port 8001
    │
    ▼
FastAPI Backend (Python)
    │
    ├─ GET /api/
    │  └─ Returns: {"message": "Hello World"}
    │
    └─ POST /api/generate-matches
       │
       │ Receives: { primary, secondary, user_profile }
       │
       ▼
    OpenAI API (GPT-4o)
       │
       │ Headers: Authorization: Bearer {EMERGENT_LLM_KEY}
       │ Body: { model, messages, temperature }
       │
       ▼
    Returns: Celebrity matches JSON
       │
       ▼
    Backend parses & returns to frontend
       │
       ▼
    Frontend displays in Results screen
```

---

## 🎯 Screen Dependencies

```
Hero
  └─ No dependencies (standalone)

Onboarding
  └─ useAppStore (writes user)

Assessment
  ├─ data/questions.ts (reads questions)
  └─ useAppStore (writes progress)

Processing
  ├─ useAppStore (reads progress)
  ├─ utils/assessmentScoring.ts (calculates)
  ├─ /api/generate-matches (fetches AI data)
  └─ useAppStore (writes result)

Results
  ├─ useAppStore (reads result)
  └─ data/archetypes.ts (archetype details)

Dashboard
  ├─ useAppStore (reads result)
  └─ data/archetypes.ts (colors, icons)

Library
  └─ data/archetypes.ts (all 12 archetypes)

Compatibility
  └─ data/archetypes.ts (archetype data)

Profile
  ├─ useAppStore (reads user + result)
  └─ data/archetypes.ts (archetype info)

Admin
  └─ useAppStore (can clear all)
```

---

## 📦 Critical Files Summary

| File | Purpose | Modify? |
|------|---------|---------|
| `metro.config.js` | Metro bundler config | ❌ NEVER |
| `frontend/.env` | Expo environment vars | ⚠️ URLs only |
| `backend/.env` | API keys | ✅ Yes (keys) |
| `app/_layout.tsx` | Root navigation | ⚠️ Carefully |
| `store/useAppStore.ts` | Global state | ✅ Yes (add fields) |
| `data/archetypes.ts` | Archetype definitions | ✅ Yes (content) |
| `data/questions.ts` | Assessment questions | ✅ Yes (content) |
| `utils/assessmentScoring.ts` | Scoring algorithm | ✅ Yes (logic) |
| `components/GlassCard.tsx` | Reusable glass UI | ✅ Yes (styling) |
| `server.py` | Backend API | ✅ Yes (endpoints) |

---

## 🔍 Where to Look When...

**Adding a new screen:**
→ Create `app/your-screen.tsx` + update admin sitemap

**Changing archetype data:**
→ Edit `data/archetypes.ts`

**Modifying questions:**
→ Edit `data/questions.ts`

**Adjusting scoring:**
→ Edit `utils/assessmentScoring.ts`

**Updating global state:**
→ Edit `store/useAppStore.ts`

**Styling issues:**
→ Check `global.css`, `tailwind.config.js`, component files

**Backend errors:**
→ Check `backend/server.py`, logs via `sudo supervisorctl tail -f backend`

**Navigation not working:**
→ Check `app/_layout.tsx`, ensure correct `router.push('/path')`

**State not persisting:**
→ Check AsyncStorage config in `useAppStore.ts`

---

**For detailed code explanations:** `AI_ASSISTANT_GUIDE.md`  
**For quick setup:** `QUICKSTART.md`  
**For full documentation:** `README.md`
