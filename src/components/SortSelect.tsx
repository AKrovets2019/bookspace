import type { SortKey } from "@/types";

interface SortSelectProps {
  value: SortKey;
  onChange: (value: SortKey) => void;
}

const options: { value: SortKey; label: string }[] = [
  { value: "title", label: "Title (A to Z)" },
  { value: "rating", label: "Rating (highest first)" },
  { value: "year", label: "Year (newest first)" },
];

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div>
      <label htmlFor="book-sort" className="block text-sm font-semibold">
        Sort by
      </label>
      <select
        id="book-sort"
        value={value}
        onChange={(event) => onChange(event.target.value as SortKey)}
        className="mt-2 w-full rounded-md border border-line bg-card px-4 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:w-60"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
