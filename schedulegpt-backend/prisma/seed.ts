import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

// ============================================================================
// DATA: Programs
// ============================================================================

const programs = [
  {
    id: 'SD',
    name: 'Software Development',
    code: 'SD',
    description: 'Two-year diploma program focusing on software development, programming, and computer science fundamentals.',
    semesters: 4,
    totalCredits: 60.0,
  },
  {
    id: 'DMS',
    name: 'Diagnostic Medical Sonography',
    code: 'DMS',
    description: 'Advanced medical imaging program training students to become certified sonographers.',
    semesters: 7,
    totalCredits: 79.5,
  },
  {
    id: 'CET',
    name: 'Chemical Engineering Technology',
    code: 'CET',
    description: 'Two-year program covering chemical processes, thermodynamics, and industrial engineering.',
    semesters: 4,
    totalCredits: 61.5,
  },
];

// ============================================================================
// DATA: Professors
// ============================================================================

const professors = [
  // Software Development Professors
  {
    id: 'SD-PROF-001',
    firstName: 'Sarah',
    lastName: 'Chen',
    department: 'Software Development',
    rating: 4.7,
    ratingCount: 156,
    email: 'sarah.chen@school.edu',
    bio: 'PhD in Computer Science, specializing in software architecture and design patterns.',
  },
  {
    id: 'SD-PROF-002',
    firstName: 'James',
    lastName: 'Wilson',
    department: 'Software Development',
    rating: 3.9,
    ratingCount: 89,
    email: 'james.wilson@school.edu',
    bio: 'Industry veteran with 15 years of experience in full-stack development.',
  },
  {
    id: 'SD-PROF-003',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    department: 'Software Development',
    rating: 4.2,
    ratingCount: 124,
    email: 'emily.rodriguez@school.edu',
    bio: 'Expert in database systems and object-oriented programming methodologies.',
  },
  {
    id: 'SD-PROF-004',
    firstName: 'Michael',
    lastName: 'Thompson',
    department: 'Software Development',
    rating: 4.8,
    ratingCount: 178,
    email: 'michael.thompson@school.edu',
    bio: 'Former tech lead at major tech companies, specializing in cloud computing.',
  },
  {
    id: 'SD-PROF-005',
    firstName: 'Lisa',
    lastName: 'Park',
    department: 'Software Development',
    rating: 3.5,
    ratingCount: 67,
    email: 'lisa.park@school.edu',
    bio: 'Researcher in software security and ethical hacking.',
  },
  {
    id: 'SD-PROF-006',
    firstName: 'David',
    lastName: 'Kumar',
    department: 'Software Development',
    rating: 4.1,
    ratingCount: 112,
    email: 'david.kumar@school.edu',
    bio: 'Mobile development specialist with expertise in iOS and Android.',
  },
  {
    id: 'SD-PROF-007',
    firstName: 'Jennifer',
    lastName: 'Lee',
    department: 'Software Development',
    rating: 4.5,
    ratingCount: 145,
    email: 'jennifer.lee@school.edu',
    bio: 'UX specialist focusing on human-computer interaction and design.',
  },
  {
    id: 'SD-PROF-008',
    firstName: 'Robert',
    lastName: 'Garcia',
    department: 'Software Development',
    rating: 3.8,
    ratingCount: 93,
    email: 'robert.garcia@school.edu',
    bio: 'DevOps engineer with expertise in CI/CD and containerization.',
  },

  // Diagnostic Medical Sonography Professors
  {
    id: 'DMS-PROF-001',
    firstName: 'Dr. Amanda',
    lastName: 'Foster',
    department: 'Diagnostic Medical Sonography',
    rating: 4.9,
    ratingCount: 203,
    email: 'amanda.foster@school.edu',
    bio: 'Board-certified sonographer with 20 years of clinical experience.',
  },
  {
    id: 'DMS-PROF-002',
    firstName: 'Dr. Robert',
    lastName: 'Kim',
    department: 'Diagnostic Medical Sonography',
    rating: 4.6,
    ratingCount: 167,
    email: 'robert.kim@school.edu',
    bio: 'Specialist in echocardiography and cardiovascular imaging.',
  },
  {
    id: 'DMS-PROF-003',
    firstName: 'Dr. Patricia',
    lastName: 'Martinez',
    department: 'Diagnostic Medical Sonography',
    rating: 4.4,
    ratingCount: 189,
    email: 'patricia.martinez@school.edu',
    bio: 'Expert in obstetrics and gynecology sonography.',
  },
  {
    id: 'DMS-PROF-004',
    firstName: 'Dr. Steven',
    lastName: 'Brown',
    department: 'Diagnostic Medical Sonography',
    rating: 4.1,
    ratingCount: 134,
    email: 'steven.brown@school.edu',
    bio: 'Specialist in vascular sonography and Doppler imaging.',
  },
  {
    id: 'DMS-PROF-005',
    firstName: 'Dr. Jennifer',
    lastName: 'White',
    department: 'Diagnostic Medical Sonography',
    rating: 4.7,
    ratingCount: 156,
    email: 'jennifer.white@school.edu',
    bio: 'Expert in abdominal and superficial structures imaging.',
  },
  {
    id: 'DMS-PROF-006',
    firstName: 'Dr. Christopher',
    lastName: 'Davis',
    department: 'Diagnostic Medical Sonography',
    rating: 3.9,
    ratingCount: 98,
    email: 'christopher.davis@school.edu',
    bio: 'Researcher in ultrasound physics and technology.',
  },

  // Chemical Engineering Technology Professors
  {
    id: 'CET-PROF-001',
    firstName: 'Dr. William',
    lastName: 'Anderson',
    department: 'Chemical Engineering Technology',
    rating: 4.6,
    ratingCount: 178,
    email: 'william.anderson@school.edu',
    bio: 'PhD in Chemical Engineering, specializing in thermodynamics.',
  },
  {
    id: 'CET-PROF-002',
    firstName: 'Dr. Susan',
    lastName: 'Taylor',
    department: 'Chemical Engineering Technology',
    rating: 4.3,
    ratingCount: 145,
    email: 'susan.taylor@school.edu',
    bio: 'Expert in process control and instrumentation.',
  },
  {
    id: 'CET-PROF-003',
    firstName: 'Dr. Richard',
    lastName: 'Moore',
    department: 'Chemical Engineering Technology',
    rating: 4.5,
    ratingCount: 167,
    email: 'richard.moore@school.edu',
    bio: 'Specialist in mass transfer and separation processes.',
  },
  {
    id: 'CET-PROF-004',
    firstName: 'Dr. Karen',
    lastName: 'Clark',
    department: 'Chemical Engineering Technology',
    rating: 4.0,
    ratingCount: 123,
    email: 'karen.clark@school.edu',
    bio: 'Expert in environmental engineering and sustainability.',
  },
  {
    id: 'CET-PROF-005',
    firstName: 'Dr. Daniel',
    lastName: 'Harris',
    department: 'Chemical Engineering Technology',
    rating: 4.2,
    ratingCount: 156,
    email: 'daniel.harris@school.edu',
    bio: 'Specialist in heat transfer and energy systems.',
  },
  {
    id: 'CET-PROF-006',
    firstName: 'Dr. Michelle',
    lastName: 'Lewis',
    department: 'Chemical Engineering Technology',
    rating: 4.8,
    ratingCount: 189,
    email: 'michelle.lewis@school.edu',
    bio: 'Industry expert in petroleum engineering and process simulation.',
  },
];

