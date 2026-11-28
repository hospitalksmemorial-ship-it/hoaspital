"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function GalleryGrid({ images }) {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, images.length]);

  return (
    <>
      <div className="gallery-grid">
        {images.map(([src, title, text], i) => (
          <figure
            key={src}
            className={`gallery-item g${i + 1}`}
            onClick={() => setActiveIndex(i)}
            role="button"
            tabIndex={0}
            aria-label={`View ${title}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(i);
              }
            }}
          >
            <Image src={src} alt={title} fill sizes="(max-width: 700px) 100vw, 50vw" />
            <span className="gallery-zoom-badge" aria-hidden="true">
              <Expand size={15} />
            </span>
            <figcaption>
              <b>{title}</b>
              <span>{text}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={images[activeIndex][1]}
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close preview"
              onClick={() => setActiveIndex(null)}
            >
              <X size={20} />
            </button>
            <button
              type="button"
              className="lightbox-nav prev"
              aria-label="Previous photo"
              onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
            >
              <ChevronLeft size={22} />
            </button>
            <div className="lightbox-media">
              <Image
                src={images[activeIndex][0]}
                alt={images[activeIndex][1]}
                fill
                sizes="90vw"
                priority
              />
            </div>
            <button
              type="button"
              className="lightbox-nav next"
              aria-label="Next photo"
              onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
            >
              <ChevronRight size={22} />
            </button>
            <div className="lightbox-caption">
              <div>
                <strong>{images[activeIndex][1]}</strong>
                <p>{images[activeIndex][2]}</p>
              </div>
              <span>
                {activeIndex + 1} / {images.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
