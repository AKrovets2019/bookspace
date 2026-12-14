import type { Genre } from "@/types";

interface HeroProps {
  bookCount: number;
  genres: readonly Genre[];
}

const spineHeights = ["h-40", "h-52", "h-44", "h-56", "h-36"];
const spineColors = ["bg-accent", "bg-ink", "bg-accent-dark", "bg-muted", "bg-accent"];

export default function Hero({ bookCount, genres }: HeroProps) {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr] md:items-center md:py-20">
        <div>
          <h1 id="hero-heading" className="text-4xl font-bold sm:text-5xl lg:text-6xl">
            Find your next book, then keep it for later.
          </h1>
          <p className="mt-5 max-w-prose text-lg text-muted">
            Browse {bookCount} books in {genres.length} genres. Search by title or author, sort by
            rating or year, and build a reading list as you go.
          </p>
          <a
            href="#catalogue"
            className="mt-8 inline-block rounded-md bg-accent px-6 py-3 font-semibold text-paper transition-colors hover:bg-accent-dark hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Browse the catalogue
          </a>
        </div>

        {/* Decorative row of book spines, one per genre */}
        <ul aria-hidden="true" className="flex items-end justify-center gap-2 md:justify-end">
          {genres.map((genre, index) => (
            <li
              key={genre}
              className={`flex w-11 justify-center rounded-t-sm py-3 font-serif text-sm font-semibold text-paper [writing-mode:vertical-rl] sm:w-14 ${
                spineHeights[index % spineHeights.length]
              } ${spineColors[index % spineColors.length]}`}
            >
              {genre}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
