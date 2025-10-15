# INDI Architecture Documentation

## System Architecture

```
┌─────────────────────────┐
│   Mobile/Web Client      │
│   (React Native + Expo)  │
└─────────┬────────────────┘
         │
         │ HTTPS/REST
         │
┌────────┴─────────┐
│  FastAPI Backend  │
│  (Python)         │
└────┬─────┬───────┘
     │     │
     │     └───────────────────────┐
     │                                  │
  MongoDB                        OpenAI API
  (Database)                     (AI Matching)
```

## Frontend Architecture

### Routing Strategy (Expo Router)

**File-based routing** - Each file in `/app` becomes a route:

```
app/
├── index.tsx                    → Route: /
├── onboarding.tsx               → Route: /onboarding
├── assessment.tsx               → Route: /assessment
└── (tabs)/                      → Route: /(tabs)
    ├── index.tsx                → Route: /(tabs)/ (Dashboard)
    └── library.tsx              → Route: /(tabs)/library
```

**Navigation:**
```typescript
import { useRouter } from 'expo-router';

const router = useRouter();
router.push('/onboarding');  // Navigate
router.replace('/results');  // Replace (no back)
router.back();               // Go back
```

### State Management (Zustand)

**Global Store Pattern:**
```typescript
// store/useAppStore.ts
interface AppState {
  user: UserProfile | null;
  assessmentProgress: AssessmentProgress | null;
  assessmentResult: AssessmentResult | null;
  // ... methods
}

// Persisted to AsyncStorage automatically
const useAppStore = create(persist(
  (set) => ({ /* state */ }),
  { name: 'indi-storage', storage: AsyncStorage }
));

// Usage in components:
const { user, setUser } = useAppStore();
```

**Why Zustand?**
- Minimal boilerplate vs Redux
- Built-in persistence
- TypeScript-first
- No context providers needed

### Component Architecture

**Component Hierarchy:**
```
App
├── _layout (Root)
│   ├── StatusBar
│   ├── Stack Navigator
│   │   ├── index (Hero)
│   │   ├── onboarding
│   │   ├── assessment
│   │   └── (tabs)
│   │       ├── _layout (Tab Bar)
│   │       ├── index (Dashboard)
│   │       ├── library
│   │       └── profile
│   └── AdminFloatingButton (Global)
```

**Reusable Components:**
- `GlassmorphismBackground` - Dark background with gradients
- `GlassCard` - Glassmorphic container
- `Button` - Glassmorphic button (3 variants)
- `ArchetypeIcon` - Display archetype symbols
- `AdminFloatingButton` - Global admin access

### Styling Strategy (NativeWind v4)

**Tailwind CSS for React Native:**
```tsx
// NativeWind classes
<View className="flex-1 bg-background px-m py-l">
  <Text className="text-white text-h2 mb-s">Title</Text>
</View>

// Complex styles (inline)
<View style={{
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,0.18)',
  backgroundColor: 'rgba(255,255,255,0.05)'
}}>
```

**Why NativeWind?**
- Consistent styling across web & mobile
- Tailwind utility classes
- Compile-time CSS generation
- No runtime performance cost

## Backend Architecture

### API Structure (FastAPI)

```python
# server.py
app = FastAPI()

# Router for all endpoints
api_router = APIRouter(prefix="/api")

@api_router.get("/")
async def health_check():
    return {"message": "Hello World"}

@api_router.post("/generate-matches")
async def generate_celebrity_matches(
    request: CelebrityMatchRequest
) -> List[CelebrityMatch]:
    # 1. Call OpenAI API with Emergent LLM Key
    # 2. Parse JSON response
    # 3. Return 5 celebrity/brand matches
    # 4. Fallback to static matches if API fails
```

### Database Schema (MongoDB)

**Collections:**
```javascript
// users
{
  _id: ObjectId,
  firstName: string,
  artistName: string?,
  creativeType: string,
  genres: string[],
  goals: string[],
  isOnboarded: boolean,
  createdAt: Date
}

// assessment_results
{
  _id: ObjectId,
  userId: ObjectId?,
  completedAt: Date,
  scores: { archetype: number },  // 12 archetypes
  primaryArchetype: string,
  secondaryArchetype: string,
  primaryScore: number,
  secondaryScore: number,
  confidence: number,
  celebrityMatches: [
    {
      name: string,
      category: string,
      description: string,
      matchReason: string,
      confidence: string
    }
  ]
}
```

### AI Integration (OpenAI)

**Celebrity Matching Flow:**
```
1. User completes assessment
2. Frontend sends POST /api/generate-matches
   - primary_archetype: "creator"
   - secondary_archetype: "explorer"
   - user_profile: {...}

3. Backend constructs prompt:
   "Generate 5 personalized celebrity/brand matches for..."
   
4. OpenAI API call (GPT-4o-mini):
   - Uses Emergent LLM Key
   - Temperature: 0.7
   - Max tokens: 1500
   
5. Parse JSON response
   
6. Validate matches
   
7. If API fails → Return fallback matches
   
8. Return 5 matches to frontend
```

## Data Flow

### Assessment Flow

