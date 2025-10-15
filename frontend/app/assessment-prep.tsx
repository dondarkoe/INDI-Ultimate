import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';

export default function AssessmentPrepScreen() {
  const router = useRouter();

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-m" showsVerticalScrollIndicator={false}>
          <View className="py-l">
            <Text className="text-white text-h1 mb-s">Before You Begin</Text>
            <Text className="text-white/80 text-body">
              A few quick guidelines to help you get the most accurate results
            </Text>
          </View>

          <GlassCard className="mb-m">
            <View className="flex-row items-start gap-m">
              <Ionicons name="heart" size={32} color="#10B981" />
              <View className="flex-1">
                <Text className="text-white text-h4 mb-xs">Answer Honestly</Text>
                <Text className="text-white/70 text-body">
                  There are no right or wrong answers. Choose responses that truly reflect who you are, not who you think you should be.
                </Text>
              </View>
            </View>
          </GlassCard>

          <GlassCard className="mb-m">
            <View className="flex-row items-start gap-m">
              <Ionicons name="time" size={32} color="#3B82F6" />
              <View className="flex-1">
                <Text className="text-white text-h4 mb-xs">Take Your Time</Text>
                <Text className="text-white/70 text-body">
                  The assessment takes about 10-12 minutes. Find a quiet moment where you can focus without distractions.
                </Text>
              </View>
            </View>
          </GlassCard>

          <GlassCard className="mb-m">
            <View className="flex-row items-start gap-m">
              <Ionicons name="flash" size={32} color="#F59E0B" />
              <View className="flex-1">
                <Text className="text-white text-h4 mb-xs">Go with Your Gut</Text>
                <Text className="text-white/70 text-body">
                  Don't overthink it. Your first instinct is usually the most authentic response.
                </Text>
              </View>
            </View>
          </GlassCard>

          <GlassCard className="mb-m">
            <View className="flex-row items-start gap-m">
              <Ionicons name="save" size={32} color="#8B5CF6" />
              <View className="flex-1">
                <Text className="text-white text-h4 mb-xs">Auto-Saved Progress</Text>
                <Text className="text-white/70 text-body">
                  Your answers are automatically saved. You can take a break and return anytime.
                </Text>
              </View>
            </View>
          </GlassCard>

          {/* Question Format Info */}
          <GlassCard className="mb-l">
            <Text className="text-white text-h3 mb-m">Question Format</Text>
            <Text className="text-white/90 text-body mb-m">
              You'll rate 72 statements on a 7-point scale from <Text className="font-bold">Strongly Disagree</Text> to <Text className="font-bold">Strongly Agree</Text>.
            </Text>
            <View className="bg-white/5 rounded-medium p-m">
              <Text className="text-white/70 text-body-small">Example:</Text>
              <Text className="text-white text-body mt-s">
                "I trust that creative inspiration will come naturally when the time is right."
              </Text>
              <View className="flex-row justify-between mt-m">
                <Text className="text-error text-caption">Strongly{'\n'}Disagree</Text>
                <Text className="text-white/50 text-caption">Neutral</Text>
                <Text className="text-success text-caption">Strongly{'\n'}Agree</Text>
              </View>
            </View>
          </GlassCard>

          <View className="py-xl">
            <Button onPress={() => router.push('/assessment')}>
              I'm Ready - Start Assessment
            </Button>
            <Button 
              variant="ghost" 
              onPress={() => router.back()}
              className="mt-s"
            >
              Go Back
            </Button>
          </View>
        </ScrollView>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
