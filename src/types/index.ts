// User Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'teacher' | 'parent' | 'student' | 'therapist';
  schoolId?: string;
  avatar?: string;
  createdAt: string;
  lastLogin: string;
  isActive: boolean;
}

export interface Student extends User {
  gradeLevel: string;
  disabilities: string[];
  accommodations: string[];
  parentIds: string[];
  teacherIds: string[];
  therapistIds: string[];
  currentIEP?: string;
}

export interface School {
  id: string;
  name: string;
  district: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  principalId: string;
  studentCount: number;
  teacherCount: number;
}

// IEP Types
export interface IEPGoal {
  id: string;
  title: string;
  description: string;
  category: 'academic' | 'behavioral' | 'communication' | 'social' | 'motor';
  targetDate: string;
  status: 'not-started' | 'in-progress' | 'achieved' | 'modified';
  progress: number; // 0-100
  milestones: Milestone[];
  assignedTherapist?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  isCompleted: boolean;
  completedDate?: string;
  notes?: string;
}

export interface IEP {
  id: string;
  studentId: string;
  schoolYear: string;
  startDate: string;
  endDate: string;
  goals: IEPGoal[];
  accommodations: string[];
  services: TherapyService[];
  meetingSchedule: string[];
  status: 'draft' | 'active' | 'completed' | 'expired';
  lastReviewDate: string;
  nextReviewDate: string;
  createdBy: string;
  teamMembers: string[];
}

export interface TherapyService {
  id: string;
  type: 'speech' | 'occupational' | 'physical' | 'behavioral';
  frequency: string;
  duration: number; // minutes
  provider: string;
  location: 'classroom' | 'therapy-room' | 'home';
  startDate: string;
  endDate: string;
}

// Communication Types
export interface Message {
  id: string;
  senderId: string;
  recipientIds: string[];
  subject: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  attachments?: Attachment[];
  messageType: 'general' | 'progress-update' | 'meeting-request' | 'urgent';
  studentId?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'iep-meeting' | 'progress-update' | 'goal-achieved' | 'message' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
  priority: 'low' | 'medium' | 'high';
}

export interface Attachment {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  url: string;
}

// Learning & Therapy Types
export interface LearningModule {
  id: string;
  title: string;
  description: string;
  category: 'math' | 'reading' | 'speech' | 'social-skills' | 'life-skills';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: number; // minutes
  activities: Activity[];
  prerequisites?: string[];
  rewards: Reward[];
  isAccessible: boolean;
  accessibilityFeatures: string[];
}

export interface Activity {
  id: string;
  title: string;
  type: 'quiz' | 'game' | 'exercise' | 'video' | 'interactive';
  content: any;
  instructions: string;
  adaptations: Adaptation[];
  completionCriteria: string;
  points: number;
}

export interface Adaptation {
  type: 'visual' | 'auditory' | 'motor' | 'cognitive';
  description: string;
  settings: Record<string, any>;
}

export interface Reward {
  id: string;
  name: string;
  type: 'badge' | 'certificate' | 'points' | 'avatar';
  description: string;
  iconUrl: string;
  criteria: string;
}

// Progress & Analytics Types
export interface ProgressEntry {
  id: string;
  studentId: string;
  goalId?: string;
  activityId?: string;
  date: string;
  score?: number;
  notes: string;
  recordedBy: string;
  evidenceAttachments?: Attachment[];
  sessionDuration?: number;
}

export interface StudentAnalytics {
  studentId: string;
  period: 'week' | 'month' | 'quarter' | 'year';
  overallProgress: number;
  goalProgress: Record<string, number>;
  activityEngagement: number;
  streakDays: number;
  totalPointsEarned: number;
  badgesEarned: Reward[];
  areasOfImprovement: string[];
  strengths: string[];
  recommendations: string[];
}

// Resource Types
export interface Resource {
  id: string;
  title: string;
  description: string;
  category: 'parent-guide' | 'therapy-technique' | 'government-program' | 'educational';
  tags: string[];
  contentType: 'article' | 'video' | 'pdf' | 'website';
  url?: string;
  content?: string;
  author: string;
  publishedDate: string;
  rating: number;
  state?: string; // for state-specific resources
  isVerified: boolean;
}

