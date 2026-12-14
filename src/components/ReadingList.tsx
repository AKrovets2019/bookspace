import type { Book } from "@/types";
import Button from "./Button";
import Cover from "./Cover";

interface ReadingListProps {
  books: Book[];
  onOpen: (book: Book) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export default function ReadingList({ books, onOpen, onRemove, onClear }: ReadingListProps) {
  return (
    <section
      id="reading-list"
      aria-labelledby="reading-heading"
      className="scroll-mt-4 border-t border-line bg-accent-soft/40"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="reading-heading" className="text-3xl font-bold">
            Your reading list
          </h2>
          {books.length > 0 && (
            <Button variant="secondary" onClick={onClear}>
              Clear list
            </Button>
          )}
        </div>

        {books.length === 0 ? (
          <p className="mt-6 max-w-prose rounded-lg border border-dashed border-line bg-card p-6 text-muted">
            Your reading list is empty. Choose Add to list on any book in the catalogue and it will
            appear here.
          </p>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {books.map((book) => (
              <li key={book.id} className="flex gap-4 rounded-lg border border-line bg-card p-4">
                <Cover title={book.title} author={book.author} src={book.cover} className="w-20 shrink-0" />
                <div className="flex min-w-0 flex-col">
                  <h3 className="font-serif text-lg font-bold leading-snug">{book.title}</h3>
                  <p className="text-sm text-muted">{book.author}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-3">
                    <Button variant="secondary" onClick={() => onOpen(book)} aria-label={`Open details for ${book.title}`}>
                      Details
                    </Button>
                    <Button variant="ghost" onClick={() => onRemove(book.id)} aria-label={`Remove ${book.title} from reading list`}>
                      Remove
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
