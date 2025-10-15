import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import GlassmorphismBackground from '../../components/GlassmorphismBackground';
import GlassCard from '../../components/GlassCard';
import Button from '../../components/Button';
import ArchetypeIcon from '../../components/ArchetypeIcon';
import { ARCHETYPE_ORDER } from '../../data/archetypes';
import { getArchetype } from '../../data/archetypes';
import { ArchetypeType } from '../../types';

export default function CompatibilityScreen() {
  const [selected1, setSelected1] = useState<ArchetypeType | null>(null);
  const [selected2, setSelected2] = useState<ArchetypeType | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleCheck = () => {
    setShowResults(true);
  };

  // Simple compatibility score (mock for MVP)
  const compatibilityScore = 85;

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-m" showsVerticalScrollIndicator={false}>
          <View className="py-l">
            <Text className="text-white text-h2">Compatibility Checker</Text>
            <Text className="text-white/80 text-body-small">
              Discover how different archetypes work together
            </Text>
          </View>

          {/* Empty State */}
          {!selected1 && (
            <GlassCard className="items-center py-xl mb-l">
              <Ionicons name="people-circle-outline" size={80} color="#ffffff" />
              <Text className="text-white text-h3 text-center mt-m">Explore Archetype Synergy</Text>
              <Text className="text-white/90 text-body-small text-center mt-s px-m">
                Select two archetypes to discover compatibility scores and collaboration insights
              </Text>
            </GlassCard>
          )}

          {/* First Archetype Selection */}
          <Text className="text-white font-semibold mb-s">
            {selected1 ? '✓ First Archetype' : 'First Archetype'}
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-l">
            <View className="flex-row gap-s">
              {ARCHETYPE_ORDER.map((archetype) => (
                <TouchableOpacity
                  key={archetype}
                  onPress={() => setSelected1(archetype)}
                  className="items-center"
                >
                  <View
                    className="p-s rounded-large"
                    style={{
                      backgroundColor: selected1 === archetype ? 'rgba(139, 92, 246, 0.3)' : 'rgba(255,255,255,0.05)',
                      borderWidth: 2,
                      borderColor: selected1 === archetype ? '#8B5CF6' : 'transparent'
                    }}
                  >
                    <ArchetypeIcon archetype={archetype} size={40} />
                  </View>
                  <Text className={`text-xs mt-xs ${selected1 === archetype ? 'text-white' : 'text-white/60'}`}>
                    {getArchetype(archetype).name.replace('The ', '')}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* VS Divider */}
          {selected1 && (
            <View className="flex-row items-center my-l gap-m">
              <View className="flex-1 h-px bg-white/30" />
              <Text className="text-white font-mono text-h4 font-bold">VS</Text>
              <View className="flex-1 h-px bg-white/30" />
            </View>
          )}

          {/* Second Archetype Selection */}
          {selected1 && (
            <>
              <Text className="text-white font-semibold mb-s">
                {selected2 ? '✓ Second Archetype' : 'Second Archetype'}
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-l">
                <View className="flex-row gap-s">
                  {ARCHETYPE_ORDER.map((archetype) => (
                    <TouchableOpacity
                      key={archetype}
                      onPress={() => setSelected2(archetype)}
                      className="items-center"
                    >
                      <View
                        className="p-s rounded-large"
                        style={{
                          backgroundColor: selected2 === archetype ? 'rgba(139, 92, 246, 0.3)' : 'rgba(255,255,255,0.05)',
                          borderWidth: 2,
                          borderColor: selected2 === archetype ? '#8B5CF6' : 'transparent'
                        }}
                      >
                        <ArchetypeIcon archetype={archetype} size={40} />
                      </View>
                      <Text className={`text-xs mt-xs ${selected2 === archetype ? 'text-white' : 'text-white/60'}`}>
                        {getArchetype(archetype).name.replace('The ', '')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </>
          )}

          {/* Check Button */}
          {selected1 && selected2 && !showResults && (
            <Button onPress={handleCheck} className="my-l">
              Check Compatibility
            </Button>
          )}

          {/* Results */}
          {showResults && selected1 && selected2 && (
            <View className="gap-l mb-xxl">
              <GlassCard className="items-center py-xl">
                <Text className="text-white/80 text-caption tracking-widest">COMPATIBILITY SCORE</Text>
                <Text className="text-white text-6xl font-light mt-s">{compatibilityScore}%</Text>
              </GlassCard>

              <View>
                <Text className="text-white text-h3 mb-s">Strengths</Text>
                <GlassCard className="mb-s">
                  <View className="flex-row items-start gap-s">
                    <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                    <Text className="text-white text-body-small flex-1">
                      Complementary creative approaches that balance each other
                    </Text>
                  </View>
                </GlassCard>
                <GlassCard>
                  <View className="flex-row items-start gap-s">
                    <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                    <Text className="text-white text-body-small flex-1">
                      Shared values of authenticity and creative expression
                    </Text>
                  </View>
                </GlassCard>
              </View>

              <View>
                <Text className="text-white text-h3 mb-s">Tips</Text>
                <GlassCard>
                  <View className="flex-row items-start gap-s">
                    <Ionicons name="bulb" size={20} color="#3B82F6" />
                    <Text className="text-white text-body-small flex-1">
                      Establish clear communication protocols to leverage each archetype's unique strengths
                    </Text>
                  </View>
                </GlassCard>
              </View>

              <Button variant="ghost" onPress={() => { setShowResults(false); setSelected1(null); setSelected2(null); }}>
                Check Another Pair
              </Button>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
