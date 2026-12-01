"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * A screenshot that follows the cursor over its parent row.
 * The parent needs `group relative hover:z-10`. Mouse only, hidden on touch.
 */
export function HoverPreview({ src }: { src: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = ref.current;
    const row = box?.parentElement;
    if (!box || !row) return;
    const move = (e: PointerEvent) => {
      const r = row.getBoundingClientRect();
      const x = e.clientX - r.left;
      const w = box.offsetWidth;
      // Right of the cursor, or left of it when there is no room.
      box.style.left = `${x + 24 + w > r.width ? x - 24 - w : x + 24}px`;
      box.style.top = `${e.clientY - r.top}px`;
    };
    row.addEventListener("pointermove", move);
    return () => row.removeEventListener("pointermove", move);
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute z-10 hidden w-96 -translate-y-1/2 -rotate-6 scale-90 overflow-hidden rounded-xl opacity-0 shadow-2xl transition-[opacity,scale,rotate] duration-200 ease-out group-hover:-rotate-2 group-hover:scale-100 group-hover:opacity-100 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <Image src={src} alt="" width={800} height={500} className="h-auto w-full" />
    </span>
  );
}
