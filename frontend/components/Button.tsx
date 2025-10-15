import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';
import { BlurView } from 'expo-blur';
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
  if (variant === 'ghost') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        className={`py-m items-center justify-center ${className}`}
        style={{ opacity: disabled || loading ? 0.5 : 1 }}
      >
        {loading ? (
          <ActivityIndicator color="#8B5CF6" />
        ) : (
          <Text className="text-body font-semibold text-primary">
            {children}
          </Text>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={`rounded-full overflow-hidden ${className}`}
      style={{ opacity: disabled || loading ? 0.5 : 1 }}
    >
      <BlurView intensity={20} tint="dark" className="rounded-full">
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
          className="px-xl py-m items-center justify-center rounded-full"
          style={{
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.18)',
            backgroundColor: 'rgba(255, 255, 255, 0.05)'
          }}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-body font-semibold text-white">
              {children}
            </Text>
          )}
        </View>
      </BlurView>
    </TouchableOpacity>
  );
}
