import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Props {
  children: React.ReactNode;
}

export default function GlassmorphismBackground({ children }: Props) {
  return (
    <View className="flex-1 bg-background">
      {/* Base gradient */}
      <LinearGradient
        colors={['#1a1a1a', '#0a0a0a', '#000000']}
        locations={[0, 0.5, 1]}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      
      {/* Diagonal light sweep overlay */}
      <LinearGradient
        colors={[
          'rgba(255, 255, 255, 0.03)',
          'rgba(255, 255, 255, 0.12)',
          'rgba(255, 255, 255, 0.05)',
          'transparent'
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.35, 0.5, 0.7]}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.8 }}
      />
      
      {/* Grain texture */}
      <View className="absolute inset-0 grain-texture" />
      
      {/* Vignette */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.4)']}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      
      {/* Content */}
      <View className="flex-1">{children}</View>
    </View>
  );
}
