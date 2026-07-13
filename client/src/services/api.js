const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper to make API calls
const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, config);
  
  let data;
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch (e) {
      throw new Error('Failed to parse JSON response from server');
    }
  } else {
    const text = await response.text();
    if (text.trim().startsWith('<!DOCTYPE html>') || text.trim().startsWith('<!doctype html>')) {
      throw new Error('Server returned an HTML page instead of JSON. Please make sure the backend server is running on port 5000.');
    }
    throw new Error(text || `HTTP error! Status: ${response.status}`);
  }

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

export const api = {
  // Auth endpoints
  auth: {
    register: (username, email, password) => 
      request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ username, email, password }),
      }),
    
    login: (email, password) =>
      request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),
    
    getProfile: () => request('/auth/me'),
  },

  // Tasks endpoints
  tasks: {
    getAll: (filters = {}) => {
      const queryParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          queryParams.append(key, val);
        }
      });
      const queryString = queryParams.toString();
      return request(`/tasks${queryString ? `?${queryString}` : ''}`);
    },

    getOne: (id) => request(`/tasks/${id}`),

    create: (taskData) =>
      request('/tasks', {
        method: 'POST',
        body: JSON.stringify(taskData),
      }),

    update: (id, taskData) =>
      request(`/tasks/${id}`, {
        method: 'PUT',
        body: JSON.stringify(taskData),
      }),

    delete: (id) =>
      request(`/tasks/${id}`, {
        method: 'DELETE',
      }),
  },
};
export default api;
