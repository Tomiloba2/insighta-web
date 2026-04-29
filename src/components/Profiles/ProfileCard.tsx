import { Link } from 'react-router-dom';
import { type Profile } from '../../types';

interface ProfileCardProps {
    profile: Profile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
    return (
        <Link to={`/profiles/${profile.id}`}>
            <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
                <h3 className="font-semibold text-lg mb-2">{profile.name}</h3>
                <div className="space-y-1 text-sm text-gray-600">
                    {profile.gender && (
                        <div>Gender: {profile.gender}</div>
                    )}
                    {profile.age && (
                        <div>Age: {profile.age} ({profile.age_group})</div>
                    )}
                    {profile.country_name && (
                        <div>Country: {profile.country_name}</div>
                    )}
                    <div className="text-xs text-gray-400 mt-2">
                        Created: {new Date(profile.created_at).toLocaleDateString()}
                    </div>
                </div>
            </div>
        </Link>
    );
}