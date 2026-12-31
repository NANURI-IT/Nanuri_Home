"use client";

import { useEffect, useRef, useState } from "react";

/** 휴대폰에서 바로 앞의 .swipe-row(옆으로 넘기는 카드)의 현재 위치를 점으로 보여줍니다. */
export default function SwipeDots({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const row = ref.current?.previousElementSibling;
    if (!row) return;
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      const [a, b] = row.children as unknown as HTMLElement[];
      if (max <= 0 || !a || !b) return setActive(0);
      const step = b.offsetLeft - a.offsetLeft;
      setActive(row.scrollLeft >= max - 2 ? count - 1 : Math.min(count - 1, Math.round(row.scrollLeft / step)));
    };
    row.addEventListener("scroll", update, { passive: true });
    return () => row.removeEventListener("scroll", update);
  }, [count]);

  return (
    <div ref={ref} className="mt-3 flex justify-center gap-1.5 md:hidden" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-4 bg-navy" : "w-1.5 bg-dim opacity-40"}`}
        />
      ))}
    </div>
  );
}
