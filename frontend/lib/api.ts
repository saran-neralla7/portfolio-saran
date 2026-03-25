// ───────────────────────────────────────────────────────
// API Helper — Centralized fetch utility
// ───────────────────────────────────────────────────────

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

interface FetchOptions extends RequestInit {
  token?: string;
}

/**
 * Centralized API fetch wrapper with error handling.
 */
async function apiFetch<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
    credentials: 'include',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `API Error: ${response.status}`);
  }

  return response.json();
}

// ── Public API calls ─────────────────────────────────

export const api = {
  // Profile
  getProfile: () => apiFetch<any>('/profile'),

  // Hero
  getHero: () => apiFetch<any>('/hero'),

  // Projects
  getProjects: (category?: string) => {
    const params = category ? `?category=${category}` : '';
    return apiFetch<any[]>(`/projects${params}`);
  },

  // Experience
  getExperience: () => apiFetch<any[]>('/experience'),

  // Education
  getEducation: () => apiFetch<any[]>('/education'),

  // Skills
  getSkills: () => apiFetch<any[]>('/skills'),

  // Certifications
  getCertifications: () => apiFetch<any[]>('/certifications'),

  // Testimonials
  getTestimonials: () => apiFetch<any[]>('/testimonials'),

  // Settings
  getSettings: () => apiFetch<any>('/settings'),

  // Contact
  submitContact: (data: { name: string; email: string; message: string }) =>
    apiFetch<any>('/contact', { method: 'POST', body: JSON.stringify(data) }),

  // Analytics
  trackVisit: () => apiFetch<any>('/analytics/visit', { method: 'POST' }),
  getVisitorCount: () => apiFetch<{ visitorCount: number }>('/analytics/visitors'),

  // GitHub Stats
  getGithubRepos: async () => {
    const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'saranneralla';
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
    return res.json();
  },
  getGithubUser: async () => {
    const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'saranneralla';
    const res = await fetch(`https://api.github.com/users/${username}`);
    return res.json();
  },
};

// ── Admin API calls ──────────────────────────────────

export const adminApi = {
  login: (email: string, password: string) =>
    apiFetch<any>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () => apiFetch<any>('/auth/logout', { method: 'POST' }),

  verify: () => apiFetch<any>('/auth/verify'),

  // Profile
  updateProfile: (data: any) =>
    apiFetch<any>('/profile', { method: 'PUT', body: JSON.stringify(data) }),

  // Hero
  updateHero: (data: any) =>
    apiFetch<any>('/hero', { method: 'PUT', body: JSON.stringify(data) }),

  // Projects CRUD
  createProject: (data: any) =>
    apiFetch<any>('/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id: string, data: any) =>
    apiFetch<any>(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id: string) =>
    apiFetch<any>(`/projects/${id}`, { method: 'DELETE' }),

  // Experience CRUD
  createExperience: (data: any) =>
    apiFetch<any>('/experience', { method: 'POST', body: JSON.stringify(data) }),
  updateExperience: (id: string, data: any) =>
    apiFetch<any>(`/experience/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteExperience: (id: string) =>
    apiFetch<any>(`/experience/${id}`, { method: 'DELETE' }),

  // Education CRUD
  createEducation: (data: any) =>
    apiFetch<any>('/education', { method: 'POST', body: JSON.stringify(data) }),
  updateEducation: (id: string, data: any) =>
    apiFetch<any>(`/education/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteEducation: (id: string) =>
    apiFetch<any>(`/education/${id}`, { method: 'DELETE' }),

  // Skills CRUD
  createSkill: (data: any) =>
    apiFetch<any>('/skills', { method: 'POST', body: JSON.stringify(data) }),
  updateSkill: (id: string, data: any) =>
    apiFetch<any>(`/skills/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteSkill: (id: string) =>
    apiFetch<any>(`/skills/${id}`, { method: 'DELETE' }),

  // Certifications CRUD
  createCertification: (data: any) =>
    apiFetch<any>('/certifications', { method: 'POST', body: JSON.stringify(data) }),
  updateCertification: (id: string, data: any) =>
    apiFetch<any>(`/certifications/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCertification: (id: string) =>
    apiFetch<any>(`/certifications/${id}`, { method: 'DELETE' }),

  // Testimonials CRUD
  getAllTestimonials: () => apiFetch<any[]>('/testimonials/all'),
  createTestimonial: (data: any) =>
    apiFetch<any>('/testimonials', { method: 'POST', body: JSON.stringify(data) }),
  updateTestimonial: (id: string, data: any) =>
    apiFetch<any>(`/testimonials/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTestimonial: (id: string) =>
    apiFetch<any>(`/testimonials/${id}`, { method: 'DELETE' }),

  // Contact Messages
  getMessages: () => apiFetch<any[]>('/contact'),
  getUnreadCount: () => apiFetch<{ unreadCount: number }>('/contact/count'),
  markAsRead: (id: string) =>
    apiFetch<any>(`/contact/${id}/read`, { method: 'PUT' }),
  deleteMessage: (id: string) =>
    apiFetch<any>(`/contact/${id}`, { method: 'DELETE' }),

  // Settings
  updateSettings: (data: any) =>
    apiFetch<any>('/settings', { method: 'PUT', body: JSON.stringify(data) }),

  // File uploads (uses FormData, not JSON)
  uploadFile: async (endpoint: string, file: File, fieldName = 'file') => {
    const formData = new FormData();
    formData.append(fieldName, file);
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });
    if (!response.ok) throw new Error('Upload failed');
    return response.json();
  },
};

export default api;
