import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Home, User, LogOut } from 'lucide-react';

export function Navbar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!currentUser) return null;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white">S</span>
            </div>
            <span className="text-gray-900">Social</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>Feed</span>
            </Link>

            <Link
              to="/profile"
              className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <User className="w-5 h-5" />
              <span>Profile</span>
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>

            <Link to="/profile" className="flex items-center space-x-2">
              <img
                src={currentUser.profilePicture}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover"
              />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
