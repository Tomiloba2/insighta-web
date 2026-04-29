import { useState } from 'react';
import { type ProfileFilters as ProfileFiltersType } from '../../types';

interface ProfileFiltersProps {
  filters: ProfileFiltersType;
  onFilterChange: (filters: Partial<ProfileFiltersType>) => void;
}

export function ProfileFilters({ filters, onFilterChange }: ProfileFiltersProps) {
  const [localFilters, setLocalFilters] = useState({
    gender: filters.gender || '',
    country: filters.country || '',
    age_group: filters.age_group || '',
    min_age: filters.min_age?.toString() || '',
    max_age: filters.max_age?.toString() || '',
    sort_by: filters.sort_by || 'created_at',
    order: filters.order || 'desc',
    limit: filters.limit?.toString() || '10',
  });

  const handleInputChange = (key: string, value: string) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleApplyFilters = () => {
    const newFilters: Partial<ProfileFiltersType> = {};

    if (localFilters.gender) newFilters.gender = localFilters.gender;
    if (localFilters.country) newFilters.country = localFilters.country;
    if (localFilters.age_group) newFilters.age_group = localFilters.age_group;
    if (localFilters.min_age) newFilters.min_age = parseInt(localFilters.min_age);
    if (localFilters.max_age) newFilters.max_age = parseInt(localFilters.max_age);
    if (localFilters.sort_by) newFilters.sort_by = localFilters.sort_by;
    if (localFilters.order) newFilters.order = localFilters.order as 'asc' | 'desc';
    if (localFilters.limit) newFilters.limit = parseInt(localFilters.limit);

    onFilterChange(newFilters);
  };

  const handleResetFilters = () => {
    setLocalFilters({
      gender: '',
      country: '',
      age_group: '',
      min_age: '',
      max_age: '',
      sort_by: 'created_at',
      order: 'desc',
      limit: '10',
    });
    onFilterChange({});
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gender
          </label>
          <select
            value={localFilters.gender}
            onChange={(e) => handleInputChange('gender', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Country
          </label>
          <input
            type="text"
            value={localFilters.country}
            onChange={(e) => handleInputChange('country', e.target.value)}
            placeholder="Country code (e.g., NG, KE)"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Age Group
          </label>
          <select
            value={localFilters.age_group}
            onChange={(e) => handleInputChange('age_group', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="child">Child (0-12)</option>
            <option value="youth">Youth (13-24)</option>
            <option value="adult">Adult (25-59)</option>
            <option value="senior">Senior (60+)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Items Per Page
          </label>
          <select
            value={localFilters.limit}
            onChange={(e) => handleInputChange('limit', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Min Age
          </label>
          <input
            type="number"
            value={localFilters.min_age}
            onChange={(e) => handleInputChange('min_age', e.target.value)}
            placeholder="Minimum age"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Max Age
          </label>
          <input
            type="number"
            value={localFilters.max_age}
            onChange={(e) => handleInputChange('max_age', e.target.value)}
            placeholder="Maximum age"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sort By
          </label>
          <select
            value={localFilters.sort_by}
            onChange={(e) => handleInputChange('sort_by', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="created_at">Created Date</option>
            <option value="name">Name</option>
            <option value="age">Age</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sort Order
          </label>
          <select
            value={localFilters.order}
            onChange={(e) => handleInputChange('order', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-2">
        <button
          onClick={handleResetFilters}
          className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          Reset
        </button>
        <button
          onClick={handleApplyFilters}
          className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Apply Filters
        </button>
      </div>

      <div className="text-xs text-gray-500">
        Showing {filters.limit || 10} items per page
      </div>
    </div>
  );
}