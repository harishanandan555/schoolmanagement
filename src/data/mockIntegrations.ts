import { Integration, AIInsight } from '../types';

export const mockIntegrations: Integration[] = [
  {
    id: 'integration-1',
    name: 'Google Workspace for Education',
    type: 'sso',
    provider: 'Google',
    status: 'active',
    configuration: {
      domain: 'lincoln.edu',
      clientId: 'google-client-123',
      autoProvisioning: true,
      roleMapping: {
        'student': 'student',
        'teacher': 'teacher',
        'admin': 'admin'
      }
    },
    lastSync: '2025-01-15T08:00:00Z'
  },
  {
    id: 'integration-2',
    name: 'PowerSchool SIS',
    type: 'sis',
    provider: 'PowerSchool',
    status: 'active',
    configuration: {
      apiEndpoint: 'https://lincoln.powerschool.com/ws',
      syncSchedule: 'daily',
      dataFields: ['student_info', 'enrollment', 'grades', 'attendance']
    },
    lastSync: '2025-01-15T06:00:00Z'
  },
  {
    id: 'integration-3',
    name: 'Zoom for Education',
    type: 'video-conferencing',
    provider: 'Zoom',
    status: 'active',
    configuration: {
      accountId: 'zoom-edu-456',
      autoCreateMeetings: true,
      recordingSetting: 'cloud',
      waitingRoom: true
    },
    lastSync: '2025-01-15T09:30:00Z'
  },
  {
    id: 'integration-4',
    name: 'Google Calendar',
    type: 'calendar',
    provider: 'Google',
    status: 'active',
    configuration: {
      calendarId: 'lincoln-special-ed@lincoln.edu',
      syncEvents: true,
      reminderSettings: {
        email: true,
        popup: true,
        defaultReminder: 30
      }
    },
    lastSync: '2025-01-15T10:15:00Z'
  }
];

export const mockAIInsights: AIInsight[] = [
  {
    id: 'insight-1',
    studentId: 'student-1',
    type: 'intervention-recommendation',
    title: 'Recommend Increased Physical Therapy Frequency',
    description: 'Based on progress data, Alex would benefit from increasing PT sessions from 2x to 3x per week. Current strength gains suggest readiness for more intensive intervention.',
    confidence: 87,
    actionItems: [
      'Schedule additional PT session',
      'Update IEP service hours',
      'Coordinate with insurance for approval',
      'Monitor progress for 4 weeks'
    ],
    generatedAt: '2025-01-15T12:00:00Z',
    status: 'new'
  },
  {
    id: 'insight-2',
    studentId: 'student-1',
    type: 'progress-prediction',
    title: 'Fine Motor Goal Achievement Prediction',
    description: 'Current progress trajectory indicates Alex will achieve fine motor IEP goal 3 weeks ahead of schedule. Consider advancing to next skill level.',
    confidence: 92,
    actionItems: [
      'Prepare advanced fine motor activities',
      'Update goal targets',
      'Inform parents of accelerated progress',
      'Document achievement for IEP review'
    ],
    generatedAt: '2025-01-14T15:30:00Z',
    reviewedBy: 'teacher-1',
    status: 'reviewed'
  },
  {
    id: 'insight-3',
    studentId: 'student-2',
    type: 'risk-alert',
    title: 'Potential Regression in Mobility Skills',
    description: 'Maya has shown decreased participation in mobility activities over the past 2 weeks. Early intervention recommended to prevent skill regression.',
    confidence: 78,
    actionItems: [
      'Schedule immediate PT consultation',
      'Review current accommodation effectiveness',
      'Check for equipment issues',
      'Increase motivational supports'
    ],
    generatedAt: '2025-01-13T09:45:00Z',
    status: 'new'
  },
  {
    id: 'insight-4',
    studentId: 'student-2',
    type: 'intervention-recommendation',
    title: 'Assistive Technology Trial Recommendation',
    description: 'Maya\'s communication patterns suggest she would benefit from trialing an eye-gaze communication device. High success probability based on similar student profiles.',
    confidence: 85,
    actionItems: [
      'Contact AT specialist for evaluation',
      'Schedule device trial period',
      'Prepare family training materials',
      'Document baseline communication data'
    ],
    generatedAt: '2025-01-12T11:20:00Z',
    reviewedBy: 'therapist-1',
    status: 'implemented'
  }
];