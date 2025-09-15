import { Message, Notification, Attachment } from '../types';

export const mockAttachments: Attachment[] = [
  {
    id: 'att-1',
    fileName: 'reading_progress_report.pdf',
    fileType: 'application/pdf',
    fileSize: 245760,
    url: '/documents/reading_progress_report.pdf'
  },
  {
    id: 'att-2',
    fileName: 'behavior_chart.jpg',
    fileType: 'image/jpeg',
    fileSize: 156432,
    url: '/images/behavior_chart.jpg'
  },
  {
    id: 'att-3',
    fileName: 'speech_exercises.docx',
    fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: 87456,
    url: '/documents/speech_exercises.docx'
  }
];

export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    senderId: 'teacher-1',
    recipientIds: ['parent-1'],
    subject: 'Alex\'s Reading Progress Update',
    content: 'Hi David,\n\nI wanted to share some exciting news about Alex\'s reading progress! This week, he successfully completed his sight word milestone and is now working on simple sentences. His focus has also improved significantly with the fidget tools we introduced.\n\nI\'ve attached his latest progress report for your review. Let\'s schedule a quick call to discuss his next steps.\n\nBest regards,\nMichael Chen',
    timestamp: '2025-01-15T14:30:00Z',
    isRead: true,
    attachments: [mockAttachments[0]],
    messageType: 'progress-update',
    studentId: 'student-1'
  },
  {
    id: 'msg-2',
    senderId: 'parent-1',
    recipientIds: ['teacher-1', 'therapist-2'],
    subject: 'Request for IEP Meeting',
    content: 'Hello,\n\nI would like to request an IEP meeting to discuss Alex\'s speech therapy goals. We\'ve noticed some improvements at home and would like to explore additional strategies.\n\nMy availability is:\n- Monday 1/20 after 3 PM\n- Wednesday 1/22 after 2 PM\n- Friday 1/24 after 3 PM\n\nPlease let me know what works best.\n\nThank you,\nDavid Smith',
    timestamp: '2025-01-14T18:45:00Z',
    isRead: false,
    messageType: 'meeting-request',
    studentId: 'student-1'
  },
  {
    id: 'msg-3',
    senderId: 'therapist-1',
    recipientIds: ['parent-2', 'teacher-2'],
    subject: 'Maya\'s Sensory Break Strategies',
    content: 'Hello Lisa and Emily,\n\nI wanted to share some new sensory break strategies that have been working well with Maya during our sessions. I\'ve attached a document with detailed instructions and visual cues.\n\nThese techniques can be used both at home and in the classroom when Maya shows signs of sensory overload.\n\nPlease let me know if you have any questions!\n\nBest,\nDr. Amanda Thompson',
    timestamp: '2025-01-13T11:20:00Z',
    isRead: true,
    attachments: [mockAttachments[2]],
    messageType: 'general',
    studentId: 'student-2'
  },
  {
    id: 'msg-4',
    senderId: 'admin-1',
    recipientIds: ['teacher-1', 'teacher-2', 'parent-1', 'parent-2'],
    subject: 'Upcoming IEP Compliance Training',
    content: 'Dear Team,\n\nWe have scheduled a mandatory IEP compliance training session for all team members. This training will cover the latest updates to IDEA requirements and our district procedures.\n\nDate: January 25, 2025\nTime: 9:00 AM - 12:00 PM\nLocation: Lincoln Elementary Conference Room A\n\nPlease confirm your attendance by replying to this message.\n\nThank you,\nSarah Johnson\nPrincipal',
    timestamp: '2025-01-12T09:00:00Z',
    isRead: true,
    messageType: 'general'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'parent-1',
    type: 'goal-achieved',
    title: 'Goal Milestone Achieved!',
    message: 'Alex has successfully completed the "Recognize 50 sight words" milestone. Great job!',
    timestamp: '2025-01-15T16:00:00Z',
    isRead: false,
    actionUrl: '/student/student-1/progress',
    priority: 'medium'
  },
  {
    id: 'notif-2',
    userId: 'teacher-1',
    type: 'iep-meeting',
    title: 'IEP Meeting Scheduled',
    message: 'IEP meeting for Alex Smith has been scheduled for January 22, 2025 at 3:00 PM.',
    timestamp: '2025-01-14T20:30:00Z',
    isRead: true,
    actionUrl: '/calendar/event-123',
    priority: 'high'
  },
  {
    id: 'notif-3',
    userId: 'parent-2',
    type: 'progress-update',
    title: 'Weekly Progress Report Available',
    message: 'Maya\'s weekly progress report is now available for review.',
    timestamp: '2025-01-14T15:00:00Z',
    isRead: false,
    actionUrl: '/student/student-2/reports',
    priority: 'medium'
  },
  {
    id: 'notif-4',
    userId: 'therapist-1',
    type: 'system',
    title: 'Session Documentation Due',
    message: 'Please complete documentation for your therapy sessions from this week.',
    timestamp: '2025-01-13T17:00:00Z',
    isRead: true,
    actionUrl: '/therapist/documentation',
    priority: 'high'
  },
  {
    id: 'notif-5',
    userId: 'admin-1',
    type: 'system',
    title: 'Monthly Compliance Report Ready',
    message: 'The monthly IEP compliance report has been generated and is ready for review.',
    timestamp: '2025-01-12T08:00:00Z',
    isRead: false,
    actionUrl: '/admin/reports',
    priority: 'low'
  }
];