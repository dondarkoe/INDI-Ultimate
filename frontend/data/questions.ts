import { LikertQuestion } from '../types';

export const LIKERT_QUESTIONS: LikertQuestion[] = [
  // Section 1: Creative Philosophy & Process (1-24)
  { id: 'Q1', text: 'I trust that creative inspiration will come naturally when the time is right.', archetype: 'innocent', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q2', text: 'I constantly seek new sonic territories that haven\'t been explored before.', archetype: 'explorer', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q3', text: 'I analyze music theory and structure to understand what makes songs work.', archetype: 'sage', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q4', text: 'I push myself to achieve technical perfection in every track I create.', archetype: 'hero', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q5', text: 'Breaking musical rules and conventions is essential to my creative process.', archetype: 'outlaw', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q6', text: 'I see music creation as a way to transform both myself and listeners.', archetype: 'magician', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q7', text: 'Making music that everyone can relate to is important to me.', archetype: 'everyman', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q8', text: 'My music expresses deep emotional connections and intimate feelings.', archetype: 'lover', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q9', text: 'I create music primarily to bring joy and fun to people\'s lives.', archetype: 'jester', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q10', text: 'Supporting and nurturing other artists is as important as my own music.', archetype: 'caregiver', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q11', text: 'My artistic vision and originality matter more than commercial success.', archetype: 'creator', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q12', text: 'Building a successful music empire is one of my primary goals.', archetype: 'ruler', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q13', text: 'I rarely trust my first instincts when creating music.', archetype: 'innocent', isReversed: true, section: 'Creative Philosophy' },
  { id: 'Q14', text: 'I prefer sticking to familiar genres and sounds I know well.', archetype: 'explorer', isReversed: true, section: 'Creative Philosophy' },
  { id: 'Q15', text: 'I rely more on feeling than analysis when making music.', archetype: 'sage', isReversed: true, section: 'Creative Philosophy' },
  { id: 'Q16', text: 'I believe imperfection and vulnerability make music more authentic.', archetype: 'hero', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q17', text: 'I prefer following established musical formulas that work.', archetype: 'outlaw', isReversed: true, section: 'Creative Philosophy' },
  { id: 'Q18', text: 'My music aims to create profound shifts in consciousness and awareness.', archetype: 'magician', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q19', text: 'I\'d rather create unique niche music than broadly appealing songs.', archetype: 'everyman', isReversed: true, section: 'Creative Philosophy' },
  { id: 'Q20', text: 'I keep my emotions separate from my music creation process.', archetype: 'lover', isReversed: true, section: 'Creative Philosophy' },
  { id: 'Q21', text: 'I often use humor and playfulness in my music or performances.', archetype: 'jester', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q22', text: 'My own creative goals always come before helping others.', archetype: 'caregiver', isReversed: true, section: 'Creative Philosophy' },
  { id: 'Q23', text: 'I have a distinctive creative vision that sets me apart from others.', archetype: 'creator', isReversed: false, section: 'Creative Philosophy' },
  { id: 'Q24', text: 'Strategic planning and business thinking guide my music career decisions.', archetype: 'ruler', isReversed: false, section: 'Creative Philosophy' },

  // Section 2: Work Style & Process (25-36)
  { id: 'Q25', text: 'I maintain an optimistic outlook even when projects don\'t go as planned.', archetype: 'innocent', isReversed: false, section: 'Work Style' },
  { id: 'Q26', text: 'Exploring different cultures and musical traditions energizes my creativity.', archetype: 'explorer', isReversed: false, section: 'Work Style' },
  { id: 'Q27', text: 'I spend significant time studying and understanding musical concepts deeply.', archetype: 'sage', isReversed: false, section: 'Work Style' },
  { id: 'Q28', text: 'I\'m willing to sacrifice everything to achieve musical excellence.', archetype: 'hero', isReversed: false, section: 'Work Style' },
  { id: 'Q29', text: 'Disrupting the music industry\'s status quo motivates me.', archetype: 'outlaw', isReversed: false, section: 'Work Style' },
  { id: 'Q30', text: 'I believe music has the power to heal and transform society.', archetype: 'magician', isReversed: false, section: 'Work Style' },
  { id: 'Q31', text: 'I feel uncomfortable when my music stands out too much.', archetype: 'everyman', isReversed: true, section: 'Work Style' },
  { id: 'Q32', text: 'Creating deep emotional connections through music is my primary drive.', archetype: 'lover', isReversed: false, section: 'Work Style' },
  { id: 'Q33', text: 'I take my music career very seriously at all times.', archetype: 'jester', isReversed: true, section: 'Work Style' },
  { id: 'Q34', text: 'I naturally take on a mentoring role with emerging artists.', archetype: 'caregiver', isReversed: false, section: 'Work Style' },
  { id: 'Q35', text: 'I\'m comfortable compromising my artistic vision for opportunities.', archetype: 'creator', isReversed: true, section: 'Work Style' },
  { id: 'Q36', text: 'I approach my music career like building a business empire.', archetype: 'ruler', isReversed: false, section: 'Work Style' },

  // Section 3: Collaboration & Relationships (37-48)
  { id: 'Q37', text: 'I trust that collaborations will work out naturally without forcing them.', archetype: 'innocent', isReversed: false, section: 'Collaboration' },
  { id: 'Q38', text: 'I prefer working with people who share my exact musical vision.', archetype: 'explorer', isReversed: true, section: 'Collaboration' },
  { id: 'Q39', text: 'I value collaborators who bring intellectual depth to projects.', archetype: 'sage', isReversed: false, section: 'Collaboration' },
  { id: 'Q40', text: 'I expect maximum dedication and effort from everyone I work with.', archetype: 'hero', isReversed: false, section: 'Collaboration' },
  { id: 'Q41', text: 'I challenge my collaborators to break their creative boundaries.', archetype: 'outlaw', isReversed: false, section: 'Collaboration' },
  { id: 'Q42', text: 'Music is just entertainment, not a transformative force.', archetype: 'magician', isReversed: true, section: 'Collaboration' },
  { id: 'Q43', text: 'Building inclusive musical communities is important to me.', archetype: 'everyman', isReversed: false, section: 'Collaboration' },
  { id: 'Q44', text: 'Passionate, intense creative partnerships produce my best work.', archetype: 'lover', isReversed: false, section: 'Collaboration' },
  { id: 'Q45', text: 'Keeping collaborations light and fun prevents creative blocks.', archetype: 'jester', isReversed: false, section: 'Collaboration' },
  { id: 'Q46', text: 'I struggle to set boundaries when others need my help.', archetype: 'caregiver', isReversed: false, section: 'Collaboration' },
  { id: 'Q47', text: 'Maintaining complete creative control is essential to my process.', archetype: 'creator', isReversed: false, section: 'Collaboration' },
  { id: 'Q48', text: 'I naturally take leadership roles in musical projects.', archetype: 'ruler', isReversed: false, section: 'Collaboration' },

  // Section 4: Performance & Public Presence (49-60)
  { id: 'Q49', text: 'I feel anxious and doubtful before performances.', archetype: 'innocent', isReversed: true, section: 'Performance' },
  { id: 'Q50', text: 'Each performance is an opportunity to explore something new.', archetype: 'explorer', isReversed: false, section: 'Performance' },
  { id: 'Q51', text: 'I rely on instinct rather than preparation for performances.', archetype: 'sage', isReversed: true, section: 'Performance' },
  { id: 'Q52', text: 'I push myself to deliver flawless performances every time.', archetype: 'hero', isReversed: false, section: 'Performance' },
  { id: 'Q53', text: 'My performances deliberately challenge audience expectations.', archetype: 'outlaw', isReversed: false, section: 'Performance' },
  { id: 'Q54', text: 'I create transformative experiences through my live performances.', archetype: 'magician', isReversed: false, section: 'Performance' },
  { id: 'Q55', text: 'Connecting with everyday people in my audience matters most.', archetype: 'everyman', isReversed: false, section: 'Performance' },
  { id: 'Q56', text: 'I maintain professional distance from my audience.', archetype: 'lover', isReversed: true, section: 'Performance' },
  { id: 'Q57', text: 'Making people laugh and smile during performances energizes me.', archetype: 'jester', isReversed: false, section: 'Performance' },
  { id: 'Q58', text: 'I prioritize making my audience feel supported and understood.', archetype: 'caregiver', isReversed: false, section: 'Performance' },
  { id: 'Q59', text: 'My performances showcase my unique artistic vision above all.', archetype: 'creator', isReversed: false, section: 'Performance' },
  { id: 'Q60', text: 'I prefer intimate venues over large, prestigious stages.', archetype: 'ruler', isReversed: true, section: 'Performance' },

  // Section 5: Growth & Learning (61-66)
  { id: 'Q61', text: 'I believe everything happens for a reason in my musical journey.', archetype: 'innocent', isReversed: false, section: 'Growth' },
  { id: 'Q62', text: 'Please select "Slightly Agree" for this attention check question.', archetype: 'sage', isReversed: false, section: 'Growth' },
  { id: 'Q63', text: 'Understanding the \'why\' behind music is as important as creating it.', archetype: 'sage', isReversed: false, section: 'Growth' },
  { id: 'Q64', text: 'I constantly push my technical abilities to new limits.', archetype: 'hero', isReversed: false, section: 'Growth' },
  { id: 'Q65', text: 'I\'m comfortable working within industry systems and structures.', archetype: 'outlaw', isReversed: true, section: 'Growth' },
  { id: 'Q66', text: 'My ultimate goal is facilitating transformation through music.', archetype: 'magician', isReversed: false, section: 'Growth' },

  // Section 6: Success & Legacy (67-72)
  { id: 'Q67', text: 'Success means staying true to my authentic self.', archetype: 'innocent', isReversed: false, section: 'Legacy' },
  { id: 'Q68', text: 'I prefer perfecting one style rather than exploring many.', archetype: 'explorer', isReversed: true, section: 'Legacy' },
  { id: 'Q69', text: 'Leaving behind musical knowledge and wisdom is important to me.', archetype: 'sage', isReversed: false, section: 'Legacy' },
  { id: 'Q70', text: 'Being recognized as one of the best in my field drives me.', archetype: 'hero', isReversed: false, section: 'Legacy' },
  { id: 'Q71', text: 'My music will be remembered for breaking barriers and rules.', archetype: 'outlaw', isReversed: false, section: 'Legacy' },
  { id: 'Q72', text: 'I measure success by how many people I\'ve helped and supported.', archetype: 'caregiver', isReversed: false, section: 'Legacy' },
];

// Group questions by section for progressive disclosure
export const QUESTION_SECTIONS = [
  { title: 'Creative Philosophy', questions: LIKERT_QUESTIONS.slice(0, 12), progress: 17 },
  { title: 'Creative Philosophy Cont.', questions: LIKERT_QUESTIONS.slice(12, 24), progress: 33 },
  { title: 'Work Style & Process', questions: LIKERT_QUESTIONS.slice(24, 36), progress: 50 },
  { title: 'Collaboration', questions: LIKERT_QUESTIONS.slice(36, 48), progress: 67 },
  { title: 'Performance', questions: LIKERT_QUESTIONS.slice(48, 60), progress: 83 },
  { title: 'Growth & Legacy', questions: LIKERT_QUESTIONS.slice(60, 72), progress: 100 },
];

// Likert scale labels
export const LIKERT_SCALE = [
  { value: 1, label: 'Strongly Disagree', shortLabel: 'SD' },
  { value: 2, label: 'Disagree', shortLabel: 'D' },
  { value: 3, label: 'Slightly Disagree', shortLabel: 'SLD' },
  { value: 4, label: 'Neutral', shortLabel: 'N' },
  { value: 5, label: 'Slightly Agree', shortLabel: 'SLA' },
  { value: 6, label: 'Agree', shortLabel: 'A' },
  { value: 7, label: 'Strongly Agree', shortLabel: 'SA' },
];
