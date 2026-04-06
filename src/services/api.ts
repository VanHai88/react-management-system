import axios from 'axios';
import { User } from '../types/User';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const api = {
  getUsers: async (): Promise<User[]> => {
    const response = await axios.get(`${API_BASE_URL}/api/users`);
    return response.data;
  },
  getUser: async (id: number): Promise<User> => {
    const response = await axios.get(`${API_BASE_URL}/api/users/${id}`);
    return response.data;
  },
  createUser: async (user: Omit<User, 'id'>): Promise<User> => {
    const response = await axios.post(`${API_BASE_URL}/api/users`, user);
    return response.data;
  },
  updateUser: async (id: number, user: Omit<User, 'id'>): Promise<User> => {
    const response = await axios.put(`${API_BASE_URL}/api/users/${id}`, user);
    return response.data;
  },
  deleteUser: async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/api/users/${id}`);
  },
};