# INDI Frontend

React Native mobile app built with Expo + NativeWind v4.

## Tech Stack

- Expo SDK 54
- React Native 0.81.4
- TypeScript
- Expo Router (file-based routing)
- NativeWind v4 (Tailwind CSS for React Native)
- Zustand (state management)

## Quick Start

```bash
# Install dependencies
yarn install

# Start development server
npx expo start --clear

# Or with supervisor
sudo supervisorctl start expo
```

## Project Structure

```
frontend/
├── app/                   # Screens (Expo Router)
├── components/            # Reusable components
├── data/                  # Static data (archetypes, questions)
├── store/                 # Zustand state management
├── types/                 # TypeScript types
├── utils/                 # Helper functions
├── assets/                # Images, fonts
├── global.css             # Tailwind imports
├── tailwind.config.js     # NativeWind config
├── metro.config.js        # Metro bundler config
└── babel.config.js        # Babel config
```

## Key Files

- **app/_layout.tsx**: Root layout with global styles
- **components/GlassCard.tsx**: Glassmorphic card component
- **store/useAppStore.ts**: Global state with persistence
- **data/archetypes.ts**: 12 archetype definitions
- **data/questions.ts**: 72 assessment questions

## Development

See [DEVELOPMENT.md](../DEVELOPMENT.md) for detailed development guide.

## Styling

Uses NativeWind v4 (Tailwind CSS for React Native).

```tsx
// Use Tailwind classes
<View className="flex-1 bg-background px-m py-l">
  <Text className="text-white text-h2">Title</Text>
</View>

// Use inline styles for complex cases
<View style={{ borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)' }} />
```

See [tailwind.config.js](./tailwind.config.js) for custom design tokens.
