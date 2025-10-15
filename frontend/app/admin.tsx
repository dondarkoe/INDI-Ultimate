import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import GlassCard from '../components/GlassCard';
import { useAppStore } from '../store/useAppStore';

interface RouteItem {
  path: string;
  label: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  category: string;
}

const ROUTES: RouteItem[] = [
  // Onboarding Flow
  { path: '/', label: 'Hero Screen', description: 'White background welcome screen', icon: 'home', category: 'Onboarding' },
  { path: '/onboarding', label: 'Onboarding', description: '3-step user profile setup', icon: 'person-add', category: 'Onboarding' },
  { path: '/pre-assessment-dashboard', label: 'Pre-Assessment Info', description: 'Why take the assessment', icon: 'information-circle', category: 'Onboarding' },
  
  // Assessment Flow
  { path: '/assessment-prep', label: 'Assessment Prep', description: 'Guidelines before starting', icon: 'checkmark-circle', category: 'Assessment' },
  { path: '/assessment', label: 'Assessment (72 Questions)', description: 'Likert scale questionnaire', icon: 'list', category: 'Assessment' },
  { path: '/processing', label: 'Processing Results', description: 'Loading & AI matching', icon: 'hourglass', category: 'Assessment' },
  { path: '/results', label: 'Results', description: 'Complete archetype analysis', icon: 'ribbon', category: 'Assessment' },
  
  // Main App (Tabs)
  { path: '/(tabs)', label: 'Dashboard', description: 'Main hub with circular gauge', icon: 'analytics', category: 'Main App' },
  { path: '/(tabs)/library', label: 'Archetype Library', description: 'Browse all 12 archetypes', icon: 'library', category: 'Main App' },
  { path: '/(tabs)/compatibility', label: 'Compatibility Checker', description: 'Compare archetype pairs', icon: 'people', category: 'Main App' },
  { path: '/(tabs)/profile', label: 'Profile', description: 'User info & settings', icon: 'person', category: 'Main App' },
];

export default function AdminPanel() {
  const router = useRouter();
  const { user, assessmentResult, loadMockData, clearAll } = useAppStore();

  // Debug: Log to console to verify component is loading
  console.log('AdminPanel loaded - loadMockData exists:', !!loadMockData);

  const groupedRoutes = ROUTES.reduce((acc, route) => {
    if (!acc[route.category]) {
      acc[route.category] = [];
    }
    acc[route.category].push(route);
    return acc;
  }, {} as Record<string, RouteItem[]>);

  const handleNavigate = (path: string) => {
    router.push(path as any);
  };

  const handleLoadMockData = () => {
    loadMockData();
    // Navigate to dashboard to see the data
    router.push('/(tabs)');
  };

  const handleResetAll = () => {
    clearAll();
    router.replace('/');
  };

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-m" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View className="py-l">
            <Text className="text-white text-h1 mb-s font-serif">🔧 Admin Panel</Text>
            <Text className="text-white/80 text-body-small font-mono">
              Navigate to any screen in the app
            </Text>
          </View>

          {/* PROMINENT MOCK DATA BUTTON - AT THE TOP */}
          <TouchableOpacity
            onPress={handleLoadMockData}
            className="mb-l py-l px-m rounded-large"
            style={{ 
              backgroundColor: 'rgba(139, 92, 246, 0.3)', 
              borderWidth: 2, 
              borderColor: '#8B5CF6'
            }}
          >
            <Text className="text-white text-h3 text-center font-bold mb-xs font-serif">
              🎨 Load Mock Data
            </Text>
            <Text className="text-white/80 text-body-small text-center font-mono">
              Tap here to populate app with test data
            </Text>
          </TouchableOpacity>

          {/* User Status */}
          <GlassCard className="mb-l">
            <Text className="text-white text-h4 mb-m font-serif">Current Status</Text>
            <View className="gap-s">
              <View className="flex-row justify-between">
                <Text className="text-white/70 text-body-small font-mono">User Onboarded:</Text>
                <Text className={`text-body-small font-semibold font-mono ${user?.isOnboarded ? 'text-success' : 'text-error'}`}>
                  {user?.isOnboarded ? 'Yes' : 'No'}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-white/70 text-body-small font-mono">Assessment Complete:</Text>
                <Text className={`text-body-small font-semibold font-mono ${assessmentResult ? 'text-success' : 'text-error'}`}>
                  {assessmentResult ? 'Yes' : 'No'}
                </Text>
              </View>
              {assessmentResult && (
                <View className="flex-row justify-between">
                  <Text className="text-white/70 text-body-small font-mono">Primary Archetype:</Text>
                  <Text className="text-white text-body-small font-semibold capitalize font-serif">
                    {assessmentResult.primary?.archetype || 'N/A'}
                  </Text>
                </View>
              )}
            </View>
            
            {/* Load Mock Data Button */}
            <TouchableOpacity
              onPress={handleLoadMockData}
              className="mt-m py-s px-m rounded-medium"
              style={{ backgroundColor: 'rgba(139, 92, 246, 0.2)', borderWidth: 1, borderColor: 'rgba(139, 92, 246, 0.3)' }}
            >
              <Text className="text-primary text-body-small text-center font-semibold font-mono">
                🎨 Load Mock Data (Test UI)
              </Text>
            </TouchableOpacity>
            
            {/* Reset Button */}
            <TouchableOpacity
              onPress={handleResetAll}
              className="mt-s py-s px-m rounded-medium"
              style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)', borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.3)' }}
            >
              <Text className="text-error text-body-small text-center font-semibold font-mono">
                Reset All Data
              </Text>
            </TouchableOpacity>
          </GlassCard>

          {/* Routes by Category */}
          {Object.entries(groupedRoutes).map(([category, routes]) => (
            <View key={category} className="mb-l">
              <Text className="text-white text-h3 mb-m">{category}</Text>
              <View className="gap-s">
                {routes.map((route) => (
                  <TouchableOpacity
                    key={route.path}
                    onPress={() => handleNavigate(route.path)}
                  >
                    <GlassCard>
                      <View className="flex-row items-center gap-m">
                        <View
                          className="w-10 h-10 rounded-full items-center justify-center"
                          style={{ backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
                        >
                          <Ionicons name={route.icon} size={20} color="#8B5CF6" />
                        </View>
                        <View className="flex-1">
                          <Text className="text-white text-body font-semibold">
                            {route.label}
                          </Text>
                          <Text className="text-white/60 text-caption mt-xs">
                            {route.description}
                          </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.5)" />
                      </View>
                    </GlassCard>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          {/* Back to App */}
          <View className="py-xl">
            <TouchableOpacity
              onPress={() => router.back()}
              className="py-m rounded-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)' }}
            >
              <Text className="text-white text-body text-center font-semibold">
                Back to App
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
