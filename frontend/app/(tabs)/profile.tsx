import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import GlassmorphismBackground from '../../components/GlassCard';
import GlassCard from '../../components/GlassCard';
import ArchetypeIcon from '../../components/ArchetypeIcon';
import { useAppStore } from '../../store/useAppStore';
import { getArchetype, getArchetypeColor } from '../../data/archetypes';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, assessmentResult } = useAppStore();

  if (!assessmentResult) {
    return (
      <View className="flex-1 bg-background items-center justify-center px-m">
        <Text className="text-white text-h2 text-center">
          Complete your assessment first
        </Text>
      </View>
    );
  }

  const primaryArchetype = getArchetype(assessmentResult.primaryArchetype);
  const secondaryArchetype = getArchetype(assessmentResult.secondaryArchetype);
  const accentColor = getArchetypeColor(assessmentResult.primaryArchetype);

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1">
        <SafeAreaView>
          <View className="px-m">
            {/* Profile Header */}
            <GlassCard className="items-center py-xl mt-l">
              <View
                className="w-24 h-24 rounded-full items-center justify-center mb-m"
                style={{ backgroundColor: `${accentColor}40` }}
              >
                <Text className="text-white text-h1" style={{ fontFamily: 'System', fontWeight: '300' }}>
                  {user?.firstName?.charAt(0) || 'U'}
                </Text>
              </View>
              <Text className="text-white text-h2">{user?.firstName || 'User'}</Text>
              {user?.artistName && (
                <Text className="text-white/80 text-body">@{user.artistName}</Text>
              )}
              <View className="flex-row gap-xs mt-m">
                <View className="px-m py-xs rounded-full" style={{ backgroundColor: `${accentColor}40` }}>
                  <Text className="text-white text-body-small capitalize">{user?.creativeType.replace('_', ' ')}</Text>
                </View>
              </View>
            </GlassCard>

            {/* Your Archetype */}
            <View className="mt-l">
              <Text className="text-white text-h3 mb-s">Your Archetype</Text>
              <GlassCard style={{ borderLeftWidth: 4, borderLeftColor: accentColor }}>
                <View className="flex-row items-center gap-m">
                  <ArchetypeIcon archetype={assessmentResult.primaryArchetype} size={60} color={accentColor} />
                  <View className="flex-1">
                    <Text className="text-white text-h4">{primaryArchetype.name}</Text>
                    <Text className="text-white/80 text-body-small">
                      with {secondaryArchetype.name} traits
                    </Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => router.push('/results')} className="mt-m">
                  <Text className="text-primary text-body-small font-semibold">View Full Results →</Text>
                </TouchableOpacity>
              </GlassCard>
            </View>

            {/* Assessment Info */}
            <View className="mt-l">
              <Text className="text-white text-h3 mb-s">Assessment</Text>
              <GlassCard>
                <View className="flex-row justify-between items-center">
                  <Text className="text-white text-body">Completed</Text>
                  <Text className="text-white/80 text-body-small">
                    {format(assessmentResult.completedAt, 'MMM d, yyyy')}
                  </Text>
                </View>
                <View className="flex-row justify-between items-center mt-s">
                  <Text className="text-white text-body">Confidence</Text>
                  <Text className="text-success text-body-small font-semibold">
                    {assessmentResult.confidence}%
                  </Text>
                </View>
              </GlassCard>
            </View>

            {/* Quick Actions */}
            <View className="mt-l gap-xs mb-xxl">
              <TouchableOpacity>
                <GlassCard>
                  <View className="flex-row items-center gap-m">
                    <Ionicons name="refresh" size={24} color="#8B5CF6" />
                    <Text className="text-white text-body flex-1">Retake Assessment</Text>
                    <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.5)" />
                  </View>
                </GlassCard>
              </TouchableOpacity>

              <TouchableOpacity>
                <GlassCard>
                  <View className="flex-row items-center gap-m">
                    <Ionicons name="share-social" size={24} color="#8B5CF6" />
                    <Text className="text-white text-body flex-1">Share Results</Text>
                    <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.5)" />
                  </View>
                </GlassCard>
              </TouchableOpacity>

              <TouchableOpacity>
                <GlassCard>
                  <View className="flex-row items-center gap-m">
                    <Ionicons name="settings" size={24} color="#8B5CF6" />
                    <Text className="text-white text-body flex-1">Settings</Text>
                    <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.5)" />
                  </View>
                </GlassCard>
              </TouchableOpacity>
            </View>

            {/* App Info */}
            <Text className="text-white/60 text-caption text-center mb-xl">
              INDI v1.0.0
            </Text>
          </View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}
