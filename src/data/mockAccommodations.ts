import { AccommodationChecklist, AccommodationItem } from '../types';

const physicalAccommodations: AccommodationItem[] = [
  {
    id: 'acc-1',
    description: 'Wheelchair accessible desk height (28-30 inches)',
    category: 'physical-environment',
    isImplemented: true,
    implementationNotes: 'Adjustable desk installed, height verified weekly',
    effectiveness: 5,
    lastChecked: '2025-01-15T00:00:00Z'
  },
  {
    id: 'acc-2',
    description: 'Clear pathways minimum 36 inches wide',
    category: 'physical-environment',
    isImplemented: true,
    implementationNotes: 'Classroom layout modified, pathways marked',
    effectiveness: 5,
    lastChecked: '2025-01-15T00:00:00Z'
  },
  {
    id: 'acc-3',
    description: 'Adaptive keyboard and mouse setup',
    category: 'instructional',
    isImplemented: true,
    implementationNotes: 'BigKeys keyboard installed, switch mouse configured',
    effectiveness: 4,
    lastChecked: '2025-01-14T00:00:00Z'
  },
  {
    id: 'acc-4',
    description: 'Extended time for physical tasks (2x standard)',
    category: 'assessment',
    isImplemented: true,
    implementationNotes: 'All teachers notified, documented in gradebook',
    effectiveness: 5,
    lastChecked: '2025-01-12T00:00:00Z'
  },
  {
    id: 'acc-5',
    description: 'Frequent position changes every 20 minutes',
    category: 'instructional',
    isImplemented: true,
    implementationNotes: 'Timer set, student self-advocates for breaks',
    effectiveness: 4,
    lastChecked: '2025-01-15T00:00:00Z'
  }
];

const mobilityAccommodations: AccommodationItem[] = [
  {
    id: 'acc-6',
    description: 'Wheelchair accessible bathroom facilities',
    category: 'physical-environment',
    isImplemented: true,
    implementationNotes: 'Designated accessible restroom, grab bars installed',
    effectiveness: 5,
    lastChecked: '2025-01-15T00:00:00Z'
  },
  {
    id: 'acc-7',
    description: 'Modified PE activities for wheelchair use',
    category: 'instructional',
    isImplemented: true,
    implementationNotes: 'Adaptive PE curriculum implemented, equipment provided',
    effectiveness: 4,
    lastChecked: '2025-01-10T00:00:00Z'
  },
  {
    id: 'acc-8',
    description: 'Emergency evacuation assistance plan',
    category: 'physical-environment',
    isImplemented: true,
    implementationNotes: 'Evacuation chair assigned, staff trained on procedures',
    effectiveness: 5,
    lastChecked: '2025-01-08T00:00:00Z'
  },
  {
    id: 'acc-9',
    description: 'Preferential seating near accessible exits',
    category: 'physical-environment',
    isImplemented: true,
    implementationNotes: 'Seating chart updated, emergency routes posted',
    effectiveness: 5,
    lastChecked: '2025-01-15T00:00:00Z'
  },
  {
    id: 'acc-10',
    description: 'Assistance with carrying materials',
    category: 'instructional',
    isImplemented: true,
    implementationNotes: 'Peer buddy system established, backpack modifications made',
    effectiveness: 4,
    lastChecked: '2025-01-14T00:00:00Z'
  }
];

export const mockAccommodationChecklists: AccommodationChecklist[] = [
  {
    id: 'checklist-1',
    studentId: 'student-1',
    classroomId: 'classroom-1',
    teacherId: 'teacher-1',
    accommodations: physicalAccommodations,
    lastReviewed: '2025-01-15T00:00:00Z',
    nextReview: '2025-02-15T00:00:00Z',
    status: 'current'
  },
  {
    id: 'checklist-2',
    studentId: 'student-2',
    classroomId: 'classroom-2',
    teacherId: 'teacher-2',
    accommodations: mobilityAccommodations,
    lastReviewed: '2025-01-10T00:00:00Z',
    nextReview: '2025-02-10T00:00:00Z',
    status: 'current'
  }
];