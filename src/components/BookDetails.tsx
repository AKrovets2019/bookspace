"use client";

import { useEffect, useRef } from "react";
import type { Book } from "@/types";
import Button from "./Button";
import Cover from "./Cover";

interface BookDetailsProps {
  book: Book | null;
  isSaved: boolean;
  onToggleSaved: (id: number) => void;
  onClose: () => void;
}

// Uses the native <dialog> element: it traps focus and closes on Escape by itself.
export default function BookDetails({ book, isSaved, onToggleSaved, onClose }: BookDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (book && !dialog.open) dialog.showModal();
    if (!book && dialog.open) dialog.close();
  }, [book]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="book-details-title"
      onClose={onClose}
      onClick={(event) => {
        // A click on the dark backdrop targets the dialog element itself.
        if (event.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-xl bg-card p-0 text-ink backdrop:bg-ink/60"
    >
      {book && (
        <div className="grid gap-6 p-6 sm:grid-cols-[13rem_1fr] sm:p-8">
          <Cover title={book.title} author={book.author} src={book.cover} className="mx-auto w-40 sm:w-full" />
          <div>
            <h2 id="book-details-title" className="text-3xl font-bold">
              {book.title}
            </h2>
            <p className="mt-1 text-lg text-muted">{book.author}</p>
            <dl className="mt-5 grid max-w-sm grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <dt className="text-muted">Genre</dt>
                <dd className="font-semibold">{book.genre}</dd>
              </div>
              <div>
                <dt className="text-muted">Year</dt>
                <dd className="font-semibold">{book.year}</dd>
              </div>
              <div>
                <dt className="text-muted">Pages</dt>
                <dd className="font-semibold">{book.pages}</dd>
              </div>
              <div>
                <dt className="text-muted">Rating</dt>
                <dd className="font-semibold">{book.rating.toFixed(1)} out of 5</dd>
              </div>
            </dl>
            <p className="mt-6 max-w-prose leading-relaxed">{book.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => onToggleSaved(book.id)}>
                {isSaved ? "Remove from reading list" : "Add to reading list"}
              </Button>
              <Button variant="secondary" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
