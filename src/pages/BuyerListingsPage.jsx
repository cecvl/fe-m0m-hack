import { useEffect, useMemo, useState } from 'react';
import { Search, BookText } from 'lucide-react';
import Layout from '../components/Layout';
import BookCard from '../components/BookCard';
import { Input } from '../components/ui/Input';
import { listingService } from '../services/api';

export default function BuyerListingsPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await listingService.getListings();
        const allBooks = Array.isArray(response?.data?.data) ? response.data.data : [];
        setBooks(allBooks);
      } catch (err) {
        const message = err?.response?.data?.error?.message || 'Failed to fetch books from backend';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const visibleBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = q
      ? books.filter((book) =>
          [book.title, book.author, book.description]
            .filter(Boolean)
            .some((field) => field.toLowerCase().includes(q))
        )
      : books;

    return filtered.slice(0, 9);
  }, [books, search]);

  const handleViewDetails = (book) => {
    // Buyer flow step 2 placeholder: detail page route to be added next.
    window.alert(`${book.title}\nby ${book.author}\n\n${book.description}`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="rounded-2xl border border-turquoise-100 bg-gradient-to-r from-turquoise-50 via-white to-pink-50 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Browse Books</h2>
              <p className="mt-1 text-gray-600">Top 9 listings from your backend route: <code>/api/listings</code></p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, author, description"
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {loading && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div key={idx} className="h-56 animate-pulse rounded-lg border border-gray-200 bg-white" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>
        )}

        {!loading && !error && visibleBooks.length === 0 && (
          <div className="rounded-lg border border-gray-200 bg-white p-10 text-center">
            <BookText className="mx-auto mb-3 text-gray-400" size={28} />
            <p className="text-gray-700">No books found yet. Seed or add listings in backend first.</p>
          </div>
        )}

        {!loading && !error && visibleBooks.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleBooks.map((book) => (
              <BookCard key={book.id} book={book} onViewDetails={handleViewDetails} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
