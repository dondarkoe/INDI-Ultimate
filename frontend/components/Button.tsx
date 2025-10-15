import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ButtonProps {
  onPress: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export default function Button({
  onPress,
  children,
  variant = 'primary',
  disabled = false,
  loading = false,
  className = ''
}: ButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          colors: ['#8B5CF6', '#7C3AED'],
          textClass: 'text-white'
        };
      case 'secondary':
        return {
          colors: ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)'],
          textClass: 'text-white'
        };
      case 'ghost':
        return {
          colors: ['transparent', 'transparent'],
          textClass: 'text-primary'
        };
    }
  };

  const { colors, textClass } = getVariantStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={`rounded-full overflow-hidden ${className}`}
      style={{ opacity: disabled || loading ? 0.5 : 1 }}
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="px-xl py-m items-center justify-center"
        style={variant !== 'ghost' ? { borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' } : {}}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className={`text-body font-semibold ${textClass}`}>
            {children}
          </Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}
