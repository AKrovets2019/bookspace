import { SITE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          {SITE.name} is a final project for Introduction to Web Design, by {SITE.author}.
        </p>
        <p>
          <a href={SITE.githubUrl} className="font-semibold text-paper underline underline-offset-4 hover:text-accent-soft">
            Source code on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
