import axios from 'axios';
import type { ApiResponse } from '../types/product';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
  },
});

export const getProducts = () =>
  apiClient.get<ApiResponse>('/SrKioscoRemote/GetProducts', {
    params: { KioskID: 8 },
  });
