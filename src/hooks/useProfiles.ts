import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import type { Profile, PaginatedResponse, ProfileFilters } from '../types';

export function useProfiles(initialFilters: ProfileFilters = {}) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });
  const [filters, setFilters] = useState<ProfileFilters>(initialFilters);

  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response: PaginatedResponse<Profile> = await api.listProfiles(filters);
      setProfiles(response.data);
      setPagination({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.total_pages,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch profiles');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProfiles();
  }, [fetchProfiles]);

  const updateFilters = (newFilters: Partial<ProfileFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  };

  const goToPage = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  return {
    profiles,
    loading,
    error,
    pagination,
    filters,
    updateFilters,
    goToPage,
    refetch: fetchProfiles,
  };
}