export interface User {
  id: string;
  github_id: string;
  username: string;
  email: string;
  avatar_url: string;
  role: 'admin' | 'analyst';
  is_active: boolean;
  last_login_at: string;
  created_at: string;
}

export interface Profile {
  id: string;
  name: string;
  gender: string | null;
  gender_probability: number | null;
  age: number | null;
  age_group: string | null;
  country_id: string | null;
  country_name: string | null;
  country_probability: number | null;
  created_at: string;
}

export interface PaginatedResponse<T> {
  status: string;
  page: number;
  limit: number;
  total: number;
  total_pages: number;
  links: {
    self: string;
    next: string | null;
    prev: string | null;
  };
  data: T[];
}

export interface ApiError {
  status: 'error';
  message: string;
}

export interface ProfileFilters {
  gender?: string;
  country?: string;
  age_group?: string;
  min_age?: number;
  max_age?: number;
  sort_by?: string;
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface DashboardMetrics {
  total_profiles: number;
  profiles_by_gender: Record<string, number>;
  profiles_by_age_group: Record<string, number>;
  profiles_by_country: Record<string, number>;
}