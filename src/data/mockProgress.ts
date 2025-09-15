import { ProgressEntry, StudentAnalytics } from '../types';

export const mockProgressEntries: ProgressEntry[] = [
  {
    id: 'progress-1',
    studentId: 'student-1',
    goalId: 'goal-1',
    activityId: 'activity-1',
    date: '2025-01-15T10:30:00Z',
    score: 85,
    notes: 'Alex showed great improvement in sight word recognition. Correctly identified 17 out of 20 words on first attempt.',
    recordedBy: 'teacher-1',
    sessionDuration: 25
  },
  {
    id: 'progress-2',
    studentId: 'student-1',
    goalId: 'goal-2',
    date: '2025-01-14T14:15:00Z',
    notes: 'Maintained focus for 18 minutes during independent reading. Used fidget tool appropriately when feeling restless.',
    recordedBy: 'teacher-1',
    sessionDuration: 20
  },
  {
    id: 'progress-3',
    studentId: 'student-1',
    activityId: 'activity-2',
    date: '2025-01-13T11:00:00Z',
    score: 92,
    notes: 'Excellent progress in phonics blending. Successfully blended 11 out of 12 three-letter words.',
    recordedBy: 'therapist-2',
    sessionDuration: 30
  },
  {
    id: 'progress-4',
    studentId: 'student-2',
    goalId: 'goal-3',
    date: '2025-01-15T13:45:00Z',
    notes: 'Maya initiated conversation with two different peers during free play. Showed interest in group activities.',
    recordedBy: 'teacher-2',
    sessionDuration: 45
  },
  {
    id: 'progress-5',
    studentId: 'student-2',
    goalId: 'goal-4',
    activityId: 'activity-5',
    date: '2025-01-14T09:30:00Z',
    score: 78,
    notes: 'Fine motor skills showing steady improvement. Letter formation is more consistent, especially with letters A, B, C.',
    recordedBy: 'therapist-1',
    sessionDuration: 40
  },
  {
    id: 'progress-6',
    studentId: 'student-1',
    goalId: 'goal-1',
    date: '2025-01-12T15:20:00Z',
    score: 88,
    notes: 'Reading fluency at 75 words per minute with 87% accuracy. Close to meeting target!',
    recordedBy: 'teacher-1',
    sessionDuration: 35
  },
  {
    id: 'progress-7',
    studentId: 'student-2',
    goalId: 'goal-3',
    date: '2025-01-11T10:15:00Z',
    notes: 'Maya successfully participated in small group activity for 15 minutes. Requested help appropriately.',
    recordedBy: 'teacher-2',
    sessionDuration: 30
  }
];

export const mockStudentAnalytics: StudentAnalytics[] = [
  {
    studentId: 'student-1',
    period: 'month',
    overallProgress: 72,
    goalProgress: {
      'goal-1': 65,
      'goal-2': 78
    },
    activityEngagement: 85,
    streakDays: 12,
    totalPointsEarned: 1250,
    badgesEarned: [
      {
        id: 'reward-1',
        name: 'Reading Star',
        type: 'badge',
        description: 'Earned by completing 5 reading activities',
        iconUrl: 'https://images.pexels.com/photos/1319854/pexels-photo-1319854.jpeg?auto=compress&cs=tinysrgb&w=100',
        criteria: 'Complete 5 reading activities with 80% accuracy'
      }
    ],
    areasOfImprovement: [
      'Reading fluency speed',
      'Sustained attention during longer tasks',
      'Following multi-step instructions'
    ],
    strengths: [
      'Sight word recognition',
      'Use of assistive tools',
      'Positive attitude toward learning',
      'Strong phonics foundation'
    ],
    recommendations: [
      'Continue daily sight word practice',
      'Increase independent reading time gradually',
      'Incorporate movement breaks every 15 minutes',
      'Use visual schedules for complex tasks'
    ]
  },
  {
    studentId: 'student-2',
    period: 'month',
    overallProgress: 58,
    goalProgress: {
      'goal-3': 42,
      'goal-4': 55
    },
    activityEngagement: 73,
    streakDays: 8,
    totalPointsEarned: 890,
    badgesEarned: [],
    areasOfImprovement: [
      'Initiating social interactions',
      'Letter formation consistency',
      'Transitions between activities',
      'Expressing needs verbally'
    ],
    strengths: [
      'Following visual schedules',
      'Responding to sensory breaks',
      'Interest in hands-on activities',
      'Strong visual processing skills'
    ],
    recommendations: [
      'Practice social scripts during structured activities',
      'Use writing supports like pencil grips',
      'Provide transition warnings with visual cues',
      'Continue sensory break schedule'
    ]
  }
];