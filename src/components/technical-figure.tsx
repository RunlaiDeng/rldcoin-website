"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import styles from "./diagrams.module.css";

const titles: Record<string, string> = {
  "slot-schedule": "Open slots and actual issuance",
  "branch-selection": "Choosing a branch by cumulative work",
};

export function TechnicalFigure({
  name,
  caption,
}: {
  name: string;
  caption: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const id = useId(),
    number = caption.match(/^Figure (\d+)\./)?.[1] ?? "";
  const title = titles[name],
    src = `/diagrams/${name}.svg`;
  if (!title) throw new Error(`Unknown white paper figure: ${name}`);
  return (
    <figure className={styles.technicalFrame}>
      <div className={styles.technicalHeader}>
        <span>FIGURE {number.padStart(2, "0")}</span>
        <span>{title}</span>
      </div>
      <button
        type="button"
        className={styles.figureOpen}
        aria-label={`Open figure ${number}: ${title}`}
        onClick={() => {
          setZoom(1);
          dialog.current?.showModal();
          canvas.current?.scrollTo(0, 0);
        }}
      >
        <Image src={src} alt={caption} width={470} height={172} unoptimized />
        <span className={styles.expandMark}>
          <Maximize2 size={15} aria-hidden="true" />
        </span>
      </button>
      <figcaption>
        {caption}
        <a href={src} target="_blank" rel="noopener noreferrer">
          Open SVG
        </a>
      </figcaption>
      <dialog
        ref={dialog}
        className={styles.figureDialog}
        aria-labelledby={`${id}-title`}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.figureDialogHead}>
          <div>
            <span className={styles.overline}>
              FIGURE {number.padStart(2, "0")} / SVG
            </span>
            <strong id={`${id}-title`} className="whitepaper-figure-title">
              {title}
            </strong>
          </div>
          <div className={styles.zoomControls}>
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoom <= 1}
              onClick={() => setZoom(Math.max(1, zoom - 0.25))}
            >
              <ZoomOut size={18} aria-hidden="true" />
            </button>
            <span aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              aria-label="Zoom in"
              disabled={zoom >= 2.5}
              onClick={() => setZoom(Math.min(2.5, zoom + 0.25))}
            >
              <ZoomIn size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Close figure"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          ref={canvas}
          className={styles.figureDialogCanvas}
          tabIndex={0}
          aria-label="Scrollable diagram"
        >
          <Image
            src={src}
            alt={caption}
            width={470}
            height={172}
            style={{
              width: `${zoom * 100}%`,
              minWidth: `${660 * zoom}px`,
              height: "auto",
            }}
            unoptimized
          />
        </div>
        <p className={styles.figureDialogCaption}>{caption}</p>
      </dialog>
    </figure>
  );
}
