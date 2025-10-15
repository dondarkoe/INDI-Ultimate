import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { useAppStore } from '../store/useAppStore';

export default function PreAssessmentDashboardScreen() {
  const router = useRouter();
  const { assessmentProgress } = useAppStore();
  
  const progress = assessmentProgress 
    ? (Object.keys(assessmentProgress.answers).length / 72) * 100 
    : 0;

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-m" showsVerticalScrollIndicator={false}>
          <View className="py-l">
            <Text className="text-white text-h2 mb-s">Your Archetype Journey</Text>
            <Text className="text-white/80 text-body">
              Discover the brand archetype that defines your creative identity
            </Text>
          </View>

          {/* Progress Card if started */}
          {assessmentProgress && progress > 0 && (
            <GlassCard className="mb-l">
              <View className="flex-row items-center justify-between mb-m">
                <Text className="text-white text-h4">Continue Assessment</Text>
                <Text className="text-primary text-body-small font-semibold">
                  {Math.round(progress)}% Complete
                </Text>
              </View>
              <View className="h-2 bg-white/10 rounded-full overflow-hidden">
                <View 
                  className="h-full bg-primary rounded-full" 
                  style={{ width: `${progress}%` }}
                />
              </View>
              <Text className="text-white/70 text-body-small mt-s">
                {Object.keys(assessmentProgress.answers).length} of 72 questions answered
              </Text>
            </GlassCard>
          )}

          {/* Why Your Archetype Matters */}
          <GlassCard className="mb-l">
            <Text className="text-white text-h3 mb-m">Why Your Archetype Matters</Text>
            
            <View className="gap-m">
              <View className="flex-row gap-s">
                <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                <View className="flex-1">
                  <Text className="text-white text-body font-semibold">Authentic Brand Voice</Text>
                  <Text className="text-white/70 text-body-small">
                    Discover your natural communication style and messaging
                  </Text>
                </View>
              </View>

              <View className="flex-row gap-s">
                <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                <View className="flex-1">
                  <Text className="text-white text-body font-semibold">Content Strategy</Text>
                  <Text className="text-white/70 text-body-small">
                    Learn what themes and content resonate with your audience
                  </Text>
                </View>
              </View>

              <View className="flex-row gap-s">
                <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                <View className="flex-1">
                  <Text className="text-white text-body font-semibold">Collaboration Insights</Text>
                  <Text className="text-white/70 text-body-small">
                    Find creators and brands that complement your style
                  </Text>
                </View>
              </View>

              <View className="flex-row gap-s">
                <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                <View className="flex-1">
                  <Text className="text-white text-body font-semibold">Monetization Strategies</Text>
                  <Text className="text-white/70 text-body-small">
                    Get tailored strategies for your unique archetype
                  </Text>
                </View>
              </View>
            </View>
          </GlassCard>

          {/* Research-Validated Framework */}
          <GlassCard className="mb-l">
            <Text className="text-white text-h3 mb-m">Research-Validated Framework</Text>
            <Text className="text-white/90 text-body mb-m">
              Based on Carl Jung's 12 archetypes, our assessment has been validated with over 1,000 creators to provide accurate, actionable insights.
            </Text>
            
            <View className="flex-row gap-m">
              <View className="flex-1">
                <Text className="text-primary text-h2 font-bold">72</Text>
                <Text className="text-white/70 text-caption">Questions</Text>
              </View>
              <View className="flex-1">
                <Text className="text-primary text-h2 font-bold">12</Text>
                <Text className="text-white/70 text-caption">Archetypes</Text>
              </View>
              <View className="flex-1">
                <Text className="text-primary text-h2 font-bold">85%+</Text>
                <Text className="text-white/70 text-caption">Accuracy</Text>
              </View>
            </View>
          </GlassCard>

          {/* CTA */}
          <View className="py-xl">
            <Button
              onPress={() => router.push('/assessment-prep')}
            >
              {assessmentProgress ? 'Continue Assessment' : 'Start Assessment'}
            </Button>
          </View>
        </ScrollView>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
