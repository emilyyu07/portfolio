"use client";

import Image from "next/image";
import { useState } from "react";
import { sunsetPhotos } from "@/lib/config";

type CameraTriggerProps = {
  cameraSrc: string;
  cameraAlt: string;
};

export default function CameraTrigger({
  cameraSrc,
  cameraAlt,
}: CameraTriggerProps) {
  const [index, setIndex] = useState(0);
  const [flash, setFlash] = useState(0);

  const next = () => {
    setIndex((current) => (current + 1) % sunsetPhotos.length);
    setFlash((current) => current + 1);
  };

  return (
    <div className="camera-trigger">
      <button
        type="button"
        onClick={next}
        aria-label={`Show next photo (${index + 1} of ${sunsetPhotos.length})`}
        className="misc-object misc-camera"
      >
        <Image
          src={cameraSrc}
          alt={cameraAlt}
          width={621}
          height={402}
          unoptimized
          draggable={false}
          className="misc-asset-image"
        />
        <span className="camera-screen" aria-hidden="true">
          {sunsetPhotos.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              unoptimized
              sizes="240px"
              draggable={false}
              className={`camera-photo${i === index ? " is-active" : ""}`}
              priority={i === 0}
            />
          ))}
          <span
            key={flash}
            className={`camera-flash${flash > 0 ? " is-flashing" : ""}`}
          />
        </span>
      </button>
      <p className="camera-caption" aria-hidden="true">
        some sunset pics! [{index + 1}/{sunsetPhotos.length}]
      </p>
    </div>
  );
}
