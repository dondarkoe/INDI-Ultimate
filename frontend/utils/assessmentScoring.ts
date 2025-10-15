import { ArchetypeType, AssessmentResult, LikertQuestion } from '../types';
import { LIKERT_QUESTIONS } from '../data/questions';

export function calculateArchetypeScores(
  answers: Record<string, number>
): AssessmentResult {
  const scores: Record<ArchetypeType, number[]> = {
    innocent: [], explorer: [], sage: [], hero: [], outlaw: [], magician: [],
    lover: [], caregiver: [], creator: [], jester: [], everyman: [], ruler: []
  };

  // Process each answer
  LIKERT_QUESTIONS.forEach((question) => {
    const answer = answers[question.id];
    if (answer === undefined) return;

    // Apply reverse coding if needed (1-7 scale reversed to 7-1)
    const scoredValue = question.isReversed ? (8 - answer) : answer;
    
    // Add to archetype score array
    scores[question.archetype].push(scoredValue);
  });

  // Calculate mean scores for each archetype
  const meanScores: Record<ArchetypeType, number> = {} as Record<ArchetypeType, number>;
  
  Object.keys(scores).forEach((archetype) => {
    const archetypeScores = scores[archetype as ArchetypeType];
    meanScores[archetype as ArchetypeType] = archetypeScores.length > 0
      ? archetypeScores.reduce((sum, score) => sum + score, 0) / archetypeScores.length
      : 0;
  });

  // Apply ipsatization (within-person standardization)
  const ipsatizedScores = ipsatizeScores(meanScores);

  // Find top 2 archetypes
  const sortedArchetypes = (Object.keys(ipsatizedScores) as ArchetypeType[])
    .sort((a, b) => ipsatizedScores[b] - ipsatizedScores[a]);

  const primaryArchetype = sortedArchetypes[0];
  const secondaryArchetype = sortedArchetypes[1];
  const primaryScore = Math.round(ipsatizedScores[primaryArchetype]);
  const secondaryScore = Math.round(ipsatizedScores[secondaryArchetype]);

  // Calculate confidence based on gap between primary and secondary
  const gap = primaryScore - secondaryScore;
  const confidence = Math.min(95, 60 + (gap / 40) * 35);

  return {
    completedAt: new Date(),
    scores: ipsatizedScores,
    primaryArchetype,
    secondaryArchetype,
    primaryScore,
    secondaryScore,
    confidence: Math.round(confidence)
  };
}

function ipsatizeScores(scores: Record<ArchetypeType, number>): Record<ArchetypeType, number> {
  const values = Object.values(scores);
  const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
  const stdDev = Math.sqrt(
    values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length
  );

  const ipsatized: Record<ArchetypeType, number> = {} as Record<ArchetypeType, number>;
  
  Object.keys(scores).forEach((archetype) => {
    const zScore = stdDev > 0 ? (scores[archetype as ArchetypeType] - mean) / stdDev : 0;
    // Convert z-scores to 0-100 scale using normal CDF approximation
    const percentile = normalCDF(zScore) * 100;
    ipsatized[archetype as ArchetypeType] = percentile;
  });

  return ipsatized;
}

// Normal CDF approximation
function normalCDF(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp(-z * z / 2);
  const prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - prob : prob;
}

export function getDailyInsight(archetype: ArchetypeType): string {
  const insights: Record<ArchetypeType, string> = {
    innocent: "Trust your authentic voice today. Your sincerity is your superpower.",
    explorer: "New horizons await. Don't be afraid to venture into uncharted territory.",
    sage: "Knowledge is power. Take time to reflect and understand deeply today.",
    hero: "Your determination inspires others. Lead with courage and excellence.",
    outlaw: "Break the mold today. Your rebellious spirit creates necessary change.",
    magician: "If it can be imagined, it can be created. Trust your transformative vision.",
    lover: "Passion fuels greatness. Let your emotions guide your creativity today.",
    caregiver: "Your support lifts others up. Remember to care for yourself too.",
    creator: "Your unique vision sets you apart. Create without compromise today.",
    jester: "Joy is a revolutionary act. Bring playfulness to everything you do.",
    everyman: "Your relatability is your strength. Connect authentically today.",
    ruler: "Lead with confidence. Your strategic vision builds empires."
  };
  return insights[archetype];
}
