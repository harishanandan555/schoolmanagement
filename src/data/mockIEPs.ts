import { IEP, IEPGoal, TherapyService, Milestone } from '../types';

const mockMilestones: Milestone[] = [
  {
    id: 'milestone-1',
    title: 'Recognize 50 sight words',
    description: 'Student will identify common sight words from flashcards',
    targetDate: '2025-03-15T00:00:00Z',
    isCompleted: true,
    completedDate: '2025-03-10T00:00:00Z',
    notes: 'Exceeded expectation by recognizing 65 words'
  },
  {
    id: 'milestone-2',
    title: 'Read simple sentences',
    description: 'Student will read 3-word sentences with 80% accuracy',
    targetDate: '2025-04-15T00:00:00Z',
    isCompleted: false
  },
  {
    id: 'milestone-3',
    title: 'Stay focused for 15 minutes',
    description: 'Student will remain on-task during independent work',
    targetDate: '2025-02-28T00:00:00Z',
    isCompleted: true,
    completedDate: '2025-02-25T00:00:00Z',
    notes: 'Great improvement with fidget tools'
  }
];

export const mockIEPGoals: IEPGoal[] = [
  {
    id: 'goal-1',
    title: 'Fine Motor Skills Development',
    description: 'Student will improve fine motor control by successfully using adaptive keyboard for 15 minutes with 80% accuracy in typing tasks.',
    category: 'academic',
    targetDate: '2025-06-15T00:00:00Z',
    status: 'in-progress',
    progress: 65,
    milestones: [mockMilestones[0], mockMilestones[1]],
    assignedTherapist: 'therapist-2',
    createdBy: 'teacher-1',
    createdAt: '2024-09-01T08:00:00Z',
    updatedAt: '2025-01-15T10:30:00Z'
  },
  {
    id: 'goal-2',
    title: 'Gross Motor Mobility',
    description: 'Student will demonstrate improved wheelchair navigation by independently maneuvering through classroom obstacles in under 2 minutes.',
    category: 'motor',
    targetDate: '2025-05-30T00:00:00Z',
    status: 'in-progress',
    progress: 78,
    milestones: [mockMilestones[2]],
    assignedTherapist: 'therapist-1',
    createdBy: 'teacher-1',
    createdAt: '2024-09-01T08:00:00Z',
    updatedAt: '2025-01-15T11:00:00Z'
  },
  {
    id: 'goal-3',
    title: 'Adaptive Technology Proficiency',
    description: 'Student will demonstrate proficiency with switch-activated communication device by making 10 appropriate requests per day.',
    category: 'communication',
    targetDate: '2025-06-01T00:00:00Z',
    status: 'in-progress',
    progress: 42,
    milestones: [],
    assignedTherapist: 'therapist-1',
    createdBy: 'teacher-2',
    createdAt: '2024-09-15T08:00:00Z',
    updatedAt: '2025-01-14T09:15:00Z'
  },
  {
    id: 'goal-4',
    title: 'Physical Therapy Goals',
    description: 'Student will increase upper body strength and range of motion through structured physical therapy exercises, showing 20% improvement in standardized assessments.',
    category: 'motor',
    targetDate: '2025-05-15T00:00:00Z',
    status: 'in-progress',
    progress: 55,
    milestones: [],
    assignedTherapist: 'therapist-1',
    createdBy: 'teacher-2',
    createdAt: '2024-09-15T08:00:00Z',
    updatedAt: '2025-01-12T14:20:00Z'
  }
];

export const mockTherapyServices: TherapyService[] = [
  {
    id: 'service-1',
    type: 'speech',
    frequency: '2 times per week',
    duration: 30,
    provider: 'therapist-2',
    location: 'therapy-room',
    startDate: '2024-09-01T00:00:00Z',
    endDate: '2025-06-15T00:00:00Z'
  },
  {
    id: 'service-2',
    type: 'occupational',
    frequency: '1 time per week',
    duration: 45,
    provider: 'therapist-1',
    location: 'therapy-room',
    startDate: '2024-09-01T00:00:00Z',
    endDate: '2025-06-15T00:00:00Z'
  },
  {
    id: 'service-3',
    type: 'behavioral',
    frequency: '3 times per week',
    duration: 30,
    provider: 'therapist-1',
    location: 'classroom',
    startDate: '2024-09-15T00:00:00Z',
    endDate: '2025-06-01T00:00:00Z'
  }
];

export const mockIEPs: IEP[] = [
  {
    id: 'iep-1',
    studentId: 'student-1',
    schoolYear: '2024-2025',
    startDate: '2024-09-01T00:00:00Z',
    endDate: '2025-06-15T00:00:00Z',
    goals: [mockIEPGoals[0], mockIEPGoals[1]],
    accommodations: [
      'Adaptive keyboard and mouse setup',
      'Wheelchair accessible desk height',
      'Switch-activated learning devices',
      'Extended time for physical tasks (2x)',
      'Occupational therapy consultation',
      'Physical therapy equipment access'
    ],
    services: [mockTherapyServices[0], mockTherapyServices[1]],
    meetingSchedule: ['2024-11-15', '2025-02-15', '2025-05-15'],
    status: 'active',
    lastReviewDate: '2024-11-15T00:00:00Z',
    nextReviewDate: '2025-02-15T00:00:00Z',
    createdBy: 'teacher-1',
    teamMembers: ['teacher-1', 'parent-1', 'therapist-1', 'therapist-2', 'admin-1']
  },
  {
    id: 'iep-2',
    studentId: 'student-2',
    schoolYear: '2024-2025',
    startDate: '2024-09-15T00:00:00Z',
    endDate: '2025-06-01T00:00:00Z',
    goals: [mockIEPGoals[2], mockIEPGoals[3]],
    accommodations: [
      'Wheelchair accessible classroom layout',
      'Adaptive physical education program',
      'Modified writing and drawing tools',
      'Physical therapy integration in daily schedule',
      'Bathroom assistance and scheduling',
      'Mobility equipment maintenance support'
    ],
    services: [mockTherapyServices[2]],
    meetingSchedule: ['2024-12-01', '2025-03-01', '2025-06-01'],
    status: 'active',
    lastReviewDate: '2024-12-01T00:00:00Z',
    nextReviewDate: '2025-03-01T00:00:00Z',
    createdBy: 'teacher-2',
    teamMembers: ['teacher-2', 'parent-2', 'therapist-1', 'admin-1']
  }
];