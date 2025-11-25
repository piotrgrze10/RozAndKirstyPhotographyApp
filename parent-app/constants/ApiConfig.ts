// API Configuration - Simple approach like mobile-app
export const API_BASE_URL = `http://${process.env.EXPO_PUBLIC_IPCONFIG}`;

// API endpoints
export const API_ENDPOINTS = {
  LOGIN: '/api/login',
  LOGOUT: '/api/logout',
  PARENT_PHOTOS: '/api/parent/photos',
  PARENT_PROFILE: '/api/parent/profile',
  PARENT_EVENTS: '/api/parent/events',
  PARENT_ORDERS: (userId: number) => `/api/parent/orders/${userId}`,
  PARENT_CHANGE_PASSWORD: '/api/parent/change-password',
};

// Helper function to build full URL
export const buildApiUrl = (endpoint: string): string => {
  return `${API_BASE_URL}${endpoint}`;
};
