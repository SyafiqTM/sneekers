import axios from 'axios';
import type { SneakerApiResponse } from '@/models/cart';

const ROOT_URL = import.meta.env.VITE_ROOT_URL || 'http://localhost:8000/api/v1.0/';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1.0/inventory/';
const API_SNEAKERS_URL = import.meta.env.VITE_API_SNEAKERS_URL || 'http://localhost:8000/api/v1.0/sneakers/';

const apiSession = axios.create({ baseURL: ROOT_URL, timeout: 10000 });
const apiClient = axios.create({ baseURL: API_BASE_URL, timeout: 10000 });
const apiClientSneakers = axios.create({ baseURL: API_SNEAKERS_URL, timeout: 10000 });

export interface ItemPayload {
  name: string;
  sku: string;
  category: string;
  price: number;
  image: string;
  color: string;
  sizes: Array<{ size: number; stock: number }>;
}

const addSessionInterceptor = (client: ReturnType<typeof axios.create>) => {
  client.interceptors.request.use(
    (config) => {
      if (['post', 'put', 'delete'].includes(config.method?.toLowerCase() ?? '')) {
        const sessionId = localStorage.getItem('inventory_session_id');
        if (sessionId) {
          config.headers['X-Session-Id'] = sessionId;
        } else {
          window.dispatchEvent(new CustomEvent('auth-required'));
          return Promise.reject({ message: 'Authentication required', isAuthError: true });
        }
      }
      return config;
    },
    (error) => Promise.reject(error),
  );

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        window.dispatchEvent(new CustomEvent('auth-required'));
      }
      return Promise.reject(error);
    },
  );
};

addSessionInterceptor(apiClient);
addSessionInterceptor(apiClientSneakers);

// Session management
export const createSession = async (
  userName: string,
): Promise<{ sessionId: string; userName: string }> => {
  const response = await apiSession.post('/session', { userName });
  return response.data;
};

export const validateSession = async (
  sessionId: string,
): Promise<{ sessionId: string; userName: string; isValid: boolean }> => {
  const response = await apiSession.get(`/session/${sessionId}`);
  return response.data;
};

// Inventory Items API
export const createNewItem = async (itemData: ItemPayload): Promise<unknown> => {
  const response = await apiClient.post('/items', itemData);
  return response.data;
};

export const updateItem = async (
  itemId: number | string,
  itemData: ItemPayload,
): Promise<unknown> => {
  const response = await apiClient.put(`items/${itemId}`, itemData);
  return response.data;
};

export const deleteItem = async (itemId: number | string): Promise<unknown> => {
  const response = await apiClient.delete(`/items/${itemId}`);
  return response.data;
};

// Sneakers API
export const getAllSneakers = async (): Promise<SneakerApiResponse[]> => {
  const response = await apiClientSneakers.get('items');
  return (response.data?.data || []) as SneakerApiResponse[];
};

export const getSneakerById = async (id: number | string): Promise<SneakerApiResponse> => {
  const response = await apiClientSneakers.get(`items/${id}`);
  return (response.data?.data || {}) as SneakerApiResponse;
};

export default apiClient;
