"use client";

import { useState, useEffect } from "react";

export default function DevelopmentNotice() {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[10000] flex min-h-[40px] items-center justify-center bg-red-600 px-6 py-2 transition-transform duration-500 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="relative flex w-full max-w-[1200px] items-center justify-center">
        <p className="text-center text-[13px] font-medium text-white sm:text-[14px]">
          <span className="font-bold uppercase tracking-wider">Note:</span> This website is currently under development and does not reflect the final quality.
        </p>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(() => setShouldRender(false), 500);
          }}
          className="absolute right-0 flex h-7 w-7 items-center justify-center rounded-full bg-black/10 text-white transition-colors hover:bg-black/20"
          aria-label="Dismiss notice"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
