"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "About", id: "about" },
  { label: "Portfolio", id: "portfolio" },
  { label: "Skills", id: "skills" },
  { label: "Testimonials", id: "testimonials" },
  { label: "Get In Touch", id: "contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [showNotice, setShowNotice] = useState(false);
  const [renderNotice, setRenderNotice] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotice(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const headerOffset = 96;
      const activationY = window.scrollY + headerOffset + 1;
      const sections = navItems
        .map((item) => {
          const element = document.getElementById(item.id);

          return element
            ? {
                id: item.id,
                top: element.offsetTop,
              }
            : null;
        })
        .filter((section): section is { id: string; top: number } => section !== null)
        .sort((a, b) => a.top - b.top);

      if (sections.length === 0) {
        return;
      }

      const pageBottom = document.documentElement.scrollHeight;

      for (let index = sections.length - 1; index >= 0; index -= 1) {
        const section = sections[index];
        const nextSection = sections[index + 1];
        const sectionBottom = nextSection?.top ?? pageBottom;

        if (activationY >= section.top && activationY < sectionBottom) {
          setActiveSection(section.id);
          return;
        }
      }

      setActiveSection("");
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80; // Offset for fixed header
      setActiveSection(id);
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
    <header 
      className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 ${
        scrolled ? "py-1" : "py-2"
      }`}
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-12">
        <div 
          className={`flex items-center justify-between transition-all duration-300 rounded-full px-2 ${
            scrolled 
              ? "border border-white/20 bg-white/[0.08] py-1 backdrop-blur-[12px]" 
              : "py-1"
          }`}
        >
          {/* Logo */}
          <div className="text-[22px] font-semibold text-white pl-4">
            Yashvardhan<span className="text-[#FF6A00]">.</span>
          </div>

          {/* Hamburger (Mobile Only) */}
          <div className="lg:hidden text-white cursor-pointer order-last">
            <svg width="24" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </div>

          {/* Desktop Nav Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <nav className="h-[46px] flex items-center gap-1 rounded-full border border-white/30 bg-[#111111]/80 px-2 backdrop-blur-md">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.label}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className={`rounded-full px-5 py-2 text-[13px] transition-all duration-300 ${
                      isActive
                        ? "bg-[#fb5209] font-semibold text-white"
                        : "text-[#EAEAEA] hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Download Resume Button */}
            <a 
              href="/Yashvardhan Chauhan Resume.pdf" 
              download="Yashvardhan Chauhan Resume.pdf"
              className="flex h-[46px] items-center gap-2 rounded-full border border-[#fb5209] px-5 text-[13px] text-white transition-colors hover:bg-white/5"
            >
              <div className="relative w-7 h-7 flex-shrink-0">
                <Image src="/Home/Hero/Download%20Resume%20Icon.png" alt="Download" width={28} height={28} className="object-contain" />
              </div>
              <span className="leading-tight text-[11px] text-left">Download<br /><span className="opacity-70">Resume</span></span>
            </a>
          </div>
        </div>
      </div>
    </header>
    
    {/* Development Notice - Positions itself below the fixed header card */}
    {renderNotice && (
      <div 
        className={`fixed left-0 right-0 z-[998] flex items-center justify-center transition-all duration-250 cubic-bezier(0.175, 0.885, 0.32, 1.275) px-6 ${
          scrolled ? "top-[58px]" : "top-[70px]"
        } ${
          showNotice 
            ? "scale-100 opacity-100" 
            : "scale-50 opacity-0 pointer-events-none"
        }`}
      >
        <div className="relative flex w-full max-w-[1050px] items-center justify-center rounded-b-xl bg-red-600 px-4 py-1.5 backdrop-blur-md">
          <p className="text-center text-[12px] font-normal text-white sm:text-[13px]">
            This website is still under development and does not reflect final quality.
          </p>
          <button
            onClick={() => {
              setShowNotice(false);
              setTimeout(() => setRenderNotice(false), 700);
            }}
            className="absolute right-2.5 rounded-full bg-white px-4 py-0.5 text-[11px] font-semibold text-red-600 shadow-sm transition-all hover:bg-gray-200 active:scale-95 cursor-pointer"
            aria-label="Dismiss notice"
          >
            Alright
          </button>
        </div>
      </div>
    )}
    </>
  );
}
