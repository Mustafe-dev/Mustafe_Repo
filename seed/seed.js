const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');

const Faculty = require('../models/Faculty');
const Department = require('../models/Department');
const University = require('../models/University');

dotenv.config();
connectDB();

const faculties = [
  {
    name: 'Business Administration',
    slug: 'business-administration',
    category: 'Business and Administration',
    description: 'Study of managing organizations, finance, and marketing.',
    whatIsIt: 'Business Administration teaches how to run and manage businesses effectively.',
    whoIsSuitable: 'Students interested in leadership, finance, marketing, and entrepreneurship.',
    subjects: ['Management', 'Marketing', 'Finance', 'Accounting', 'Economics'],
    skills: ['Leadership', 'Communication', 'Problem-solving', 'Financial analysis'],
    careerOpportunities: ['Business Manager', 'Marketing Specialist', 'Financial Analyst', 'Entrepreneur'],
    jobMarketRelevance: 'High demand in Somalia and globally as businesses grow.',
    isSampleData: true,
  },
  {
    name: 'Accounting and Finance',
    slug: 'accounting-finance',
    category: 'Business and Administration',
    description: 'Study of financial records, auditing, and financial management.',
    whatIsIt: 'Accounting and Finance focuses on managing money, records, and financial decisions.',
    whoIsSuitable: 'Students who enjoy numbers, details, and financial analysis.',
    subjects: ['Accounting', 'Auditing', 'Taxation', 'Financial Management'],
    skills: ['Attention to detail', 'Analytical thinking', 'Numeracy', 'Ethics'],
    careerOpportunities: ['Accountant', 'Auditor', 'Financial Manager', 'Tax Consultant'],
    jobMarketRelevance: 'Essential for every organization — very stable career.',
    isSampleData: true,
  },
  {
    name: 'Computer Science',
    slug: 'computer-science',
    category: 'Computing and Technologies',
    description: 'Study of algorithms, programming, and computer systems.',
    whatIsIt: 'Computer Science teaches how computers work and how to build software.',
    whoIsSuitable: 'Students who love problem-solving, logic, and technology.',
    subjects: ['Programming', 'Algorithms', 'Data Structures', 'Databases', 'AI'],
    skills: ['Programming', 'Logical thinking', 'Problem-solving', 'Creativity'],
    careerOpportunities: ['Software Developer', 'Data Scientist', 'AI Engineer', 'Cybersecurity Analyst'],
    jobMarketRelevance: 'Very high demand globally — one of the fastest-growing fields.',
    isSampleData: true,
  },
  {
    name: 'Information Technology',
    slug: 'information-technology',
    category: 'Computing and Technologies',
    description: 'Study of IT systems, networks, and technology management.',
    whatIsIt: 'IT focuses on managing and supporting technology systems in organizations.',
    whoIsSuitable: 'Students interested in networks, systems, and tech support.',
    subjects: ['Networking', 'System Administration', 'Cybersecurity', 'Cloud Computing'],
    skills: ['Technical support', 'Networking', 'Troubleshooting', 'Security'],
    careerOpportunities: ['IT Support Specialist', 'Network Administrator', 'Cybersecurity Specialist'],
    jobMarketRelevance: 'High demand in every industry — essential for modern businesses.',
    isSampleData: true,
  },
  {
    name: 'Civil Engineering',
    slug: 'civil-engineering',
    category: 'Engineering',
    description: 'Study of designing and building infrastructure.',
    whatIsIt: 'Civil Engineering focuses on roads, buildings, bridges, and water systems.',
    whoIsSuitable: 'Students who enjoy building, design, and infrastructure.',
    subjects: ['Structural Engineering', 'Materials', 'Surveying', 'Construction Management'],
    skills: ['Design', 'Mathematics', 'Project management', 'Problem-solving'],
    careerOpportunities: ['Civil Engineer', 'Construction Manager', 'Structural Engineer'],
    jobMarketRelevance: 'High demand in Somalia due to infrastructure development.',
    isSampleData: true,
  },
  {
    name: 'Electrical Engineering',
    slug: 'electrical-engineering',
    category: 'Engineering',
    description: 'Study of electrical systems, circuits, and power.',
    whatIsIt: 'Electrical Engineering focuses on power systems, electronics, and circuits.',
    whoIsSuitable: 'Students interested in electronics, circuits, and power systems.',
    subjects: ['Circuits', 'Power Systems', 'Electronics', 'Control Systems'],
    skills: ['Circuit design', 'Mathematics', 'Problem-solving', 'Technical analysis'],
    careerOpportunities: ['Electrical Engineer', 'Power Systems Engineer', 'Electronics Engineer'],
    jobMarketRelevance: 'High demand in energy, telecom, and manufacturing sectors.',
    isSampleData: true,
  },
  {
    name: 'Medicine',
    slug: 'medicine',
    category: 'Medicine and Health Sciences',
    description: 'Study of diagnosing and treating diseases.',
    whatIsIt: 'Medicine trains students to become doctors and healthcare professionals.',
    whoIsSuitable: 'Students with strong science background and passion for helping people.',
    subjects: ['Anatomy', 'Physiology', 'Pharmacology', 'Pathology', 'Clinical Skills'],
    skills: ['Empathy', 'Critical thinking', 'Communication', 'Attention to detail'],
    careerOpportunities: ['Doctor', 'Surgeon', 'Pediatrician', 'Public Health Specialist'],
    jobMarketRelevance: 'Always in high demand — essential healthcare profession.',
    isSampleData: true,
  },
  {
    name: 'Nursing',
    slug: 'nursing',
    category: 'Medicine and Health Sciences',
    description: 'Study of patient care and healthcare support.',
    whatIsIt: 'Nursing focuses on caring for patients and supporting doctors.',
    whoIsSuitable: 'Students who are caring, patient, and enjoy helping others.',
    subjects: ['Anatomy', 'Patient Care', 'Pharmacology', 'Community Health'],
    skills: ['Empathy', 'Communication', 'Patient care', 'Attention to detail'],
    careerOpportunities: ['Registered Nurse', 'Community Health Nurse', 'Midwife'],
    jobMarketRelevance: 'High demand in hospitals and clinics everywhere.',
    isSampleData: true,
  },
];