// ============================================================================
// DATA: Courses with Prerequisites
// ============================================================================

const courses = [
  // Software Development - Year 1, Semester 1 (Level 1)
  { id: 'SD-COMM-238', programId: 'SD', code: 'COMM-238', name: 'Technical Communications I', credits: 3.0, level: 1, description: 'Developing technical writing and communication skills for the technology workplace.' },
  { id: 'SD-CPNT-217', programId: 'SD', code: 'CPNT-217', name: 'Introduction to Network Systems', credits: 3.0, level: 1, description: 'Fundamentals of computer networking and network administration.' },
  { id: 'SD-CPRG-213', programId: 'SD', code: 'CPRG-213', name: 'Web Development 1', credits: 3.0, level: 1, description: 'Introduction to HTML, CSS, and JavaScript for web development.' },
  { id: 'SD-CPRG-216', programId: 'SD', code: 'CPRG-216', name: 'Object-Oriented Programming 1', credits: 3.0, level: 1, description: 'Introduction to OOP concepts using Java or Python.' },
  { id: 'SD-MATH-237', programId: 'SD', code: 'MATH-237', name: 'Mathematics for Technologists', credits: 3.0, level: 1, description: 'Mathematical foundations for computing and technology.' },

  // Software Development - Year 1, Semester 2 (Level 2)
  { id: 'SD-CPRG-211', programId: 'SD', code: 'CPRG-211', name: 'Object-Oriented Programming 2', credits: 3.0, level: 2, description: 'Advanced OOP concepts, design patterns, and software architecture.', prerequisites: ['SD-CPRG-216'] },
  { id: 'SD-CPRG-250', programId: 'SD', code: 'CPRG-250', name: 'Database Design and Programming', credits: 3.0, level: 2, description: 'Relational database design, SQL, and database programming fundamentals.' },
  { id: 'SD-CPSY-200', programId: 'SD', code: 'CPSY-200', name: 'Software Analysis and Design', credits: 3.0, level: 2, description: 'UML modeling, software requirements, and system analysis.' },
  { id: 'SD-CPSY-202', programId: 'SD', code: 'CPSY-202', name: 'User Experience and Design', credits: 3.0, level: 2, description: 'UX principles, usability testing, and interface design.' },
  { id: 'SD-PHIL-241', programId: 'SD', code: 'PHIL-241', name: 'Critical Thinking', credits: 3.0, level: 2, description: 'Logical reasoning and critical thinking skills for problem-solving.' },

  // Software Development - Year 2, Semester 3 (Level 3)
  { id: 'SD-CPRG-303', programId: 'SD', code: 'CPRG-303', name: 'Mobile Application Development', credits: 3.0, level: 3, description: 'iOS and Android mobile app development with modern frameworks.', prerequisites: ['SD-CPRG-216'] },
  { id: 'SD-CPRG-304', programId: 'SD', code: 'CPRG-304', name: 'Object-Oriented Programming 3', credits: 3.0, level: 3, description: 'Advanced OOP, design patterns, and enterprise application development.', prerequisites: ['SD-CPRG-211'] },
  { id: 'SD-CPRG-306', programId: 'SD', code: 'CPRG-306', name: 'Web Development 2', credits: 3.0, level: 3, description: 'Advanced web technologies, frameworks, and full-stack development.', prerequisites: ['SD-CPRG-213'] },
  { id: 'SD-CPRG-307', programId: 'SD', code: 'CPRG-307', name: 'Database Programming', credits: 3.0, level: 3, description: 'Advanced database programming, ORM, and database administration.', prerequisites: ['SD-CPRG-250'] },
  { id: 'SD-CPSY-301', programId: 'SD', code: 'CPSY-301', name: 'Software Projects: Analysis, Design, and Management', credits: 3.0, level: 3, description: 'Capstone preparation with real-world project experience.', prerequisites: ['SD-CPSY-200'] },

  // Software Development - Year 2, Semester 4 (Level 4)
  { id: 'SD-CPRG-305', programId: 'SD', code: 'CPRG-305', name: 'Software Testing and Deployment', credits: 3.0, level: 4, description: 'Testing methodologies, CI/CD pipelines, and DevOps practices.', prerequisites: ['SD-CPRG-304'] },
  { id: 'SD-CPSY-300', programId: 'SD', code: 'CPSY-300', name: 'Cloud Computing for Software Development', credits: 3.0, level: 4, description: 'Cloud platforms, serverless computing, and cloud-native development.', prerequisites: ['SD-CPRG-211'] },
  { id: 'SD-INTP-302', programId: 'SD', code: 'INTP-302', name: 'Emerging Trends in Software Development', credits: 3.0, level: 4, description: 'AI/ML, blockchain, and emerging technologies in software development.' },
  { id: 'SD-ITSC-320', programId: 'SD', code: 'ITSC-320', name: 'Software Security', credits: 3.0, level: 4, description: 'Security principles, vulnerability assessment, and secure coding practices.' },
  { id: 'SD-PROJ-309', programId: 'SD', code: 'PROJ-309', name: 'Capstone Project', credits: 3.0, level: 4, description: 'Final year capstone project demonstrating comprehensive skills.', prerequisites: ['SD-CPRG-304', 'SD-CPSY-301'] },

  // Diagnostic Medical Sonography - Year 1, Semester 1 (Level 1)
  { id: 'DMS-ANPH-205', programId: 'DMS', code: 'ANPH-205', name: 'Sectional Anatomy', credits: 3.0, level: 1, description: 'Cross-sectional anatomy for medical imaging interpretation.' },
  { id: 'DMS-ANPH-209', programId: 'DMS', code: 'ANPH-209', name: 'Anatomy and Physiology', credits: 3.0, level: 1, description: 'Comprehensive study of human anatomy and physiological systems.' },
  { id: 'DMS-DMST-202', programId: 'DMS', code: 'DMST-202', name: 'Ultrasound Scanning Fundamentals', credits: 1.5, level: 1, description: 'Basic principles and techniques of ultrasound imaging.' },
  { id: 'DMS-DMST-217', programId: 'DMS', code: 'DMST-217', name: 'Professional Practice 1', credits: 3.0, level: 1, description: 'Introduction to professional ethics and clinical practice.' },
  { id: 'DMS-MEDT-211', programId: 'DMS', code: 'MEDT-211', name: 'Medical Terminology 1', credits: 1.5, level: 1, description: 'Fundamental medical terminology for healthcare professionals.' },
  { id: 'DMS-PHYS-216', programId: 'DMS', code: 'PHYS-216', name: 'Physics 1', credits: 3.0, level: 1, description: 'Introduction to physics principles for medical imaging.' },

  // Diagnostic Medical Sonography - Year 1, Semester 2 (Level 2)
  { id: 'DMS-DMST-244', programId: 'DMS', code: 'DMST-244', name: 'Obstetrics and Gynecology Sonography 1', credits: 3.0, level: 2, description: 'Introduction to OB/GYN ultrasound imaging and pathology.', prerequisites: ['DMS-ANPH-205', 'DMS-ANPH-209'] },
  { id: 'DMS-DMST-253', programId: 'DMS', code: 'DMST-253', name: 'Adult Echocardiography 1', credits: 3.0, level: 2, description: 'Introduction to cardiac ultrasound imaging and evaluation.', prerequisites: ['DMS-ANPH-205', 'DMS-ANPH-209'] },
  { id: 'DMS-DMST-254', programId: 'DMS', code: 'DMST-254', name: 'Abdomen and Superficial Structure 1', credits: 3.0, level: 2, description: 'Abdominal and small parts ultrasound imaging fundamentals.', prerequisites: ['DMS-ANPH-205', 'DMS-ANPH-209'] },
  { id: 'DMS-DMST-265', programId: 'DMS', code: 'DMST-265', name: 'Vascular Sonography 1', credits: 3.0, level: 2, description: 'Introduction to vascular ultrasound imaging techniques.', prerequisites: ['DMS-ANPH-205', 'DMS-ANPH-209'] },
  { id: 'DMS-INFC-215', programId: 'DMS', code: 'INFC-215', name: 'Infection Prevention and Control', credits: 1.5, level: 2, description: 'Healthcare infection control protocols and safety procedures.' },
  { id: 'DMS-PHYS-254', programId: 'DMS', code: 'PHYS-254', name: 'Physics 2', credits: 1.5, level: 2, description: 'Advanced ultrasound physics and instrumentation.', prerequisites: ['DMS-PHYS-216'] },

  // Diagnostic Medical Sonography - Year 1, Semester 3 (Level 3)
  { id: 'DMS-DMST-283', programId: 'DMS', code: 'DMST-283', name: 'Adult Echocardiography 2', credits: 1.5, level: 3, description: 'Advanced cardiac imaging and pathology recognition.', prerequisites: ['DMS-DMST-253'] },
  { id: 'DMS-DMST-285', programId: 'DMS', code: 'DMST-285', name: 'Obstetrics and Gynecology Sonography 2', credits: 1.5, level: 3, description: 'Advanced OB/GYN imaging and fetal assessment.', prerequisites: ['DMS-DMST-244'] },
  { id: 'DMS-DMST-293', programId: 'DMS', code: 'DMST-293', name: 'Vascular Sonography 2', credits: 1.5, level: 3, description: 'Advanced vascular imaging and Doppler techniques.', prerequisites: ['DMS-DMST-265'] },
  { id: 'DMS-DMST-295', programId: 'DMS', code: 'DMST-295', name: 'Abdomen and Superficial Structures 2', credits: 1.5, level: 3, description: 'Advanced abdominal imaging and pathology recognition.', prerequisites: ['DMS-DMST-254'] },
  { id: 'DMS-MRAD-374', programId: 'DMS', code: 'MRAD-374', name: 'Research in Allied Health', credits: 1.5, level: 3, description: 'Research methods and evidence-based practice in healthcare.' },

  // Diagnostic Medical Sonography - Year 2, Semester 4 (Level 4)
  { id: 'DMS-DMST-276', programId: 'DMS', code: 'DMST-276', name: 'Professional Practice 2', credits: 1.5, level: 4, description: 'Advanced clinical practice and professional development.', prerequisites: ['DMS-DMST-217'] },
  { id: 'DMS-PHYS-314', programId: 'DMS', code: 'PHYS-314', name: 'Physics 3', credits: 3.0, level: 4, description: 'Advanced imaging physics and quality assurance.', prerequisites: ['DMS-PHYS-254'] },
  { id: 'DMS-DMST-315', programId: 'DMS', code: 'DMST-315', name: 'Obstetrics and Gynecology Sonography 3', credits: 3.0, level: 4, description: 'Complex OB/GYN cases and prenatal diagnosis.', prerequisites: ['DMS-DMST-285'] },
  { id: 'DMS-DMST-326', programId: 'DMS', code: 'DMST-326', name: 'Abdomen and Superficial Structures 3', credits: 3.0, level: 4, description: 'Complex abdominal pathology and advanced imaging techniques.', prerequisites: ['DMS-DMST-295'] },
  { id: 'DMS-DMST-333', programId: 'DMS', code: 'DMST-333', name: 'Adult Echocardiography 3', credits: 3.0, level: 4, description: 'Advanced echocardiography and cardiac case management.', prerequisites: ['DMS-DMST-283'] },
  { id: 'DMS-DMST-343', programId: 'DMS', code: 'DMST-343', name: 'Vascular Sonography 3', credits: 3.0, level: 4, description: 'Advanced vascular cases and comprehensive assessment.', prerequisites: ['DMS-DMST-293'] },

  // Chemical Engineering Technology - Year 1, Semester 1 (Level 1)
  { id: 'CET-CHEM-224', programId: 'CET', code: 'CHEM-224', name: 'Engineering Chemistry I', credits: 1.5, level: 1, description: 'Fundamental chemistry principles for engineering applications.' },
  { id: 'CET-COMM-256', programId: 'CET', code: 'COMM-256', name: 'Professional Communication and Presentation Skills', credits: 3.0, level: 1, description: 'Professional writing and communication for engineers.' },
  { id: 'CET-COMP-220', programId: 'CET', code: 'COMP-220', name: 'Computer Fundamentals', credits: 3.0, level: 1, description: 'Introduction to computing and software for engineers.' },
  { id: 'CET-INRY-200', programId: 'CET', code: 'INRY-200', name: 'Introduction to Chemical Engineering', credits: 1.5, level: 1, description: 'Overview of chemical engineering principles and careers.' },
  { id: 'CET-MATH-238', programId: 'CET', code: 'MATH-238', name: 'Math for Engineering and Tech I', credits: 3.0, level: 1, description: 'Calculus and algebra for engineering applications.' },
  { id: 'CET-THRM-235', programId: 'CET', code: 'THRM-235', name: 'Thermodynamics', credits: 3.0, level: 1, description: 'Fundamental principles of thermodynamics and energy.' },

  // Chemical Engineering Technology - Year 1, Semester 2 (Level 2)
  { id: 'CET-INST-256', programId: 'CET', code: 'INST-256', name: 'Instrumentation and Process Control', credits: 3.0, level: 2, description: 'Process instrumentation and control systems fundamentals.' },
  { id: 'CET-ENGD-275', programId: 'CET', code: 'ENGD-275', name: 'Flow Diagram Development and AutoCAD', credits: 1.5, level: 2, description: 'P&ID diagrams and computer-aided design.' },
  { id: 'CET-FLDS-255', programId: 'CET', code: 'FLDS-255', name: 'Industrial Fluid Systems', credits: 3.0, level: 2, description: 'Fluid mechanics and industrial piping systems.' },
  { id: 'CET-CHEM-264', programId: 'CET', code: 'CHEM-264', name: 'Engineering Chemistry II', credits: 3.0, level: 2, description: 'Advanced chemistry for engineering applications.', prerequisites: ['CET-CHEM-224'] },
  { id: 'CET-MATH-288', programId: 'CET', code: 'MATH-288', name: 'Mathematics for Engineering and Technology II', credits: 3.0, level: 2, description: 'Differential equations and advanced calculus.', prerequisites: ['CET-MATH-238'] },
  { id: 'CET-STAT-245', programId: 'CET', code: 'STAT-245', name: 'Statistics for Engineering and Technology I', credits: 3.0, level: 2, description: 'Statistical analysis and quality control.', prerequisites: ['CET-MATH-238'] },

  // Chemical Engineering Technology - Year 2, Semester 3 (Level 3)
  { id: 'CET-CHEN-308', programId: 'CET', code: 'CHEN-308', name: 'Chemical Engineering Calculations', credits: 3.0, level: 3, description: 'Process calculations and material balance analysis.', prerequisites: ['CET-MATH-288'] },
  { id: 'CET-CHEN-309', programId: 'CET', code: 'CHEN-309', name: 'Process Computer Simulation Lab', credits: 1.5, level: 3, description: 'Process simulation using industry software tools.' },
  { id: 'CET-CHEN-312', programId: 'CET', code: 'CHEN-312', name: 'Unit Operations Laboratory', credits: 1.5, level: 3, description: 'Hands-on laboratory experience with process equipment.' },
  { id: 'CET-CHEN-313', programId: 'CET', code: 'CHEN-313', name: 'Heat Transfer', credits: 3.0, level: 3, description: 'Heat transfer principles and equipment design.', prerequisites: ['CET-THRM-235', 'CET-CHEM-224'] },
  { id: 'CET-CHEN-314', programId: 'CET', code: 'CHEN-314', name: 'Mass Transfer', credits: 3.0, level: 3, description: 'Mass transfer principles and separation processes.', prerequisites: ['CET-CHEM-264'] },
  { id: 'CET-PROJ-327', programId: 'CET', code: 'PROJ-327', name: 'Technical Project Management', credits: 3.0, level: 3, description: 'Project planning and management for technical projects.' },

  // Chemical Engineering Technology - Year 2, Semester 4 (Level 4)
  { id: 'CET-CHEN-350', programId: 'CET', code: 'CHEN-350', name: 'Analytical Instrumentation', credits: 3.0, level: 4, description: 'Analytical instruments and quality assurance methods.', prerequisites: ['CET-INST-256'] },
  { id: 'CET-EMTL-350', programId: 'CET', code: 'EMTL-350', name: 'Materials', credits: 1.5, level: 4, description: 'Engineering materials and their properties.' },
  { id: 'CET-ENVS-365', programId: 'CET', code: 'ENVS-365', name: 'Environmental Engineering and Management', credits: 3.0, level: 4, description: 'Environmental regulations and sustainable engineering practices.' },
  { id: 'CET-OCHS-350', programId: 'CET', code: 'OCHS-350', name: 'Occupational Health and Safety', credits: 3.0, level: 4, description: 'Workplace safety and health regulations.' },
  { id: 'CET-PETR-310', programId: 'CET', code: 'PETR-310', name: 'Petroleum Production', credits: 1.5, level: 4, description: 'Oil and gas production fundamentals.' },
  { id: 'CET-PROJ-396', programId: 'CET', code: 'PROJ-396', name: 'Energy Capstone Project', credits: 3.0, level: 4, description: 'Comprehensive capstone project in energy systems.', prerequisites: ['CET-PROJ-327'] },
];

