import { TherapySession, MedicalInformation, Medication, EmergencyContact } from '../types';

export const mockMedications: Medication[] = [
  {
    name: 'Baclofen',
    dosage: '10mg',
    frequency: 'Twice daily',
    administrationTime: ['08:00', '20:00'],
    sideEffects: ['Drowsiness', 'Dizziness', 'Weakness'],
    prescribedBy: 'Dr. Sarah Martinez, Neurologist'
  },
  {
    name: 'Vitamin D3',
    dosage: '1000 IU',
    frequency: 'Daily',
    administrationTime: ['08:00'],
    sideEffects: [],
    prescribedBy: 'Dr. Michael Johnson, Pediatrician'
  }
];

export const mockEmergencyContacts: EmergencyContact[] = [
  {
    name: 'David Smith',
    relationship: 'Father',
    phone: '(555) 123-4567',
    email: 'david.smith@email.com',
    isPrimary: true
  },
  {
    name: 'Jennifer Smith',
    relationship: 'Mother',
    phone: '(555) 123-4568',
    email: 'jennifer.smith@email.com',
    isPrimary: false
  },
  {
    name: 'Dr. Sarah Martinez',
    relationship: 'Neurologist',
    phone: '(555) 987-6543',
    email: 'smartinez@neuroclinic.com',
    isPrimary: false
  }
];

export const mockMedicalInformation: MedicalInformation[] = [
  {
    id: 'medical-1',
    studentId: 'student-1',
    diagnosis: ['Cerebral Palsy - Spastic Diplegia', 'Fine Motor Coordination Disorder'],
    medications: mockMedications,
    allergies: ['Latex', 'Penicillin'],
    emergencyContacts: mockEmergencyContacts,
    medicalRestrictions: [
      'No contact sports',
      'Requires assistance with stairs',
      'May need frequent position changes',
      'Avoid prolonged standing'
    ],
    equipmentNeeds: [
      'Wheelchair accessible pathways',
      'Adaptive seating',
      'Grab bars in restrooms',
      'Emergency evacuation chair'
    ],
    lastUpdated: '2025-01-10T00:00:00Z'
  },
  {
    id: 'medical-2',
    studentId: 'student-2',
    diagnosis: ['Spina Bifida - Myelomeningocele', 'Neurogenic Bladder'],
    medications: [
      {
        name: 'Oxybutynin',
        dosage: '5mg',
        frequency: 'Three times daily',
        administrationTime: ['08:00', '14:00', '20:00'],
        sideEffects: ['Dry mouth', 'Constipation'],
        prescribedBy: 'Dr. Lisa Chen, Urologist'
      }
    ],
    allergies: ['Iodine'],
    emergencyContacts: [
      {
        name: 'Lisa Williams',
        relationship: 'Mother',
        phone: '(555) 234-5678',
        email: 'lisa.williams@email.com',
        isPrimary: true
      }
    ],
    medicalRestrictions: [
      'Requires catheterization schedule',
      'Monitor for signs of UTI',
      'Skin integrity checks',
      'Temperature regulation awareness'
    ],
    equipmentNeeds: [
      'Wheelchair accessible facilities',
      'Private space for medical care',
      'Emergency medical supplies',
      'Backup mobility equipment'
    ],
    lastUpdated: '2025-01-08T00:00:00Z'
  }
];

export const mockTherapySessions: TherapySession[] = [
  {
    id: 'session-1',
    studentId: 'student-1',
    therapistId: 'therapist-1',
    type: 'physical',
    scheduledDate: '2025-01-15T10:00:00Z',
    duration: 45,
    location: 'Physical Therapy Room',
    status: 'completed',
    goals: [
      'Improve upper body strength',
      'Increase range of motion in shoulders',
      'Practice wheelchair transfers'
    ],
    activities: [
      'Resistance band exercises',
      'Shoulder stretches',
      'Transfer practice with mat',
      'Balance activities in sitting'
    ],
    progress: 'Alex showed 15% improvement in shoulder flexion. Transfer technique is becoming more independent. Continue current exercise program.',
    homeExercises: [
      'Shoulder rolls - 10 reps, 3x daily',
      'Resistance band pulls - 15 reps, 2x daily',
      'Seated balance activities - 5 minutes daily'
    ],
    nextSession: '2025-01-17T10:00:00Z'
  },
  {
    id: 'session-2',
    studentId: 'student-1',
    therapistId: 'therapist-1',
    type: 'occupational',
    scheduledDate: '2025-01-14T14:00:00Z',
    duration: 30,
    location: 'OT Room',
    status: 'completed',
    goals: [
      'Improve fine motor control',
      'Increase typing proficiency',
      'Develop adaptive strategies'
    ],
    activities: [
      'Adaptive keyboard practice',
      'Fine motor strengthening',
      'Switch activation training',
      'Handwriting alternatives'
    ],
    progress: 'Significant improvement in switch activation speed. Typing accuracy increased to 85%. Ready to advance to more complex tasks.',
    homeExercises: [
      'Finger strengthening putty - 10 minutes daily',
      'Switch games - 15 minutes daily',
      'Adaptive keyboard practice - 20 minutes daily'
    ],
    nextSession: '2025-01-16T14:00:00Z'
  },
  {
    id: 'session-3',
    studentId: 'student-2',
    therapistId: 'therapist-1',
    type: 'physical',
    scheduledDate: '2025-01-16T11:00:00Z',
    duration: 45,
    location: 'Physical Therapy Room',
    status: 'scheduled',
    goals: [
      'Maintain current mobility level',
      'Prevent contractures',
      'Improve wheelchair skills'
    ],
    activities: [
      'Range of motion exercises',
      'Wheelchair navigation course',
      'Strengthening exercises',
      'Posture training'
    ],
    progress: '',
    homeExercises: [],
    nextSession: '2025-01-18T11:00:00Z'
  }
];