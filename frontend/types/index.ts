export type ArchetypeType =
  | 'innocent' | 'explorer' | 'sage' | 'hero' | 'outlaw' | 'magician'
  | 'lover' | 'caregiver' | 'creator' | 'jester' | 'everyman' | 'ruler';

export type QuestionType = 'likert';

export interface Archetype {
  id: ArchetypeType;
  name: string;
  title: string;
  description: string;
  symbol: string;
  coreDesire: string;
  goal: string;
  fear: string;
  strategy: string;
  weakness: string;
  talent: string;
  motto: string;
  colors: string[];
  brandVoice: {
    tone: string[];
    messaging: string[];
    avoid: string[];
  };
  contentThemes: string[];
  collaborationStyle: string;
  monetizationStrategies: string[];
  examples: string[];
}

export interface UserProfile {
  id?: string;
  firstName: string;
  artistName?: string;
  creativeType: 'musician' | 'photographer' | 'videographer' | 'content_creator' | 'designer' | 'other';
  genres: string[];
  goals: string[];
  isOnboarded: boolean;
}

export interface AssessmentProgress {
  currentQuestion: number;
  answers: Record<string, number>;
  startedAt: Date;
}

export interface AssessmentResult {
  id?: string;
  userId?: string;
  completedAt: Date;
  scores: Record<ArchetypeType, number>;
  primaryArchetype: ArchetypeType;
  secondaryArchetype: ArchetypeType;
  primaryScore: number;
  secondaryScore: number;
  confidence: number;
  celebrityMatches?: PersonalizedMatch[];
}

export interface PersonalizedMatch {
  name: string;
  category: 'artist' | 'celebrity' | 'brand';
  description: string;
  matchReason: string;
  confidence: 'high' | 'medium' | 'low';
}

export interface LikertQuestion {
  id: string;
  text: string;
  archetype: ArchetypeType;
  isReversed: boolean;
  section: string;
}
