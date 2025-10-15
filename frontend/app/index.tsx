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
    <View style={{ flex: 1, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 }}>
      <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Image 
          source={require('../assets/images/INDI logo.png')} 
          style={{ width: 120, height: 120 }}
          resizeMode="contain"
        />
        <Text style={{ fontSize: 40, color: '#000000', textAlign: 'center', marginTop: 24, fontFamily: 'System', fontWeight: '300', letterSpacing: 8 }}>
          INDI
        </Text>
        <Text style={{ fontSize: 14, color: '#6B7280', textAlign: 'center', marginTop: 8, fontFamily: 'Courier', letterSpacing: 2 }}>
          Discover Your Brand Archetype
        </Text>
        
        <View style={{ marginTop: 48, width: '100%', paddingHorizontal: 32 }}>
          <Button onPress={handleGetStarted}>
            Get Started
          </Button>
        </View>

        <Text style={{ fontSize: 12, color: '#9CA3AF', textAlign: 'center', marginTop: 48 }}>
          A premium assessment experience
        </Text>
      </SafeAreaView>
    </View>
  );
}
