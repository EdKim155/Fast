import axios from 'axios';
import type { ApiResponse, Template, Order, PaymentInvoice } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  verifyTelegram: async (initData: string) => {
    const response = await apiClient.post<ApiResponse<{ token: string; user: any }>>('/auth/telegram', {
      initData,
    });
    return response.data;
  },
};

export const templatesApi = {
  getAll: async () => {
    const response = await apiClient.get<ApiResponse<Template[]>>('/templates');
    return response.data;
  },
  
  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Template>>(`/templates/${id}`);
    return response.data;
  },
};

export const ordersApi = {
  create: async (data: { templateId: string; answers: any }) => {
    const response = await apiClient.post<ApiResponse<Order>>('/orders', data);
    return response.data;
  },
  
  update: async (id: string, data: Partial<Order>) => {
    const response = await apiClient.put<ApiResponse<Order>>(`/orders/${id}`, data);
    return response.data;
  },
  
  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);
    return response.data;
  },
  
  getStatus: async (id: string) => {
    const response = await apiClient.get<ApiResponse<{ status: string; progress?: number }>>(`/orders/${id}/status`);
    return response.data;
  },
  
  getResult: async (id: string) => {
    const response = await apiClient.get<ApiResponse<{ url: string; thumbnail?: string }>>(`/orders/${id}/result`);
    return response.data;
  },
  
  createPayment: async (id: string, promoCode?: string) => {
    const response = await apiClient.post<ApiResponse<PaymentInvoice>>(`/orders/${id}/pay`, {
      promoCode,
    });
    return response.data;
  },
  
  triggerGeneration: async (id: string) => {
    const response = await apiClient.post<ApiResponse<{ jobId: string }>>(`/orders/${id}/generate`);
    return response.data;
  },
};
