import { FundingSource, GrantApplication } from '../types';

export const mockFundingSources: FundingSource[] = [
  {
    id: 'funding-1',
    name: 'IDEA Part B Special Education Funding',
    type: 'federal',
    description: 'Federal funding for special education services and equipment under the Individuals with Disabilities Education Act',
    eligibilityRequirements: [
      'Student must have qualifying disability',
      'IEP must document need for equipment/services',
      'School must demonstrate financial need',
      'Equipment must be educationally necessary'
    ],
    applicationDeadline: '2025-03-31T00:00:00Z',
    maxAmount: 15000,
    contactInfo: {
      organization: 'Illinois State Board of Education',
      phone: '(217) 782-4321',
      email: 'specialed@isbe.net',
      website: 'https://www.isbe.net/specialeducation'
    }
  },
  {
    id: 'funding-2',
    name: 'Assistive Technology Loan Program',
    type: 'state',
    description: 'State program providing low-interest loans for assistive technology equipment',
    eligibilityRequirements: [
      'Illinois resident',
      'Documented disability',
      'Financial need assessment',
      'Equipment quote from approved vendor'
    ],
    maxAmount: 25000,
    contactInfo: {
      organization: 'Illinois Assistive Technology Program',
      phone: '(217) 522-7985',
      email: 'iatp@illinois.gov',
      website: 'https://www.iltech.org'
    }
  },
  {
    id: 'funding-3',
    name: 'United Spinal Association Grants',
    type: 'private',
    description: 'Grants for individuals with spinal cord injuries and related disabilities',
    eligibilityRequirements: [
      'Spinal cord injury or related condition',
      'US citizen or permanent resident',
      'Demonstrate financial need',
      'Equipment must improve independence'
    ],
    applicationDeadline: '2025-06-30T00:00:00Z',
    maxAmount: 5000,
    contactInfo: {
      organization: 'United Spinal Association',
      phone: '(800) 404-2898',
      email: 'grants@unitedspinal.org',
      website: 'https://www.unitedspinal.org'
    }
  },
  {
    id: 'funding-4',
    name: 'Medicaid Waiver Program',
    type: 'federal',
    description: 'Medicaid waiver covering assistive technology and therapy services',
    eligibilityRequirements: [
      'Medicaid eligible',
      'Qualifying disability diagnosis',
      'Medical necessity documentation',
      'Prior authorization required'
    ],
    contactInfo: {
      organization: 'Illinois Department of Healthcare and Family Services',
      phone: '(877) 912-8880',
      email: 'hfs.webmaster@illinois.gov',
      website: 'https://www.illinois.gov/hfs'
    }
  },
  {
    id: 'funding-5',
    name: 'Christopher & Dana Reeve Foundation Grants',
    type: 'private',
    description: 'Quality of life grants for individuals with paralysis',
    eligibilityRequirements: [
      'Paralysis due to spinal cord injury or disease',
      'US citizen or permanent resident',
      'Individual or family application',
      'Equipment improves quality of life'
    ],
    applicationDeadline: '2025-04-15T00:00:00Z',
    maxAmount: 2500,
    contactInfo: {
      organization: 'Christopher & Dana Reeve Foundation',
      phone: '(800) 539-7309',
      email: 'grants@christopherreeve.org',
      website: 'https://www.christopherreeve.org'
    }
  }
];

export const mockGrantApplications: GrantApplication[] = [
  {
    id: 'grant-1',
    studentId: 'student-1',
    fundingSourceId: 'funding-2',
    requestedAmount: 8999,
    purpose: 'Eye-tracking communication device (Tobii Dynavox I-Series) for student with cerebral palsy to improve classroom communication and participation',
    status: 'submitted',
    submittedDate: '2025-01-10T00:00:00Z',
    notes: 'Application includes medical documentation, IEP goals, and vendor quote. Expected decision in 4-6 weeks.'
  },
  {
    id: 'grant-2',
    studentId: 'student-2',
    fundingSourceId: 'funding-1',
    requestedAmount: 1299,
    purpose: 'Rifton Activity Chair for proper positioning and postural support during classroom activities',
    status: 'approved',
    submittedDate: '2024-12-15T00:00:00Z',
    decisionDate: '2025-01-05T00:00:00Z',
    notes: 'Grant approved for full amount. Equipment ordered and expected delivery by January 25th.'
  },
  {
    id: 'grant-3',
    studentId: 'student-1',
    fundingSourceId: 'funding-3',
    requestedAmount: 2500,
    purpose: 'Physical therapy equipment and home exercise materials to support IEP goals',
    status: 'draft',
    notes: 'Application in progress. Need to gather additional medical documentation and therapy recommendations.'
  },
  {
    id: 'grant-4',
    studentId: 'student-2',
    fundingSourceId: 'funding-5',
    requestedAmount: 1500,
    purpose: 'Wheelchair accessories and mobility aids for improved independence at school and home',
    status: 'under-review',
    submittedDate: '2024-12-20T00:00:00Z',
    notes: 'Application under review by foundation board. Decision expected by February 1st.'
  }
];