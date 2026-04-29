import axios, { type AxiosInstance, AxiosError } from 'axios';
import type { ApiError, Profile, PaginatedResponse, ProfileFilters, DashboardMetrics } from '../types/index';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class ApiService {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: API_BASE_URL,
            headers: {
                'X-API-Version': '1',
                'Content-Type': 'application/json',
            },
            withCredentials: true
        });

        this.client.interceptors.response.use(
            (response) => response,
            (error: AxiosError<ApiError>) => {
                if (error.response?.status === 401) {
                    window.location.href = '/login';
                }
                throw error;
            }
        );
    }

    async getCurrentUser() {
        const response = await this.client.get('/auth/me');
        return response.data;
    }

    async listProfiles(filters: ProfileFilters = {}): Promise<PaginatedResponse<Profile>> {
        const params = new URLSearchParams();

        if (filters.page) params.append('page', filters.page.toString());
        if (filters.limit) params.append('limit', filters.limit.toString());
        if (filters.gender) params.append('gender', filters.gender);
        if (filters.country) params.append('country', filters.country);
        if (filters.age_group) params.append('age_group', filters.age_group);
        if (filters.min_age) params.append('min_age', filters.min_age.toString());
        if (filters.max_age) params.append('max_age', filters.max_age.toString());
        if (filters.sort_by) params.append('sort_by', filters.sort_by);
        if (filters.order) params.append('order', filters.order);

        const response = await this.client.get(`/profiles?${params.toString()}`);
        return response.data;
    }

    async getProfile(id: string): Promise<Profile> {
        const response = await this.client.get(`/profiles/${id}`);
        return response.data;
    }

    async searchProfiles(query: string, page: number = 1, limit: number = 10): Promise<PaginatedResponse<Profile>> {
        const response = await this.client.get('/profiles/search', {
            params: { q: query, page, limit },
        });
        return response.data;
    }

    async createProfile(data: { name: string; gender?: string; age?: number; country_id?: string }): Promise<Profile> {
        const response = await this.client.post('/profiles', data);
        return response.data;
    }

    async getDashboardMetrics(): Promise<DashboardMetrics> {
        const response = await this.client.get('/dashboard/metrics');
        return response.data;
    }

    async logout(): Promise<void> {
        await this.client.post('/auth/logout');
    }
}

export default new ApiService();