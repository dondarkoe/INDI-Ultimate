import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import Svg, { Circle } from 'react-native-svg';
import GlassmorphismBackground from '../../components/GlassmorphismBackground';
import GlassCard from '../../components/GlassCard';
import ArchetypeIcon from '../../components/ArchetypeIcon';
import { useAppStore } from '../../store/useAppStore';
import { getArchetype, getArchetypeColor } from '../../data/archetypes';
import { getDailyInsight } from '../../utils/assessmentScoring';

export default function DashboardScreen() {
  const { user, assessmentResult } = useAppStore();

  if (!assessmentResult) {
    return (
      <GlassmorphismBackground>
        <SafeAreaView className="flex-1 items-center justify-center px-m">
          <Text className="text-white text-h2 text-center">
            Complete your assessment to see your dashboard
          </Text>
        </SafeAreaView>
      </GlassmorphismBackground>
    );
  }

  const primaryArchetype = getArchetype(assessmentResult.primaryArchetype);
  const secondaryArchetype = getArchetype(assessmentResult.secondaryArchetype);
  const accentColor = getArchetypeColor(assessmentResult.primaryArchetype);

  // Calculate optimization score (simplified for MVP)
  const optimizationScore = Math.round((assessmentResult.confidence + assessmentResult.primaryScore) / 2);

  const currentDate = format(new Date(), 'MMMM d, yyyy');

  // SVG Circular Gauge
  const GAUGE_SIZE = 200;
  const STROKE_WIDTH = 8;
  const radius = (GAUGE_SIZE - STROKE_WIDTH) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = optimizationScore / 100;
  const strokeDashoffset = circumference * (1 - progress * 0.75); // 75% of circle

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-m pb-32" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View className="py-l">
            <Text className="text-white text-h2">Hello, {user?.firstName || 'Creator'}</Text>
            <Text className="text-white/80 text-body-small">Welcome back to your archetype journey</Text>
          </View>

          {/* Weekly Calendar */}
          <GlassCard className="mb-l">
            <View className="flex-row justify-around py-s">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                <View key={i} className="items-center">
                  <Text className="text-white text-body-small font-semibold">{day}</Text>
                  <View 
                    className={`w-2 h-2 rounded-full mt-xs ${i === new Date().getDay() - 1 ? 'bg-success' : 'bg-white/20'}`} 
                  />
                </View>
              ))}
            </View>
          </GlassCard>

          {/* Circular Gauge - Optimization Score */}
          <GlassCard className="items-center py-xl">
            <View style={{ position: 'relative', width: GAUGE_SIZE, height: GAUGE_SIZE }}>
              <Svg width={GAUGE_SIZE} height={GAUGE_SIZE}>
                {/* Background arc */}
                <Circle
                  cx={GAUGE_SIZE / 2}
                  cy={GAUGE_SIZE / 2}
                  r={radius}
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth={STROKE_WIDTH}
                  fill="none"
                />
                {/* Progress arc */}
                <Circle
                  cx={GAUGE_SIZE / 2}
                  cy={GAUGE_SIZE / 2}
                  r={radius}
                  stroke={accentColor}
                  strokeWidth={STROKE_WIDTH}
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${GAUGE_SIZE / 2} ${GAUGE_SIZE / 2})`}
                />
              </Svg>

              {/* Center Content */}
              <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
                <ArchetypeIcon archetype={assessmentResult.primaryArchetype} size={80} color={accentColor} />
              </View>
            </View>

            <Text className="text-white text-5xl font-light mt-m">{optimizationScore}</Text>
            <View className="flex-row items-center gap-xs mt-xs">
              <View className={`w-2 h-2 rounded-full ${optimizationScore >= 70 ? 'bg-success' : 'bg-warning'}`} />
              <Text className="text-white/80 text-caption">{optimizationScore >= 70 ? 'Optimized' : 'In Progress'}</Text>
            </View>

            <Text className="text-white text-body-small tracking-widest text-center mt-m">
              ARCHETYPE OPTIMIZATION SCORE
            </Text>
            <Text className="text-white/60 text-caption">Today</Text>

            {/* Primary & Secondary Percentages */}
            <View className="flex-row w-full mt-l pt-m border-t border-white/15">
              <View className="flex-1 items-center">
                <Text className="text-white/70 text-body-small">{primaryArchetype.name}</Text>
                <Text className="text-white text-h3 font-semibold">{assessmentResult.primaryScore}%</Text>
              </View>
              <View style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.15)' }} />
              <View className="flex-1 items-center">
                <Text className="text-white/70 text-body-small">{secondaryArchetype.name}</Text>
                <Text className="text-white text-h3 font-semibold">{assessmentResult.secondaryScore}%</Text>
              </View>
            </View>
          </GlassCard>

          {/* Today's Insight */}
          <View className="mt-l">
            <Text className="text-white text-h4 mb-s">Today's Insight</Text>
            <GlassCard intensity="medium" style={{ borderLeftWidth: 4, borderLeftColor: accentColor }}>
              <View className="flex-row justify-between items-center mb-m">
                <ArchetypeIcon archetype={assessmentResult.primaryArchetype} size={32} color={accentColor} />
                <Text className="text-white/70 text-caption">{currentDate}</Text>
              </View>
              <Text className="text-white text-body italic">
                "{getDailyInsight(assessmentResult.primaryArchetype)}"
              </Text>
              <Text className="text-white/80 text-body-small mt-s">
                — For The {primaryArchetype.name}
              </Text>
            </GlassCard>
          </View>

          {/* Your Strengths */}
          <View className="mt-l mb-xxl">
            <Text className="text-white text-h4 mb-s">Your Strengths</Text>
            <View className="gap-s">
              <GlassCard>
                <Text className="text-white text-body">• {primaryArchetype.talent}</Text>
              </GlassCard>
              <GlassCard>
                <Text className="text-white text-body">• {primaryArchetype.strategy}</Text>
              </GlassCard>
              <GlassCard>
                <Text className="text-white text-body">• {secondaryArchetype.talent}</Text>
              </GlassCard>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
