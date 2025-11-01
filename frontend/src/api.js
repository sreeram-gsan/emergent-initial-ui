import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with credentials
const api = axios.create({
  baseURL: API,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authAPI = {
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};

// Courses API
export const coursesAPI = {
  getAll: () => api.get('/courses'),
  create: (data) => api.post('/courses', data),
  uploadMaterial: (courseId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/courses/${courseId}/materials`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

// Chat API
export const chatAPI = {
  getHistory: (courseId) => api.get(`/chat/history/${courseId}`),
  sendMessage: (courseId, message) => 
    api.post('/chat/message', { course_id: courseId, message }),
};

// Analytics API
export const analyticsAPI = {
  get: (courseId) => api.get(`/analytics/${courseId}`),
};

export default api;
