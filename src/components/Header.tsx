import Link from "next/link";

interface HeaderProps {
  savedCount: number;
}

export default function Header({ savedCount }: HeaderProps) {
  return (
    <header className="border-b border-line">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6">
        <Link href="/" className="font-serif text-2xl font-bold text-ink">
          BookSpace
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            <li>
              <a href="#catalogue">Catalogue</a>
            </li>
            <li>
              <a href="#reading-list" className="inline-flex items-center gap-2">
                Reading list
                <span className="inline-flex min-w-6 justify-center rounded-full bg-accent px-2 text-xs font-semibold text-paper">
                  {savedCount}
                </span>
              </a>
            </li>
            <li>
              <a href="#recommendations">Recommended</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
