# BookSpace

A frontend book catalogue where visitors can search, filter by genre, sort, read book details and save books to a personal reading list. Final project for the course "Introduction to Web Design".

**Live site (Vercel):** [[https://bookspace-flax.vercel.app](https://bookspace-flax.vercel.app)]
**Author:** Kravtsov Yaroslav

## Purpose

To demonstrate semantic HTML, CSS, the box model, Flexbox and Grid, responsive design, React interactivity and Tailwind CSS in one complete website. There is no backend, database or login; the books are stored in a typed TypeScript array.

## Features

- Search by title or author
- Filter by genre (Romance, Sci-fi, Novel, Pjilosophy, Fairy tales, Fantasy)
- Sort by title, rating or year
- Book details in a modal window
- Reading list with add, remove and clear actions
- Recommendations that follow the genres in the reading list
- Empty states for no search results and an empty reading list
- Responsive layout (tested at 360 px, 768 px and 1280 px) and keyboard-accessible controls

## Technologies

Next.js (App Router), React, TypeScript, Tailwind CSS, deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. To check the production build, run `npm run build`.

## Editing the content

- Books: `src/data/books.ts`
- Genres and types: `src/types.ts`
- Colors and base styles: `src/app/globals.css`
- Fonts: `src/app/layout.tsx`
- Author name and GitHub link in the footer: `src/data/site.ts`
