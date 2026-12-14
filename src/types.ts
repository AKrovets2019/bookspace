export const GENRES = ["Romance", "Sci-fi", "Novel", "Philosophy", "Fairy tales", "Fantasy"] as const;

export type Genre = (typeof GENRES)[number];
export type GenreFilterValue = Genre | "All";
export type SortKey = "title" | "rating" | "year";

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: Genre;
  year: number;
  pages: number;
  rating: number; 
  cover: string; 
  description: string;
}
