"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="cursor-pointer fixed bottom-5 left-5 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141612] text-[#F4F5F0] shadow-[0_8px_24px_rgba(20,22,18,0.2)] transition-all duration-200 hover:scale-110 active:scale-95"
    >
      <ArrowUp size={16} />
    </button>
  );
}
