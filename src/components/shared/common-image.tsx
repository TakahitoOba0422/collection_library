"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
};

export function CommonImage({ src, alt, width, height, className }: Props) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="flex items-center justify-center bg-gray-100 text-sm text-gray-500 dark:bg-gray-800"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        <p>画像がありません</p>
      </div>
    );
  }

  return (
    <div className="relative" style={{ aspectRatio: `${width} / ${height}` }}>
      {isLoading && (
        <div className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-700" />
      )}

      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
      />
    </div>
  );
}
