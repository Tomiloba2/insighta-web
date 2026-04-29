import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function Sidebar() {
  const { hasRole } = useAuth();

  return (
    <aside className="w-64 bg-white shadow-md min-h-screen">
      <nav className="p-4 space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `block px-4 py-2 rounded hover:bg-gray-100 ${
              isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
            }`
          }
        >
          Dashboard
        </NavLink>
        
        <NavLink
          to="/profiles"
          className={({ isActive }) =>
            `block px-4 py-2 rounded hover:bg-gray-100 ${
              isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
            }`
          }
        >
          Profiles
        </NavLink>
        
        <NavLink
          to="/search"
          className={({ isActive }) =>
            `block px-4 py-2 rounded hover:bg-gray-100 ${
              isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
            }`
          }
        >
          Search
        </NavLink>
        
        <NavLink
          to="/account"
          className={({ isActive }) =>
            `block px-4 py-2 rounded hover:bg-gray-100 ${
              isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
            }`
          }
        >
          Account
        </NavLink>
        
        {hasRole('admin') && (
          <div className="pt-4 mt-4 border-t">
            <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
              Admin
            </div>
            <NavLink
              to="/profiles/create"
              className={({ isActive }) =>
                `block px-4 py-2 rounded hover:bg-gray-100 ${
                  isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                }`
              }
            >
              Create Profile
            </NavLink>
          </div>
        )}
      </nav>
    </aside>
  );
}