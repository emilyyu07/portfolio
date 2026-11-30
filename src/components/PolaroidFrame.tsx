"use client";

import Image from "next/image";

type PolaroidFrameProps = {
  src?: string;
  alt: string;
  className?: string;
  rotation?: "left" | "right" | "none";
  caption?: string;
  priority?: boolean;
  sizes?: string;
};

export function PolaroidFrame({
  src = "/sunset.jpg",
  alt,
  className = "",
  rotation = "left",
  caption = "",
  priority = true,
  sizes = "(max-width: 1023px) 88vw, 44vw",
}: PolaroidFrameProps) {
  return (
    <figure className={`polaroid ${className}`.trim()} data-rotation={rotation}>
      <div className="polaroid-surface">
        <div className="polaroid-image-window">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="polaroid-image"
          />
        </div>
        {caption ? (
          <figcaption className="polaroid-caption">{caption}</figcaption>
        ) : null}
      </div>
    </figure>
  );
}
