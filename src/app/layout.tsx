import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";

// FONTS: change the font names here (any Google Font works), then keep
// the "variable" names in sync with --font-serif / --font-sans in globals.css.
const lora = Lora({ variable: "--font-lora", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BookSpace | Book catalogue and reading list",
  description:
    "Search, filter and sort a small book catalogue and save books to a personal reading list.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
