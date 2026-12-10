"use client";

import { useState } from "react";
import Image from "next/image";

type Item = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export default function PurikuraGallery({ items }: { items: Item[] }) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
        {items.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setSelected(i)}
            className="block w-full cursor-zoom-in overflow-hidden rounded-2xl ring-2 ring-white/70 transition hover:ring-purple-300"
            aria-label={`${item.alt}を拡大する`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={items[selected].alt}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg font-bold text-purple-950"
            aria-label="閉じる"
          >
            ✕
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={items[selected].src}
            alt={items[selected].alt}
            className="max-h-[92vh] max-w-full rounded-2xl object-contain"
          />
        </div>
      )}
    </>
  );
}
