import { writable } from 'svelte/store';

// Types
export interface Program {
  id: string;
  name: string;
  code: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  semester?: number;
}

export interface ScheduleSession {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  courseName: string;
  courseCode: string;
}

export interface GeneratedSchedule {
  id?: string;
  summary: string;
  schedule: ScheduleSession[];
}

export interface WizardState {
  step: number;
  direction: 'forward' | 'backward';
  data: {
    program: Program | null;
    courses: Course[]; // Selected courses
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
