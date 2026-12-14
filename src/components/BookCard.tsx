import type { Book } from "@/types";
import Button from "./Button";
import Cover from "./Cover";

interface BookCardProps {
  book: Book;
  isSaved: boolean;
  onOpen: (book: Book) => void;
  onToggleSaved: (id: number) => void;
}

export default function BookCard({ book, isSaved, onOpen, onToggleSaved }: BookCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-card p-4 transition-shadow hover:shadow-lg">
      <Cover title={book.title} author={book.author} src={book.cover} />
      <h3 className="mt-4 font-serif text-xl font-bold leading-snug">{book.title}</h3>
      <p className="text-muted">{book.author}</p>
      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-dark">
          {book.genre}
        </span>
        <span>{book.year}</span>
        <span>{book.pages} pages</span>
        <span aria-label={`Rating ${book.rating.toFixed(1)} out of 5`}>
          Rating {book.rating.toFixed(1)}
        </span>
      </p>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <Button
          variant="secondary"
          onClick={() => onOpen(book)}
          aria-label={`Open details for ${book.title}`}
        >
          Details
        </Button>
        <Button
          variant={isSaved ? "ghost" : "primary"}
          onClick={() => onToggleSaved(book.id)}
          aria-label={`${isSaved ? "Remove" : "Add"} ${book.title} ${isSaved ? "from" : "to"} reading list`}
        >
          {isSaved ? "Remove from list" : "Add to list"}
        </Button>
      </div>
    </article>
  );
}
