# INDI Development Guide

## Getting Started

### Prerequisites
- Node.js 18+ and Yarn
- Python 3.9+
- MongoDB running locally
- Expo Go app on your phone (for mobile testing)

### First Time Setup

```bash
# Clone repository
git clone <repo-url>
cd app

# Install frontend dependencies
cd frontend
yarn install

# Install backend dependencies
cd ../backend
pip install -r requirements.txt

# Create .env files (see Environment Variables section)
```

## Development Workflow

### Running Locally

**Terminal 1: Backend**
```bash
cd backend
python server.py
# Or with supervisor:
sudo supervisorctl start backend
```

**Terminal 2: Frontend**
```bash
cd frontend
npx expo start --clear
# Or with supervisor:
sudo supervisorctl start expo
```

### Hot Reload
- **Frontend**: Auto-reloads on file save
- **Backend**: Uvicorn auto-reloads on file save

### Viewing Logs
```bash
# Frontend logs
tail -f /var/log/supervisor/expo.out.log
tail -f /var/log/supervisor/expo.err.log

# Backend logs
tail -f /var/log/supervisor/backend.out.log
tail -f /var/log/supervisor/backend.err.log
```

## Common Development Tasks

### Adding a New Screen

1. **Create screen file**:
```bash
touch frontend/app/new-screen.tsx
```

2. **Use template**:
```tsx
import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import GlassCard from '../components/GlassCard';

export default function NewScreen() {
  const router = useRouter();

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1">
        <GlassCard className="m-m">
          <Text className="text-white text-h2">New Screen</Text>
        </GlassCard>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
```

3. **Add to _layout.tsx** (if needed):
```tsx
<Stack.Screen name="new-screen" />
```

4. **Navigate to it**:
```tsx
router.push('/new-screen');
```

### Adding a New Component

1. **Create component file**:
```bash
touch frontend/components/NewComponent.tsx
```

2. **Component template**:
```tsx
import React from 'react';
import { View, Text } from 'react-native';

interface NewComponentProps {
  title: string;
  onPress?: () => void;
}

export default function NewComponent({ title, onPress }: NewComponentProps) {
  return (
    <View className="p-m">
      <Text className="text-white text-body">{title}</Text>
    </View>
  );
}
```

3. **Use in screen**:
```tsx
import NewComponent from '../components/NewComponent';

<NewComponent title="Hello" onPress={handlePress} />
```

### Adding State to Store

1. **Update types**:
```typescript
// types/index.ts
export interface NewFeature {
  id: string;
  data: string;
}
```

2. **Add to store**:
```typescript
// store/useAppStore.ts
interface AppState {
  // ... existing
  newFeature: NewFeature | null;
  setNewFeature: (feature: NewFeature) => void;
}

// In create():
newFeature: null,
setNewFeature: (feature) => set({ newFeature: feature }),
```

3. **Use in component**:
```tsx
const { newFeature, setNewFeature } = useAppStore();
```

### Adding Backend Endpoint

1. **Define models**:
```python
# server.py
class NewRequest(BaseModel):
    field1: str
    field2: int

class NewResponse(BaseModel):
    result: str
```

2. **Create endpoint**:
```python
@api_router.post("/new-endpoint", response_model=NewResponse)
async def new_endpoint(request: NewRequest):
    # Process request
    return NewResponse(result="success")
```

3. **Call from frontend**:
```typescript
const response = await fetch(`${backendUrl}/api/new-endpoint`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ field1: 'value', field2: 123 })
});
const data = await response.json();
```

## Debugging

### Frontend Debugging

**Console Logs**:
```tsx
console.log('Debug:', variable);
```

**React DevTools**:
- Install React DevTools Chrome extension
- Open DevTools in browser

**Expo DevTools**:
```bash
npx expo start
# Press 'j' to open debugger
```

### Backend Debugging

**Print Statements**:
```python
print(f"Debug: {variable}")
logger.info(f"Info: {variable}")
logger.error(f"Error: {variable}")
```

**API Testing**:
```bash
# Use curl
curl -X POST http://localhost:8001/api/endpoint \
  -H "Content-Type: application/json" \
  -d '{"key": "value"}'

# Or use Postman/Insomnia
```

### Common Issues