export interface ServiceProvider {
  id: string;
  name: string;
  type: 'therapy-center' | 'private-practice' | 'clinic' | 'support-group';
  services: string[];
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  email?: string;
  website?: string;
  rating: number;
  acceptsInsurance: boolean;
  insuranceTypes: string[];
  languages: string[];
  specializations: string[];
}

// Event Types
export interface Event {
  id: string;
  title: string;
  description: string;
  type: 'iep-meeting' | 'parent-conference' | 'therapy-session' | 'school-event';
  startDate: string;
  endDate: string;
  location: string;
  organizerId: string;
  attendeeIds: string[];
  studentId?: string;
  meetingLink?: string;
  agenda?: string[];
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  reminders: string[]; // ISO date strings
}

// Compliance & Reporting Types
export interface ComplianceReport {
  id: string;
  schoolId: string;
  reportType: 'IDEA' | 'Section504' | 'ADA' | 'state-audit';
  period: string;
  generatedBy: string;
  generatedAt: string;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  data: {
    totalStudents: number;
    activeIEPs: number;
    complianceRate: number;
    violations: ComplianceViolation[];
    recommendations: string[];
  };
  exportFormats: ('PDF' | 'Excel' | 'CSV')[];
}

export interface ComplianceViolation {
  id: string;
  type: 'missing-documentation' | 'overdue-review' | 'accommodation-gap';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  studentId?: string;
  dueDate: string;
  resolved: boolean;
}

// Assistive Technology Types
export interface AssistiveTechnology {
  id: string;
  name: string;
  type: 'mobility' | 'communication' | 'computer-access' | 'environmental-control';
  manufacturer: string;
  model: string;
  description: string;
  compatibility: string[];
  setupInstructions: string;
  maintenanceSchedule: string;
  cost: number;
  fundingSources: string[];
}

export interface StudentATAssignment {
  id: string;
  studentId: string;
  technologyId: string;
  assignedDate: string;
  status: 'trial' | 'approved' | 'active' | 'discontinued';
  proficiencyLevel: number; // 0-100
  trainingCompleted: boolean;
  notes: string;
}

// Therapy & Medical Types
export interface TherapySession {
  id: string;
  studentId: string;
  therapistId: string;
  type: 'physical' | 'occupational' | 'speech' | 'behavioral';
  scheduledDate: string;
  duration: number;
  location: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  goals: string[];
  activities: string[];
  progress: string;
  homeExercises: string[];
  nextSession?: string;
}

export interface MedicalInformation {
  id: string;
  studentId: string;
  diagnosis: string[];
  medications: Medication[];
  allergies: string[];
  emergencyContacts: EmergencyContact[];
  medicalRestrictions: string[];
  equipmentNeeds: string[];
  lastUpdated: string;
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  administrationTime: string[];
  sideEffects: string[];
  prescribedBy: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  isPrimary: boolean;
}

// Integration Types
export interface Integration {
  id: string;
  name: string;
  type: 'sso' | 'sis' | 'lms' | 'calendar' | 'video-conferencing';
  provider: string;
  status: 'active' | 'inactive' | 'error';
  configuration: Record<string, any>;
  lastSync: string;
}

// AI Insights Types
export interface AIInsight {
  id: string;
  studentId: string;
  type: 'intervention-recommendation' | 'progress-prediction' | 'risk-alert';
  title: string;
  description: string;
  confidence: number; // 0-100
  actionItems: string[];
  generatedAt: string;
  reviewedBy?: string;
  status: 'new' | 'reviewed' | 'implemented' | 'dismissed';
}

// Accommodation Types
export interface AccommodationChecklist {
  id: string;
  studentId: string;
  classroomId: string;
  teacherId: string;
  accommodations: AccommodationItem[];
  lastReviewed: string;
  nextReview: string;
  status: 'current' | 'needs-update' | 'expired';
}

export interface AccommodationItem {
  id: string;
  description: string;
  category: 'physical-environment' | 'instructional' | 'assessment' | 'behavioral';
  isImplemented: boolean;
  implementationNotes: string;
  effectiveness: number; // 1-5 scale
  lastChecked: string;
}

// Funding & Financial Types
export interface FundingSource {
  id: string;
  name: string;
  type: 'federal' | 'state' | 'local' | 'private' | 'insurance';
  description: string;
  eligibilityRequirements: string[];
  applicationDeadline?: string;
  maxAmount?: number;
  contactInfo: {
    organization: string;
    phone: string;
    email: string;
    website: string;
  };
}

