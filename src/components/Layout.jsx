import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Button } from './ui/Button';
import { BookOpen, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Layout({ children }) {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <BookOpen className="text-turquoise-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-900">BookMtaani</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {user?.role === 'buyer' && (
              <>
                <button 
                  className="text-gray-700 hover:text-turquoise-600 transition-colors"
                  onClick={() => handleNavigation('/buyer/listings')}
                >
                  Browse Books
                </button>
                <button 
                  className="text-gray-700 hover:text-turquoise-600 transition-colors"
                  onClick={() => handleNavigation('/buyer/orders')}
                >
                  My Orders
                </button>
              </>
            )}
            {user?.role === 'seller' && (
              <>
                <button 
                  className="text-gray-700 hover:text-turquoise-600 transition-colors"
                  onClick={() => handleNavigation('/seller/create-listing')}
                >
                  Create Listing
                </button>
                <button 
                  className="text-gray-700 hover:text-turquoise-600 transition-colors"
                  onClick={() => handleNavigation('/seller/listings')}
                >
                  My Listings
                </button>
                <button 
                  className="text-gray-700 hover:text-turquoise-600 transition-colors"
                  onClick={() => handleNavigation('/seller/orders')}
                >
                  Orders
                </button>
              </>
            )}
            {user?.role === 'admin' && (
              <>
                <button 
                  className="text-gray-700 hover:text-turquoise-600 transition-colors"
                  onClick={() => handleNavigation('/admin')}
                >
                  Dashboard
                </button>
                <button 
                  className="text-gray-700 hover:text-turquoise-600 transition-colors"
                  onClick={() => handleNavigation('/admin/deliveries')}
                >
                  Deliveries
                </button>
              </>
            )}

            <div className="flex items-center gap-2 border-l border-gray-200 pl-6">
              <span className="text-sm text-gray-600">{user?.name || user?.phone}</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleLogout}
              >
                <LogOut size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={24} className="text-gray-900" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-4 space-y-3">
              {user?.role === 'buyer' && (
                <>
                  <button 
                    className="block w-full text-left text-gray-700 hover:text-turquoise-600 py-2"
                    onClick={() => handleNavigation('/buyer/listings')}
                  >
                    Browse Books
                  </button>
                  <button 
                    className="block w-full text-left text-gray-700 hover:text-turquoise-600 py-2"
                    onClick={() => handleNavigation('/buyer/orders')}
                  >
                    My Orders
                  </button>
                </>
              )}
              {user?.role === 'seller' && (
                <>
                  <button 
                    className="block w-full text-left text-gray-700 hover:text-turquoise-600 py-2"
                    onClick={() => handleNavigation('/seller/create-listing')}
                  >
                    Create Listing
                  </button>
                  <button 
                    className="block w-full text-left text-gray-700 hover:text-turquoise-600 py-2"
                    onClick={() => handleNavigation('/seller/listings')}
                  >
                    My Listings
                  </button>
                  <button 
                    className="block w-full text-left text-gray-700 hover:text-turquoise-600 py-2"
                    onClick={() => handleNavigation('/seller/orders')}
                  >
                    Orders
                  </button>
                </>
              )}
              <Button 
                variant="ghost" 
                className="w-full justify-start"
                onClick={handleLogout}
              >
                <LogOut size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
