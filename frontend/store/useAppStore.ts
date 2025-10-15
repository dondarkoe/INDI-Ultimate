import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, AssessmentProgress, AssessmentResult } from '../types';

interface AppState {
  // User
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  clearUser: () => void;
  
  // Assessment
  assessmentProgress: AssessmentProgress | null;
  setAssessmentProgress: (progress: AssessmentProgress) => void;
  clearAssessmentProgress: () => void;
  
  // Results
  assessmentResult: AssessmentResult | null;
  setAssessmentResult: (result: AssessmentResult) => void;
  
  // UI
  hasSeenHero: boolean;
  setHasSeenHero: (seen: boolean) => void;
  
  // Testing
  loadMockData: () => void;
  clearAll: () => void;
}

export const useAppStore = create<AppState>()(  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
      
      assessmentProgress: null,
      setAssessmentProgress: (progress) => set({ assessmentProgress: progress }),
      clearAssessmentProgress: () => set({ assessmentProgress: null }),
      
      assessmentResult: null,
      setAssessmentResult: (result) => set({ assessmentResult: result }),
      
      hasSeenHero: false,
      setHasSeenHero: (seen) => set({ hasSeenHero: seen }),
      
      // Load complete mock data for testing all UI states
      loadMockData: () => set({
        hasSeenHero: true,
        user: {
          name: 'Alex Rivera',
          creativeType: 'musician',
          genres: ['Hip-Hop', 'R&B', 'Electronic'],
          goals: ['Build my brand', 'Grow my audience', 'Collaborate with other creators'],
          isOnboarded: true,
        },
        assessmentProgress: null, // Assessment completed
        assessmentResult: {
          primary: {
            archetype: 'creator',
            score: 87,
            confidence: 'high'
          },
          secondary: {
            archetype: 'explorer',
            score: 74,
            confidence: 'medium'
          },
          allScores: {
            creator: 87,
            explorer: 74,
            magician: 68,
            outlaw: 61,
            hero: 58,
            sage: 54,
            lover: 51,
            jester: 48,
            everyman: 45,
            innocent: 42,
            caregiver: 39,
            ruler: 35,
          },
          completedAt: new Date('2025-06-15T14:30:00'),
          celebMatches: [
            {
              name: 'Kanye West',
              category: 'artist',
              description: 'Visionary music producer and artist known for pushing creative boundaries',
              matchReason: 'Like you, Kanye embodies the Creator archetype with uncompromising artistic vision and constant innovation in music production.',
              confidence: 'high',
              imageUrl: null,
            },
            {
              name: 'Pharrell Williams',
              category: 'artist',
              description: 'Multi-talented producer, singer, and fashion designer',
              matchReason: 'Pharrell shares your Explorer secondary trait, constantly seeking new sounds and creative territories across music and fashion.',
              confidence: 'high',
              imageUrl: null,
            },
            {
              name: 'FKA twigs',
              category: 'artist',
              description: 'Avant-garde artist blending music, dance, and visual art',
              matchReason: 'Your Creator-Explorer combination mirrors FKA twigs\' experimental approach to artistry and genre-bending creativity.',
              confidence: 'medium',
              imageUrl: null,
            },
            {
              name: 'Supreme',
              category: 'brand',
              description: 'Streetwear brand built on creative collaborations and cultural innovation',
              matchReason: 'Supreme\'s Creator DNA resonates with your artistic vision, constantly reimagining streetwear through bold creative choices.',
              confidence: 'medium',
              imageUrl: null,
            },
            {
              name: 'KAWS',
              category: 'artist',
              description: 'Contemporary artist bridging fine art and popular culture',
              matchReason: 'KAWS exemplifies the Creator archetype by transforming everyday imagery into profound artistic statements.',
              confidence: 'medium',
              imageUrl: null,
            },
          ],
          insights: {
            strengths: [
              'Innovative thinking and original ideas',
              'Strong artistic vision and execution',
              'Natural ability to see possibilities others miss',
              'Courage to take creative risks',
              'Passionate about self-expression'
            ],
            challenges: [
              'May struggle with commercial constraints',
              'Can be overly perfectionist',
              'Tendency to start many projects without finishing',
              'May resist traditional structures'
            ],
            brandVoice: 'Authentic, innovative, and unapologetically original. Your voice should challenge conventions while inspiring others to see the world differently.',
            contentStrategy: 'Focus on behind-the-scenes creative process, experimental content that pushes boundaries, and collaborations that showcase your artistic range.',
          }
        }
      }),
      
      // Clear all data
      clearAll: () => set({
        user: null,
        assessmentProgress: null,
        assessmentResult: null,
        hasSeenHero: false,
      }),
    }),
    {
      name: 'indi-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
