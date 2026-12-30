"use client";

import { Maximize2, Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import css from "../app/whitepaper/reader.module.css";

export function TechnicalFigure({
  url,
  caption,
}: {
  url: string;
  caption: string;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [scale, setScale] = useState(100);
  const number = caption.match(/Figure (\d+)/)?.[1];
  const label = "Figure " + number;
  const diagram = (
    <Image unoptimized width={470} height={172} alt={caption} src={url} />
  );

  return (
    <figure className={css.figure}>
      <button
        aria-label={"Open figure " + number}
        type="button"
        onClick={() => modal.current?.showModal()}
      >
        {diagram}
        <span>
          <Maximize2 size={16} aria-hidden /> Enlarge
        </span>
      </button>
      <figcaption>
        {caption}{" "}
        <a href={url} target="_blank" rel="noreferrer">
          Open SVG
        </a>
      </figcaption>
      <dialog
        aria-label={label}
        className={css.viewer}
        ref={modal}
        onClose={() => setScale(100)}
        onClick={(event) => {
          if (event.target === event.currentTarget) modal.current?.close();
        }}
      >
        <div className={css.controls}>
          <strong>{label}</strong>
          <button
            type="button"
            aria-label="Zoom out"
            onClick={() => setScale(scale - 25)}
            disabled={scale <= 100}
          >
            <Minus size={18} aria-hidden />
          </button>
          <output>{scale}%</output>
          <button
            type="button"
            aria-label="Zoom in"
            onClick={() => setScale(scale + 25)}
            disabled={scale >= 300}
          >
            <Plus size={18} aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Close figure"
            onClick={() => modal.current?.close()}
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        <div
          className={css.viewport}
          tabIndex={0}
          aria-label="Scrollable figure"
          role="region"
        >
          <div style={{ width: scale + "%" }}>{diagram}</div>
        </div>
      </dialog>
    </figure>
  );
}
