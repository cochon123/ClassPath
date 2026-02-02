import { writable } from 'svelte/store';
import type { Program, Course, Professor, CourseInstance, ScheduleSlot } from '../lib/types';

// Types matching SD-002 requirements
export interface ScheduleSession {
  day: string; // 'monday', 'tuesday', etc.
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
  courseCode: string;
  courseName: string;
  professor?: {
    firstName: string;
    lastName: string;
    rating: number;
  };
  classroom?: string;
  course?: {
    level?: number;
    credits?: number;
    description?: string;
  };
}

export interface GeneratedSchedule {
  id?: string;
  summary: string;
  schedule: ScheduleSession[];
  justification?: string;
  totalCredits?: number;
  totalScore?: number;
}

export interface WizardState {
  step: number;
  direction: 'forward' | 'backward';
  data: {
    program: Program | null;
    courses: Course[]; // Selected courses with new structure
    preferences: {
      description: string;
      constraints: string[];
    };
    results: GeneratedSchedule[];
  };
}

const initialState: WizardState = {
  step: 1,
  direction: 'forward',
  data: {
    program: null,
    courses: [],
    preferences: {
      description: '',
      constraints: []
    },
    results: []
  }
};

function createWizardStore() {
  const { subscribe, set, update } = writable<WizardState>(initialState);

  return {
    subscribe,
    setStep: (step: number) => update(s => ({ 
      ...s, 
      direction: step > s.step ? 'forward' : 'backward',
      step 
    })),
    nextStep: () => update(s => ({ ...s, direction: 'forward', step: s.step + 1 })),
    prevStep: () => update(s => ({ ...s, direction: 'backward', step: Math.max(1, s.step - 1) })),
    selectProgram: (program: Program) => update(s => ({ 
      ...s, 
      data: { ...s.data, program } 
    })),
    toggleCourse: (course: Course) => update(s => {
      const exists = s.data.courses.find(c => c.id === course.id);
      let newCourses;
      if (exists) {
        newCourses = s.data.courses.filter(c => c.id !== course.id);
      } else {
        newCourses = [...s.data.courses, course];
      }
      return { ...s, data: { ...s.data, courses: newCourses } };
    }),
    updatePreferences: (description: string) => update(s => ({
      ...s,
      data: { ...s.data, preferences: { ...s.data.preferences, description } }
    })),
    setResults: (results: GeneratedSchedule[]) => update(s => ({
      ...s,
      data: { ...s.data, results }
    })),
    reset: () => set(initialState)
  };
}

export const wizard = createWizardStore();
