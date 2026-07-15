import { api } from './client';

export const AuthAPI = {
  login: (username, password) =>
    api.post('/api/v1/auth/login', { username, password }, { isPublic: true }),

  refresh: (refreshToken) =>
    api.post('/api/v1/auth/refresh', { refreshToken }, { isPublic: true }),

  logout: () => api.post('/api/v1/auth/logout'),

  perfil: () => api.get('/api/v1/auth/perfil'),

  cambiarPassword: (payload) => api.put('/api/v1/auth/cambiar-password', payload),
};
