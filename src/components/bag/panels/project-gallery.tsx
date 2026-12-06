"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProjectImage } from "@/data/projects";
import { Button, Icon } from "@/components/dex2/primitives";
import { withBasePath } from "@/lib/base-path";
import { sfx } from "@/lib/sfx";

const SWIPE_THRESHOLD_PX = 40;

function formatCounter(index: number, total: number) {
  return `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

export function ProjectGallery({
  projectName,
  images,
}: {
  projectName: string;
  images: ProjectImage[];
}) {
  const count = images.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const fullscreenButtonRef = useRef<HTMLButtonElement>(null);
  const originButtonRef = useRef<HTMLElement | null>(null);
  const savedScrollRef = useRef<{ windowY: number; displayTop: number }>({ windowY: 0, displayTop: 0 });
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);

  const safeIndex = Math.min(activeIndex, Math.max(0, count - 1));
  const activeImage = images[safeIndex];
  const hasMultiple = count > 1;

  const goTo = useCallback((nextIndex: number) => {
    if (count <= 1) return;
    setActiveIndex(((nextIndex % count) + count) % count);
    sfx.nav();
  }, [count]);

  const prev = useCallback(() => goTo(safeIndex - 1), [goTo, safeIndex]);
  const next = useCallback(() => goTo(safeIndex + 1), [goTo, safeIndex]);

  const restoreScrollAndFocus = useCallback(() => {
    window.requestAnimationFrame(() => {
      delete document.documentElement.dataset.lightboxOpen;
    });
    const { windowY, displayTop } = savedScrollRef.current;
    const display = document.querySelector<HTMLElement>(".dex-display");
    if (display && Math.abs(display.scrollTop - displayTop) > 1) {
      display.scrollTop = displayTop;
    }
    if (Math.abs(window.scrollY - windowY) > 1) {
      window.scrollTo({ top: windowY, behavior: "instant" });
    }
    const trigger = originButtonRef.current;
    originButtonRef.current = null;
    if (trigger?.isConnected) {
      window.requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
    }
  }, []);

  const openViewer = useCallback((opener: HTMLElement | null) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    originButtonRef.current = opener;
    const display = document.querySelector<HTMLElement>(".dex-display");
    savedScrollRef.current = {
      windowY: window.scrollY,
      displayTop: display?.scrollTop ?? 0,
    };
    document.documentElement.dataset.lightboxOpen = "true";
    setViewerOpen(true);
    dialog.showModal();
    sfx.select();
  }, []);

  const closeViewer = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
      sfx.back();
    }
  }, []);

  useEffect(() => {
    if (viewerOpen) {
      closeButtonRef.current?.focus({ preventScroll: true });
    }
  }, [viewerOpen]);

  useEffect(() => {
    if (!viewerOpen) return;
    const onViewerKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeViewer();
        return;
      }
      if (!hasMultiple || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(count - 1);
      }
    };
    window.addEventListener("keydown", onViewerKeyDown, true);
    return () => window.removeEventListener("keydown", onViewerKeyDown, true);
  }, [viewerOpen, hasMultiple, prev, next, goTo, count, closeViewer]);

  useEffect(() => {
    return () => {
      delete document.documentElement.dataset.lightboxOpen;
    };
  }, []);

  if (count === 0 || !activeImage) return null;

  const first = images[0];
  const rawRatio = first.width && first.height ? first.width / first.height : 16 / 9;
  const clampedRatio = Math.max(1.25, Math.min(2.2, rawRatio));

  function startSwipe(x: number, y: number) {
    if (!hasMultiple) return;
    swipedRef.current = false;
    swipeStartRef.current = { x, y };
  }

  function finishSwipe(x: number, y: number) {
    if (!hasMultiple || !swipeStartRef.current) return;
    const dx = x - swipeStartRef.current.x;
    const dy = y - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swipedRef.current = true;
      if (dx < 0) next();
      else prev();
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || (event.pointerType === "mouse" && event.button !== 0)) return;
    startSwipe(event.clientX, event.clientY);
  }

  function handlePointerUp(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    finishSwipe(event.clientX, event.clientY);
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    const touch = event.changedTouches[0];
    if (touch) startSwipe(touch.clientX, touch.clientY);
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const touch = event.changedTouches[0];
    if (touch) finishSwipe(touch.clientX, touch.clientY);
  }

  function handleGalleryKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    if (!hasMultiple || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(count - 1);
    }
  }

  const imageSizes =
    "(min-width: 1440px) and (min-height: 560px) min(calc(100vw - 414px), 1122px), (min-width: 1024px) and (min-height: 560px) calc(100vw - 342px), min(92vw, 1340px)";

  return (
    <section id="project-gallery" className="project-gallery-section" aria-labelledby="project-gallery-heading">
      <h2 id="project-gallery-heading" className="sr-only" tabIndex={-1} data-section-target="">
        Project gallery
      </h2>
      <figure
        className="project-detail-media"
        aria-roledescription={hasMultiple ? "carousel" : undefined}
        aria-label={hasMultiple ? `${projectName} screenshots` : undefined}
        onKeyDown={handleGalleryKeyDown}
      >
        <div
          className={hasMultiple ? "project-gallery-stage project-gallery-stage-multi" : "project-gallery-stage"}
          style={hasMultiple ? ({ "--project-gallery-aspect": String(clampedRatio) } as CSSProperties) : undefined}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { swipeStartRef.current = null; }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { swipeStartRef.current = null; }}
          onClick={(event) => {
            if (swipedRef.current) {
              swipedRef.current = false;
              return;
            }
            if (event.detail > 0) openViewer(fullscreenButtonRef.current);
          }}
        >
          {hasMultiple ? (
            <Image
              key={activeImage.src}
              src={withBasePath(activeImage.src)}
              alt={activeImage.alt}
              fill
              loading={safeIndex === 0 ? "eager" : "lazy"}
              sizes={imageSizes}
              className="project-gallery-img-contained"
            />
          ) : (
            <Image
              src={withBasePath(activeImage.src)}
              alt={activeImage.alt}
              width={activeImage.width ?? 1600}
              height={activeImage.height ?? 900}
              sizes={imageSizes}
              className="project-gallery-img-natural"
            />
          )}
        </div>

        <div className="project-gallery-toolbar">
          {hasMultiple ? (
            <div className="project-gallery-nav-group">
              <Button variant="secondary" className="project-gallery-nav-btn" onClick={prev} aria-label="Previous image">
                <Icon><ChevronLeft /></Icon>
                <span>Prev</span>
              </Button>
              <span className="dex2-metadata project-gallery-counter" role="status" aria-live="polite">
                {formatCounter(safeIndex, count)}
              </span>
              <Button variant="secondary" className="project-gallery-nav-btn" onClick={next} aria-label="Next image">
                <span>Next</span>
                <Icon><ChevronRight /></Icon>
              </Button>
            </div>
          ) : (
            <span className="project-gallery-toolbar-spacer" />
          )}
          <Button
            ref={fullscreenButtonRef}
            variant="secondary"
            className="project-gallery-trigger"
            leadingIcon={<Maximize2 />}
            onClick={(event) => openViewer(event.currentTarget)}
            aria-label={
              hasMultiple
                ? `Open ${projectName} image ${safeIndex + 1} of ${count} in fullscreen viewer`
                : `Open ${projectName} screenshot in fullscreen viewer`
            }
          >
            Fullscreen
          </Button>
        </div>

        {hasMultiple && (
          <ul className="project-gallery-thumbs" role="list" aria-label="Screenshot thumbnails">
            {images.map((image, index) => {
              const selected = index === safeIndex;
              return (
                <li key={`${image.src}-${index}`}>
                  <button
                    type="button"
                    className="project-gallery-thumb"
                    aria-pressed={selected}
                    aria-label={`View image ${index + 1} of ${count}${image.caption ? `: ${image.caption}` : ""}`}
                    onClick={() => goTo(index)}
                  >
                    <Image
                      src={withBasePath(image.src)}
                      alt=""
                      fill
                      loading={index === 0 ? "eager" : "lazy"}
                      sizes="120px"
                      style={image.focalPosition ? { objectPosition: image.focalPosition } : undefined}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {activeImage.caption && (
          <figcaption className="dex2-secondary project-gallery-caption">{activeImage.caption}</figcaption>
        )}
      </figure>

      <dialog
        ref={dialogRef}
        className="project-lightbox"
        aria-modal="true"
        aria-labelledby="project-lightbox-title"
        onCancel={(event) => {
          event.preventDefault();
          closeViewer();
        }}
        onClose={() => {
          setViewerOpen(false);
          restoreScrollAndFocus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeViewer();
        }}
      >
        {viewerOpen && (
          <div className="project-lightbox-frame">
            <header className="project-lightbox-header">
              <div className="project-lightbox-meta">
                <h2 id="project-lightbox-title" className="dex2-card-heading">{projectName}</h2>
                {hasMultiple && (
                  <span className="dex2-metadata" role="status" aria-live="polite">
                    {formatCounter(safeIndex, count)}
                  </span>
                )}
              </div>
              <Button
                ref={closeButtonRef}
                variant="secondary"
                className="project-lightbox-close"
                leadingIcon={<X />}
                onClick={closeViewer}
                aria-label="Close image viewer"
              >
                Close
              </Button>
            </header>

            <div
              className="project-lightbox-stage"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => { swipeStartRef.current = null; }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => { swipeStartRef.current = null; }}
            >
              {hasMultiple && (
                <Button
                  variant="secondary"
                  className="project-lightbox-nav project-lightbox-prev"
                  onClick={prev}
                  aria-label="Previous image"
                >
                  <Icon><ChevronLeft /></Icon>
                </Button>
              )}
              <div className="project-lightbox-media">
                <Image
                  key={activeImage.src}
                  src={withBasePath(activeImage.src)}
                  alt={activeImage.alt}
                  width={activeImage.width ?? 1600}
                  height={activeImage.height ?? 900}
                  loading="eager"
                  sizes="96vw"
                  className="project-lightbox-img"
                />
              </div>
              {hasMultiple && (
                <Button
                  variant="secondary"
                  className="project-lightbox-nav project-lightbox-next"
                  onClick={next}
                  aria-label="Next image"
                >
                  <Icon><ChevronRight /></Icon>
                </Button>
              )}
            </div>

            {(activeImage.caption || hasMultiple) && (
              <footer className="project-lightbox-footer">
                {activeImage.caption ? (
                  <p className="dex2-secondary">{activeImage.caption}</p>
                ) : (
                  <span />
                )}
                {hasMultiple && (
                  <div className="project-lightbox-mobile-nav">
                    <Button variant="secondary" onClick={prev} aria-label="Previous image">
                      <Icon><ChevronLeft /></Icon>
                      <span>Prev</span>
                    </Button>
                    <span className="dex2-metadata">{formatCounter(safeIndex, count)}</span>
                    <Button variant="secondary" onClick={next} aria-label="Next image">
                      <span>Next</span>
                      <Icon><ChevronRight /></Icon>
                    </Button>
                  </div>
                )}
              </footer>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
