import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ConfettiCannon from 'react-native-confetti-cannon';
import GlassmorphismBackground from '../components/GlassCard';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { useAppStore } from '../store/useAppStore';
import { getArchetype, getArchetypeColor } from '../data/archetypes';

export default function ResultsScreen() {
  const router = useRouter();
  const { assessmentResult } = useAppStore();

  if (!assessmentResult) {
    router.replace('/');
    return null;
  }

  const primaryArchetype = getArchetype(assessmentResult.primaryArchetype);
  const secondaryArchetype = getArchetype(assessmentResult.secondaryArchetype);
  const accentColor = getArchetypeColor(assessmentResult.primaryArchetype);

  // Sort all scores for display
  const sortedScores = Object.entries(assessmentResult.scores)
    .sort(([, a], [, b]) => b - a)
    .map(([archetype, score]) => ({ archetype, score: Math.round(score) }));

  return (
    <View className="flex-1 bg-background">
      <ConfettiCannon count={200} origin={{ x: -10, y: 0 }} fadeOut autoStart />
      
      <ScrollView className="flex-1">
        <SafeAreaView>
          {/* Hero Section */}
          <View className="items-center py-xxl px-m" style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
            <Image
              source={require(`../assets/images/${primaryArchetype.symbol}`)}
              style={{ width: 100, height: 100, tintColor: accentColor }}
              resizeMode="contain"
            />
            <Text className="text-white text-h1 mt-l text-center" style={{ fontFamily: 'System', fontWeight: '300' }}>
              {primaryArchetype.name}
            </Text>
            <Text className="text-white/80 text-body text-center mt-xs">
              {primaryArchetype.title}
            </Text>
            <View
              className="px-l py-s rounded-full mt-m"
              style={{ backgroundColor: `${accentColor}40` }}
            >
              <Text className="text-white font-semibold">
                {assessmentResult.confidence}% Confidence
              </Text>
            </View>
          </View>

          <View className="px-m">
            {/* Description */}
            <GlassCard className="mt-l">
              <Text className="text-white text-body leading-relaxed">
                {primaryArchetype.description}
              </Text>
            </GlassCard>

            {/* Core Traits */}
            <Text className="text-white text-h2 mt-xl mb-m">Core Traits</Text>
            
            <GlassCard className="mb-s">
              <View className="flex-row items-start gap-m">
                <Ionicons name="heart" size={20} color={accentColor} />
                <View className="flex-1">
                  <Text className="text-white/70 text-caption">CORE DESIRE</Text>
                  <Text className="text-white text-body mt-xs">{primaryArchetype.coreDesire}</Text>
                </View>
              </View>
            </GlassCard>

            <GlassCard className="mb-s">
              <View className="flex-row items-start gap-m">
                <Ionicons name="flag" size={20} color={accentColor} />
                <View className="flex-1">
                  <Text className="text-white/70 text-caption">GOAL</Text>
                  <Text className="text-white text-body mt-xs">{primaryArchetype.goal}</Text>
                </View>
              </View>
            </GlassCard>

            <GlassCard className="mb-s">
              <View className="flex-row items-start gap-m">
                <Ionicons name="star" size={20} color={accentColor} />
                <View className="flex-1">
                  <Text className="text-white/70 text-caption">TALENT</Text>
                  <Text className="text-white text-body mt-xs">{primaryArchetype.talent}</Text>
                </View>
              </View>
            </GlassCard>

            <GlassCard className="mb-s">
              <View className="flex-row items-start gap-m">
                <Ionicons name="bulb" size={20} color={accentColor} />
                <View className="flex-1">
                  <Text className="text-white/70 text-caption">STRATEGY</Text>
                  <Text className="text-white text-body mt-xs">{primaryArchetype.strategy}</Text>
                </View>
              </View>
            </GlassCard>

            {/* Motto */}
            <GlassCard className="mt-l mb-l" style={{ borderLeftWidth: 4, borderLeftColor: accentColor }}>
              <Text className="text-white/70 text-caption mb-xs">YOUR MOTTO</Text>
              <Text className="text-white text-body-large italic">
                "{primaryArchetype.motto}"
              </Text>
            </GlassCard>

            {/* Secondary Archetype */}
            <Text className="text-white text-h2 mt-xl mb-m">Your Secondary Influence</Text>
            <GlassCard>
              <View className="flex-row items-center gap-m">
                <Image
                  source={require(`../assets/images/${secondaryArchetype.symbol}`)}
                  style={{ width: 50, height: 50 }}
                  resizeMode="contain"
                />
                <View className="flex-1">
                  <Text className="text-white text-h4">{secondaryArchetype.name}</Text>
                  <Text className="text-white/80 text-body-small">{assessmentResult.secondaryScore}% strength</Text>
                </View>
              </View>
              <Text className="text-white/70 text-body-small mt-m">
                {secondaryArchetype.description.substring(0, 150)}...
              </Text>
            </GlassCard>

            {/* All Scores */}
            <Text className="text-white text-h2 mt-xl mb-m">All Archetype Scores</Text>
            {sortedScores.map(({ archetype, score }) => (
              <View key={archetype} className="mb-s">
                <View className="flex-row justify-between mb-xs">
                  <Text className="text-white text-body-small capitalize">{archetype}</Text>
                  <Text className="text-white/70 text-body-small">{score}%</Text>
                </View>
                <View className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <View
                    className="h-full rounded-full"
                    style={{
                      width: `${score}%`,
                      backgroundColor: archetype === assessmentResult.primaryArchetype
                        ? accentColor
                        : 'rgba(255,255,255,0.3)'
                    }}
                  />
                </View>
              </View>
            ))}

            {/* Celebrity Matches (if available) */}
            {assessmentResult.celebrityMatches && assessmentResult.celebrityMatches.length > 0 && (
              <>
                <Text className="text-white text-h2 mt-xl mb-m">You Share This Archetype With</Text>
                {assessmentResult.celebrityMatches.map((match, index) => (
                  <GlassCard key={index} className="mb-s">
                    <Text className="text-white font-semibold text-body">{match.name}</Text>
                    <Text className="text-white/60 text-caption uppercase mt-xs">{match.category}</Text>
                    <Text className="text-white/90 text-body-small mt-s">
                      {match.matchReason}
                    </Text>
                  </GlassCard>
                ))}
              </>
            )}

            {/* Brand Voice */}
            <Text className="text-white text-h2 mt-xl mb-m">Your Brand Voice</Text>
            <GlassCard className="mb-l">
              <Text className="text-white/70 text-caption mb-s">TONE</Text>
              <View className="flex-row flex-wrap gap-xs mb-m">
                {primaryArchetype.brandVoice.tone.map((tone) => (
                  <View key={tone} className="px-s py-xs rounded-full" style={{ backgroundColor: `${accentColor}40` }}>
                    <Text className="text-white text-body-small">{tone}</Text>
                  </View>
                ))}
              </View>

              <Text className="text-white/70 text-caption mb-s">KEY MESSAGING</Text>
              {primaryArchetype.brandVoice.messaging.map((message) => (
                <Text key={message} className="text-white text-body-small mb-xs">• {message}</Text>
              ))}
            </GlassCard>

            {/* CTAs */}
            <View className="py-xl gap-m">
              <Button onPress={() => router.push('/(tabs)')}>
                Go to Dashboard
              </Button>
              <Button variant="secondary" onPress={() => router.push('/(tabs)/library')}>
                Explore All Archetypes
              </Button>
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}