export interface GrantApplication {
  id: string;
  studentId: string;
  fundingSourceId: string;
  requestedAmount: number;
  purpose: string;
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'denied';
  submittedDate?: string;
  decisionDate?: string;
  notes: string;
}

// Transportation Types
export interface TransportationPlan {
  id: string;
  studentId: string;
  transportationType: 'bus' | 'van' | 'car' | 'wheelchair-accessible-bus' | 'specialized-transport';
  pickupLocation: string;
  dropoffLocation: string;
  pickupTime: string;
  dropoffTime: string;
  driverId: string;
  vehicleId: string;
  accommodations: string[];
  emergencyProcedures: string[];
  status: 'active' | 'inactive' | 'temporary';
  effectiveDate: string;
  expirationDate?: string;
}

export interface Vehicle {
  id: string;
  type: 'bus' | 'van' | 'car';
  capacity: number;
  wheelchairAccessible: boolean;
  liftType?: 'hydraulic' | 'electric' | 'ramp';
  safetyFeatures: string[];
  maintenanceSchedule: string;
  lastInspection: string;
  nextInspection: string;
  status: 'active' | 'maintenance' | 'retired';
}

// Emergency Response Types
export interface EmergencyPlan {
  id: string;
  studentId: string;
  emergencyType: 'medical' | 'behavioral' | 'evacuation' | 'lockdown';
  procedures: string[];
  contacts: EmergencyContact[];
  medications?: string[];
  equipment?: string[];
  specialInstructions: string;
  lastUpdated: string;
  reviewDate: string;
}

export interface IncidentReport {
  id: string;
  studentId: string;
  incidentType: 'injury' | 'behavioral' | 'medical' | 'equipment-failure' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  location: string;
  dateTime: string;
  reportedBy: string;
  witnessIds: string[];
  actionsToken: string[];
  followUpRequired: boolean;
  status: 'open' | 'investigating' | 'resolved' | 'closed';
}

// Professional Development Types
export interface TrainingProgram {
  id: string;
  title: string;
  description: string;
  category: 'disability-awareness' | 'assistive-technology' | 'emergency-procedures' | 'compliance';
  duration: number; // hours
  format: 'online' | 'in-person' | 'hybrid';
  certificationRequired: boolean;
  targetRoles: string[];
  prerequisites?: string[];
  scheduledDates: string[];
  maxParticipants?: number;
}

export interface StaffTraining {
  id: string;
  userId: string;
  trainingId: string;
  enrollmentDate: string;
  completionDate?: string;
  status: 'enrolled' | 'in-progress' | 'completed' | 'expired';
  score?: number;
  certificateUrl?: string;
  expirationDate?: string;
}

// Volunteer Management Types
export interface Volunteer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  skills: string[];
  availability: {
    days: string[];
    timeSlots: string[];
  };
  backgroundCheckStatus: 'pending' | 'approved' | 'expired' | 'denied';
  backgroundCheckDate?: string;
  trainingCompleted: string[];
  assignedStudents?: string[];
  status: 'active' | 'inactive' | 'suspended';
}

export interface VolunteerAssignment {
  id: string;
  volunteerId: string;
  studentId: string;
  activityType: 'reading-support' | 'mobility-assistance' | 'technology-help' | 'social-interaction';
  schedule: string;
  location: string;
  supervisorId: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'cancelled';
}

// Equipment Management Types
export interface EquipmentItem {
  id: string;
  name: string;
  category: 'mobility' | 'communication' | 'learning' | 'therapy' | 'safety';
  serialNumber: string;
  manufacturer: string;
  model: string;
  purchaseDate: string;
  warrantyExpiration?: string;
  condition: 'excellent' | 'good' | 'fair' | 'needs-repair' | 'retired';
  location: string;
  assignedTo?: string;
  maintenanceSchedule: string;
  lastMaintenance?: string;
  nextMaintenance: string;
  cost: number;
}

export interface MaintenanceRecord {
  id: string;
  equipmentId: string;
  maintenanceType: 'routine' | 'repair' | 'calibration' | 'replacement';
  description: string;
  performedBy: string;
  date: string;
  cost?: number;
  partsReplaced?: string[];
  nextMaintenanceDate?: string;
  status: 'completed' | 'pending' | 'in-progress';
}