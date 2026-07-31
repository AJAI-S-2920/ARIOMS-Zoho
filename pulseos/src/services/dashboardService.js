import api from './api';

export const dashboardService = {
  getOverview: () => api.get('/dashboard/overview'),
  getAnalytics: () => api.get('/analytics/summary'),
  getAppointments: () => api.get('/appointments'),
  getQueue: () => api.get('/queue'),
  getNotifications: () => api.get('/notifications'),
};
