"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    // Check if script already exists
    if (document.getElementById("lenis-cdn")) return;

    const script = document.createElement("script");
    script.id = "lenis-cdn";
    script.src = "https://cdn.jsdelivr.net/npm/@studio-freight/lenis@latest/bundled/lenis.min.js";
    script.async = true;
    script.onload = () => {
      // Initialize Lenis
      // @ts-ignore
      const lenis = new window.Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smoothTouch: false,
        touchMultiplier: 1.5,
        infinite: false,
        lerp: 0.1,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      // Store lenis on window for global access (like the anchor handler in original site)
      // @ts-ignore
      window.lenis = lenis;

      // Add click handler for anchor links
      const handleAnchor = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        const anchor = target.closest('a[href^="#"]');
        if (!anchor) return;
        
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        
        const el = document.querySelector(href);
        if (!el) return;

        e.preventDefault();
        // @ts-ignore
        lenis.scrollTo(el, { 
          offset: -80, // Offset for fixed header
          duration: 1.2 
        });
      };

      document.addEventListener('click', handleAnchor, true);
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup
      const existingScript = document.getElementById("lenis-cdn");
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return null;
}
