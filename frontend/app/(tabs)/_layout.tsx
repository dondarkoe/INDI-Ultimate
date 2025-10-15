import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

function CustomTabBar({ state, descriptors, navigation }: any) {
  const icons: Record<string, any> = {
    index: { active: 'home', inactive: 'home-outline' },
    library: { active: 'library', inactive: 'library-outline' },
    compatibility: { active: 'people', inactive: 'people-outline' },
    profile: { active: 'person', inactive: 'person-outline' }
  };

  return (
    <BlurView intensity={80} tint="dark" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
      <SafeAreaView edges={['bottom']}>
        <View className="flex-row px-m py-s">
          {state.routes.map((route: any, index: number) => {
            const isFocused = state.index === index;
            const { options } = descriptors[route.key];
            const label = options.title || route.name === 'index' ? 'Dashboard' : route.name;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const iconName = isFocused ? icons[route.name]?.active : icons[route.name]?.inactive;

            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                className={`flex-1 items-center py-s rounded-large ${isFocused ? 'bg-white/10' : ''}`}
              >
                <Ionicons
                  name={iconName || 'apps'}
                  size={24}
                  color={isFocused ? '#ffffff' : 'rgba(255,255,255,0.5)'}
                />
                <Text className={`text-xs mt-xs ${isFocused ? 'text-white' : 'text-white/50'}`}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </SafeAreaView>
    </BlurView>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' }
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ title: 'Dashboard' }} 
      />
      <Tabs.Screen 
        name="library" 
        options={{ title: 'Library' }} 
      />
      <Tabs.Screen 
        name="compatibility" 
        options={{ title: 'Compatibility' }} 
      />
      <Tabs.Screen 
        name="profile" 
        options={{ title: 'Profile' }} 
      />
    </Tabs>
  );
}
