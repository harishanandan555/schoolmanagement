import { LearningModule, Activity, Adaptation, Reward } from '../types';

export const mockAdaptations: Adaptation[] = [
  {
    type: 'visual',
    description: 'High contrast colors, large text, and switch-compatible interface',
    settings: {
      fontSize: 'large',
      contrast: 'high',
      colorScheme: 'dark-mode',
      switchCompatible: true
    }
  },
  {
    type: 'motor',
    description: 'Switch control, eye-tracking, and adaptive input methods',
    settings: {
      switchControl: true,
      eyeTracking: true,
      adaptiveKeyboard: true,
      dwellTime: 1000,
      clickDelay: 500
    }
  },
  {
    type: 'physical',
    description: 'Physical therapy exercises and motor skill activities',
    settings: {
      exerciseLevel: 'beginner',
      targetMuscleGroups: ['upper-body', 'fine-motor'],
      adaptiveEquipment: true,
      therapistGuidance: true
    }
  },
  {
    type: 'cognitive',
    description: 'Simplified instructions with physical accommodation cues',
    settings: {
      stepByStep: true,
      visualCues: true,
      progressIndicator: true,
      physicalBreaks: true
    }
  }
];

export const mockRewards: Reward[] = [
  {
    id: 'reward-1',
    name: 'Motor Skills Champion',
    type: 'badge',
    description: 'Earned by completing 5 adaptive motor skill activities',
    iconUrl: 'https://images.pexels.com/photos/1319854/pexels-photo-1319854.jpeg?auto=compress&cs=tinysrgb&w=100',
    criteria: 'Complete 5 motor skill activities with adaptive equipment'
  },
  {
    id: 'reward-2',
    name: 'Switch Master',
    type: 'badge',
    description: 'Master of switch-activated learning',
    iconUrl: 'https://images.pexels.com/photos/1319854/pexels-photo-1319854.jpeg?auto=compress&cs=tinysrgb&w=100',
    criteria: 'Successfully use switch controls for 10 activities'
  },
  {
    id: 'reward-3',
    name: 'Physical Therapy Star',
    type: 'certificate',
    description: 'Excellent progress in physical therapy exercises',
    iconUrl: 'https://images.pexels.com/photos/1319854/pexels-photo-1319854.jpeg?auto=compress&cs=tinysrgb&w=100',
    criteria: 'Complete PT module with consistent practice and improvement'
  },
  {
    id: 'reward-4',
    name: 'Focus Master',
    type: 'badge',
    description: 'Improved attention and concentration',
    iconUrl: 'https://images.pexels.com/photos/1319854/pexels-photo-1319854.jpeg?auto=compress&cs=tinysrgb&w=100',
    criteria: 'Complete attention training exercises'
  }
];

