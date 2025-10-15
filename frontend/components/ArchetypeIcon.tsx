import React from 'react';
import { Image } from 'react-native';
import { ArchetypeType } from '../types';

interface Props {
  archetype: ArchetypeType;
  size?: number;
  color?: string;
}

const ARCHETYPE_SYMBOLS: Record<ArchetypeType, any> = {
  innocent: require('../assets/images/Innocent Symbol.png'),
  explorer: require('../assets/images/Explorer Symbol.png'),
  sage: require('../assets/images/Sage symbol.png'),
  hero: require('../assets/images/Hero symbol.png'),
  outlaw: require('../assets/images/Rebel Symbol.png'),
  magician: require('../assets/images/Magician symbol.png'),
  lover: require('../assets/images/Lover symbol.png'),
  caregiver: require('../assets/images/Caregiver symbol.png'),
  creator: require('../assets/images/Creator Symbol.png'),
  jester: require('../assets/images/Jester symbol.png'),
  everyman: require('../assets/images/Everyman symbol.png'),
  ruler: require('../assets/images/Ruler symbol.png'),
};

export default function ArchetypeIcon({ archetype, size = 60, color }: Props) {
  return (
    <Image
      source={ARCHETYPE_SYMBOLS[archetype]}
      style={{ 
        width: size, 
        height: size,
        tintColor: color
      }}
      resizeMode="contain"
    />
  );
}
