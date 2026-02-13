import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const BASE_URL = Platform.OS === 'android'
    ? 'http://192.168.1.9:5000/api'
    : 'http://localhost:5000/api';

const API = axios.create({ baseURL: BASE_URL });

API.interceptors.request.use(async (config) => {
    const token = await getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const saveToken = async (token: string) => {
    try {
        await SecureStore.setItemAsync('token', token);
    } catch {
        // fallback not needed for now
    }
};

export const getToken = async (): Promise<string | null> => {
    try {
        return await SecureStore.getItemAsync('token');
    } catch {
        return null;
    }
};

export const removeToken = async () => {
    try {
        await SecureStore.deleteItemAsync('token');
    } catch {
        // ignore
    }
};

export const saveUser = async (user: any) => {
    try {
        await SecureStore.setItemAsync('user', JSON.stringify(user));
    } catch { }
};

export const getUser = async () => {
    try {
        const raw = await SecureStore.getItemAsync('user');
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};

export const removeUser = async () => {
    try {
        await SecureStore.deleteItemAsync('user');
    } catch { }
};

export const tutorialAPI = {
    getAll: (params?: any) => API.get('/tutorials', { params }),
    getById: (id: string) => API.get(`/tutorials/${id}`),
};

export const authAPI = {
    register: (data: { name: string; email: string; password: string }) =>
        API.post('/auth/register', data),
    login: (data: { email: string; password: string }) =>
        API.post('/auth/login', data),
    getMe: () => API.get('/auth/me'),
};

export default API;
