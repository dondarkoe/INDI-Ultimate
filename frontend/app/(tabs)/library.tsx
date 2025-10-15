import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import GlassmorphismBackground from '../../components/GlassmorphismBackground';
import ArchetypeIcon from '../../components/ArchetypeIcon';
import { ARCHETYPE_ORDER } from '../../data/archetypes';
import { getArchetype } from '../../data/archetypes';

const { width } = Dimensions.get('window');

const ARCHETYPE_GRADIENTS: Record<string, string[]> = {
  innocent: ['#FFD93D', '#FFF4A3', '#FFFFFF', '#A3D8FF', '#87CEEB'],
  explorer: ['#FF6B35', '#FF8C42', '#FFA500', '#FFD700', '#FF1493'],
  sage: ['#6BCB77', '#4D96A9', '#5B5BD6', '#7B68EE', '#9370DB'],
  hero: ['#C1121F', '#DC143C', '#FF4500', '#FF6347', '#B22222'],
  outlaw: ['#4D4C7D', '#363062', '#1A1A2E', '#000000', '#8B0000'],
  magician: ['#9D4EDD', '#C77DFF', '#E0AAFF', '#240046', '#7209B7'],
  lover: ['#FF006E', '#FF1493', '#FF69B4', '#FF00FF', '#C71585'],
  caregiver: ['#FFA69E', '#FFB6C1', '#DDA0DD', '#F8BBD0', '#E6B8AF'],
  creator: ['#F72585', '#B5179E', '#7209B7', '#560BAD', '#480CA8'],
  jester: ['#FFBE0B', '#FFD60A', '#FFF700', '#F77F00', '#FCBF49'],
  everyman: ['#8AC926', '#52B788', '#40916C', '#2D6A4F', '#1B4332'],
  ruler: ['#4361EE', '#3F37C9', '#4895EF', '#4CC9F0', '#560BAD'],
};

export default function LibraryScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const renderArchetypeCard = ({ item, index }: { item: string; index: number }) => {
    const archetype = getArchetype(item as any);
    const colors = ARCHETYPE_GRADIENTS[item];

    return (
      <View style={{ width: width - 48, marginHorizontal: 24 }}>
        <BlurView intensity={30} tint="dark" className="rounded-xl overflow-hidden">
          <LinearGradient
            colors={colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            locations={[0, 0.25, 0.5, 0.75, 1]}
            className="p-xl"
          >
            <ArchetypeIcon archetype={item as any} size={80} />
            <Text className="text-white text-h1 mt-l" style={{ fontWeight: '300' }}>
              {archetype.name}
            </Text>
            <Text className="text-white/90 text-body mt-xs">
              {archetype.title}
            </Text>
            <Text className="text-white/80 text-body-small mt-m" numberOfLines={3}>
              {archetype.description}
            </Text>
          </LinearGradient>
        </BlurView>
      </View>
    );
  };

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1">
        <View className="px-m py-s">
          <Text className="text-white text-h2">Archetype Library</Text>
          <Text className="text-white/70 text-body-small">
            {currentIndex + 1} of 12
          </Text>
        </View>

        <FlatList
          horizontal
          data={ARCHETYPE_ORDER}
          renderItem={renderArchetypeCard}
          keyExtractor={(item) => item}
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(event) => {
            const index = Math.round(event.nativeEvent.contentOffset.x / (width - 48));
            setCurrentIndex(index);
          }}
          snapToInterval={width}
          decelerationRate="fast"
        />

        {/* Pagination Dots */}
        <View className="flex-row justify-center gap-xs py-m">
          {ARCHETYPE_ORDER.map((_, i) => (
            <View
              key={i}
              className={`w-2 h-2 rounded-full ${i === currentIndex ? 'bg-white' : 'bg-white/30'}`}
            />
          ))}
        </View>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
