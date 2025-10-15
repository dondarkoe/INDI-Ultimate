import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassmorphismBackground from '../components/GlassmorphismBackground';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { useAppStore } from '../store/useAppStore';
import { LIKERT_QUESTIONS } from '../data/questions';

const QUESTIONS_PER_PAGE = 4;

export default function AssessmentScreen() {
  const router = useRouter();
  const { assessmentProgress, setAssessmentProgress } = useAppStore();
  
  // Track current page (group of 4 questions)
  const [currentPage, setCurrentPage] = useState(
    Math.floor((assessmentProgress?.currentQuestion || 0) / QUESTIONS_PER_PAGE)
  );
  const [answers, setAnswers] = useState<Record<string, number>>(assessmentProgress?.answers || {});

  // Calculate which questions to show
  const startIndex = currentPage * QUESTIONS_PER_PAGE;
  const endIndex = Math.min(startIndex + QUESTIONS_PER_PAGE, LIKERT_QUESTIONS.length);
  const currentQuestions = LIKERT_QUESTIONS.slice(startIndex, endIndex);
  const totalPages = Math.ceil(LIKERT_QUESTIONS.length / QUESTIONS_PER_PAGE);
  const progress = (endIndex / LIKERT_QUESTIONS.length) * 100;

  // Auto-save progress
  useEffect(() => {
    const timer = setTimeout(() => {
      if (Object.keys(answers).length > 0) {
        setAssessmentProgress({
          currentQuestion: startIndex,
          answers,
          startedAt: assessmentProgress?.startedAt || new Date()
        });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [answers, currentPage]);

  const handleSelectAnswer = (questionId: string, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  // Check if all questions on current page are answered
  const allCurrentQuestionsAnswered = currentQuestions.every(q => answers[q.id] !== undefined);

  const handleNext = () => {
    if (allCurrentQuestionsAnswered) {
      if (currentPage < totalPages - 1) {
        // Move to next page
        setCurrentPage(prev => prev + 1);
      } else {
        // Assessment complete
        setAssessmentProgress({
          currentQuestion: LIKERT_QUESTIONS.length - 1,
          answers,
          startedAt: assessmentProgress?.startedAt || new Date()
        });
        router.push('/processing');
      }
    }
  };

  const handleBack = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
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
            <Text className="text-white/70 text-body-small font-mono">
              Questions {startIndex + 1}-{endIndex} of {LIKERT_QUESTIONS.length}
            </Text>
            <Text className="text-primary text-body-small font-semibold font-mono">
              {Math.round(progress)}%
            </Text>
          </View>
          <View className="h-2 bg-white/10 rounded-full overflow-hidden">
            <View 
              className="h-full bg-primary rounded-full" 
              style={{ width: `${progress}%` }}
            />
          </View>
          <Text className="text-white/50 text-caption mt-s font-mono">
            {currentQuestions[0]?.section}
          </Text>
        </View>

        <ScrollView className="flex-1 px-m" showsVerticalScrollIndicator={false}>
          {/* Scale Legend - Fixed at top */}
          <GlassCard className="mb-m">
            <View className="flex-row justify-between items-center px-xs">
              <Text className="text-error text-caption flex-1 text-center font-mono">Strongly{'\n'}Disagree</Text>
              <Text className="text-white/50 text-caption flex-1 text-center font-mono">Disagree</Text>
              <Text className="text-white/50 text-caption flex-1 text-center font-mono">Slightly{'\n'}Disagree</Text>
              <Text className="text-white/50 text-caption flex-1 text-center font-mono">Neutral</Text>
              <Text className="text-white/50 text-caption flex-1 text-center font-mono">Slightly{'\n'}Agree</Text>
              <Text className="text-white/50 text-caption flex-1 text-center font-mono">Agree</Text>
              <Text className="text-success text-caption flex-1 text-center font-mono">Strongly{'\n'}Agree</Text>
            </View>
            <View className="flex-row justify-between items-center mt-s px-xs">
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <View key={num} className="flex-1 items-center">
                  <View
                    className="w-6 h-6 rounded-full items-center justify-center"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      borderWidth: 1,
                      borderColor: 'rgba(255,255,255,0.3)'
                    }}
                  >
                    <Text className="text-white/70 text-caption font-semibold font-mono">{num}</Text>
                  </View>
                </View>
              ))}
            </View>
          </GlassCard>

          {/* Questions with Radio Buttons */}
          <View className="gap-l mb-l">
            {currentQuestions.map((question, index) => (
              <GlassCard key={question.id} intensity="medium">
                <Text className="text-white text-body leading-relaxed mb-m font-serif">
                  {startIndex + index + 1}. {question.text}
                </Text>
                
                {/* Radio buttons row */}
                <View className="flex-row justify-between items-center">
                  {[1, 2, 3, 4, 5, 6, 7].map((value) => (
                    <TouchableOpacity
                      key={value}
                      onPress={() => handleSelectAnswer(question.id, value)}
                      className="flex-1 items-center py-xs"
                      style={{ minWidth: 36 }}
                    >
                      <View
                        className="w-7 h-7 rounded-full items-center justify-center"
                        style={{
                          backgroundColor: answers[question.id] === value 
                            ? '#8B5CF6' 
                            : 'rgba(255,255,255,0.05)',
                          borderWidth: 2,
                          borderColor: answers[question.id] === value 
                            ? '#8B5CF6' 
                            : 'rgba(255,255,255,0.2)'
                        }}
                      >
                        {answers[question.id] === value && (
                          <View className="w-3 h-3 rounded-full bg-white" />
                        )}
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </GlassCard>
            ))}
          </View>

          {/* Warning if not all answered */}
          {!allCurrentQuestionsAnswered && (
            <GlassCard intensity="medium" className="mb-l" style={{ borderColor: '#F59E0B', borderWidth: 1 }}>
              <Text className="text-warning text-body-small text-center font-mono">
                Please answer all {QUESTIONS_PER_PAGE} questions before continuing
              </Text>
            </GlassCard>
          )}

          <View className="h-32" />
        </ScrollView>

        {/* Navigation */}
        <View className="px-m pb-l gap-s">
          <Button
            onPress={handleNext}
            disabled={!allCurrentQuestionsAnswered}
          >
            {currentPage === totalPages - 1 ? 'Complete Assessment' : `Next (${currentPage + 2}/${totalPages})`}
          </Button>
          <Button
            variant="ghost"
            onPress={handleBack}
          >
            {currentPage === 0 ? 'Cancel' : `Previous (${currentPage}/${totalPages})`}
          </Button>
        </View>
      </SafeAreaView>
    </GlassmorphismBackground>
  );
}