// ============================================================================
// DATA: Course Instances (2-4 per course with schedules)
// ============================================================================

function generateCourseInstances(): any[] {
  const instances: any[] = [];
  let instanceId = 1;

  const sdProfessors = ['SD-PROF-001', 'SD-PROF-002', 'SD-PROF-003', 'SD-PROF-004', 'SD-PROF-005', 'SD-PROF-006', 'SD-PROF-007', 'SD-PROF-008'];
  const dmsProfessors = ['DMS-PROF-001', 'DMS-PROF-002', 'DMS-PROF-003', 'DMS-PROF-004', 'DMS-PROF-005', 'DMS-PROF-006'];
  const cetProfessors = ['CET-PROF-001', 'CET-PROF-002', 'CET-PROF-003', 'CET-PROF-004', 'CET-PROF-005', 'CET-PROF-006'];

  const classrooms = {
    SD: ['A101', 'A201', 'A205', 'B105', 'B110', 'B205', 'C310', 'C315'],
    DMS: ['LAB-A', 'LAB-B', 'LAB-C', 'ROOM-101', 'ROOM-102'],
    CET: ['CH-101', 'CH-201', 'CH-205', 'LAB-301', 'LAB-302'],
  };

  const schedulePatterns = [
    // [day1, start1, end1, day2, start2, end2]
    ['monday', '09:00', '12:00', 'wednesday', '09:00', '12:00'],
    ['monday', '13:00', '16:00', 'thursday', '13:00', '16:00'],
    ['tuesday', '09:00', '12:00', 'thursday', '09:00', '12:00'],
    ['tuesday', '13:00', '15:30', 'friday', '13:00', '15:30'],
    ['wednesday', '10:00', '13:00', 'friday', '10:00', '13:00'],
    ['monday', '08:00', '10:30', 'wednesday', '14:00', '16:30'],
    ['tuesday', '11:00', '14:00', 'thursday', '11:00', '14:00'],
    ['monday', '14:00', '17:00', 'wednesday', '14:00', '17:00'],
  ];

  for (const course of courses) {
    const numInstances = course.level === 1 ? 3 : 2;
    const professorPool = course.programId === 'SD' ? sdProfessors :
                          course.programId === 'DMS' ? dmsProfessors : cetProfessors;
    const roomPool = classrooms[course.programId as keyof typeof classrooms];

    for (let i = 0; i < numInstances; i++) {
      const pattern = schedulePatterns[(instanceId + i) % schedulePatterns.length];
      const professorId = professorPool[(instanceId + i) % professorPool.length];
      const classroom = roomPool[(instanceId + i) % roomPool.length];
      const semester = course.level === 1 ? 1 : course.level === 2 ? 2 : course.level === 3 ? 3 : 4;
      const seatsTotal = course.programId === 'DMS' ? 15 : 25 + Math.floor(Math.random() * 10);

      instances.push({
        id: `${course.id}-INST-${i + 1}`,
        course_id: course.id,
        professor_id: professorId,
        schedule: [
          { day: pattern[0], startTime: pattern[1], endTime: pattern[2] },
          { day: pattern[3], startTime: pattern[4], endTime: pattern[5] },
        ],
        classroom,
        seats_total: seatsTotal,
        seats_available: Math.floor(seatsTotal * (0.3 + Math.random() * 0.5)),
        semester,
        year: semester <= 2 ? 1 : 2,
      });
    }

    instanceId += numInstances;
  }

  return instances;
}

