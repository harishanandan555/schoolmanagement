import { Event } from '../types';

export const mockEvents: Event[] = [
  {
    id: 'event-1',
    title: 'Alex Smith - IEP Annual Review',
    description: 'Annual review meeting to assess Alex\'s progress and update IEP goals for the upcoming year.',
    type: 'iep-meeting',
    startDate: '2025-01-22T15:00:00Z',
    endDate: '2025-01-22T16:30:00Z',
    location: 'Lincoln Elementary - Conference Room B',
    organizerId: 'teacher-1',
    attendeeIds: ['parent-1', 'teacher-1', 'therapist-1', 'therapist-2', 'admin-1'],
    studentId: 'student-1',
    meetingLink: 'https://zoom.us/j/123456789',
    agenda: [
      'Review current IEP goals and progress',
      'Discuss assessment results',
      'Set new goals for next year',
      'Review accommodation needs',
      'Plan transition services if applicable'
    ],
    status: 'scheduled',
    reminders: ['2025-01-21T15:00:00Z', '2025-01-22T14:00:00Z']
  },
  {
    id: 'event-2',
    title: 'Maya Williams - Parent Conference',
    description: 'Quarterly parent conference to discuss Maya\'s social and academic progress.',
    type: 'parent-conference',
    startDate: '2025-01-25T16:00:00Z',
    endDate: '2025-01-25T16:45:00Z',
    location: 'Lincoln Elementary - Room 205',
    organizerId: 'teacher-2',
    attendeeIds: ['parent-2', 'teacher-2'],
    studentId: 'student-2',
    agenda: [
      'Review academic progress in all subjects',
      'Discuss social interaction improvements',
      'Plan home-school collaboration strategies',
      'Address any concerns'
    ],
    status: 'scheduled',
    reminders: ['2025-01-24T16:00:00Z']
  },
  {
    id: 'event-3',
    title: 'Alex Smith - Speech Therapy Session',
    description: 'Individual speech therapy session focusing on articulation and phonics.',
    type: 'therapy-session',
    startDate: '2025-01-17T10:00:00Z',
    endDate: '2025-01-17T10:30:00Z',
    location: 'Speech Therapy Room',
    organizerId: 'therapist-2',
    attendeeIds: ['therapist-2', 'student-1'],
    studentId: 'student-1',
    status: 'completed',
    reminders: []
  },
  {
    id: 'event-4',
    title: 'Maya Williams - Occupational Therapy Session',
    description: 'Weekly OT session working on fine motor skills and sensory processing.',
    type: 'therapy-session',
    startDate: '2025-01-18T14:00:00Z',
    endDate: '2025-01-18T14:45:00Z',
    location: 'OT Room',
    organizerId: 'therapist-1',
    attendeeIds: ['therapist-1', 'student-2'],
    studentId: 'student-2',
    status: 'completed',
    reminders: []
  },
  {
    id: 'event-5',
    title: 'Special Education Professional Development',
    description: 'District-wide training on new IEP compliance requirements and best practices.',
    type: 'school-event',
    startDate: '2025-01-25T09:00:00Z',
    endDate: '2025-01-25T12:00:00Z',
    location: 'District Office - Main Auditorium',
    organizerId: 'admin-1',
    attendeeIds: ['admin-1', 'teacher-1', 'teacher-2', 'therapist-1', 'therapist-2'],
    agenda: [
      'IDEA compliance updates',
      'New documentation requirements',
      'Technology tools for IEP management',
      'Q&A session'
    ],
    status: 'scheduled',
    reminders: ['2025-01-24T09:00:00Z']
  },
  {
    id: 'event-6',
    title: 'Alex Smith - Progress Review Meeting',
    description: 'Mid-quarter meeting to review Alex\'s progress on current IEP goals.',
    type: 'iep-meeting',
    startDate: '2025-02-15T14:30:00Z',
    endDate: '2025-02-15T15:30:00Z',
    location: 'Lincoln Elementary - Conference Room A',
    organizerId: 'teacher-1',
    attendeeIds: ['parent-1', 'teacher-1', 'therapist-2'],
    studentId: 'student-1',
    meetingLink: 'https://zoom.us/j/987654321',
    agenda: [
      'Review progress data',
      'Discuss any needed goal modifications',
      'Plan for remaining quarter',
      'Parent input and concerns'
    ],
    status: 'scheduled',
    reminders: ['2025-02-14T14:30:00Z']
  }
];