```
1. User starts assessment
   ↓
2. Questions rendered from data/questions.ts
   ↓
3. User selects answer (Likert 1-7)
   ↓
4. Answer saved to Zustand store
   ↓
5. Auto-persisted to AsyncStorage (every 500ms debounce)
   ↓
6. Progress bar updates
   ↓
7. On question 72 → Navigate to /processing
   ↓
8. Calculate scores (ipsatization algorithm)
   ↓
9. Call backend API for celebrity matches
   ↓
10. Save complete result to store
   ↓
11. Navigate to /results
```

### Scoring Algorithm

**Ipsatization (Within-Person Standardization):**

```typescript
// 1. Calculate raw scores per archetype (mean of 6 questions)
const rawScores: Record<Archetype, number> = {
  innocent: mean([Q1, Q13, Q25, Q37, Q49, Q61]),
  creator: mean([Q11, Q23, Q35, Q47, Q59, Q71]),
  // ... all 12
};

// 2. Calculate person's mean & standard deviation
const personMean = mean(Object.values(rawScores));
const personSD = stddev(Object.values(rawScores));

// 3. Convert to z-scores (standardized)
const zScores = rawScores.map(score => 
  (score - personMean) / personSD
);

// 4. Convert z-scores to percentiles (0-100)
const percentiles = zScores.map(z => normalCDF(z) * 100);

// 5. Identify top 2 archetypes
const sorted = percentiles.sort((a, b) => b - a);
const primary = sorted[0];
const secondary = sorted[1];

// 6. Calculate confidence (based on gap)
const gap = primary - secondary;
const confidence = 60 + (gap / 40) * 35;  // 60-95%
```

**Why Ipsatization?**
- Removes response style bias (some people always agree/disagree)
- Focuses on relative preferences
- More valid than raw scores
- Standard in personality psychology

## Security & Privacy

### Data Storage
- **Local**: AsyncStorage (encrypted by OS)
- **Backend**: MongoDB (no passwords, minimal PII)
- **No accounts**: Assessment results stored locally only

### API Keys
- **Emergent LLM Key**: Server-side only, never exposed to client
- **Environment variables**: `.env` files (not in git)

## Performance Optimizations

### Frontend
1. **Lazy Loading**: Expo Router automatically code-splits routes
2. **Memoization**: React.memo for expensive components
3. **Debounced Auto-Save**: 500ms debounce on assessment answers
4. **Image Optimization**: expo-image with contentFit="contain"
5. **List Performance**: @shopify/flash-list for long lists (if needed)

### Backend
1. **Async Operations**: All API calls non-blocking
2. **Fallback Matches**: Instant response if OpenAI fails
3. **Connection Pooling**: MongoDB Motor async driver

### Bundle Size
- Web: ~1.6MB (gzipped)
- iOS: ~2.0MB (optimized)
- Android: ~1.9MB (optimized)

## Deployment

### Frontend (Expo)
```bash
# Development
npx expo start

# Production builds
eas build --platform ios
eas build --platform android
eas build --platform web

# OTA Updates
eas update --branch production
```

### Backend (FastAPI)
```bash
# Local
uvicorn server:app --reload --host 0.0.0.0 --port 8001

# Production (with supervisor)
supervisorctl start backend

# Or with gunicorn
gunicorn server:app -w 4 -k uvicorn.workers.UvicornWorker
```

### Environment URLs
- **Development**: http://localhost:3000
- **Staging**: https://indi-archetype-staging.preview.emergentagent.com
- **Production**: https://indi-archetype.preview.emergentagent.com

## Testing Strategy

### Manual Testing Checklist
```
☐ Hero screen loads (white bg)
☐ Onboarding 3 steps work
☐ Pre-assessment info displays
☐ Assessment questions render
☐ Progress auto-saves
☐ All 72 questions navigable
☐ Processing screen appears
☐ Results screen displays archetype
☐ Dashboard circular gauge renders
☐ Library carousel swipes
☐ Compatibility checker works
☐ Profile displays user info
☐ Admin panel accessible
☐ Backend API responds
```

### Backend Testing
```bash
# Health check
curl http://localhost:8001/api/

# Celebrity matching
curl -X POST http://localhost:8001/api/generate-matches \
  -H "Content-Type: application/json" \
  -d '{...}'
```

## Troubleshooting Guide

### Common Issues

**1. Metro Bundler Issues**
```bash
rm -rf .expo .metro-cache node_modules/.cache
npx expo start --clear
```

**2. NativeWind Not Working**
- Check babel.config.js preset order
- Ensure global.css imported in _layout.tsx
- Clear metro cache

**3. Navigation Broken**
- Verify metro.config.js has `unstable_enablePackageExports: false`
- Check expo-router version compatibility

**4. Backend 500 Errors**
- Check MongoDB is running
- Verify EMERGENT_LLM_KEY in .env
- Check backend logs: `tail -f /var/log/supervisor/backend.err.log`

## Future Improvements

### Technical Debt
- [ ] Add unit tests (Jest + React Testing Library)
- [ ] Add E2E tests (Detox)
- [ ] Implement error boundaries
- [ ] Add Sentry for error tracking
- [ ] Optimize bundle size (tree shaking)
- [ ] Add analytics (Mixpanel/Amplitude)

### Feature Enhancements
- [ ] Offline mode (complete assessment without network)
- [ ] Social sharing (Instagram/Twitter cards)
- [ ] PDF export of results
- [ ] Email results to user
- [ ] Multi-language support
- [ ] Dark/light mode toggle (currently dark only)
