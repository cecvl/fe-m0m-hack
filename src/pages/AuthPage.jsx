import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Label } from '../components/ui/Label';
import { USER_ROLES } from '../utils/constants';
import { toast } from 'sonner';
import { BookOpen } from 'lucide-react';

export default function AuthPage() {
  const navigate = useNavigate();
  const { signup, login } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    role: USER_ROLES.BUYER,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.phone.trim()) {
      toast.error('Please enter your phone number');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await login(formData.phone, formData.role);
        toast.success('Login successful!');
      } else {
        await signup(formData.phone, formData.role);
        toast.success('Sign up successful!');
      }

      // Navigate based on role
      if (formData.role === USER_ROLES.BUYER) {
        navigate('/buyer/listings');
      } else if (formData.role === USER_ROLES.SELLER) {
        navigate('/seller/create-listing');
      } else {
        navigate('/admin');
      }
    } catch (error) {
      const message = error.response?.data?.message || `${isLogin ? 'Login' : 'Sign up'} failed`;
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-turquoise-50 via-white to-pink-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-4 px-4">
        <div 
          className="max-w-6xl mx-auto flex items-center gap-2 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <BookOpen className="text-turquoise-600" size={28} />
          <h1 className="text-2xl font-bold text-gray-900">BookMtaani</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl">
              {isLogin ? 'Login' : 'Create Account'}
            </CardTitle>
            <p className="text-sm text-gray-600">
              {isLogin 
                ? 'Welcome back! Log in with your phone number.' 
                : 'Join BookMtaani to buy or sell books.'}
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Phone Input */}
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  placeholder="+254 712 345 678 or 0712345678"
                  value={formData.phone}
                  onChange={handleInputChange}
                  disabled={loading}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  We'll use this for M-Pesa payments and SMS updates
                </p>
              </div>

              {/* Role Selection */}
              <div>
                <Label htmlFor="role">I am a...</Label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  disabled={loading}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-turquoise-500 focus:outline-none focus:ring-2 focus:ring-turquoise-200"
                >
                  <option value={USER_ROLES.BUYER}>Buyer</option>
                  <option value={USER_ROLES.SELLER}>Seller</option>
                </select>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full" 
                disabled={loading}
              >
                {loading ? 'Loading...' : (isLogin ? 'Login' : 'Sign Up')}
              </Button>
            </form>

            {/* Toggle Auth Mode */}
            <div className="text-center">
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setFormData({ ...formData, phone: '' });
                }}
                className="text-turquoise-600 hover:text-turquoise-700 text-sm font-medium"
              >
                {isLogin 
                  ? "Don't have an account? Sign up" 
                  : 'Already have an account? Login'}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
