"use client";

import { useState, useEffect } from "react";

export default function MobileBlocker() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      // Common mobile breakpoint is 768px (md) or 1024px (lg)
      // The user wants it strictly for computers, so maybe anything under 1024px?
      // I'll go with 1024px to be safe as many tablets also need the desktop view.
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMobile) return null;

  return (
    <div className="fixed inset-0 z-[1000000] flex flex-col items-center justify-center bg-[#0A0A0A] px-10 text-center">
      <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-red-600/10 text-red-600">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      </div>
      
      <h1 className="mb-4 text-[24px] font-bold text-white uppercase tracking-tight">Under Development</h1>
      
      <p className="max-w-[340px] text-[15px] leading-relaxed text-white/70">
        This website is <span className="text-red-500 font-semibold">still under development</span> and mobile view is not supported yet. Please open it on a <span className="text-white font-medium">computer</span> for the full experience.
      </p>
      
      <div className="mt-8 rounded-full border border-white/10 bg-white/5 px-6 py-2 text-[13px] text-white/40">
        Visit us from a desktop device
      </div>
      
      <div className="absolute bottom-10 text-[12px] text-white/20">
        © 2026 Yashvardhan
      </div>
    </div>
  );
}
