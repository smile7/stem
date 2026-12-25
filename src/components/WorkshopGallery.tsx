"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { SiteDictionary } from "@/content/site";
import { ChevronIcon, CloseIcon } from "./Icons";

export function WorkshopGallery({ dict }: { dict: SiteDictionary }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const items = dict.workshop.items;

  const openLightbox = (idx: number) => {
    setOpenIdx(idx);
    dialogRef.current?.showModal();
  };

  const closeLightbox = useCallback(() => {
    dialogRef.current?.close();
    setOpenIdx(null);
  }, []);

  const step = useCallback(
    (delta: number) => {
      setOpenIdx((prev) =>
        prev === null ? 0 : (prev + delta + items.length) % items.length
      );
    },
    [items.length]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (openIdx === null) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openIdx, step]);

  const current = openIdx !== null ? items[openIdx] : null;

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            className={`gallery-card ${item.featured ? "" : "standard"} reveal`}
            onClick={() => openLightbox(idx)}
            aria-label={`${item.caption} — ${dict.workshop.zoomHint}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes={
                item.featured
                  ? "(max-width: 640px) 100vw, 50vw"
                  : "(max-width: 640px) 100vw, (max-width: 960px) 50vw, 25vw"
              }
              className="gallery-img"
            />
            <span className="gallery-zoom">{dict.workshop.zoomHint}</span>
            <span className="gallery-overlay">
              <span className="gallery-tag">{item.tag}</span>
              <span className="gallery-caption">{item.caption}</span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={dict.workshop.title}
        onCancel={() => setOpenIdx(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
      >
        {current && openIdx !== null && (
          <div className="lightbox-shell">
            <div className="lightbox-bar">
              <span className="lightbox-counter">
                {String(openIdx + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")} · {current.tag}
              </span>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => step(-1)}
                  aria-label={dict.workshop.prevLabel}
                >
                  <ChevronIcon dir="left" />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => step(1)}
                  aria-label={dict.workshop.nextLabel}
                >
                  <ChevronIcon dir="right" />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={closeLightbox}
                  aria-label={dict.workshop.closeLabel}
                >
                  <CloseIcon size={18} />
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="94vw"
                priority
              />
            </div>

            <div className="lightbox-foot">{current.caption}</div>
          </div>
        )}
      </dialog>
    </>
  );
}
