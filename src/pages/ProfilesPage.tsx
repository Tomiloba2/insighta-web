import { ProfileList } from '../components/Profiles/ProfileList';
import { ProfileFilters } from '../components/Profiles/ProfileFilters';
import { Pagination } from '../components/Common/Pagination';
import { Layout } from '../components/Layout/Layout';
import { useProfiles } from '../hooks/useProfiles';

export function ProfilesPage() {
  const { profiles, loading, pagination, filters, updateFilters, goToPage } = useProfiles();

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Profiles</h1>
        
        <ProfileFilters filters={filters} onFilterChange={updateFilters} />
        
        <ProfileList profiles={profiles} loading={loading} />
        
        {!loading && pagination.totalPages > 1 && (
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={goToPage}
          />
        )}
      </div>
    </Layout>
  );
}