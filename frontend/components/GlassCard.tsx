import React from 'react';
import { View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';

interface GlassCardProps {
  children: React.ReactNode;
  intensity?: 'light' | 'medium' | 'heavy';
  className?: string;
  style?: ViewStyle;
  pill?: boolean;
}

export default function GlassCard({ 
  children, 
  intensity = 'medium', 
  className = '', 
  style,
  pill = false 
}: GlassCardProps) {
  const intensityMap = {
    light: 15,
    medium: 20,
    heavy: 30,
  };

  const borderRadiusClass = pill ? 'rounded-full' : 'rounded-large';

  return (
    <View className={`overflow-hidden ${borderRadiusClass} ${className}`} style={style}>
      <BlurView 
        intensity={intensityMap[intensity]} 
        tint="dark" 
        className={borderRadiusClass}
        style={{ overflow: 'hidden' }}
      >
        <LinearGradient
          colors={[
            'rgba(255,255,255,0.15)', 
            'rgba(255,255,255,0.05)', 
            'rgba(255,255,255,0.15)'
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />
        <View 
          className={`${borderRadiusClass} p-m`} 
          style={{ 
            borderWidth: 1, 
            borderColor: 'rgba(255,255,255,0.18)',
            backgroundColor: 'rgba(255, 255, 255, 0.05)'
          }}
        >
          {children}
        </View>
      </BlurView>
    </View>
  );
}