const courseInstances = generateCourseInstances();

// ============================================================================
// SEED FUNCTIONS
// ============================================================================

async function seedPrograms() {
  console.log('🌱 Seeding programs...');
  for (const program of programs) {
    await prisma.program.upsert({
      where: { id: program.id },
      update: program,
      create: program,
    });
  }
  console.log(`✅ ${programs.length} programs seeded`);
}

async function seedProfessors() {
  console.log('🌱 Seeding professors...');
  for (const professor of professors) {
    await prisma.professor.upsert({
      where: { id: professor.id },
      update: professor,
      create: professor,
    });
  }
  console.log(`✅ ${professors.length} professors seeded`);
}

async function seedCourses() {
  console.log('🌱 Seeding courses...');
  for (const course of courses) {
    const { prerequisites, programId, ...courseData } = course;
    await prisma.course.upsert({
      where: { id: course.id },
      update: { ...courseData, program: { connect: { id: programId } } },
      create: {
        ...courseData,
        program: { connect: { id: programId } },
      },
    });
  }

  // Set prerequisites after all courses are created
  console.log('🔗 Setting prerequisites...');
  for (const course of courses) {
    if (course.prerequisites && course.prerequisites.length > 0) {
      const prereqCourses = await prisma.course.findMany({
        where: { id: { in: course.prerequisites } },
        select: { id: true },
      });

      await prisma.course.update({
        where: { id: course.id },
        data: {
          prerequisites: {
            set: prereqCourses.map((c) => ({ id: c.id })),
          },
        },
      });
    }
  }
  console.log(`✅ ${courses.length} courses seeded with prerequisites`);
}

