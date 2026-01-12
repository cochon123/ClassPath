// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// API Response Wrapper
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

// Generic API Client
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API Request failed: ${endpoint}`, error);
    throw error;
  }
}

// Programs API
export const programsApi = {
  getAll: () => apiRequest('/programs'),
  getById: (id: string) => apiRequest(`/programs/${id}`),
  getByCode: (code: string) => apiRequest(`/programs/code/${code}`),
  create: (data: any) => apiRequest('/programs', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: string, data: any) => apiRequest(`/programs/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),
  delete: (id: string) => apiRequest(`/programs/${id}`, {
    method: 'DELETE',
  }),
};

// Courses API
export const coursesApi = {
  getAll: (programId?: string) =>
    apiRequest(programId ? `/courses?programId=${programId}` : '/courses'),
  getByProgram: (programId: string) => apiRequest(`/courses/program/${programId}`),
  getById: (id: string) => apiRequest(`/courses/${id}`),
  create: (data: any) => apiRequest('/courses', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: string, data: any) => apiRequest(`/courses/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),
  delete: (id: string) => apiRequest(`/courses/${id}`, {
    method: 'DELETE',
  }),
};

// Schedules API
export const schedulesApi = {
  getAll: (userHash?: string) =>
    apiRequest(userHash ? `/schedules?userHash=${userHash}` : '/schedules'),
  getByUser: (userHash: string) => apiRequest(`/schedules/user/${userHash}`),
  getById: (id: string) => apiRequest(`/schedules/${id}`),
  create: (data: any) => apiRequest('/schedules', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: string, data: any) => apiRequest(`/schedules/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),
  delete: (id: string) => apiRequest(`/schedules/${id}`, {
    method: 'DELETE',
  }),
  addSession: (scheduleId: string, data: any) =>
    apiRequest(`/schedules/${scheduleId}/sessions`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateSession: (sessionId: string, data: any) =>
    apiRequest(`/schedules/sessions/${sessionId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteSession: (sessionId: string) =>
    apiRequest(`/schedules/sessions/${sessionId}`, {
      method: 'DELETE',
    }),
};

// Preferences API
export const preferencesApi = {
  getAll: (userHash?: string, courseId?: string) =>
    apiRequest(
      `/preferences${userHash ? `?userHash=${userHash}` : ''}${courseId ? `&courseId=${courseId}` : ''}`
    ),
  getByUser: (userHash: string) => apiRequest(`/preferences/user/${userHash}`),
  getById: (id: string) => apiRequest(`/preferences/${id}`),
  create: (data: any) => apiRequest('/preferences', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: string, data: any) => apiRequest(`/preferences/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),
  delete: (id: string) => apiRequest(`/preferences/${id}`, {
    method: 'DELETE',
  }),
};

// Optimization API
export const optimizationApi = {
  optimize: (data: any) => apiRequest('/optimization/optimize', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  getAllJobs: (userHash?: string) =>
    apiRequest(userHash ? `/optimization/jobs?userHash=${userHash}` : '/optimization/jobs'),
  getJob: (id: string) => apiRequest(`/optimization/jobs/${id}`),
  getHistory: (userHash: string) => apiRequest(`/optimization/history/${userHash}`),
  createJob: (data: any) => apiRequest('/optimization/jobs', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// NEW - Professors API
export const professorsApi = {
  getAll: (query?: { department?: string; minRating?: number; maxRating?: number; sortBy?: string; sortOrder?: string }) => {
    const params = new URLSearchParams();
    if (query?.department) params.append('department', query.department);
    if (query?.minRating !== undefined) params.append('minRating', query.minRating.toString());
    if (query?.maxRating !== undefined) params.append('maxRating', query.maxRating.toString());
    if (query?.sortBy) params.append('sortBy', query.sortBy);
    if (query?.sortOrder) params.append('sortOrder', query.sortOrder);
    const queryString = params.toString();
    return apiRequest(`/professors${queryString ? `?${queryString}` : ''}`);
  },
  getById: (id: string) => apiRequest(`/professors/${id}`),
  getByDepartment: (department: string) => apiRequest(`/professors/department/${encodeURIComponent(department)}`),
  getByProgram: (programId: string) => apiRequest(`/professors/program/${programId}`),
  getByRatingRange: (min: number, max: number) =>
    apiRequest(`/professors/rating?min=${min}&max=${max}`),
  getStatistics: () => apiRequest('/professors/statistics'),
};

// NEW - Course Instances API
export const courseInstancesApi = {
  getAll: (query?: { courseId?: string; professorId?: string; semester?: number; year?: number; programId?: string; available?: boolean }) => {
    const params = new URLSearchParams();
    if (query?.courseId) params.append('courseId', query.courseId);
    if (query?.professorId) params.append('professorId', query.professorId);
    if (query?.semester !== undefined) params.append('semester', query.semester.toString());
    if (query?.year !== undefined) params.append('year', query.year.toString());
    if (query?.programId) params.append('programId', query.programId);
    if (query?.available) params.append('available', 'true');
    const queryString = params.toString();
    return apiRequest(`/course-instances${queryString ? `?${queryString}` : ''}`);
  },
  getById: (id: string) => apiRequest(`/course-instances/${id}`),
  getByCourse: (courseId: string) => apiRequest(`/course-instances/course/${courseId}`),
  getByProgram: (programId: string, semester?: number, year?: number) => {
    const params = new URLSearchParams();
    if (semester !== undefined) params.append('semester', semester.toString());
    if (year !== undefined) params.append('year', year.toString());
    const queryString = params.toString();
    return apiRequest(`/course-instances/program/${programId}${queryString ? `?${queryString}` : ''}`);
  },
  getAvailable: (programId: string, semester: number, year?: number) => {
    const params = new URLSearchParams();
    params.append('programId', programId);
    params.append('semester', semester.toString());
    if (year !== undefined) params.append('year', year.toString());
    return apiRequest(`/course-instances/available?${params.toString()}`);
  },
  getByProfessor: (professorId: string) => apiRequest(`/course-instances/professor/${professorId}`),
  checkConflicts: (courseInstanceIds: string[]) =>
    apiRequest('/course-instances/check-conflicts', {
      method: 'POST',
      body: JSON.stringify({ courseInstanceIds }),
    }),
  getStatistics: (programId?: string) =>
    apiRequest(`/course-instances/statistics${programId ? `?programId=${programId}` : ''}`),
};
