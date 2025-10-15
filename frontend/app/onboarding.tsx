import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { useAppStore } from '../store/useAppStore';

const CREATIVE_TYPES = [
  'musician', 'photographer', 'videographer', 'content_creator', 'designer', 'other'
];

const GENRE_OPTIONS = [
  'Hip-Hop', 'R&B', 'Pop', 'Rock', 'Electronic', 'Jazz',
  'Classical', 'Country', 'Indie', 'Alternative', 'Soul', 'Other'
];

const GOAL_OPTIONS = [
  'Build my brand', 'Grow audience', 'Monetize content', 
  'Creative expression', 'Network with others', 'Learn my style'
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { setUser } = useAppStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    artistName: '',
    creativeType: '' as any,
    genres: [] as string[],
    goals: [] as string[]
  });

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Save user data
      setUser({
        ...formData,
        isOnboarded: true
      });
      router.push('/pre-assessment-dashboard');
    }
  };

  const isStepValid = () => {
    if (step === 1) return formData.firstName.trim().length > 0;
    if (step === 2) return formData.creativeType !== '';
    if (step === 3) return formData.genres.length > 0 && formData.goals.length > 0;
    return false;
  };

  const toggleSelection = (field: 'genres' | 'goals', value: string) => {
    const current = formData[field];
    if (current.includes(value)) {
      setFormData({ ...formData, [field]: current.filter(v => v !== value) });
    } else {
      setFormData({ ...formData, [field]: [...current, value] });
    }
  };

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView 
          className="flex-1" 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView className="flex-1 px-m" showsVerticalScrollIndicator={false}>
            {/* Progress */}
            <View className="py-l">
              <View className="flex-row gap-xs">
                {[1, 2, 3].map((i) => (
                  <View
                    key={i}
                    className="flex-1 h-1 rounded-full"
                    style={{ backgroundColor: i <= step ? '#8B5CF6' : 'rgba(255,255,255,0.2)' }}
                  />
                ))}
              </View>
              <Text className="text-white/70 text-caption mt-s">
                Step {step} of 3
              </Text>
            </View>

            {/* Step 1: Name */}
            {step === 1 && (
              <View className="mt-l">
                <Text className="text-white text-h2 mb-s">Welcome!</Text>
                <Text className="text-white/80 text-body mb-xxl">
                  Let's start by getting to know you
                </Text>

                <GlassCard className="mb-m">
                  <Text className="text-white/70 text-caption mb-xs">FIRST NAME *</Text>
                  <TextInput
                    className="text-white text-body-large py-s"
                    placeholder="Your first name"
                    placeholderTextColor="rgba(255,255,255,0.3)"
                    value={formData.firstName}
                    onChangeText={(text) => setFormData({ ...formData, firstName: text })}
                    autoFocus
                  />
                </GlassCard>

                <GlassCard>
                  <Text className="text-white/70 text-caption mb-xs">ARTIST NAME (Optional)</Text>
                  <TextInput
                    className="text-white text-body-large py-s"
                    placeholder="Your stage/brand name"
                    placeholderTextColor="rgba(255,255,255,0.3)"
                    value={formData.artistName}
                    onChangeText={(text) => setFormData({ ...formData, artistName: text })}
                  />
                </GlassCard>
              </View>
            )}

            {/* Step 2: Creative Type */}
            {step === 2 && (
              <View className="mt-l">
                <Text className="text-white text-h2 mb-s">What do you create?</Text>
                <Text className="text-white/80 text-body mb-xl">
                  Select your primary creative medium
                </Text>

                <View className="gap-s">
                  {CREATIVE_TYPES.map((type) => (
                    <TouchableOpacity
                      key={type}
                      onPress={() => setFormData({ ...formData, creativeType: type })}
                    >
                      <GlassCard
                        intensity={formData.creativeType === type ? 'heavy' : 'medium'}
                        style={{
                          borderWidth: 2,
                          borderColor: formData.creativeType === type ? '#8B5CF6' : 'transparent'
                        }}
                      >
                        <Text className="text-white text-body capitalize">
                          {type.replace('_', ' ')}
                        </Text>
                      </GlassCard>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Step 3: Genres & Goals */}
            {step === 3 && (
              <View className="mt-l">
                <Text className="text-white text-h2 mb-s">Your vibe</Text>
                <Text className="text-white/80 text-body mb-xl">
                  Select genres and goals that resonate with you
                </Text>

                <Text className="text-white text-h4 mb-s">GENRES</Text>
                <View className="flex-row flex-wrap gap-s mb-xl">
                  {GENRE_OPTIONS.map((genre) => (
                    <TouchableOpacity
                      key={genre}
                      onPress={() => toggleSelection('genres', genre)}
                    >
                      <View
                        className="px-m py-s rounded-full"
                        style={{
                          backgroundColor: formData.genres.includes(genre)
                            ? '#8B5CF6'
                            : 'rgba(255,255,255,0.1)',
                          borderWidth: 1,
                          borderColor: formData.genres.includes(genre)
                            ? '#8B5CF6'
                            : 'rgba(255,255,255,0.2)'
                        }}
                      >
                        <Text className="text-white text-body-small">{genre}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>

                <Text className="text-white text-h4 mb-s">GOALS</Text>
                <View className="flex-row flex-wrap gap-s">
                  {GOAL_OPTIONS.map((goal) => (
                    <TouchableOpacity
                      key={goal}
                      onPress={() => toggleSelection('goals', goal)}
                    >
                      <View
                        className="px-m py-s rounded-full"
                        style={{
                          backgroundColor: formData.goals.includes(goal)
                            ? '#8B5CF6'
                            : 'rgba(255,255,255,0.1)',
                          borderWidth: 1,
                          borderColor: formData.goals.includes(goal)
                            ? '#8B5CF6'
                            : 'rgba(255,255,255,0.2)'
                        }}
                      >
                        <Text className="text-white text-body-small">{goal}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <View className="h-32" />
          </ScrollView>

          {/* Bottom CTA */}
          <View className="px-m pb-l">
            <Button
              onPress={handleNext}
              disabled={!isStepValid()}
            >
              {step === 3 ? 'Continue' : 'Next'}
            </Button>
            {step > 1 && (
              <Button
                variant="ghost"
                onPress={() => setStep(step - 1)}
                className="mt-s"
              >
                Back
              </Button>
            )}
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
