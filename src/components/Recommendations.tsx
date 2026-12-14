import type { Book } from "@/types";
import BookCard from "./BookCard";

interface RecommendationsProps {
  heading: string;
  books: Book[];
  savedIds: number[];
  onOpen: (book: Book) => void;
  onToggleSaved: (id: number) => void;
}

export default function Recommendations({
  heading,
  books,
  savedIds,
  onOpen,
  onToggleSaved,
}: RecommendationsProps) {
  return (
    <section
      id="recommendations"
      aria-labelledby="recommendations-heading"
      className="mx-auto max-w-6xl scroll-mt-4 px-4 py-12 sm:px-6"
    >
      <h2 id="recommendations-heading" className="text-3xl font-bold">
        {heading}
      </h2>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <li key={book.id}>
            <BookCard
              book={book}
              isSaved={savedIds.includes(book.id)}
              onOpen={onOpen}
              onToggleSaved={onToggleSaved}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