const universities = [
  {
    name: 'Mogadishu University',
    location: 'Mogadishu, Somalia',
    description: 'One of the leading universities in Somalia offering diverse programs.',
    website: 'https://mu.edu.so',
    isSampleData: true,
  },
  {
    name: 'Somali National University',
    location: 'Mogadishu, Somalia',
    description: 'Public university with a wide range of academic programs.',
    website: 'https://snu.edu.so',
    isSampleData: true,
  },
  {
    name: 'Amoud University',
    location: 'Borama, Somaliland',
    description: 'Established university offering programs in health, business, and engineering.',
    website: 'https://amouduniversity.org',
    isSampleData: true,
  },
  {
    name: 'University of Hargeisa',
    location: 'Hargeisa, Somaliland',
    description: 'Major university in Somaliland with diverse faculties.',
    website: 'https://uoh.edu.so',
    isSampleData: true,
  },
  {
    name: 'Kismayo University',
    location: 'Kismayo, Somalia',
    description: 'Growing university serving the southern region.',
    website: 'https://kismayouniversity.edu.so',
    isSampleData: true,
  },
  {
    name: 'East Africa University',
    location: 'Bosaso, Somalia',
    description: 'University offering programs in business, IT, and health.',
    website: 'https://eau.edu.so',
    isSampleData: true,
  },
];

const seedDatabase = async () => {
  try {
    console.log('🗑️  Clearing existing data...');
    await Faculty.deleteMany({});
    await Department.deleteMany({});
    await University.deleteMany({});

    console.log('📚 Inserting faculties...');
    const insertedFaculties = await Faculty.insertMany(faculties);
    console.log(`✅ ${insertedFaculties.length} faculties inserted`);

    console.log('🏛️  Inserting universities...');
    const insertedUniversities = await University.insertMany(universities);
    console.log(`✅ ${insertedUniversities.length} universities inserted`);

    console.log('🔗 Linking faculties to universities...');
    await University.findByIdAndUpdate(insertedUniversities[0]._id, {
      faculties: insertedFaculties.map((f) => f._id),
    });
    await University.findByIdAndUpdate(insertedUniversities[1]._id, {
      faculties: insertedFaculties.slice(0, 6).map((f) => f._id),
    });
    await University.findByIdAndUpdate(insertedUniversities[2]._id, {
      faculties: insertedFaculties.slice(4, 8).map((f) => f._id),
    });
    await University.findByIdAndUpdate(insertedUniversities[3]._id, {
      faculties: insertedFaculties.slice(0, 5).map((f) => f._id),
    });

    console.log('🏢 Inserting departments...');
    const departments = [
      { name: 'Department of Management', faculty: insertedFaculties[0]._id, description: 'Business management studies' },
      { name: 'Department of Accounting', faculty: insertedFaculties[1]._id, description: 'Accounting and finance studies' },
      { name: 'Department of Software Engineering', faculty: insertedFaculties[2]._id, description: 'Software development studies' },
      { name: 'Department of Networking', faculty: insertedFaculties[3]._id, description: 'Network and systems studies' },
      { name: 'Department of Structural Engineering', faculty: insertedFaculties[4]._id, description: 'Structural design studies' },
      { name: 'Department of Power Systems', faculty: insertedFaculties[5]._id, description: 'Electrical power studies' },
      { name: 'Department of General Medicine', faculty: insertedFaculties[6]._id, description: 'Medical studies' },
      { name: 'Department of Nursing', faculty: insertedFaculties[7]._id, description: 'Nursing studies' },
    ];

    const insertedDepartments = await Department.insertMany(departments);
    console.log(`✅ ${insertedDepartments.length} departments inserted`);

    await University.findByIdAndUpdate(insertedUniversities[0]._id, {
      departments: insertedDepartments.map((d) => d._id),
    });

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedDatabase();