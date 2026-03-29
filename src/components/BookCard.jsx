import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';

export default function BookCard({ book, onViewDetails }) {
  return (
    <Card className="h-full transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
      <CardContent className="flex h-full flex-col gap-4 p-5">
        <div className="space-y-1">
          <h3 className="line-clamp-2 text-lg font-semibold text-gray-900">{book.title}</h3>
          <p className="text-sm font-medium text-turquoise-700">{book.author}</p>
        </div>

        <p className="line-clamp-4 text-sm text-gray-600">{book.description}</p>

        <div className="mt-auto flex items-center justify-between">
          <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
            {book.condition || 'Good'}
          </span>
          <Button size="sm" onClick={() => onViewDetails(book)}>
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
