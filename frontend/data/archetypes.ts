import { Archetype, ArchetypeType } from '../types';

export const ARCHETYPES: Record<ArchetypeType, Archetype> = {
  innocent: {
    id: 'innocent',
    name: 'The Innocent',
    title: 'Pure, Authentic, Optimistic',
    description: 'The Innocent embodies purity, authenticity, and a deep trust in the creative process. You believe in the natural flow of inspiration and maintain an optimistic outlook even when faced with challenges. Your work reflects genuine emotion and sincerity.',
    symbol: 'Innocent Symbol.png',
    coreDesire: 'To experience paradise and happiness',
    goal: 'To be happy and authentic',
    fear: 'Being corrupted or losing authenticity',
    strategy: 'Trust in the process and stay true to yourself',
    weakness: 'Can be naive or too trusting',
    talent: 'Maintaining faith and optimism',
    motto: 'Free to be you and me',
    colors: ['#FFD93D', '#FFF4A3'],
    brandVoice: {
      tone: ['Optimistic', 'Sincere', 'Trustworthy', 'Simple'],
      messaging: ['Be yourself', 'Trust the process', 'Stay authentic', 'Find joy in simplicity'],
      avoid: ['Cynicism', 'Complexity', 'Manipulation', 'Dark themes']
    },
    contentThemes: ['Authenticity', 'Joy', 'Simplicity', 'Trust', 'Natural beauty', 'Innocence'],
    collaborationStyle: 'You work best with people who share your optimistic outlook and respect authenticity',
    monetizationStrategies: ['Authentic sponsorships', 'Community memberships', 'Pure merchandise', 'Workshops on staying true'],
    examples: ['Dove', 'Coca-Cola', 'Disney']
  },
  explorer: {
    id: 'explorer',
    name: 'The Explorer',
    title: 'Free, Adventurous, Boundary-Breaking',
    description: 'The Explorer constantly seeks new territories and experiences. You thrive on discovery and breaking conventional boundaries. Your creative work reflects a fearless pursuit of the unknown and uncharted sonic landscapes.',
    symbol: 'Explorer Symbol.png',
    coreDesire: 'Freedom to discover and experience new things',
    goal: 'Experience a better, more authentic, fulfilling life',
    fear: 'Being trapped or conforming',
    strategy: 'Journey, seek out and experience new things',
    weakness: 'Aimless wandering without direction',
    talent: 'Autonomy and pioneering spirit',
    motto: 'Don\'t fence me in',
    colors: ['#FF6B35', '#FF8C42'],
    brandVoice: {
      tone: ['Adventurous', 'Independent', 'Pioneering', 'Bold'],
      messaging: ['Explore new horizons', 'Break boundaries', 'Find your path', 'Adventure awaits'],
      avoid: ['Conformity', 'Restrictions', 'Safety-first messages', 'Conventional approaches']
    },
    contentThemes: ['Adventure', 'Discovery', 'Freedom', 'Exploration', 'Diversity', 'Unconventional paths'],
    collaborationStyle: 'You prefer collaborators who embrace experimentation and aren\'t afraid to venture into unknown creative territories',
    monetizationStrategies: ['Travel content', 'Adventure partnerships', 'Exploration equipment', 'Discovery memberships'],
    examples: ['The North Face', 'Jeep', 'Indiana Jones']
  },
  sage: {
    id: 'sage',
    name: 'The Sage',
    title: 'Wise, Knowledgeable, Truth-Seeking',
    description: 'The Sage values knowledge, understanding, and truth. You analyze and study deeply, seeking to understand what makes things work. Your creative process is informed by intellectual depth and a desire to share wisdom.',
    symbol: 'Sage symbol.png',
    coreDesire: 'To find truth and share wisdom',
    goal: 'To understand the world through analysis',
    fear: 'Being misled or ignorant',
    strategy: 'Seek information and understanding',
    weakness: 'Can over-analyze and become detached',
    talent: 'Wisdom and intelligence',
    motto: 'The truth will set you free',
    colors: ['#6BCB77', '#4D96A9'],
    brandVoice: {
      tone: ['Intelligent', 'Analytical', 'Thoughtful', 'Educational'],
      messaging: ['Seek knowledge', 'Understand deeply', 'Question everything', 'Learn and grow'],
      avoid: ['Superficiality', 'Misinformation', 'Anti-intellectualism', 'Hasty conclusions']
    },
    contentThemes: ['Knowledge', 'Analysis', 'Truth', 'Understanding', 'Research', 'Education'],
    collaborationStyle: 'You value collaborators who bring intellectual depth and are committed to excellence in craft',
    monetizationStrategies: ['Educational courses', 'Expert consulting', 'Books and guides', 'Masterclasses'],
    examples: ['Google', 'PBS', 'TED']
  },
  hero: {
    id: 'hero',
    name: 'The Hero',
    title: 'Courageous, Bold, Determined',
    description: 'The Hero is driven by courage, determination, and the pursuit of excellence. You push yourself to achieve technical perfection and aren\'t afraid to sacrifice for your goals. Your work reflects discipline and mastery.',
    symbol: 'Hero symbol.png',
    coreDesire: 'To prove worth through courageous acts',
    goal: 'Expert mastery and success',
    fear: 'Weakness or vulnerability',
    strategy: 'Be as strong and competent as possible',
    weakness: 'Arrogance and always needing another battle',
    talent: 'Competence and courage',
    motto: 'Where there\'s a will, there\'s a way',
    colors: ['#C1121F', '#DC143C'],
    brandVoice: {
      tone: ['Powerful', 'Confident', 'Determined', 'Inspiring'],
      messaging: ['Rise to the challenge', 'Push your limits', 'Be the best', 'Never give up'],
      avoid: ['Weakness', 'Excuses', 'Mediocrity', 'Giving up']
    },
    contentThemes: ['Achievement', 'Excellence', 'Courage', 'Challenge', 'Victory', 'Mastery'],
    collaborationStyle: 'You expect maximum dedication and effort from everyone you work with',
    monetizationStrategies: ['Premium products', 'Coaching programs', 'Competition entries', 'Excellence awards'],
    examples: ['Nike', 'BMW', 'US Army']
  },
  outlaw: {
    id: 'outlaw',
    name: 'The Outlaw',
    title: 'Rebellious, Disruptive, Revolutionary',
    description: 'The Outlaw breaks rules and challenges the status quo. You\'re motivated by disrupting conventions and creating revolutionary change. Your creative work deliberately challenges expectations and industry norms.',
    symbol: 'Rebel Symbol.png',
    coreDesire: 'Revolution and disruption',
    goal: 'Overturn what isn\'t working',
    fear: 'Being powerless or conforming',
    strategy: 'Disrupt, destroy, or shock',
    weakness: 'Can become destructive or criminal',
    talent: 'Outrageousness and radical freedom',
    motto: 'Rules are made to be broken',
    colors: ['#4D4C7D', '#363062'],
    brandVoice: {
      tone: ['Rebellious', 'Edgy', 'Provocative', 'Bold'],
      messaging: ['Break the mold', 'Challenge everything', 'Rebel with purpose', 'Disrupt the norm'],
      avoid: ['Conformity', 'Playing it safe', 'Traditional approaches', 'Conventional wisdom']
    },
    contentThemes: ['Rebellion', 'Revolution', 'Disruption', 'Counter-culture', 'Liberation', 'Chaos'],
    collaborationStyle: 'You challenge collaborators to break their creative boundaries and question everything',
    monetizationStrategies: ['Disruptive brands', 'Underground communities', 'Controversial partnerships', 'Limited rebellious drops'],
    examples: ['Harley-Davidson', 'Diesel', 'Virgin']
  },
  magician: {
    id: 'magician',
    name: 'The Magician',
    title: 'Transformative, Visionary, Mystical',
    description: 'The Magician sees music as a transformative force. You believe in the power to heal, transform consciousness, and create profound shifts through your work. Your creative process is almost mystical in nature.',
    symbol: 'Magician symbol.png',
    coreDesire: 'Transformation of reality',
    goal: 'Make dreams come true',
    fear: 'Unintended negative consequences',
    strategy: 'Develop a vision and live by it',
    weakness: 'Can become manipulative',
    talent: 'Finding win-win solutions',
    motto: 'It can happen',
    colors: ['#9D4EDD', '#C77DFF'],
    brandVoice: {
      tone: ['Mystical', 'Transformative', 'Visionary', 'Inspiring'],
      messaging: ['Transform yourself', 'Make magic happen', 'Believe in possibilities', 'Create the impossible'],
      avoid: ['Limitations', 'Skepticism', 'Mundane messaging', 'Lack of vision']
    },
    contentThemes: ['Transformation', 'Magic', 'Vision', 'Consciousness', 'Healing', 'Possibility'],
    collaborationStyle: 'You seek collaborators who understand the transformative power of art',
    monetizationStrategies: ['Transformative experiences', 'Workshops', 'Mystical merchandise', 'Healing sessions'],
    examples: ['Apple', 'Disney', 'MasterCard']
  },
  lover: {
    id: 'lover',
    name: 'The Lover',
    title: 'Passionate, Sensual, Intimate',
    description: 'The Lover creates from a place of deep emotion and intimacy. You express passionate connections through your work and seek to create intimate experiences. Your art is about feeling and connection.',
    symbol: 'Lover symbol.png',
    coreDesire: 'Intimacy and experience',
    goal: 'Being in a relationship with people and things they love',
    fear: 'Being alone, unwanted, unloved',
    strategy: 'Become more attractive emotionally',
    weakness: 'Losing identity to please others',
    talent: 'Passion and commitment',
    motto: 'I only have eyes for you',
    colors: ['#FF006E', '#FF1493'],
    brandVoice: {
      tone: ['Passionate', 'Intimate', 'Sensual', 'Emotional'],
      messaging: ['Follow your heart', 'Feel deeply', 'Connect intimately', 'Embrace passion'],
      avoid: ['Coldness', 'Detachment', 'Rationality over emotion', 'Superficiality']
    },
    contentThemes: ['Love', 'Passion', 'Intimacy', 'Emotion', 'Connection', 'Desire'],
    collaborationStyle: 'Passionate, intense creative partnerships produce your best work',
    monetizationStrategies: ['Romantic products', 'Intimate experiences', 'Love-themed content', 'Connection workshops'],
    examples: ['Victoria\'s Secret', 'Chanel', 'Hallmark']
  },
  caregiver: {
    id: 'caregiver',
    name: 'The Caregiver',
    title: 'Nurturing, Compassionate, Generous',
    description: 'The Caregiver is driven by a desire to help and support others. You naturally take on mentoring roles and prioritize making your audience feel supported and understood. Your success is measured by how many you\'ve helped.',
    symbol: 'Caregiver symbol.png',
    coreDesire: 'To protect and care for others',
    goal: 'Help others',
    fear: 'Selfishness and ingratitude',
    strategy: 'Do things for others',
    weakness: 'Being exploited and not taking care of self',
    talent: 'Compassion and generosity',
    motto: 'Love your neighbor as yourself',
    colors: ['#FFA69E', '#FFB6C1'],
    brandVoice: {
      tone: ['Nurturing', 'Compassionate', 'Supportive', 'Warm'],
      messaging: ['We care for you', 'You matter', 'Let us help', 'Supporting your journey'],
      avoid: ['Selfishness', 'Neglect', 'Cold messaging', 'Putting self first']
    },
    contentThemes: ['Care', 'Support', 'Nurturing', 'Community', 'Service', 'Compassion'],
    collaborationStyle: 'You naturally support and nurture other artists and emerging talent',
    monetizationStrategies: ['Care services', 'Support communities', 'Charitable partnerships', 'Wellness products'],
    examples: ['Johnson & Johnson', 'UNICEF', 'Campbell\'s']
  },
  creator: {
    id: 'creator',
    name: 'The Creator',
    title: 'Innovative, Artistic, Imaginative',
    description: 'The Creator is driven by a distinctive artistic vision that sets them apart. Your originality matters more than commercial success, and you maintain complete creative control. If it can be imagined, it can be created.',
    symbol: 'Creator Symbol.png',
    coreDesire: 'To create something of enduring value',
    goal: 'Realize a vision',
    fear: 'Mediocrity or lack of vision',
    strategy: 'Develop artistic control and skill',
    weakness: 'Perfectionism and bad solutions',
    talent: 'Creativity and imagination',
    motto: 'If it can be imagined, it can be created',
    colors: ['#F72585', '#B5179E'],
    brandVoice: {
      tone: ['Imaginative', 'Innovative', 'Original', 'Expressive'],
      messaging: ['Create your vision', 'Express yourself', 'Be original', 'Imagine possibilities'],
      avoid: ['Copying', 'Mediocrity', 'Lack of vision', 'Commercial compromise']
    },
    contentThemes: ['Creation', 'Innovation', 'Art', 'Vision', 'Imagination', 'Expression'],
    collaborationStyle: 'You maintain creative control while seeking collaborators who respect your vision',
    monetizationStrategies: ['Original creations', 'Art sales', 'Limited editions', 'Creative workshops'],
    examples: ['Lego', 'Adobe', 'Crayola']
  },
  jester: {
    id: 'jester',
    name: 'The Jester',
    title: 'Playful, Humorous, Joyful',
    description: 'The Jester brings joy, humor, and lightness to their work. You believe in the power of fun and playfulness to connect with people. Keeping things light and enjoyable prevents creative blocks and burnout.',
    symbol: 'Jester symbol.png',
    coreDesire: 'To live in the moment with full enjoyment',
    goal: 'To have a great time and lighten up the world',
    fear: 'Being bored or boring others',
    strategy: 'Play, make jokes, be funny',
    weakness: 'Can be seen as frivolous or disrespectful',
    talent: 'Joy and irreverence',
    motto: 'If I can\'t dance, I don\'t want to be part of your revolution',
    colors: ['#FFBE0B', '#FFD60A'],
    brandVoice: {
      tone: ['Playful', 'Fun', 'Humorous', 'Light-hearted'],
      messaging: ['Have fun', 'Laugh more', 'Don\'t take life too seriously', 'Joy is important'],
      avoid: ['Seriousness', 'Heavy topics', 'Pessimism', 'Boring content']
    },
    contentThemes: ['Fun', 'Humor', 'Play', 'Entertainment', 'Joy', 'Irreverence'],
    collaborationStyle: 'You keep collaborations light and fun to prevent creative blocks',
    monetizationStrategies: ['Entertainment products', 'Fun experiences', 'Comedy partnerships', 'Playful merchandise'],
    examples: ['M&M\'s', 'Old Spice', 'Ben & Jerry\'s']
  },
  everyman: {
    id: 'everyman',
    name: 'The Everyman',
    title: 'Relatable, Down-to-Earth, Authentic',
    description: 'The Everyman creates music that everyone can relate to. You value connection with everyday people and building inclusive communities. Your work is approachable, genuine, and speaks to universal human experiences.',
    symbol: 'Everyman symbol.png',
    coreDesire: 'Connection with others',
    goal: 'To belong',
    fear: 'Being left out or standing out too much',
    strategy: 'Develop ordinary solid virtues',
    weakness: 'Can lose self in effort to blend in',
    talent: 'Realism and empathy',
    motto: 'All men and women are created equal',
    colors: ['#8AC926', '#52B788'],
    brandVoice: {
      tone: ['Friendly', 'Relatable', 'Down-to-earth', 'Inclusive'],
      messaging: ['We\'re all in this together', 'You belong', 'Just like you', 'Real and relatable'],
      avoid: ['Elitism', 'Exclusivity', 'Being too unique', 'Standing out too much']
    },
    contentThemes: ['Belonging', 'Community', 'Equality', 'Relatability', 'Everyday life', 'Connection'],
    collaborationStyle: 'You build inclusive communities and connect with everyday people',
    monetizationStrategies: ['Community products', 'Accessible pricing', 'Mass market appeal', 'Group experiences'],
    examples: ['Levi\'s', 'IKEA', 'Home Depot']
  },
  ruler: {
    id: 'ruler',
    name: 'The Ruler',
    title: 'Powerful, Authoritative, Leader',
    description: 'The Ruler approaches their creative career like building an empire. You naturally take leadership roles and think strategically about your career. Success and power are important motivators in your creative journey.',
    symbol: 'Ruler symbol.png',
    coreDesire: 'Control and power',
    goal: 'Create a prosperous, successful family or community',
    fear: 'Chaos and being overthrown',
    strategy: 'Exercise power and leadership',
    weakness: 'Being authoritarian and unable to delegate',
    talent: 'Responsibility and leadership',
    motto: 'Power isn\'t everything, it\'s the only thing',
    colors: ['#4361EE', '#3F37C9'],
    brandVoice: {
      tone: ['Authoritative', 'Confident', 'Premium', 'Exclusive'],
      messaging: ['Lead with confidence', 'Take control', 'Build your empire', 'Be the authority'],
      avoid: ['Weakness', 'Chaos', 'Loss of control', 'Democratic approaches']
    },
    contentThemes: ['Leadership', 'Power', 'Control', 'Success', 'Authority', 'Empire'],
    collaborationStyle: 'You naturally take leadership roles in projects and think strategically',
    monetizationStrategies: ['Premium offerings', 'Empire building', 'Franchise models', 'Exclusive memberships'],
    examples: ['Mercedes-Benz', 'Microsoft', 'Rolex']
  }
};

export const ARCHETYPE_ORDER: ArchetypeType[] = [
  'innocent', 'explorer', 'sage', 'hero', 'outlaw', 'magician',
  'lover', 'caregiver', 'creator', 'jester', 'everyman', 'ruler'
];

export function getArchetype(id: ArchetypeType): Archetype {
  return ARCHETYPES[id];
}

export function getArchetypeColor(id: ArchetypeType): string {
  return ARCHETYPES[id].colors[0];
}