async function seedCourseInstances() {
  console.log('🌱 Seeding course instances...');
  for (const instance of courseInstances) {
    const { course_id, professor_id, ...instanceData } = instance;
    await prisma.course_instance.upsert({
      where: { id: instance.id },
      update: {
        ...instanceData,
      },
      create: {
        ...instanceData,
        course: { connect: { id: course_id } },
        professor: { connect: { id: professor_id } },
      },
    });
  }
  console.log(`✅ ${courseInstances.length} course instances seeded`);
}

// ============================================================================
// MAIN SEED FUNCTION
// ============================================================================

async function main() {
  console.log('🚀 Starting database seed...\n');

  try {
    await seedPrograms();
    await seedProfessors();
    await seedCourses();
    await seedCourseInstances();

    console.log('\n✨ Database seeding completed successfully!');
    
    // Print summary
    const programCount = await prisma.program.count();
    const professorCount = await prisma.professor.count();
    const courseCount = await prisma.course.count();
    const instanceCount = await prisma.course_instance.count();

    console.log('\n📊 Seed Summary:');
    console.log(`   Programs: ${programCount}`);
    console.log(`   Professors: ${professorCount}`);
    console.log(`   Courses: ${courseCount}`);
    console.log(`   Course Instances: ${instanceCount}`);
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
