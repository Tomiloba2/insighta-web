import { Layout } from '../components/Layout/Layout';
import { useAuth } from '../context/AuthContext';

export function AccountPage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-4 mb-6">
            <img
              src={user.avatar_url}
              alt={user.username}
              className="w-16 h-16 rounded-full"
            />
            <div>
              <h2 className="text-xl font-semibold">{user.username}</h2>
              <p className="text-gray-500">{user.email}</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="border-b pb-3">
              <div className="text-sm text-gray-500">Role</div>
              <div className="font-medium capitalize">{user.role}</div>
            </div>
            
            <div className="border-b pb-3">
              <div className="text-sm text-gray-500">Status</div>
              <div className="font-medium">
                {user.is_active ? 'Active' : 'Inactive'}
              </div>
            </div>
            
            <div className="border-b pb-3">
              <div className="text-sm text-gray-500">GitHub ID</div>
              <div className="font-medium">{user.github_id}</div>
            </div>
            
            <div className="border-b pb-3">
              <div className="text-sm text-gray-500">Last Login</div>
              <div className="font-medium">
                {new Date(user.last_login_at).toLocaleString()}
              </div>
            </div>
            
            <div>
              <div className="text-sm text-gray-500">Member Since</div>
              <div className="font-medium">
                {new Date(user.created_at).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}