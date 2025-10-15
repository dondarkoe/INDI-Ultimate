import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import GlassCard from './GlassCard';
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
  { path: '/', label: 'Hero Screen', description: 'Welcome screen', icon: 'home', category: 'Onboarding' },
  { path: '/onboarding', label: 'Onboarding', description: '3-step setup', icon: 'person-add', category: 'Onboarding' },
  { path: '/pre-assessment-dashboard', label: 'Pre-Assessment', description: 'Why take it', icon: 'information-circle', category: 'Onboarding' },
  
  // Assessment Flow
  { path: '/assessment-prep', label: 'Assessment Prep', description: 'Guidelines', icon: 'checkmark-circle', category: 'Assessment' },
  { path: '/assessment', label: 'Assessment', description: '72 Questions', icon: 'list', category: 'Assessment' },
  { path: '/processing', label: 'Processing', description: 'AI matching', icon: 'hourglass', category: 'Assessment' },
  { path: '/results', label: 'Results', description: 'Your archetype', icon: 'ribbon', category: 'Assessment' },
  
  // Main App (Tabs)
  { path: '/(tabs)', label: 'Dashboard', description: 'Main hub', icon: 'analytics', category: 'Main App' },
  { path: '/(tabs)/library', label: 'Library', description: '12 archetypes', icon: 'library', category: 'Main App' },
  { path: '/(tabs)/compatibility', label: 'Compatibility', description: 'Compare pairs', icon: 'people', category: 'Main App' },
  { path: '/(tabs)/profile', label: 'Profile', description: 'User settings', icon: 'person', category: 'Main App' },
];

export default function AdminFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { user, assessmentResult, clearUser, clearAssessmentProgress, setAssessmentResult } = useAppStore();

  const groupedRoutes = ROUTES.reduce((acc, route) => {
    if (!acc[route.category]) {
      acc[route.category] = [];
    }
    acc[route.category].push(route);
    return acc;
  }, {} as Record<string, RouteItem[]>);

  const handleNavigate = (path: string) => {
    setIsOpen(false);
    setTimeout(() => {
      router.push(path as any);
    }, 300);
  };

  const handleResetAll = () => {
    clearUser();
    clearAssessmentProgress();
    setAssessmentResult(null);
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Admin Button */}
      <TouchableOpacity
        onPress={() => setIsOpen(true)}
        style={{
          position: 'absolute',
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: 28,
          overflow: 'hidden',
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          zIndex: 9999,
        }}
      >
        <BlurView intensity={30} tint="dark" style={{ flex: 1, borderRadius: 28 }}>
          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(139, 92, 246, 0.9)',
              borderWidth: 2,
              borderColor: 'rgba(255,255,255,0.3)',
            }}
          >
            <Ionicons name="settings" size={28} color="white" />
          </View>
        </BlurView>
      </TouchableOpacity>

      {/* Admin Panel Modal */}
      <Modal
        visible={isOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable 
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.7)' }}
          onPress={() => setIsOpen(false)}
        >
          <Pressable 
            style={{ 
              flex: 1, 
              marginTop: 100,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              overflow: 'hidden'
            }}
            onPress={(e) => e.stopPropagation()}
          >
            <BlurView 
              intensity={80} 
              tint="dark" 
              style={{ 
                flex: 1,
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
              }}
            >
              <SafeAreaView className="flex-1" edges={['bottom']}>
                <View style={{ flex: 1, backgroundColor: 'rgba(10,10,10,0.95)' }}>
                  {/* Header */}
                  <View className="px-m py-l flex-row items-center justify-between">
                    <View>
                      <Text className="text-white text-h2">🔧 Admin Panel</Text>
                      <Text className="text-white/70 text-body-small mt-xs">
                        Navigate anywhere
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => setIsOpen(false)}
                      className="w-10 h-10 items-center justify-center rounded-full"
                      style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                    >
                      <Ionicons name="close" size={24} color="white" />
                    </TouchableOpacity>
                  </View>

                  <ScrollView 
                    className="flex-1 px-m" 
                    showsVerticalScrollIndicator={false}
                  >
                    {/* Status Card */}
                    <GlassCard className="mb-l">
                      <View className="flex-row items-center justify-between mb-s">
                        <Text className="text-white/70 text-caption">STATUS</Text>
                        <TouchableOpacity
                          onPress={handleResetAll}
                          className="px-s py-xs rounded-medium"
                          style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)' }}
                        >
                          <Text className="text-error text-caption font-semibold">
                            Reset Data
                          </Text>
                        </TouchableOpacity>
                      </View>
                      <View className="flex-row gap-m">
                        <View className="flex-1">
                          <Text className="text-white/60 text-caption">Onboarded</Text>
                          <View className="flex-row items-center mt-xs">
                            <View 
                              className="w-2 h-2 rounded-full mr-xs"
                              style={{ backgroundColor: user?.isOnboarded ? '#10B981' : '#EF4444' }}
                            />
                            <Text className="text-white text-body-small font-semibold">
                              {user?.isOnboarded ? 'Yes' : 'No'}
                            </Text>
                          </View>
                        </View>
                        <View className="flex-1">
                          <Text className="text-white/60 text-caption">Assessment</Text>
                          <View className="flex-row items-center mt-xs">
                            <View 
                              className="w-2 h-2 rounded-full mr-xs"
                              style={{ backgroundColor: assessmentResult ? '#10B981' : '#EF4444' }}
                            />
                            <Text className="text-white text-body-small font-semibold">
                              {assessmentResult ? 'Done' : 'Pending'}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </GlassCard>

                    {/* Routes by Category */}
                    {Object.entries(groupedRoutes).map(([category, routes]) => (
                      <View key={category} className="mb-l">
                        <Text className="text-white/70 text-caption mb-s tracking-widest">
                          {category.toUpperCase()}
                        </Text>
                        <View className="gap-xs">
                          {routes.map((route) => (
                            <TouchableOpacity
                              key={route.path}
                              onPress={() => handleNavigate(route.path)}
                            >
                              <GlassCard>
                                <View className="flex-row items-center gap-s">
                                  <View
                                    className="w-8 h-8 rounded-full items-center justify-center"
                                    style={{ backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
                                  >
                                    <Ionicons name={route.icon} size={16} color="#8B5CF6" />
                                  </View>
                                  <View className="flex-1">
                                    <Text className="text-white text-body-small font-semibold">
                                      {route.label}
                                    </Text>
                                    <Text className="text-white/50 text-caption">
                                      {route.description}
                                    </Text>
                                  </View>
                                  <Ionicons name="chevron-forward" size={16} color="rgba(255,255,255,0.3)" />
                                </View>
                              </GlassCard>
                            </TouchableOpacity>
                          ))}
                        </View>
                      </View>
                    ))}

                    <View className="h-8" />
                  </ScrollView>
                </View>
              </SafeAreaView>
            </BlurView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
