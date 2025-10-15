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
    }),
    {
      name: 'indi-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
