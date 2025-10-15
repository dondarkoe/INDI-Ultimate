import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../store/useAppStore';
import Button from '../components/Button';

export default function HeroScreen() {
  const router = useRouter();
  const { user, assessmentResult, setHasSeenHero } = useAppStore();

  useEffect(() => {
    // Check if user should skip to dashboard
    if (user?.isOnboarded && assessmentResult) {
      router.replace('/(tabs)');
    }
  }, []);

  const handleGetStarted = () => {
    setHasSeenHero(true);
    router.push('/onboarding');
  };

  return (
    <View className="flex-1 bg-white items-center justify-center px-m">
      <SafeAreaView className="flex-1 items-center justify-center">
        <Image 
          source={require('../assets/images/INDI logo.png')} 
          style={{ width: 120, height: 120 }}
          resizeMode="contain"
        />
        <Text className="text-h1 text-black text-center mt-l" style={{ fontFamily: 'System', fontWeight: '300', letterSpacing: 8 }}>
          INDI
        </Text>
        <Text className="text-body-small text-gray-600 text-center mt-xs" style={{ fontFamily: 'Courier', letterSpacing: 2 }}>
          Discover Your Brand Archetype
        </Text>
        
        <View className="mt-xxl w-full px-xl">
          <Button onPress={handleGetStarted}>
            Get Started
          </Button>
        </View>

        <Text className="text-caption text-gray-400 text-center mt-xl">
          A premium assessment experience
        </Text>
      </SafeAreaView>
    </View>
  );
}
