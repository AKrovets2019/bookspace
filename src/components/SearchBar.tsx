import Button from "./Button";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div>
      <label htmlFor="book-search" className="block text-sm font-semibold">
        Search by title or author
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="book-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Type a title or an author name"
          className="w-full min-w-0 rounded-md border border-line bg-card px-4 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        />
        {value !== "" && (
          <Button variant="secondary" onClick={() => onChange("")}>
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}
