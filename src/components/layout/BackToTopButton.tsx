"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTopButton({
  isVisible,
  isChatOpen,
}: {
  isVisible: boolean;
  isChatOpen: boolean;
}) {
  const handleClick = () => {
    const event = new Event("wmi:scroll-top", { cancelable: true });
    if (window.dispatchEvent(event)) {
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      aria-label="Kembali Ke Atas"
        className={`fixed right-0 z-40 flex h-10 w-10 flex-col items-center justify-center rounded-l-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-accent)] shadow-lg transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] md:h-12 md:w-12 ${
        isChatOpen ? "top-[calc(50%+4rem)]" : "top-[calc(50%+2.25rem)]"
      } ${
        isVisible
          ? "pointer-events-auto translate-x-0 opacity-100"
          : "pointer-events-none translate-x-full opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      <span className="text-center text-[9px] font-semibold leading-tight">
        Kembali
        <br />
        Ke Atas
      </span>
    </button>
  );
}