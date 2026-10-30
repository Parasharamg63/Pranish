// Blood types data, compatibility matrix, and emergency requests

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const BLOOD_COMPATIBILITY = {
  'O-': {
    group: 'O-',
    badge: 'Universal Donor',
    badgeType: 'special',
    canGiveTo: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    canReceiveFrom: ['O-'],
    prevalence: '~7%',
    description: 'The universal red cell donor. Crucial in emergency rooms, ambulances, and neonatal intensive care when seconds count.',
    color: '#e11d48'
  },
  'O+': {
    group: 'O+',
    badge: 'Most Common',
    badgeType: 'popular',
    canGiveTo: ['O+', 'A+', 'B+', 'AB+'],
    canReceiveFrom: ['O+', 'O-'],
    prevalence: '~38%',
    description: 'The most common blood group. Always in extremely high demand for hospital transfusions and trauma centers.',
    color: '#f43f5e'
  },
  'A+': {
    group: 'A+',
    badge: 'High Demand',
    badgeType: 'popular',
    canGiveTo: ['A+', 'AB+'],
    canReceiveFrom: ['A+', 'A-', 'O+', 'O-'],
    prevalence: '~34%',
    description: 'Second most common blood group. Vital for scheduled surgeries, cancer treatments, and emergency care.',
    color: '#ef4444'
  },
  'A-': {
    group: 'A-',
    badge: 'Universal Platelet',
    badgeType: 'rare',
    canGiveTo: ['A+', 'A-', 'AB+', 'AB-'],
    canReceiveFrom: ['A-', 'O-'],
    prevalence: '~6%',
    description: 'Can give red blood cells to any A or AB patient. Platelets are highly sought after.',
    color: '#fb7185'
  },
  'B+': {
    group: 'B+',
    badge: 'Important Group',
    badgeType: 'standard',
    canGiveTo: ['B+', 'AB+'],
    canReceiveFrom: ['B+', 'B-', 'O+', 'O-'],
    prevalence: '~9%',
    description: 'Can help treat patients with B+ and AB+ blood types. Vital for treating sickle cell disease.',
    color: '#ec4899'
  },
  'B-': {
    group: 'B-',
    badge: 'Very Rare',
    badgeType: 'rare',
    canGiveTo: ['B+', 'B-', 'AB+', 'AB-'],
    canReceiveFrom: ['B-', 'O-'],
    prevalence: '~2%',
    description: 'One of the rarest blood groups globally. Supplies are frequently at critically low levels.',
    color: '#db2777'
  },
  'AB+': {
    group: 'AB+',
    badge: 'Universal Recipient',
    badgeType: 'special',
    canGiveTo: ['AB+'],
    canReceiveFrom: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    prevalence: '~3%',
    description: 'The universal red blood cell recipient. You can receive blood from ANY blood group in emergency transfusions!',
    color: '#10b981'
  },
  'AB-': {
    group: 'AB-',
    badge: 'Rarest Blood Type',
    badgeType: 'rare',
    canGiveTo: ['AB+', 'AB-'],
    canReceiveFrom: ['AB-', 'A-', 'B-', 'O-'],
    prevalence: '~1%',
    description: 'The rarest blood group in the human population. Universal donor of plasma.',
    color: '#8b5cf6'
  }
};

export const INITIAL_EMERGENCY_REQUESTS = [
  {
    id: 'req-1',
    patientName: 'Emma Watson',
    bloodGroup: 'O-',
    unitsNeeded: 3,
    hospital: 'Mercy General Hospital - Trauma ICU',
    city: 'Boston',
    urgency: 'CRITICAL',
    contactPerson: 'Dr. Katherine Bell',
    phone: '+1-555-9011',
    notes: 'Emergency vehicle accident surgery. Negative crossmatch needed immediately.',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    isFulfilled: false
  },
  {
    id: 'req-2',
    patientName: 'Marcus Vance',
    bloodGroup: 'A+',
    unitsNeeded: 2,
    hospital: 'St. Jude Heart & Vascular Center',
    city: 'New York',
    urgency: 'URGENT',
    contactPerson: 'Nurse Coordinator Linda',
    phone: '+1-555-8422',
    notes: 'Open bypass surgery scheduled today at 2 PM. Verified voluntary donors required.',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    isFulfilled: false
  },
  {
    id: 'req-3',
    patientName: 'Aiden Brooks (Age 6)',
    bloodGroup: 'B-',
    unitsNeeded: 2,
    hospital: 'Children\'s Health Specialty Center',
    city: 'Seattle',
    urgency: 'HIGH',
    contactPerson: 'Father (James Brooks)',
    phone: '+1-555-3319',
    notes: 'Pediatric leukemia transfusion support. Family deeply grateful for direct outreach.',
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    isFulfilled: false
  },
  {
    id: 'req-4',
    patientName: 'Rachel Lin',
    bloodGroup: 'AB-',
    unitsNeeded: 1,
    hospital: 'Austin Central University Clinic',
    city: 'Austin',
    urgency: 'MODERATE',
    contactPerson: 'Transfusion Unit',
    phone: '+1-555-7744',
    notes: 'Scheduled thalassemia maintenance unit for Thursday morning.',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    isFulfilled: false
  }
];

