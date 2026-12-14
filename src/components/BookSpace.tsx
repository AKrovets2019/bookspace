"use client";

import { useMemo, useState } from "react";
import { BOOKS } from "@/data/books";
import { GENRES } from "@/types";
import type { Book, GenreFilterValue, SortKey } from "@/types";
import BookCard from "./BookCard";
import BookDetails from "./BookDetails";
import Button from "./Button";
import Footer from "./Footer";
import GenreFilter from "./GenreFilter";
import Header from "./Header";
import Hero from "./Hero";
import ReadingList from "./ReadingList";
import Recommendations from "./Recommendations";
import SearchBar from "./SearchBar";
import SortSelect from "./SortSelect";

export default function BookSpace() {
  // All interactive state of the site lives here.
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<GenreFilterValue>("All");
  const [sort, setSort] = useState<SortKey>("title");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const visibleBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS.filter((book) => {
      const matchesGenre = genre === "All" || book.genre === genre;
      const matchesQuery =
        q === "" || book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q);
      return matchesGenre && matchesQuery;
    }).sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "year") return b.year - a.year;
      return a.title.localeCompare(b.title);
    });
  }, [query, genre, sort]);

  const readingList = BOOKS.filter((book) => savedIds.includes(book.id));

  const recommended = useMemo(() => {
    const savedGenres = new Set(BOOKS.filter((b) => savedIds.includes(b.id)).map((b) => b.genre));
    const pool = BOOKS.filter((b) => !savedIds.includes(b.id));
    const sameGenre = pool.filter((b) => savedGenres.has(b.genre));
    return (sameGenre.length > 0 ? sameGenre : pool).sort((a, b) => b.rating - a.rating).slice(0, 3);
  }, [savedIds]);

  const toggleSaved = (id: number) =>
    setSavedIds((current) =>
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id],
    );

  const resetFilters = () => {
    setQuery("");
    setGenre("All");
  };

  return (
    <>
      <Header savedCount={savedIds.length} />
      <main id="main">
        <Hero bookCount={BOOKS.length} genres={GENRES} />

        <section
          id="catalogue"
          aria-labelledby="catalogue-heading"
          className="mx-auto max-w-6xl scroll-mt-4 px-4 py-12 sm:px-6"
        >
          <h2 id="catalogue-heading" className="text-3xl font-bold">
            Catalogue
          </h2>

          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end">
            <div className="md:flex-1">
              <SearchBar value={query} onChange={setQuery} />
            </div>
            <SortSelect value={sort} onChange={setSort} />
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold">Genre</p>
            <GenreFilter genres={GENRES} active={genre} onChange={setGenre} />
          </div>

          <p role="status" className="mt-8 text-sm text-muted">
            Showing {visibleBooks.length} of {BOOKS.length} books
          </p>

          {visibleBooks.length === 0 ? (
            <div className="mt-4 rounded-lg border border-dashed border-line bg-card p-8 text-center">
              <h3 className="text-xl font-bold">No books match your search</h3>
              <p className="mx-auto mt-2 max-w-prose text-muted">
                Check the spelling or choose a different genre.
              </p>
              <Button className="mt-5" onClick={resetFilters}>
                Show all books
              </Button>
            </div>
          ) : (
            <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleBooks.map((book) => (
                <li key={book.id}>
                  <BookCard
                    book={book}
                    isSaved={savedIds.includes(book.id)}
                    onOpen={setSelectedBook}
                    onToggleSaved={toggleSaved}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>

        <ReadingList
          books={readingList}
          onOpen={setSelectedBook}
          onRemove={toggleSaved}
          onClear={() => setSavedIds([])}
        />

        <Recommendations
          heading={savedIds.length > 0 ? "Because of your reading list" : "Top rated picks"}
          books={recommended}
          savedIds={savedIds}
          onOpen={setSelectedBook}
          onToggleSaved={toggleSaved}
        />
      </main>
      <Footer />

      <BookDetails
        book={selectedBook}
        isSaved={selectedBook !== null && savedIds.includes(selectedBook.id)}
        onToggleSaved={toggleSaved}
        onClose={() => setSelectedBook(null)}
      />
    </>
  );
}
