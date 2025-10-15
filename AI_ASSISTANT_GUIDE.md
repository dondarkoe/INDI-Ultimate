# 🤖 AI Assistant Guide for INDI Codebase

> **Purpose**: This guide helps AI assistants (CLI tools like Cursor, GitHub Copilot, etc.) quickly understand the INDI app architecture, make informed code changes, and avoid common pitfalls.

---

## 📖 Table of Contents

1. [Quick Context](#quick-context)
2. [Critical Rules - Read First](#critical-rules---read-first)
3. [Architecture Deep Dive](#architecture-deep-dive)
4. [Key Files & Their Responsibilities](#key-files--their-responsibilities)
5. [Common Tasks & How-To](#common-tasks--how-to)
6. [State Management Flow](#state-management-flow)
7. [Navigation System](#navigation-system)
8. [Styling System](#styling-system)
9. [API Integration](#api-integration)
10. [Testing & Debugging](#testing--debugging)
11. [Common Pitfalls](#common-pitfalls)
12. [Extension Points](#extension-points)

---

## 🎯 Quick Context

### What is INDI?
A **premium mobile brand archetype assessment app** for content creators. Users take a 72-question assessment to discover their primary/secondary archetype (based on Carl Jung's 12 archetypes) and receive AI-generated celebrity matches.

### Tech Stack Summary
```
Frontend: Expo + React Native + TypeScript + NativeWind v4 + Zustand
Backend:  FastAPI + MongoDB + OpenAI API (Emergent LLM Key)
Design:   Dark glassmorphism (Co-Star inspired)
```

### User Journey (11 Screens)
```
Hero → Onboarding (3 steps) → Pre-Assessment Dashboard → Assessment Prep
→ Assessment (72Q) → Processing → Results → Tabs (Dashboard/Library/Compatibility/Profile)
```

---

## 🚨 Critical Rules - Read First

### DO NOT MODIFY These Files (Protected Configuration)
```
❌ frontend/metro.config.js  (Metro bundler config - breaks Expo Router if modified)
❌ frontend/.env variables:  EXPO_PACKAGER_PROXY_URL, EXPO_PACKAGER_HOSTNAME
❌ backend/.env variables:   MONGO_URL
❌ package.json "main" field (must be "expo-router/entry")
```

### Always Follow These Patterns
```
✅ Use React Native components (View, Text, ScrollView) - NOT HTML (div, span)
✅ Use NativeWind classes (className="bg-white") - NOT CSS files
✅ Use Expo Router for navigation (router.push('/screen')) - NOT react-router-dom
✅ Backend API routes MUST start with '/api' (e.g., /api/generate-matches)
✅ Use Zustand store (useAppStore) for global state - NOT React Context
✅ Restart services after code changes: sudo supervisorctl restart backend|expo
```

### Mobile-First Requirements
```
✅ Wrap all text in <Text> component
✅ Use KeyboardAvoidingView for screens with inputs
✅ Handle safe areas with useSafeAreaInsets()
✅ Touch targets minimum 44x44 points
✅ Test both iOS & Android behaviors
```

---

## 🏗️ Architecture Deep Dive

### Project Structure with Responsibilities

```
/app
├── backend/
│   ├── server.py                    # FastAPI app with 2 endpoints:
│   │                                #   GET  /api/           (health check)
│   │                                #   POST /api/generate-matches (AI matching)
│   ├── requirements.txt             # Python dependencies
│   └── .env                         # MONGO_URL, DB_NAME, EMERGENT_LLM_KEY
│
├── frontend/
│   ├── app/                         # 🔥 EXPO ROUTER - File-based routing
│   │   │                            # Each file = route (e.g., onboarding.tsx → /onboarding)
│   │   │
│   │   ├── _layout.tsx              # ROOT LAYOUT
│   │   │                            # - Imports global.css (grain texture)
│   │   │                            # - Wraps app in <Stack>
│   │   │                            # - Renders AdminFloatingButton globally
│   │   │
│   │   ├── index.tsx                # HERO SCREEN (route: /)
│   │   │                            # - White background (only white screen!)
│   │   │                            # - INDI logo + "Get Started" button
│   │   │                            # - Navigates to /onboarding
│   │   │
│   │   ├── onboarding.tsx           # ONBOARDING (route: /onboarding)
│   │   │                            # - 3-step form: Name → Creative Type → Genres/Goals
│   │   │                            # - Saves user profile to Zustand store
│   │   │                            # - Navigates to /pre-assessment-dashboard
│   │   │
│   │   ├── pre-assessment-dashboard.tsx  # PRE-ASSESSMENT INFO
│   │   │                            # - Educational content about assessment
│   │   │                            # - "Start Assessment" → /assessment-prep
│   │   │
│   │   ├── assessment-prep.tsx      # ASSESSMENT GUIDELINES
│   │   │                            # - Tips for honest answers
│   │   │                            # - "Begin" → /assessment
│   │   │
│   │   ├── assessment.tsx           # ASSESSMENT SCREEN ⭐
│   │   │                            # - 72 Likert questions (7-point scale)
│   │   │                            # - Progress bar + auto-save every answer
│   │   │                            # - Resume logic (loads from store if incomplete)
│   │   │                            # - On complete → /processing
│   │   │
│   │   ├── processing.tsx           # LOADING SCREEN
│   │   │                            # - Calculates archetype scores (ipsatization)
│   │   │                            # - Calls /api/generate-matches for celebrities
│   │   │                            # - Saves result to store
│   │   │                            # - Auto-navigates to /results (3s delay)
│   │   │
│   │   ├── results.tsx              # RESULTS SCREEN 🎉
│   │   │                            # - Shows primary/secondary archetypes
│   │   │                            # - Displays celebrity matches
│   │   │                            # - Confetti animation
│   │   │                            # - "Continue to Dashboard" → /(tabs)
│   │   │
│   │   ├── admin.tsx                # ADMIN PANEL (standalone)
│   │   │                            # - Sitemap of all screens
│   │   │                            # - Reset data, debug info
│   │   │                            # - Access: Tap AdminFloatingButton
│   │   │
│   │   ├── (tabs)/                  # TAB NAVIGATION GROUP
│   │   │   ├── _layout.tsx          # - Custom blur tab bar (bottom)
│   │   │   │                        # - 4 tabs: Dashboard, Library, Compatibility, Profile
│   │   │   │
│   │   │   ├── index.tsx            # DASHBOARD (route: /)
│   │   │   │                        # - Circular SVG gauge (archetype scores)
│   │   │   │                        # - Daily insight card
│   │   │   │                        # - Top strengths list
│   │   │   │
│   │   │   ├── library.tsx          # LIBRARY (route: /library)
│   │   │   │                        # - ScrollView carousel of 12 archetypes
│   │   │   │                        # - Tap card → /archetype/[id]
│   │   │   │
│   │   │   ├── compatibility.tsx    # COMPATIBILITY (route: /compatibility)
│   │   │   │                        # - Pick 2 archetypes to compare
│   │   │   │                        # - Shows compatibility score & insights
│   │   │   │
│   │   │   └── profile.tsx          # PROFILE (route: /profile)
│   │   │                            # - User info + result summary
│   │   │                            # - "Retake Assessment" button
│   │   │
│   │   └── archetype/
│   │       └── [id].tsx             # ARCHETYPE DETAIL (dynamic route)
│   │                                # - Full info about selected archetype
│   │                                # - Strengths, shadow traits, brands
│   │
│   ├── components/                  # REUSABLE COMPONENTS
│   │   ├── GlassmorphismBackground.tsx  # App-wide background
│   │   │                            # - Dark grain texture (#0a0a0a)
│   │   │                            # - Used on all screens except Hero
│   │   │
│   │   ├── GlassCard.tsx            # Glassmorphism container
│   │   │                            # - BlurView + LinearGradient + border
│   │   │                            # - Props: variant, intensity, children
│   │   │
│   │   ├── Button.tsx               # Primary button component
│   │   │                            # - Variants: primary, secondary, ghost
│   │   │                            # - Glassmorphic style (not flat)
│   │   │
│   │   ├── ArchetypeIcon.tsx        # Archetype symbol display
│   │   │                            # - Loads from assets/images/archetypes/
│   │   │
│   │   └── AdminFloatingButton.tsx  # Floating purple button
│   │                                # - Always visible (bottom-right)
│   │                                # - Opens /admin on tap
│   │
│   ├── data/                        # STATIC DATA
│   │   ├── archetypes.ts            # 12 archetype definitions ⭐
│   │   │                            # - id, name, tagline, color, traits
│   │   │                            # - strengths, shadows, celebrities, brands
│   │   │
│   │   └── questions.ts             # 72 assessment questions ⭐
│   │                                # - 6 sections × 12 questions each
│   │                                # - Each Q maps to 1 archetype
│   │                                # - 24 questions are reverse-coded
│   │
│   ├── store/
│   │   └── useAppStore.ts           # ZUSTAND STORE (global state) ⭐
│   │                                # - user: UserProfile | null
│   │                                # - assessmentProgress: {...} | null
│   │                                # - assessmentResult: {...} | null
│   │                                # - Persisted to AsyncStorage
│   │
│   ├── types/
│   │   └── index.ts                 # TYPESCRIPT TYPES
│   │                                # - UserProfile, AssessmentProgress, etc.
│   │
│   ├── utils/
│   │   └── assessmentScoring.ts     # SCORING ALGORITHM ⭐
│   │                                # - calculateArchetypeScores()
│   │                                # - Ipsatization (within-person standardization)
│   │                                # - Returns primary/secondary + confidence
│   │
│   ├── assets/images/
│   │   ├── indi-logo.png            # App logo (white bg hero screen)
│   │   └── archetypes/              # 12 archetype symbol PNGs
│   │       ├── innocent.png, explorer.png, sage.png, hero.png
│   │       ├── outlaw.png, magician.png, lover.png, caregiver.png
│   │       └── creator.png, jester.png, everyman.png, ruler.png
│   │
│   ├── global.css                   # GLOBAL STYLES
│   │                                # - Tailwind imports
│   │                                # - Grain texture background
│   │
│   ├── tailwind.config.js           # TAILWIND CONFIG
│   │                                # - Custom colors (12 archetypes)
│   │                                # - Custom spacing (8pt grid)
│   │
│   ├── metro.config.js              # METRO BUNDLER ⚠️ DO NOT MODIFY
│   ├── babel.config.js              # Babel presets for NativeWind
│   ├── app.json                     # Expo config
│   └── package.json                 # Dependencies
│
└── test_result.md                   # Testing log (updated by testing agents)
```

---

## 🔑 Key Files & Their Responsibilities

### 1. `frontend/app/assessment.tsx` (Most Complex Screen)

**Purpose**: Handles 72-question assessment with progress tracking & auto-save

**Key Logic**:
```typescript
// Load questions from data/questions.ts
const allQuestions = LIKERT_QUESTIONS;

// Resume logic - check store for existing progress
const savedProgress = useAppStore(state => state.assessmentProgress);
useEffect(() => {
  if (savedProgress) {
    setCurrentQuestionIndex(savedProgress.currentIndex);
    setAnswers(savedProgress.answers);
  }
}, []);

// Auto-save on every answer
const handleAnswer = (value: number) => {
  const newAnswers = { ...answers, [currentQuestionIndex]: value };
  setAnswers(newAnswers);
  
  // Save to store
  useAppStore.getState().setAssessmentProgress({
    currentIndex: currentQuestionIndex + 1,
    answers: newAnswers,
    completed: false
  });
  
  // Navigate to next question or processing screen
  if (currentQuestionIndex === allQuestions.length - 1) {
    router.push('/processing');
  } else {
    setCurrentQuestionIndex(prev => prev + 1);
  }
};
```

**What to modify when**:
- Adding new question types → Update question rendering logic
- Changing progress save frequency → Modify `handleAnswer`
- Customizing UI → Update button styles, progress bar

---

### 2. `frontend/utils/assessmentScoring.ts` (Scoring Algorithm)

**Purpose**: Converts raw answers to archetype percentile scores

**Algorithm Steps**:
```typescript
function calculateArchetypeScores(answers: Record<number, number>) {
  // Step 1: Calculate raw scores per archetype (6 questions each)
  const rawScores = {};
  LIKERT_QUESTIONS.forEach((q, index) => {
    const answer = answers[index];
    const score = q.isReverseCoded ? (8 - answer) : answer;
    rawScores[q.archetypeId] = (rawScores[q.archetypeId] || 0) + score;
  });
  
  // Step 2: Ipsatization (within-person standardization)
  const mean = Object.values(rawScores).reduce((a, b) => a + b) / 12;
  const variance = /* calculate variance */;
  const zScores = {};
  for (let archetype in rawScores) {
    zScores[archetype] = (rawScores[archetype] - mean) / Math.sqrt(variance);
  }
  
  // Step 3: Convert z-scores to percentiles (0-100)
  const percentiles = Object.keys(zScores).map(archetype => ({
    archetype,
    score: normalCDF(zScores[archetype]) * 100
  }));
  
  // Step 4: Sort & pick top 2
  percentiles.sort((a, b) => b.score - a.score);
  const primary = percentiles[0];
  const secondary = percentiles[1];
  
  // Step 5: Calculate confidence (based on gap)
  const gap = primary.score - secondary.score;
  const confidence = gap > 15 ? 'high' : gap > 8 ? 'medium' : 'low';
  
  return { primary, secondary, confidence, allScores: percentiles };
}
```

**What to modify when**:
- Adjusting confidence thresholds → Change gap values (15, 8)
- Adding tertiary archetype → Pick `percentiles[2]`
- Different scoring method → Replace ipsatization with raw percentages

---

### 3. `frontend/store/useAppStore.ts` (State Management)

**Purpose**: Global state persisted to AsyncStorage

**Structure**:
```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppState {
  // User profile from onboarding
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  
  // Assessment progress (for resume)
  assessmentProgress: AssessmentProgress | null;
  setAssessmentProgress: (progress: AssessmentProgress) => void;
  
  // Final result (from processing screen)
  assessmentResult: AssessmentResult | null;
  setAssessmentResult: (result: AssessmentResult) => void;
  
  // Reset all data
  clearAll: () => void;
}

const useAppStore = create(
  persist<AppState>(
    (set) => ({
      user: null,
      assessmentProgress: null,
      assessmentResult: null,
      
      setUser: (user) => set({ user }),
      setAssessmentProgress: (progress) => set({ assessmentProgress: progress }),
      setAssessmentResult: (result) => set({ assessmentResult: result }),
      clearAll: () => set({ user: null, assessmentProgress: null, assessmentResult: null })
    }),
    {
      name: 'indi-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);
```

**What to modify when**:
- Adding new global state → Add field + setter to interface
- Changing persistence key → Update `name: 'indi-storage'`
- Debugging state → Add `console.log` in setters

**How to use in components**:
```typescript
// Read state
const user = useAppStore(state => state.user);
const result = useAppStore(state => state.assessmentResult);

// Update state
useAppStore.getState().setUser({ name: 'John', creativeType: 'musician' });
```

---

### 4. `backend/server.py` (FastAPI Backend)

**Purpose**: Health check + AI celebrity matching

**Endpoints**:
```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import httpx
import os
from dotenv import load_dotenv

load_dotenv()
app = FastAPI()

# Health check
@app.get("/api/")
async def root():
    return {"message": "Hello World"}

# AI Celebrity Matching
class MatchRequest(BaseModel):
    primary_archetype: str
    secondary_archetype: str
    user_profile: dict

@app.post("/api/generate-matches")
async def generate_matches(request: MatchRequest):
    # Build OpenAI prompt
    prompt = f"""Generate 5 celebrity/brand matches for:
    Primary: {request.primary_archetype}
    Secondary: {request.secondary_archetype}
    Profile: {request.user_profile}
    
    Return JSON array: [{{name, category, description, matchReason, confidence}}]
    """
    
    # Call OpenAI API (via Emergent LLM Key)
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.openai.com/v1/chat/completions",
            headers={"Authorization": f"Bearer {os.getenv('EMERGENT_LLM_KEY')}"},
            json={
                "model": "gpt-4o",
                "messages": [{"role": "user", "content": prompt}],
                "temperature": 0.7
            }
        )
    
    # Parse & return matches
    matches = response.json()['choices'][0]['message']['content']
    return json.loads(matches)
```

**What to modify when**:
- Changing AI model → Update `"model": "gpt-4o"`
- Adjusting prompt → Edit prompt template
- Adding validation → Use Pydantic validators in `MatchRequest`

---

## 📋 Common Tasks & How-To

### Task 1: Add a New Screen

**Example**: Add "Settings" screen

1. **Create file**: `frontend/app/settings.tsx`
```typescript
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import Button from '../components/Button';

export default function Settings() {
  const router = useRouter();
  
  return (
    <GlassmorphismBackground>
      <ScrollView className="flex-1 px-6 pt-20">
        <Text className="text-white text-h1 font-bold mb-6">Settings</Text>
        
        {/* Your settings UI */}
        
        <Button onPress={() => router.back()}>
          Go Back
        </Button>
      </ScrollView>
    </GlassmorphismBackground>
  );
}
```

2. **Navigate to it**: From any screen:
```typescript
import { useRouter } from 'expo-router';
const router = useRouter();
router.push('/settings');
```

3. **Add to admin sitemap** (optional): Edit `frontend/app/admin.tsx`
```typescript
const adminScreens = [
  // ...existing
  { name: 'Settings', route: '/settings', category: 'Utility' }
];
```

---

### Task 2: Add a New Archetype Field

**Example**: Add "famous_quotes" to archetypes

1. **Update type**: `frontend/types/index.ts`
```typescript
export interface Archetype {
  // ...existing fields
  famous_quotes: string[];  // ← Add this
}
```

2. **Update data**: `frontend/data/archetypes.ts`
```typescript
{
  id: 'creator',
  name: 'The Creator',
  // ...existing
  famous_quotes: [
    "Creativity is intelligence having fun.",
    "Art is not what you see, but what you make others see."
  ]
}
```

3. **Display it**: In `frontend/app/archetype/[id].tsx`
```typescript
<View className="mt-6">
  <Text className="text-white text-h3 font-bold mb-3">Famous Quotes</Text>
  {archetype.famous_quotes.map((quote, i) => (
    <Text key={i} className="text-white/80 text-body mb-2">"{quote}"</Text>
  ))}
</View>
```

---

### Task 3: Modify Button Style

**File**: `frontend/components/Button.tsx`

Current glassmorphic style:
```typescript
<Pressable
  style={{
    backgroundColor: variant === 'primary' ? 'rgba(139, 92, 246, 0.3)' : 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    // ...
  }}
>
  {/* ... */}
</Pressable>
```

To make it more opaque:
```typescript
backgroundColor: variant === 'primary' ? 'rgba(139, 92, 246, 0.6)' : 'rgba(255, 255, 255, 0.2)',
```

To remove glassmorphism:
```typescript
<Pressable className={`py-4 px-6 rounded-xl ${variant === 'primary' ? 'bg-primary' : 'bg-white/10'}`}>
  {/* ... */}
</Pressable>
```

---

### Task 4: Add New Backend Endpoint

**Example**: `GET /api/user-stats`

1. **Add to** `backend/server.py`:
```python
@app.get("/api/user-stats")
async def get_user_stats():
    # Query MongoDB
    db = client[DB_NAME]
    users_collection = db["users"]
    
    total_users = await users_collection.count_documents({})
    completed_assessments = await users_collection.count_documents({"result": {"$ne": None}})
    
    return {
        "total_users": total_users,
        "completed_assessments": completed_assessments
    }
```

2. **Call from frontend**:
```typescript
const fetchStats = async () => {
  const response = await fetch(`${process.env.EXPO_PUBLIC_BACKEND_URL}/api/user-stats`);
  const data = await response.json();
  console.log(data);
};
```

3. **Restart backend**:
```bash
sudo supervisorctl restart backend
```

---

### Task 5: Change Assessment Question Count

**Example**: Reduce to 36 questions (3 per archetype instead of 6)

1. **Edit** `frontend/data/questions.ts`:
```typescript
export const LIKERT_QUESTIONS: AssessmentQuestion[] = [
  // Keep only first 3 questions per archetype
  // Remove questions 3-5 for each archetype
];
```

2. **Update scoring** in `frontend/utils/assessmentScoring.ts`:
```typescript
// Change expected questions per archetype
const QUESTIONS_PER_ARCHETYPE = 3; // was 6
```

3. **Update UI text** in `frontend/app/assessment-prep.tsx`:
```typescript
<Text>This will take approximately 5-6 minutes</Text> // was 10-12
```

---

## 🔄 State Management Flow

### How Data Moves Through the App

```
1. ONBOARDING SCREEN
   ↓
   User fills form → useAppStore.setUser({ name, creativeType, genres, goals })
   ↓
   State: { user: {...}, assessmentProgress: null, assessmentResult: null }

2. ASSESSMENT SCREEN
   ↓
   User answers Q1 → useAppStore.setAssessmentProgress({ currentIndex: 1, answers: { 0: 5 } })
   ↓
   Auto-saved to AsyncStorage (persist middleware)
   ↓
   User answers Q2-72 → Progress updates on every answer
   ↓
   Q72 answered → router.push('/processing')

3. PROCESSING SCREEN
   ↓
   Load answers from store → const progress = useAppStore(state => state.assessmentProgress)
   ↓
   Calculate scores → const result = calculateArchetypeScores(progress.answers)
   ↓
   Call AI API → const matches = await fetch('/api/generate-matches', {...})
   ↓
   Save result → useAppStore.setAssessmentResult({ primary, secondary, matches, ... })
   ↓
   Clear progress → useAppStore.setAssessmentProgress(null)
   ↓
   router.push('/results')

4. RESULTS SCREEN
   ↓
   Display result → const result = useAppStore(state => state.assessmentResult)
   ↓
   User taps "Continue" → router.push('/(tabs)')

5. DASHBOARD/PROFILE SCREENS
   ↓
   Read result from store → Always available (persisted)
   ↓
   Display personalized content
```

### When State is Cleared
- **Retake Assessment**: Clears `assessmentProgress` + `assessmentResult` (keeps `user`)
- **Admin Reset**: Calls `useAppStore.getState().clearAll()` (wipes everything)
- **App Uninstall**: AsyncStorage cleared by OS

---

## 🧭 Navigation System

### Expo Router File-Based Routing

**How it works**:
```
File path                     → URL route
app/index.tsx                 → /
app/onboarding.tsx            → /onboarding
app/(tabs)/index.tsx          → /(tabs)/
app/(tabs)/library.tsx        → /(tabs)/library
app/archetype/[id].tsx        → /archetype/creator
```

### Navigation Methods

**1. Push to new screen**:
```typescript
import { useRouter } from 'expo-router';
const router = useRouter();
router.push('/results'); // Adds to stack
```

**2. Replace current screen**:
```typescript
router.replace('/results'); // No back button
```

**3. Go back**:
```typescript
router.back();
```

**4. Navigate with params**:
```typescript
router.push('/archetype/creator');

// In archetype/[id].tsx:
import { useLocalSearchParams } from 'expo-router';
const { id } = useLocalSearchParams(); // 'creator'
```

**5. Conditionally hide back button**:
```typescript
// In _layout.tsx
<Stack.Screen
  name="results"
  options={{
    headerShown: false, // Hide entire header
    gestureEnabled: false // Disable swipe back
  }}
/>
```

### Tab Navigation

**Structure**:
```
app/(tabs)/_layout.tsx  ← Defines tabs & custom tab bar
app/(tabs)/index.tsx    ← Tab 1 (Dashboard)
app/(tabs)/library.tsx  ← Tab 2 (Library)
```

**Custom Tab Bar** (in `_layout.tsx`):
```typescript
<Tabs
  tabBar={props => <CustomTabBar {...props} />}
>
  <Tabs.Screen name="index" options={{ title: 'Dashboard', tabBarIcon: 'home' }} />
  <Tabs.Screen name="library" options={{ title: 'Library', tabBarIcon: 'book' }} />
</Tabs>
```

---

## 🎨 Styling System

### NativeWind v4 (Tailwind for React Native)

**How it works**:
1. Write Tailwind classes in `className` prop
2. NativeWind converts to React Native styles at build time
3. No CSS files, no StyleSheet.create needed

**Example**:
```typescript
<View className="flex-1 bg-black px-6 py-4">
  <Text className="text-white text-2xl font-bold">Hello</Text>
</View>
```

### Custom Tailwind Config

**File**: `frontend/tailwind.config.js`

```javascript
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        primary: '#8B5CF6',
        // 12 archetype colors
        innocent: '#FFD93D',
        explorer: '#FF6B35',
        // ...
      },
      spacing: {
        'xxs': '4px',
        'xs': '8px',
        's': '12px',
        'm': '16px',
        'l': '24px',
        'xl': '32px',
        'xxl': '48px',
      },
      fontSize: {
        'caption': '12px',
        'body-small': '14px',
        'body': '16px',
        'body-large': '18px',
        'h4': '20px',
        'h3': '24px',
        'h2': '32px',
        'h1': '40px',
      }
    }
  }
};
```

**Usage**:
```typescript
<View className="px-m py-l">              {/* 16px horizontal, 24px vertical */}
  <Text className="text-h1 text-creator">Creator</Text>  {/* 40px, #F72585 */}
</View>
```

### Glassmorphism Pattern

**Components**:
1. **GlassmorphismBackground**: Full-screen background with grain
2. **GlassCard**: Reusable glass container

**Example Usage**:
```typescript
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import GlassCard from '../components/GlassCard';

<GlassmorphismBackground>
  <GlassCard variant="default" intensity="medium">
    <Text className="text-white">Content inside glass card</Text>
  </GlassCard>
</GlassmorphismBackground>
```

**GlassCard Variants**:
- `default`: Subtle glass (opacity 0.05)
- `prominent`: Stronger glass (opacity 0.1)
- `solid`: More opaque (opacity 0.15)

### Manual Styles (When NativeWind Not Enough)

```typescript
import { StyleSheet } from 'react-native';

<View style={styles.customBox} />

const styles = StyleSheet.create({
  customBox: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5, // Android shadow
  }
});
```

---

## 🔌 API Integration

### Frontend → Backend Communication

**1. Environment Variable** (in `frontend/.env`):
```
EXPO_PUBLIC_BACKEND_URL=https://glassmorph-indi.preview.emergentagent.com
```

**2. Fetch Example**:
```typescript
const callBackend = async () => {
  try {
    const response = await fetch(
      `${process.env.EXPO_PUBLIC_BACKEND_URL}/api/generate-matches`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          primary_archetype: 'creator',
          secondary_archetype: 'explorer',
          user_profile: { creativeType: 'musician', genres: ['Hip-Hop'] }
        })
      }
    );
    
    if (!response.ok) throw new Error('API call failed');
    
    const data = await response.json();
    return data; // Array of celebrity matches
  } catch (error) {
    console.error('Error:', error);
    return null;
  }
};
```

**3. Use in Component**:
```typescript
const [matches, setMatches] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchMatches = async () => {
    setLoading(true);
    const data = await callBackend();
    setMatches(data);
    setLoading(false);
  };
  fetchMatches();
}, []);

if (loading) return <ActivityIndicator />;
```

### Backend → OpenAI API (Emergent LLM Key)

**File**: `backend/server.py`

```python
import httpx
import os

EMERGENT_LLM_KEY = os.getenv("EMERGENT_LLM_KEY")

async with httpx.AsyncClient(timeout=30.0) as client:
    response = await client.post(
        "https://api.openai.com/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {EMERGENT_LLM_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "model": "gpt-4o",
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.7
        }
    )
    result = response.json()
    return result['choices'][0]['message']['content']
```

---

## 🧪 Testing & Debugging

### Manual Testing Workflow

**1. Use Admin Panel**:
- Tap purple floating button (bottom-right)
- Navigate directly to any screen
- Reset data to test fresh onboarding

**2. Test Complete Flow**:
```
1. Open Hero screen → Tap "Get Started"
2. Onboarding → Fill all 3 steps
3. Pre-Assessment → Tap "Start Assessment"
4. Answer 5-10 questions → Close app
5. Reopen → Should resume from Q6
6. Complete all 72 → Check Processing screen
7. View Results → Verify celebrity matches
8. Navigate tabs → Check Dashboard, Library, Profile
```

**3. Backend Testing**:
```bash
# Health check
curl http://localhost:8001/api/

# AI matching
curl -X POST http://localhost:8001/api/generate-matches \
  -H "Content-Type: application/json" \
  -d '{
    "primary_archetype": "creator",
    "secondary_archetype": "explorer",
    "user_profile": {
      "creativeType": "musician",
      "genres": ["Hip-Hop"],
      "goals": ["Build my brand"]
    }
  }'
```

### Debugging Tools

**1. Console Logs**:
```typescript
console.log('User state:', useAppStore.getState().user);
console.log('Current answers:', answers);
```

**2. React Native Debugger**:
- Shake device → "Debug" → Opens Chrome DevTools
- View network requests, console logs, React component tree

**3. View AsyncStorage**:
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const debugStorage = async () => {
  const data = await AsyncStorage.getItem('indi-storage');
  console.log('Stored data:', JSON.parse(data));
};
```

**4. Check Service Status**:
```bash
sudo supervisorctl status
sudo supervisorctl tail -f backend  # View backend logs
sudo supervisorctl tail -f expo     # View frontend logs
```

**5. Clear Cache (if styles not updating)**:
```bash
cd frontend
rm -rf .expo .metro-cache node_modules/.cache
npx expo start --clear
```

### Common Debug Scenarios

**Scenario 1: "Styles not applying"**
- Check if `global.css` is imported in `_layout.tsx`
- Verify `babel.config.js` has NativeWind preset
- Restart Expo: `sudo supervisorctl restart expo`

**Scenario 2: "Navigation not working"**
- Verify file is in `/app` directory
- Check `router.push('/exact-file-name')` matches file
- Ensure `_layout.tsx` has `<Stack>` wrapper

**Scenario 3: "State not persisting"**
- Check AsyncStorage permissions in `app.json`
- Verify Zustand persist middleware is configured
- Clear app data and reinstall

**Scenario 4: "Backend API returns 404"**
- Ensure route starts with `/api/` (e.g., `/api/generate-matches`)
- Check backend is running: `sudo supervisorctl status backend`
- Verify CORS settings in FastAPI

---

## ⚠️ Common Pitfalls

### ❌ Pitfall 1: Using Web Components
```typescript
// WRONG
<div className="container">
  <p>Hello</p>
</div>

// CORRECT
<View className="container">
  <Text>Hello</Text>
</View>
```

### ❌ Pitfall 2: Importing CSS Files
```typescript
// WRONG
import './styles.css';

// CORRECT
import './global.css'; // Only in _layout.tsx for Tailwind
// Use className everywhere else
```

### ❌ Pitfall 3: Forgetting KeyboardAvoidingView
```typescript
// WRONG (keyboard covers inputs)
<View>
  <TextInput />
</View>

// CORRECT
<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
  <TextInput />
</KeyboardAvoidingView>
```

### ❌ Pitfall 4: Modifying Protected Config Files
```typescript
// NEVER MODIFY
frontend/metro.config.js
frontend/.env (EXPO_PACKAGER_* vars)
backend/.env (MONGO_URL)

// If you break metro.config.js, restore with:
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);
config.resolver.unstable_enablePackageExports = false;

module.exports = withNativeWind(config, { input: './global.css' });
```

### ❌ Pitfall 5: Not Handling Async Loading
```typescript
// WRONG (flickers, no loading state)
const [data, setData] = useState([]);
useEffect(() => {
  fetch('/api/data').then(r => r.json()).then(setData);
}, []);

// CORRECT
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
useEffect(() => {
  (async () => {
    setLoading(true);
    const response = await fetch('/api/data');
    const json = await response.json();
    setData(json);
    setLoading(false);
  })();
}, []);

if (loading) return <ActivityIndicator />;
```

### ❌ Pitfall 6: Hardcoding URLs/Ports
```typescript
// WRONG
fetch('http://localhost:8001/api/matches');

// CORRECT
fetch(`${process.env.EXPO_PUBLIC_BACKEND_URL}/api/matches`);
```

### ❌ Pitfall 7: Not Testing on Both Platforms
```typescript
// iOS might work, Android crashes
<View style={{ shadowColor: '#000', shadowOpacity: 0.3 }}>

// Use elevation for Android
<View style={{
  shadowColor: '#000',
  shadowOpacity: 0.3,
  elevation: 5  // ← Add this for Android
}}>
```

---

## 🔧 Extension Points

### Where to Add New Features

**1. New Assessment Question Type**
- **Files**: `data/questions.ts`, `app/assessment.tsx`
- **Example**: Add multiple-choice questions
  ```typescript
  // In questions.ts
  export const MULTIPLE_CHOICE_QUESTIONS = [
    { id: 0, text: "Pick your creative style", options: ['Bold', 'Subtle', 'Chaotic'] }
  ];
  
  // In assessment.tsx
  {question.type === 'multiple-choice' && (
    <View>
      {question.options.map(option => (
        <Button key={option} onPress={() => handleAnswer(option)}>{option}</Button>
      ))}
    </View>
  )}
  ```

**2. New Tab in Main Navigation**
- **Files**: `app/(tabs)/_layout.tsx`, `app/(tabs)/new-tab.tsx`
- **Steps**:
  1. Create `app/(tabs)/new-tab.tsx`
  2. Add to `_layout.tsx`:
     ```typescript
     <Tabs.Screen
       name="new-tab"
       options={{
         title: 'New Tab',
         tabBarIcon: ({ color, size }) => <Ionicons name="star" size={size} color={color} />
       }}
     />
     ```

**3. Social Sharing**
- **Files**: Create `utils/sharing.ts`, update `app/results.tsx`
- **Implementation**:
  ```typescript
  import * as Sharing from 'expo-sharing';
  import { captureRef } from 'react-native-view-shot';
  
  const shareResult = async () => {
    const uri = await captureRef(resultCardRef);
    await Sharing.shareAsync(uri);
  };
  ```

**4. Push Notifications**
- **Files**: Create `utils/notifications.ts`, update `app/_layout.tsx`
- **Implementation**:
  ```typescript
  import * as Notifications from 'expo-notifications';
  
  const scheduleDailyInsight = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Your Daily Insight',
        body: getDailyInsight(userArchetype)
      },
      trigger: { hour: 9, minute: 0, repeats: true }
    });
  };
  ```

**5. User Authentication**
- **Files**: Create `context/AuthContext.tsx`, update `app/_layout.tsx`
- **Implementation**: Add Firebase Auth or Supabase

**6. Archetype Evolution Tracking**
- **Files**: Update `types/index.ts`, `store/useAppStore.ts`, create `app/evolution.tsx`
- **Store**: Add `assessmentHistory: AssessmentResult[]`
- **UI**: Line chart showing archetype score changes over time

---

## 📚 Additional Resources

### Official Documentation
- **Expo Router**: https://docs.expo.dev/router/introduction/
- **NativeWind**: https://www.nativewind.dev/v4/overview
- **Zustand**: https://docs.pmnd.rs/zustand/getting-started/introduction
- **FastAPI**: https://fastapi.tiangolo.com/

### Troubleshooting Guides
- **Expo Config Issues**: https://docs.expo.dev/guides/config-plugins/
- **Metro Bundler**: https://docs.expo.dev/guides/customizing-metro/
- **AsyncStorage**: https://react-native-async-storage.github.io/async-storage/

### Design Inspiration
- **Glassmorphism**: https://ui.glass/generator/
- **Carl Jung Archetypes**: https://conorneill.com/2018/04/21/understanding-personality-the-12-jungian-archetypes/

---

## 🎯 Quick Reference Commands

```bash
# Frontend
cd frontend
yarn install
npx expo start --clear
sudo supervisorctl restart expo

# Backend
cd backend
pip install -r requirements.txt
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
sudo supervisorctl restart backend

# Services
sudo supervisorctl status
sudo supervisorctl tail -f backend
sudo supervisorctl tail -f expo

# Clear cache
cd frontend && rm -rf .expo .metro-cache node_modules/.cache

# Debugging
npx react-native log-android
npx react-native log-ios
```

---

## ✅ Checklist Before Making Changes

- [ ] Read relevant section of this guide
- [ ] Check if file is in "DO NOT MODIFY" list
- [ ] Understand current data flow (state → UI → API)
- [ ] Test on both iOS & Android (if UI change)
- [ ] Use correct components (View/Text, not div/p)
- [ ] Restart services after changes
- [ ] Check console for errors
- [ ] Use admin panel to test new screen
- [ ] Verify changes persist (AsyncStorage)
- [ ] Update this guide if adding major feature

---

**Last Updated**: 2025-06-XX  
**Maintained By**: AI Development Team  
**Questions?**: Check `test_result.md` for testing protocols or contact support.
