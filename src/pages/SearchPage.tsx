import { useState } from 'react';
import { Layout } from '../components/Layout/Layout';
import { ProfileList } from '../components/Profiles/ProfileList';
import { Pagination } from '../components/Common/Pagination';
import { useDebounce } from '../hooks/useDebounce';
import api from '../services/api';
import { type Profile } from '../types';

export function SearchPage() {
    const [query, setQuery] = useState('');
    const [profiles, setProfiles] = useState<Profile[]>([]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
    });

    const debouncedQuery = useDebounce(query, 500);

    const performSearch = async (page: number = 1) => {
        if (!debouncedQuery.trim()) {
            setProfiles([]);
            return;
        }

        setLoading(true);
        try {
            const response = await api.searchProfiles(debouncedQuery, page, 10);
            setProfiles(response.data);
            setPagination({
                page: response.page,
                limit: response.limit,
                total: response.total,
                totalPages: response.total_pages,
            });
        } catch (error) {
            console.error('Search failed:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (page: number) => {
        performSearch(page);
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        performSearch(1);
    };

    return (
        <Layout>
            <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-900">Natural Language Search</h1>

                <form onSubmit={handleSearch} className="space-y-4">
                    <div>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Example: young software engineers from Nigeria"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="mt-1 text-sm text-gray-500">
                            Use natural language to search for profiles
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={!query.trim()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                        Search
                    </button>
                </form>

                {debouncedQuery && (
                    <>
                        <div className="text-sm text-gray-600">
                            Results for: "{debouncedQuery}"
                        </div>
                        <ProfileList profiles={profiles} loading={loading} />
                        {!loading && pagination.totalPages > 1 && (
                            <Pagination
                                currentPage={pagination.page}
                                totalPages={pagination.totalPages}
                                onPageChange={handlePageChange}
                            />
                        )}
                    </>
                )}
            </div>
        </Layout>
    );
}