export const mockActivities: Activity[] = [
  {
    id: 'activity-1',
    title: 'Switch-Activated Word Matching',
    type: 'interactive',
    content: {
      words: ['the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'her'],
      gameType: 'matching',
      timeLimit: 120,
      switchActivated: true
    },
    instructions: 'Use your switch or adaptive device to match words with pictures. Take your time - there\'s no rush!',
    adaptations: [mockAdaptations[0], mockAdaptations[1]],
    completionCriteria: 'Complete 8/10 matches using adaptive controls',
    points: 50
  },
  {
    id: 'activity-2',
    title: 'Adaptive Keyboard Practice',
    type: 'interactive',
    content: {
      targetWords: ['cat', 'dog', 'sun', 'ball'],
      keyboardType: 'adaptive',
      difficulty: 'beginner',
      assistiveMode: true
    },
    instructions: 'Use your adaptive keyboard to type simple words. The system will help guide your movements.',
    adaptations: [mockAdaptations[1], mockAdaptations[3]],
    completionCriteria: 'Successfully type 4 words using adaptive keyboard',
    points: 75
  },
  {
    id: 'activity-3',
    title: 'Math Facts Practice',
    type: 'quiz',
    content: {
      operation: 'addition',
      range: '1-10',
      questionCount: 10
    },
    instructions: 'Solve the addition problems. You have unlimited time to think about each answer.',
    adaptations: [mockAdaptations[0], mockAdaptations[2]],
    completionCriteria: 'Answer 8 out of 10 questions correctly',
    points: 60
  },
  {
    id: 'activity-4',
    title: 'Social Scenario Practice',
    type: 'video',
    content: {
      scenarios: ['playground conflict', 'asking for help', 'making friends'],
      videoUrls: [
        'https://example.com/social-video-1',
        'https://example.com/social-video-2',
        'https://example.com/social-video-3'
      ]
    },
    instructions: 'Watch the video and answer questions about appropriate social responses.',
    adaptations: [mockAdaptations[0], mockAdaptations[1], mockAdaptations[3]],
    completionCriteria: 'Watch all videos and complete reflection questions',
    points: 80
  },
  {
    id: 'activity-5',
    title: 'Physical Therapy Exercise Game',
    type: 'exercise',
    content: {
      exercises: ['arm raises', 'finger stretches', 'wrist rotations', 'grip strengthening'],
      difficulty: 'beginner',
      therapistSupervised: true
    },
    instructions: 'Follow along with the guided physical therapy exercises. Move at your own pace and take breaks as needed.',
    adaptations: [mockAdaptations[2], mockAdaptations[3]],
    completionCriteria: 'Complete all exercises with proper form and effort',
    points: 40
  }
];

export const mockLearningModules: LearningModule[] = [
  {
    id: 'module-1',
    title: 'Adaptive Technology Basics',
    description: 'Learn to use switch controls, adaptive keyboards, and assistive devices for learning.',
    category: 'life-skills',
    difficulty: 'beginner',
    estimatedDuration: 45,
    activities: [mockActivities[0], mockActivities[1]],
    prerequisites: [],
    rewards: [mockRewards[0]],
    isAccessible: true,
    accessibilityFeatures: [
      'Switch control compatibility',
      'High contrast visual mode',
      'Adaptive input device support',
      'Eye-tracking navigation',
      'Progress saving and resuming'
    ]
  },
  {
    id: 'module-2',
    title: 'Basic Math Operations',
    description: 'Introduction to addition and subtraction with visual aids and interactive exercises.',
    category: 'math',
    difficulty: 'beginner',
    estimatedDuration: 35,
    activities: [mockActivities[2]],
    prerequisites: [],
    rewards: [mockRewards[1]],
    isAccessible: true,
    accessibilityFeatures: [
      'Visual number representations',
      'Audio instructions',
      'Touch and click adaptations',
      'Color-coded problem solving'
    ]
  },
  {
    id: 'module-3',
    title: 'Physical Therapy Integration',
    description: 'Guided physical therapy exercises and motor skill development activities.',
    category: 'life-skills',
    difficulty: 'intermediate',
    estimatedDuration: 30,
    activities: [mockActivities[4]],
    prerequisites: ['module-1'],
    rewards: [mockRewards[2]],
    isAccessible: true,
    accessibilityFeatures: [
      'Adaptive exercise modifications',
      'Visual movement guides',
      'Progress tracking for motor skills',
      'Therapist remote monitoring'
    ]
  },
  {
    id: 'module-4',
    title: 'Social Skills Training',
    description: 'Learn appropriate social interactions through video scenarios and role-playing activities.',
    category: 'social-skills',
    difficulty: 'intermediate',
    estimatedDuration: 50,
    activities: [mockActivities[3]],
    prerequisites: [],
    rewards: [mockRewards[2]],
    isAccessible: true,
    accessibilityFeatures: [
      'Closed captions on all videos',
      'Multiple response formats',
      'Cultural adaptation options',
      'Peer interaction simulations'
    ]
  },
  {
    id: 'module-5',
    title: 'Motor Skills Development',
    description: 'Comprehensive activities for fine and gross motor skill improvement with adaptive equipment.',
    category: 'life-skills',
    difficulty: 'beginner',
    estimatedDuration: 25,
    activities: [mockActivities[4]],
    prerequisites: [],
    rewards: [mockRewards[3]],
    isAccessible: true,
    accessibilityFeatures: [
      'Adaptive equipment integration',
      'Multiple accessibility input methods',
      'Progressive difficulty levels',
      'Physical therapy guidance integration'
    ]
  }
];