"use client";
import Image from "next/image";
import { useState } from "react";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist">
        <Image src={images[active]} alt={`${name}, illustration ${active + 1} of ${images.length}`} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((src, i) => (
            <button key={src} type="button" onClick={() => setActive(i)} aria-pressed={i === active} aria-label={`Show image ${i + 1}`}
              className="relative h-20 w-28 overflow-hidden rounded-xl border-2 border-transparent aria-pressed:border-electric">
              <Image src={src} alt="" fill sizes="112px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
