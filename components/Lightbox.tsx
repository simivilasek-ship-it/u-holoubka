"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import type { PhotoItem } from "@/lib/content";

export function Lightbox({
  images,
  start,
  onClose,
  labels,
}: {
  images: PhotoItem[];
  start: number | null;
  onClose: () => void;
  labels: { close: string; prev: string; next: string };
}) {
  const open = start !== null;
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<Element | null>(null);
  const touchX = useRef(0);

  const close = useCallback(() => {
    document.body.style.overflow = "";
    onClose();
    if (triggerRef.current instanceof HTMLElement) {
      triggerRef.current.focus();
    }
  }, [onClose]);

  const step = useCallback(
    (delta: number) => {
      setIndex((current) => (current + delta + images.length) % images.length);
    },
    [images.length],
  );

  useEffect(() => {
    if (!open || start === null) return;
    triggerRef.current = document.activeElement;
    setIndex(start);
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, start]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, step]);

  if (!open) return null;
  const image = images[index];
  if (!image) return null;

  function onDialogKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  }

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[9500] flex flex-col items-center justify-between bg-[#161e19] px-4 pt-4 pb-6 sm:px-8 sm:pt-5 sm:pb-8"
      role="dialog"
      aria-modal="true"
      aria-label="Fotografie"
      tabIndex={-1}
      onKeyDown={onDialogKeyDown}
      onTouchStart={(event) => {
        touchX.current = event.touches[0]?.clientX ?? 0;
      }}
      onTouchEnd={(event) => {
        const delta = touchX.current - (event.changedTouches[0]?.clientX ?? touchX.current);
        if (Math.abs(delta) > 40) step(delta > 0 ? 1 : -1);
      }}
    >
      <div className="flex w-full max-w-[1220px] justify-end" onClick={(event) => event.stopPropagation()}>
        <button
          ref={closeBtnRef}
          type="button"
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center border border-white/30 bg-transparent text-2xl leading-none text-white hover:bg-white/15"
          aria-label={labels.close}
          onClick={close}
        >
          ×
        </button>
      </div>

      <div
        className="relative my-3 flex w-full flex-1 items-center justify-center overflow-hidden"
        onClick={close}
      >
        <button
          type="button"
          className="absolute top-1/2 left-0 z-[2] flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/30 bg-[#161e19] text-3xl leading-none text-white hover:bg-white/15 sm:left-2 sm:size-12"
          aria-label={labels.prev}
          onClick={(event) => {
            event.stopPropagation();
            step(-1);
          }}
        >
          ‹
        </button>

        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="92vw"
          className="relative z-[1] block h-auto max-h-[76vh] w-auto max-w-[88vw] object-contain"
          style={{
            maxWidth: `min(88vw, ${image.width}px)`,
            maxHeight: `min(76vh, ${image.height}px)`,
          }}
          onClick={(event) => event.stopPropagation()}
        />

        <button
          type="button"
          className="absolute top-1/2 right-0 z-[2] flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/30 bg-[#161e19] text-3xl leading-none text-white hover:bg-white/15 sm:right-2 sm:size-12"
          aria-label={labels.next}
          onClick={(event) => {
            event.stopPropagation();
            step(1);
          }}
        >
          ›
        </button>
      </div>

      <div className="max-w-xl text-center" onClick={(event) => event.stopPropagation()}>
        <p className="text-sm text-white/90">{image.caption}</p>
        <p className="mt-1 text-xs tracking-[0.12em] text-white/60">
          {index + 1} / {images.length}
        </p>
      </div>
    </div>
  );
}
