import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';
import api from '../services/api';
import { type Profile } from '../types';
import { useAuth } from '../context/AuthContext';

export function ProfileDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { hasRole } = useAuth();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchProfile();
    }, [id]);

    const fetchProfile = async () => {
        if (!id) return;

        try {
            const data = await api.getProfile(id);
            setProfile(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Layout>
                <div className="flex justify-center items-center h-64">
                    <div className="text-gray-500">Loading profile...</div>
                </div>
            </Layout>
        );
    }

    if (error || !profile) {
        return (
            <Layout>
                <div className="text-center py-12">
                    <p className="text-red-600">{error || 'Profile not found'}</p>
                    <button
                        onClick={() => navigate('/profiles')}
                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Back to Profiles
                    </button>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-2xl mx-auto">
                <button
                    onClick={() => navigate('/profiles')}
                    className="mb-4 text-blue-600 hover:text-blue-800"
                >
                    ← Back to Profiles
                </button>

                <div className="bg-white rounded-lg shadow p-6">
                    <h1 className="text-2xl font-bold mb-6">{profile.name}</h1>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <div className="text-sm text-gray-500">Gender</div>
                                <div className="font-medium">
                                    {profile.gender || 'Not specified'}
                                    {profile.gender_probability && (
                                        <span className="text-sm text-gray-500 ml-2">
                                            ({Math.round(profile.gender_probability * 100)}% confidence)
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div>
                                <div className="text-sm text-gray-500">Age</div>
                                <div className="font-medium">
                                    {profile.age || 'Not specified'}
                                    {profile.age_group && (
                                        <span className="text-sm text-gray-500 ml-2">
                                            ({profile.age_group})
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div>
                                <div className="text-sm text-gray-500">Country</div>
                                <div className="font-medium">
                                    {profile.country_name || 'Not specified'}
                                    {profile.country_probability && (
                                        <span className="text-sm text-gray-500 ml-2">
                                            ({Math.round(profile.country_probability * 100)}% confidence)
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div>
                                <div className="text-sm text-gray-500">Created At</div>
                                <div className="font-medium">
                                    {new Date(profile.created_at).toLocaleString()}
                                </div>
                            </div>
                        </div>

                        {hasRole('admin') && (
                            <div className="pt-4 mt-4 border-t">
                                <button
                                    onClick={() => navigate(`/profiles/${id}/edit`)}
                                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                                >
                                    Edit Profile
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}