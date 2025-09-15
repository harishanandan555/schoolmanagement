import { Resource, ServiceProvider } from '../types';

export const mockResources: Resource[] = [
  {
    id: 'resource-1',
    title: 'Understanding Your Child\'s IEP: A Parent\'s Guide',
    description: 'Comprehensive guide covering IEP basics, parent rights, meeting preparation, and advocacy strategies.',
    category: 'parent-guide',
    tags: ['IEP', 'parent rights', 'advocacy', 'special education'],
    contentType: 'pdf',
    url: '/resources/parent-iep-guide.pdf',
    author: 'National Center for Learning Disabilities',
    publishedDate: '2024-08-15T00:00:00Z',
    rating: 4.8,
    isVerified: true
  },
  {
    id: 'resource-2',
    title: 'Speech Therapy Techniques for Home Practice',
    description: 'Evidence-based speech therapy exercises and activities that parents can do at home with their children.',
    category: 'therapy-technique',
    tags: ['speech therapy', 'home practice', 'articulation', 'language development'],
    contentType: 'article',
    content: `# Speech Therapy Techniques for Home Practice

## Daily Articulation Exercises
- Mirror practice for sound production
- Tongue twisters for specific sounds
- Reading aloud with emphasis on problem sounds

## Language Development Activities
- Story telling and retelling
- Vocabulary building games
- Question and answer practice

## Tips for Success
- Keep sessions short (10-15 minutes)
- Make it fun and engaging
- Celebrate small victories
- Be patient and consistent`,
    author: 'Dr. Sarah Mitchell, SLP',
    publishedDate: '2024-09-20T00:00:00Z',
    rating: 4.6,
    isVerified: true
  },
  {
    id: 'resource-3',
    title: 'Illinois Special Education Services Directory',
    description: 'Complete directory of special education services, support groups, and resources available in Illinois.',
    category: 'government-program',
    tags: ['Illinois', 'special education', 'services', 'directory'],
    contentType: 'website',
    url: 'https://www.isbe.net/special-education',
    author: 'Illinois State Board of Education',
    publishedDate: '2024-10-01T00:00:00Z',
    rating: 4.2,
    state: 'IL',
    isVerified: true
  },
  {
    id: 'resource-4',
    title: 'Assistive Technology for Learning Disabilities',
    description: 'Overview of assistive technology tools and how they can support students with learning disabilities.',
    category: 'educational',
    tags: ['assistive technology', 'learning disabilities', 'tools', 'accessibility'],
    contentType: 'video',
    url: 'https://example.com/assistive-tech-video',
    author: 'Assistive Technology Industry Association',
    publishedDate: '2024-07-30T00:00:00Z',
    rating: 4.5,
    isVerified: true
  },
  {
    id: 'resource-5',
    title: 'Managing ADHD in the Classroom: Teacher Strategies',
    description: 'Practical strategies for teachers to support students with ADHD in the classroom environment.',
    category: 'educational',
    tags: ['ADHD', 'classroom management', 'teacher strategies', 'accommodations'],
    contentType: 'article',
    content: `# Managing ADHD in the Classroom

## Environmental Strategies
- Reduce distractions
- Create quiet spaces
- Use visual cues and reminders

## Instructional Approaches
- Break tasks into smaller steps
- Provide frequent breaks
- Use multi-sensory teaching methods

## Behavioral Support
- Establish clear routines
- Use positive reinforcement
- Teach self-regulation strategies`,
    author: 'Dr. Michael Rodriguez, Ed.D.',
    publishedDate: '2024-11-10T00:00:00Z',
    rating: 4.7,
    isVerified: true
  },
  {
    id: 'resource-6',
    title: 'Autism Support Resources for Families',
    description: 'Comprehensive resource compilation for families with children on the autism spectrum.',
    category: 'parent-guide',
    tags: ['autism', 'family support', 'resources', 'community'],
    contentType: 'pdf',
    url: '/resources/autism-family-resources.pdf',
    author: 'Autism Society of America',
    publishedDate: '2024-06-25T00:00:00Z',
    rating: 4.9,
    isVerified: true
  }
];

export const mockServiceProviders: ServiceProvider[] = [
  {
    id: 'provider-1',
    name: 'Springfield Pediatric Therapy Center',
    type: 'therapy-center',
    services: ['Speech Therapy', 'Occupational Therapy', 'Physical Therapy'],
    address: '789 Therapy Lane',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62703',
    phone: '(217) 555-7890',
    email: 'info@springfieldtherapy.com',
    website: 'https://springfieldtherapy.com',
    rating: 4.7,
    acceptsInsurance: true,
    insuranceTypes: ['Medicaid', 'Blue Cross Blue Shield', 'Aetna', 'United Healthcare'],
    languages: ['English', 'Spanish'],
    specializations: ['Autism Spectrum Disorders', 'ADHD', 'Learning Disabilities', 'Developmental Delays']
  },
  {
    id: 'provider-2',
    name: 'Dr. Jennifer Walsh - Speech Language Pathology',
    type: 'private-practice',
    services: ['Speech Therapy', 'Language Development', 'Articulation Therapy'],
    address: '456 Professional Plaza',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62704',
    phone: '(217) 555-3456',
    email: 'drwalsh@speechtherapy.com',
    website: 'https://drwalshspeech.com',
    rating: 4.9,
    acceptsInsurance: true,
    insuranceTypes: ['Private Pay', 'Medicaid', 'Blue Cross Blue Shield'],
    languages: ['English'],
    specializations: ['Childhood Apraxia', 'Stuttering', 'Autism Communication', 'AAC Devices']
  },
  {
    id: 'provider-3',
    name: 'Central Illinois Autism Center',
    type: 'clinic',
    services: ['Applied Behavior Analysis', 'Social Skills Training', 'Family Support'],
    address: '321 Support Street',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62705',
    phone: '(217) 555-9876',
    email: 'contact@cilautismcenter.org',
    website: 'https://cilautismcenter.org',
    rating: 4.6,
    acceptsInsurance: true,
    insuranceTypes: ['Medicaid', 'Private Insurance', 'State Funding'],
    languages: ['English', 'Spanish', 'ASL'],
    specializations: ['Autism Spectrum Disorders', 'Behavioral Interventions', 'Family Counseling']
  },
  {
    id: 'provider-4',
    name: 'Families Together Support Group',
    type: 'support-group',
    services: ['Parent Support Groups', 'Sibling Support', 'Educational Workshops'],
    address: '654 Community Center Drive',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62706',
    phone: '(217) 555-2468',
    email: 'info@familiestogether.org',
    rating: 4.4,
    acceptsInsurance: false,
    insuranceTypes: [],
    languages: ['English', 'Spanish'],
    specializations: ['Family Support', 'Peer Counseling', 'Educational Advocacy']
  }
];