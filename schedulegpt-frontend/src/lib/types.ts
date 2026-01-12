// Program Types - UPDATED
export interface Program {
  id: string;              // "SD", "DMS", "CET"
  name: string;
  code: string;
  description?: string;
  semesters: number;       // NEW: Number of semesters
  totalCredits: number;    // NEW: Total credits required
  created_at: string;
  updated_at: string;
  courses?: Course[];
}

// Course Types - UPDATED
export interface Course {
  id: string;              // "SD-CPRG-216"
  program_id: string;
  code: string;            // "CPRG-216"
  name: string;
  credits: number;
  description?: string;
  level: number;           // NEW: Course level (1-4)
  created_at: string;
  updated_at: string;
  program?: Program;
  prerequisites?: Course[]; // NEW: Prerequisite courses
  prerequisiteOf?: Course[]; // NEW: Courses that require this
  instances?: CourseInstance[]; // NEW: Course instances
  preferences?: Preference[];
}

// NEW - Professor Types
export interface Professor {
  id: string;
  firstName: string;
  lastName: string;
  department: string;
  rating: number;          // 1.5 - 5.0
  ratingCount: number;
  email: string;
  bio?: string;
  created_at: string;
  updated_at: string;
}

// NEW - Course Instance Types
export interface CourseInstance {
  id: string;              // "SD-CPRG-216-INST-1"
  course_id: string;
  professor_id: string;
  professor?: Professor;   // NEW: Professor details
  schedule: ScheduleSlot[];
  classroom: string;
  seats_total: number;
  seats_available: number;
  semester: number;
  year: number;
  created_at: string;
  updated_at: string;
  course?: Course;
}

// NEW - Schedule Slot
export interface ScheduleSlot {
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';
  start_time: string;      // "13:00"
  end_time: string;        // "15:30"
}

// Schedule Types
export interface Schedule {
  id: string;
  user_hash: string;
  semester: number;
  year: number;
  status: 'draft' | 'generated' | 'locked';
  created_at: string;
  updated_at: string;
  sessions?: ScheduledSession[];
}

// Scheduled Session Types
export interface ScheduledSession {
  id: string;
  schedule_id: string;
  course_id: string;
  day_of_week: number; // 1-7 (Monday-Sunday)
  start_time: string; // HH:MM
  end_time: string; // HH:MM
  room?: string;
  created_at: string;
  updated_at: string;
  course?: Course;
}

// Preference Types
export interface Preference {
  id: string;
  user_hash: string;
  course_id: string;
  priority: number; // 1-3
  preferred_times?: string; // JSON string
  avoid_days?: string; // JSON string
  notes?: string;
  created_at: string;
  updated_at: string;
  course?: Course;
}

// Optimization Job Types
export interface OptimizationJob {
  id: string;
  user_hash: string;
  schedule_id?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  parameters: string; // JSON string
  result?: string; // JSON string
  error?: string;
  started_at?: string;
  completed_at?: string;
  created_at: string;
  updated_at: string;
}

// Form DTO Types - UPDATED
export interface CreateProgramDto {
  name: string;
  code: string;
  description?: string;
  semesters: number;       // NEW: Number of semesters
  totalCredits: number;    // NEW: Total credits
}

export interface CreateCourseDto {
  programId: string;
  code: string;
  name: string;
  credits: number;
  description?: string;
  level: number;           // NEW: Course level (1-4)
  prerequisites?: string[]; // NEW: Prerequisite course IDs
}

export interface CreateScheduleDto {
  userHash: string;
  semester: number;
  year: number;
  status?: 'draft' | 'generated' | 'locked';
}

export interface CreatePreferenceDto {
  userHash: string;
  courseId: string;
  priority?: number;
  preferredTimes?: string;
  avoidDays?: string;
  notes?: string;
}

export interface OptimizationRequestDto {
  courseIds: string[];
  preferences?: string;
  constraints?: string;
  scheduleId?: string;
}

// Optimized Schedule Result - UPDATED
export interface OptimizedSchedule {
  schedule: Array<{
    day: string;           // NEW: Full day name (monday, tuesday, etc.)
    startTime: string;     // "09:00"
    endTime: string;       // "10:30"
    courseCode: string;    // "CPRG-216"
    courseName: string;    // "Object-Oriented Programming II"
    professor?: string;    // NEW: Professor name
    rating?: number;       // NEW: Professor rating
    classroom?: string;    // NEW: Classroom
  }>;
  totalCredits: number;
  totalHours: number;
  justification: string;   // NEW: AI explanation
  prerequisitesSatisfied: boolean; // NEW: Prerequisite validation
  warnings?: string[];     // NEW: Any warnings
}