**Issue: Styles not applying**
```bash
# Clear caches
cd frontend
rm -rf .expo .metro-cache node_modules/.cache
npx expo start --clear
```

**Issue: Navigation broken**
- Check metro.config.js has `unstable_enablePackageExports: false`
- Verify expo-router version

**Issue: Backend 500 error**
- Check MongoDB is running: `sudo systemctl status mongod`
- Check backend logs: `tail -f /var/log/supervisor/backend.err.log`
- Verify .env file exists with correct keys

**Issue: Import errors**
- Check file paths are correct (relative imports)
- Ensure TypeScript types match
- Clear Metro cache

## Testing

### Manual Testing

1. **Open admin panel** (purple floating button)
2. **Navigate through each screen**
3. **Test user flow**:
   - Hero → Onboarding → Assessment → Results → Dashboard
4. **Check responsiveness** (resize browser window)
5. **Test on mobile** (Expo Go app)

### Backend Testing

```bash
# Health check
curl http://localhost:8001/api/

# Test celebrity matching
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

## Environment Variables

### Backend `.env`
```bash
# MongoDB
MONGO_URL="mongodb://localhost:27017"
DB_NAME="indi_database"

# OpenAI (Emergent LLM Key)
EMERGENT_LLM_KEY="sk-emergent-..."
```

### Frontend `.env`
```bash
# DO NOT MODIFY THESE (auto-configured)
EXPO_TUNNEL_SUBDOMAIN=indi-archetype
EXPO_PACKAGER_HOSTNAME=<auto>
EXPO_PACKAGER_PROXY_URL=<auto>

# Backend URL (auto-configured)
EXPO_PUBLIC_BACKEND_URL=https://glassmorph-indi.preview.emergentagent.com
```

## Code Style

### TypeScript
```typescript
// Use explicit types
interface User {
  id: string;
  name: string;
}

// Prefer const over let
const user: User = { id: '1', name: 'John' };

// Use arrow functions
const handlePress = () => {
  console.log('Pressed');
};

// Async/await over promises
const fetchData = async () => {
  const response = await fetch(url);
  const data = await response.json();
  return data;
};
```

### React Components
```tsx
// Functional components only (no class components)
export default function MyComponent({ prop1, prop2 }: Props) {
  // Hooks at top
  const [state, setState] = useState();
  const { store } = useAppStore();
  
  // Handlers
  const handlePress = () => {};
  
  // Effects
  useEffect(() => {}, []);
  
  // Render
  return <View />;
}

// Prefer early returns
if (!data) {
  return <LoadingView />;
}

return <DataView data={data} />;
```

### Naming Conventions
```typescript
// Components: PascalCase
GlassCard.tsx
ArchetypeIcon.tsx

// Screens: kebab-case
assessment-prep.tsx
pre-assessment-dashboard.tsx

// Functions: camelCase
const handleSubmit = () => {};
const calculateScore = () => {};

// Constants: UPPER_SNAKE_CASE
const MAX_QUESTIONS = 72;
const API_BASE_URL = 'https://...';

// Types/Interfaces: PascalCase
interface UserProfile {}
type ArchetypeType = 'innocent' | 'creator';
```

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature

# Create pull request
```

### Commit Messages
```
feat: Add new screen
fix: Fix navigation bug
style: Update button styling
refactor: Refactor assessment scoring
docs: Update README
test: Add unit tests
chore: Update dependencies
```

## Performance Tips

1. **Use React.memo for expensive components**:
```tsx
const ExpensiveComponent = React.memo(({ data }) => {
  // Heavy rendering
});
```

2. **Debounce auto-save**:
```tsx
const debouncedSave = useMemo(
  () => debounce(saveToStore, 500),
  []
);
```

3. **Optimize images**:
```tsx
import { Image } from 'expo-image';
<Image source={...} contentFit="contain" />;
```

4. **Use FlatList for long lists**:
```tsx
import { FlatList } from 'react-native';
<FlatList
  data={items}
  renderItem={({ item }) => <Item {...item} />}
  keyExtractor={(item) => item.id}
/>;
```

## Resources

- [Expo Docs](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [NativeWind Docs](https://www.nativewind.dev/)
- [Expo Router Docs](https://docs.expo.dev/router/introduction/)
- [Zustand Docs](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [FastAPI Docs](https://fastapi.tiangolo.com/)
