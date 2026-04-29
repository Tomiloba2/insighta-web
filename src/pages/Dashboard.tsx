import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout/Layout';
import api from '../services/api';
import { type DashboardMetrics } from '../types';

export function Dashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const data = await api.getDashboardMetrics();
      setMetrics(data);
    } catch (error) {
      console.error('Failed to fetch metrics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-500">Loading dashboard...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-500">Total Profiles</div>
            <div className="text-3xl font-bold text-gray-900 mt-2">
              {metrics?.total_profiles || 0}
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-500">Gender Distribution</div>
            <div className="mt-2 space-y-1">
              {metrics?.profiles_by_gender && Object.entries(metrics.profiles_by_gender).map(([gender, count]) => (
                <div key={gender} className="flex justify-between text-sm">
                  <span className="capitalize">{gender}:</span>
                  <span className="font-medium">{count}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-500">Age Groups</div>
            <div className="mt-2 space-y-1">
              {metrics?.profiles_by_age_group && Object.entries(metrics.profiles_by_age_group).map(([group, count]) => (
                <div key={group} className="flex justify-between text-sm">
                  <span className="capitalize">{group}:</span>
                  <span className="font-medium">{count}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-500">Top Countries</div>
            <div className="mt-2 space-y-1">
              {metrics?.profiles_by_country && Object.entries(metrics.profiles_by_country)
                .slice(0, 5)
                .map(([country, count]) => (
                  <div key={country} className="flex justify-between text-sm">
                    <span>{country}:</span>
                    <span className="font-medium">{count}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}