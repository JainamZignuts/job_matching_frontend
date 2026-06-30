import { api } from './index';
import { AUTH_ENDPOINTS } from '../config/endpoints/auth.config';

export const AuthAPI = {
  login: async (credentials: { email: string; password: string }) => {
    const endpoint = {
      method: 'POST',
      url: AUTH_ENDPOINTS.LOGIN,
      module: 'auth',
      showToast: true,
      dynamicMessage: 'Welcome back!',
    };
    const response = await api({ endpoint, payloadData: credentials });
    return response?.data;
  },

  register: async (data: { email: string; password: string; name?: string }) => {
    const endpoint = {
      method: 'POST',
      url: AUTH_ENDPOINTS.REGISTER,
      module: 'auth',
      showToast: true,
      dynamicMessage: 'Account created successfully!',
    };
    const response = await api({ endpoint, payloadData: data });
    return response?.data;
  },
};
