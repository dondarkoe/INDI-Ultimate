import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { useAppStore } from '../store/useAppStore';
import { LIKERT_QUESTIONS, LIKERT_SCALE } from '../data/questions';

export default function AssessmentScreen() {
  const router = useRouter();
  const { assessmentProgress, setAssessmentProgress } = useAppStore();
  
  const [currentIndex, setCurrentIndex] = useState(assessmentProgress?.currentQuestion || 0);
  const [answers, setAnswers] = useState<Record<string, number>>(assessmentProgress?.answers || {});
  const [currentAnswer, setCurrentAnswer] = useState<number | null>(
    assessmentProgress?.answers[LIKERT_QUESTIONS[currentIndex].id] || null
  );

  const currentQuestion = LIKERT_QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / LIKERT_QUESTIONS.length) * 100;

  // Auto-save progress
  useEffect(() => {
    const timer = setTimeout(() => {
      if (Object.keys(answers).length > 0) {
        setAssessmentProgress({
          currentQuestion: currentIndex,
          answers,
          startedAt: assessmentProgress?.startedAt || new Date()
        });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [answers, currentIndex]);

  const handleSelectAnswer = (value: number) => {
    setCurrentAnswer(value);
  };

  const handleNext = () => {
    if (currentAnswer !== null) {
      const newAnswers = { ...answers, [currentQuestion.id]: currentAnswer };
      setAnswers(newAnswers);

      if (currentIndex < LIKERT_QUESTIONS.length - 1) {
        const nextIndex = currentIndex + 1;
        setCurrentIndex(nextIndex);
        setCurrentAnswer(newAnswers[LIKERT_QUESTIONS[nextIndex].id] || null);
      } else {
        // Assessment complete
        setAssessmentProgress({
          currentQuestion: currentIndex,
          answers: newAnswers,
          startedAt: assessmentProgress?.startedAt || new Date()
        });
        router.push('/processing');
      }
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      setCurrentAnswer(answers[LIKERT_QUESTIONS[prevIndex].id] || null);
    } else {
      router.back();
    }
  };

  return (
    <GlassmorphismBackground>
      <SafeAreaView className="flex-1">
        {/* Progress Bar */}
        <View className="px-m pt-s pb-m">
          <View className="flex-row justify-between items-center mb-s">
            <Text className="text-white/70 text-body-small">
              Question {currentIndex + 1} of {LIKERT_QUESTIONS.length}
            </Text>
            <Text className="text-primary text-body-small font-semibold">
              {Math.round(progress)}%
            </Text>
          </View>
          <View className="h-2 bg-white/10 rounded-full overflow-hidden">
            <View 
              className="h-full bg-primary rounded-full" 
              style={{ width: `${progress}%` }}
            />
          </View>
          <Text className="text-white/50 text-caption mt-s">
            {currentQuestion.section}
          </Text>
        </View>

        <ScrollView className="flex-1 px-m" showsVerticalScrollIndicator={false}>
          {/* Question */}
          <GlassCard className="mb-xl">
            <Text className="text-white text-body-large leading-relaxed">
              {currentQuestion.text}
            </Text>
          </GlassCard>

          {/* Likert Scale Options */}
          <View className="gap-s mb-l">
            {LIKERT_SCALE.map((option) => (
              <TouchableOpacity
                key={option.value}
                onPress={() => handleSelectAnswer(option.value)}
              >
                <GlassCard
                  intensity={currentAnswer === option.value ? 'heavy' : 'medium'}
                  style={{
                    borderWidth: 2,
                    borderColor: currentAnswer === option.value ? '#8B5CF6' : 'transparent'
                  }}
                >
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text className="text-white text-body">
                        {option.label}
                      </Text>
                    </View>
                    <View
                      className="w-6 h-6 rounded-full border-2 items-center justify-center"
                      style={{
                        borderColor: currentAnswer === option.value ? '#8B5CF6' : 'rgba(255,255,255,0.3)'
                      }}
                    >
                      {currentAnswer === option.value && (
                        <View className="w-3 h-3 rounded-full bg-primary" />
                      )}
                    </View>
                  </View>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>

          {/* Visual Scale */}
          <View className="mb-xl">
            <View className="flex-row justify-between px-s mb-xs">
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <TouchableOpacity
                  key={num}
                  onPress={() => handleSelectAnswer(num)}
                  className="items-center"
                >
                  <View
                    className="w-8 h-8 rounded-full items-center justify-center"
                    style={{
                      backgroundColor: currentAnswer === num ? '#8B5CF6' : 'rgba(255,255,255,0.1)',
                      borderWidth: 2,
                      borderColor: currentAnswer === num ? '#8B5CF6' : 'rgba(255,255,255,0.2)'
                    }}
                  >
                    <Text className={`text-body-small font-semibold ${currentAnswer === num ? 'text-white' : 'text-white/50'}`}>
                      {num}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
            <View className="flex-row justify-between px-s">
              <Text className="text-error text-caption">Disagree</Text>
              <Text className="text-white/50 text-caption">Neutral</Text>
              <Text className="text-success text-caption">Agree</Text>
            </View>
          </View>

          <View className="h-32" />
        </ScrollView>

        {/* Navigation */}
        <View className="px-m pb-l gap-s">
          <Button
            onPress={handleNext}
            disabled={currentAnswer === null}
          >
            {currentIndex === LIKERT_QUESTIONS.length - 1 ? 'Complete Assessment' : 'Next Question'}
          </Button>
          <Button
            variant="ghost"
            onPress={handleBack}
          >
            {currentIndex === 0 ? 'Cancel' : 'Previous Question'}
          </Button>
        </View>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
