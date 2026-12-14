import type { Genre, GenreFilterValue } from "@/types";

interface GenreFilterProps {
  genres: readonly Genre[];
  active: GenreFilterValue;
  onChange: (genre: GenreFilterValue) => void;
}

export default function GenreFilter({ genres, active, onChange }: GenreFilterProps) {
  const options: GenreFilterValue[] = ["All", ...genres];

  return (
    <div role="group" aria-label="Filter by genre" className="flex flex-wrap gap-2">
      {options.map((genre) => {
        const isActive = genre === active;
        return (
          <button
            key={genre}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(genre)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              isActive
                ? "border-accent bg-accent text-paper"
                : "border-line bg-card text-ink hover:border-accent hover:bg-accent-soft"
            }`}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
