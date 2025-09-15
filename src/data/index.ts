// Export all mock data
export * from './mockUsers';
export * from './mockIEPs';
export * from './mockCommunication';
export * from './mockLearning';
export * from './mockProgress';
export * from './mockResources';
export * from './mockEvents';
export * from './mockCompliance';
export * from './mockAssistiveTech';
export * from './mockTherapy';
export * from './mockIntegrations';
export * from './mockAccommodations';
export * from './mockFunding';

// Combined exports for convenience
import { mockUsers, mockStudents, mockSchools } from './mockUsers';
import { mockIEPs, mockIEPGoals, mockTherapyServices } from './mockIEPs';
import { mockMessages, mockNotifications } from './mockCommunication';
import { mockLearningModules, mockActivities, mockRewards } from './mockLearning';
import { mockProgressEntries, mockStudentAnalytics } from './mockProgress';
import { mockResources, mockServiceProviders } from './mockResources';
import { mockEvents } from './mockEvents';
import { mockComplianceReports } from './mockCompliance';
import { mockAssistiveTechnology, mockStudentATAssignments } from './mockAssistiveTech';
import { mockTherapySessions, mockMedicalInformation } from './mockTherapy';
import { mockIntegrations, mockAIInsights } from './mockIntegrations';
import { mockAccommodationChecklists } from './mockAccommodations';
import { mockFundingSources, mockGrantApplications } from './mockFunding';

export const mockData = {
  users: mockUsers,
  students: mockStudents,
  schools: mockSchools,
  ieps: mockIEPs,
  goals: mockIEPGoals,
  therapyServices: mockTherapyServices,
  messages: mockMessages,
  notifications: mockNotifications,
  learningModules: mockLearningModules,
  activities: mockActivities,
  rewards: mockRewards,
  progressEntries: mockProgressEntries,
  studentAnalytics: mockStudentAnalytics,
  resources: mockResources,
  serviceProviders: mockServiceProviders,
  events: mockEvents,
  complianceReports: mockComplianceReports,
  assistiveTechnology: mockAssistiveTechnology,
  studentATAssignments: mockStudentATAssignments,
  therapySessions: mockTherapySessions,
  medicalInformation: mockMedicalInformation,
  integrations: mockIntegrations,
  aiInsights: mockAIInsights,
  accommodationChecklists: mockAccommodationChecklists,
  fundingSources: mockFundingSources,
  grantApplications: mockGrantApplications
};

// Utility functions for data manipulation
export const getStudentById = (id: string) => mockStudents.find(student => student.id === id);
export const getUserById = (id: string) => mockUsers.find(user => user.id === id);
export const getIEPByStudentId = (studentId: string) => mockIEPs.find(iep => iep.studentId === studentId);
export const getMessagesForUser = (userId: string) => 
  mockMessages.filter(msg => 
    msg.senderId === userId || msg.recipientIds.includes(userId)
  );
export const getNotificationsForUser = (userId: string) => 
  mockNotifications.filter(notif => notif.userId === userId);
export const getProgressForStudent = (studentId: string) => 
  mockProgressEntries.filter(entry => entry.studentId === studentId);
export const getEventsForUser = (userId: string) => 
  mockEvents.filter(event => 
    event.organizerId === userId || event.attendeeIds.includes(userId)
  );