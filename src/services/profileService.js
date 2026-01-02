import api from './api';

export const profileService = {
  getProfile: async () => {
    const response = await api.post('/profile');
    return response.data;
  }
};