"use client";

import { useState } from "react";

interface CoverProps {
  title: string;
  author: string;
  src: string;
  className?: string;
}

// Shows the book cover. If there is no image (or it fails to load),
// a typographic placeholder cover is shown instead.
export default function Cover({ title, author, src, className = "" }: CoverProps) {
  const [failed, setFailed] = useState(false);
  const showImage = src !== "" && !failed;

  return (
    <span
      className={`relative block aspect-[2/3] overflow-hidden rounded-md bg-accent-soft shadow-md ${className}`}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`Cover of ${title} by ${author}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span
          role="img"
          aria-label={`Placeholder cover for ${title} by ${author}`}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-accent p-4 text-center text-paper"
        >
          <span className="font-serif text-lg font-bold leading-tight">{title}</span>
          <span className="text-xs">{author}</span>
        </span>
      )}
    </span>
  );
}
