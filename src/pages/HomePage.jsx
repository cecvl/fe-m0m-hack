import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { BookOpen, ShoppingCart, TrendingUp } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-turquoise-50 via-white to-pink-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="text-turquoise-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-900">BookMtaani</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => navigate('/buyer/listings')}>
              Browse
            </Button>
            <Button onClick={() => navigate('/buyer/listings')}>
              Start Buying
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-4">
          Buy & Sell Used Books in Kenya
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Affordable, trusted, and secure. Direct from seller to you.
        </p>
        <Button
          size="lg"
          onClick={() => navigate('/buyer/listings')}
          className="mr-4"
        >
          <ShoppingCart className="mr-2" size={20} />
          Start Shopping
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => navigate('/buyer/listings')}
        >
          Sell Your Books
        </Button>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-turquoise-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="text-turquoise-600" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy Shopping</h3>
            <p className="text-gray-600">
              Browse thousands of books and buy with M-Pesa in seconds
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="text-pink-600" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Seller Friendly</h3>
            <p className="text-gray-600">
              Get paid instantly with our escrow system. Zero hidden fees.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-turquoise-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BookOpen className="text-turquoise-600" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Verified Books</h3>
            <p className="text-gray-600">
              Every listing is verified. Disputes protected by escrow.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2026 BookMtaani. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