export const ELIGIBILITY_QUESTIONS = [
  {
    id: 'age',
    question: 'Are you between 18 and 65 years old?',
    description: 'Standard voluntary donor age guideline ensures donor safety and valid informed consent.',
    requiredAnswer: true
  },
  {
    id: 'weight',
    question: 'Do you weigh at least 50 kg (110 lbs)?',
    description: 'Safe donation volume (450ml) requires adequate blood volume for donor cardiovascular stability.',
    requiredAnswer: true
  },
  {
    id: 'interval',
    question: 'Has it been at least 84 days (12 weeks) since your last whole blood donation?',
    description: 'Gives your body enough time to replenish iron stores and regenerate red blood cells.',
    requiredAnswer: true
  },
  {
    id: 'health',
    question: 'Are you currently feeling healthy, energetic, and free from active infections or fever?',
    description: 'Donors must be in good general health without antibiotics or acute symptoms on donation day.',
    requiredAnswer: true
  }
];

// Rich fallback dataset if backend server is unreachable
export const FALLBACK_DONORS = [
  {
    _id: 'fb-1',
    name: 'Alexander Wright',
    email: 'alex.wright@lifeline.org',
    phone: '+1-555-0192',
    bloodGroup: 'O-',
    city: 'Boston',
    age: 29,
    gender: 'Male',
    isAvailable: true,
    lastDonationDate: '2025-11-15T00:00:00.000Z',
    notes: 'Universal donor. Regular plasma and red cell donor. Available 24/7 for emergency calls.'
  },
  {
    _id: 'fb-2',
    name: 'Dr. Sarah Jenkins',
    email: 'sarah.jenkins@hospital.org',
    phone: '+1-555-0143',
    bloodGroup: 'O+',
    city: 'New York',
    age: 34,
    gender: 'Female',
    isAvailable: true,
    lastDonationDate: '2026-01-10T00:00:00.000Z',
    notes: 'Healthcare professional, verified donor. Available evenings and weekends.'
  },
  {
    _id: 'fb-3',
    name: 'Marcus Chen',
    email: 'marcus.chen@techcare.io',
    phone: '+1-555-0188',
    bloodGroup: 'A+',
    city: 'San Francisco',
    age: 27,
    gender: 'Male',
    isAvailable: true,
    lastDonationDate: '2025-12-05T00:00:00.000Z',
    notes: 'Frequent voluntary donor. Marathon runner, non-smoker.'
  },
  {
    _id: 'fb-4',
    name: 'Emily Rodriguez',
    email: 'emily.r@gmail.com',
    phone: '+1-555-0177',
    bloodGroup: 'A-',
    city: 'Chicago',
    age: 31,
    gender: 'Female',
    isAvailable: true,
    lastDonationDate: '2026-02-01T00:00:00.000Z',
    notes: 'Rare A- subgroup. Ready to assist pediatric trauma and ER emergencies.'
  },
  {
    _id: 'fb-5',
    name: 'David Miller',
    email: 'david.miller@stateu.edu',
    phone: '+1-555-0122',
    bloodGroup: 'B+',
    city: 'Houston',
    age: 38,
    gender: 'Male',
    isAvailable: true,
    lastDonationDate: '2025-10-20T00:00:00.000Z',
    notes: 'Over 15 lifetime donations. Always happy to assist upon request.'
  },
  {
    _id: 'fb-6',
    name: 'Aisha Patel',
    email: 'aisha.patel@bioresearch.com',
    phone: '+1-555-0164',
    bloodGroup: 'B-',
    city: 'Seattle',
    age: 26,
    gender: 'Female',
    isAvailable: true,
    lastDonationDate: '2025-09-12T00:00:00.000Z',
    notes: 'B negative donor. Can travel anywhere within Seattle metropolitan area.'
  },
  {
    _id: 'fb-7',
    name: 'James Wilson',
    email: 'james.wilson@atlantic.net',
    phone: '+1-555-0131',
    bloodGroup: 'AB+',
    city: 'Miami',
    age: 42,
    gender: 'Male',
    isAvailable: true,
    lastDonationDate: '2026-01-28T00:00:00.000Z',
    notes: 'Universal recipient, regular platelet apheresis donor.'
  },
  {
    _id: 'fb-8',
    name: 'Priya Sharma',
    email: 'priya.sharma@communitycare.org',
    phone: '+1-555-0159',
    bloodGroup: 'AB-',
    city: 'Austin',
    age: 25,
    gender: 'Female',
    isAvailable: false,
    lastDonationDate: '2026-03-10T00:00:00.000Z',
    notes: 'Rarest blood group (AB-). Currently resting, available next month.'
  }
];
