import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import { useAppStore } from '../store/useAppStore';
import { calculateArchetypeScores } from '../utils/assessmentScoring';
import Constants from 'expo-constants';

const LOADING_MESSAGES = [
  'Analyzing your responses...',
  'Calculating archetype scores...',
  'Finding your perfect matches...',
  'Preparing your results...'
];

export default function ProcessingScreen() {
  const router = useRouter();
  const { assessmentProgress, setAssessmentResult, user } = useAppStore();
  const [messageIndex, setMessageIndex] = useState(0);
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }]
    };
  });

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, {
        duration: 2000,
        easing: Easing.linear
      }),
      -1
    );
  }, []);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1500);

    return () => clearInterval(messageInterval);
  }, []);

  useEffect(() => {
    if (!assessmentProgress || !assessmentProgress.answers) {
      router.replace('/assessment');
      return;
    }

    const processAssessment = async () => {
      try {
        // Calculate scores
        const result = calculateArchetypeScores(assessmentProgress.answers);
        
        // Call backend for AI celebrity matching
        try {
          const backendUrl = Constants.expoConfig?.extra?.EXPO_PUBLIC_BACKEND_URL || process.env.EXPO_PUBLIC_BACKEND_URL || '';
          const response = await fetch(`${backendUrl}/api/generate-matches`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              primary_archetype: result.primaryArchetype,
              secondary_archetype: result.secondaryArchetype,
              user_profile: {
                creativeType: user?.creativeType || 'creator',
                genres: user?.genres || [],
                goals: user?.goals || []
              }
            })
          });

          if (response.ok) {
            const matches = await response.json();
            result.celebrityMatches = matches;
          }
        } catch (error) {
          console.log('AI matching unavailable, using default results');
          // Continue without celebrity matches if API fails
        }

        // Save result
        setAssessmentResult(result);

        // Wait a bit for dramatic effect, then navigate
        setTimeout(() => {
          router.replace('/results');
        }, 2000);
      } catch (error) {
        console.error('Error processing assessment:', error);
        // Still navigate to results with calculated scores
        setTimeout(() => {
          router.replace('/results');
        }, 2000);
      }
    };

    processAssessment();
  }, []);

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1 items-center justify-center px-m">
        <Animated.View 
          style={[animatedStyle, { width: 100, height: 100, marginBottom: 48 }]}
          className="border-4 border-primary rounded-full border-t-transparent"
        />
        
        <Text className="text-white text-h2 text-center mb-m">
          {LOADING_MESSAGES[messageIndex]}
        </Text>
        
        <Text className="text-white/60 text-body text-center">
          This won't take long
        </Text>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
