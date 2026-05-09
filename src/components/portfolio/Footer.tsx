"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

// --- Icons ---
function MailIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MapPinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function DownloadIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

function ExploreIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

function ServicesIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function ResourcesIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M8 7h6" />
      <path d="M8 11h8" />
    </svg>
  );
}

function ShieldCheckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ClockIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function MessageSquareIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function HeartIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function ArrowUpIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

function ArrowRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function SparkIcon({ className = "w-2 h-2" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="#fb5209" className={className}>
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
    </svg>
  );
}

// --- Components ---

function FooterSection({ title, icon, links }: { title: string, icon: ReactNode, links: { label: string, href: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5 text-white">
        <span className="text-[#fb5209]">{icon}</span>
        <h3 className="text-[17px] font-semibold">{title}</h3>
      </div>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-[14px] text-white/55 transition-colors hover:text-[#fb5209]">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FeatureItem({ title, subtext, icon }: { title: string, subtext: string, icon: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#fb5209]">
        {icon}
      </div>
      <div className="flex flex-col">
        <h4 className="text-[14px] font-semibold text-white">{title}</h4>
        <p className="text-[12px] text-white/45">{subtext}</p>
      </div>
    </div>
  );
}

export default function Footer() {
  const exploreLinks = [
    { label: "Home", href: "#" },
    { label: "About Me", href: "#" },
    { label: "Skills", href: "#" },
    { label: "Portfolio", href: "#" },
    { label: "Experience", href: "#" },
    { label: "Testimonials", href: "#" },
    { label: "Contact", href: "#" },
  ];

  const servicesLinks = [
    { label: "UI/UX Design", href: "#" },
    { label: "Web Design", href: "#" },
    { label: "Mobile App Design", href: "#" },
    { label: "Design Systems", href: "#" },
    { label: "Prototyping", href: "#" },
    { label: "User Research", href: "#" },
  ];

  const resourcesLinks = [
    { label: "Case Studies", href: "#" },
    { label: "Design Process", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Career", href: "#" },
    { label: "Tool Stack", href: "#" },
    { label: "FAQs", href: "#" },
  ];

  return (
    <footer className="relative bg-[#0A0A0A] px-6 pb-8 pt-12 lg:px-12">
      {/* Main Footer Container (Now non-containerized) */}
      <div className="mx-auto max-w-[1200px]">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.8fr]">
          
          {/* Column 1: Bio */}
          <div className="flex flex-col">
            <div className="relative mb-6 inline-block h-36 w-36">
              <Image
                src="/Home/Footer/Cartoon Image.png"
                alt="Profile"
                width={144}
                height={144}
                className="object-contain"
              />
            </div>

            <h2 className="text-[32px] font-bold text-white">
              Yashvardhan<span className="text-[#fb5209]">.</span>
            </h2>
            <p className="mt-3 max-w-[280px] text-[14px] leading-relaxed text-white/60">
              Digital Marketer & Web Developer crafting intuitive and <span className="font-semibold text-[#fb5209]">data-driven growth</span>.
            </p>

            <div className="mt-6 flex flex-col gap-3 text-white/50">
              <div className="flex items-center gap-3 transition-colors hover:text-[#fb5209]">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#fb5209]">
                  <MailIcon />
                </div>
                <span className="text-[14px]">yashvardhan.chauhan@outlook.com</span>
              </div>
              <div className="flex items-center gap-3 transition-colors hover:text-[#fb5209]">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#fb5209]">
                  <PhoneIcon />
                </div>
                <span className="text-[14px]">+91 98972 24096</span>
              </div>
              <div className="flex items-center gap-3 transition-colors hover:text-[#fb5209]">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#fb5209]">
                  <MapPinIcon />
                </div>
                <span className="text-[14px]">Dehradun, Uttarakhand</span>
              </div>
            </div>

            <button className="mt-6 flex w-fit items-center gap-3 rounded-full border border-[#fb5209] px-6 py-3 text-[14px] font-medium text-white transition-all hover:bg-[#fb5209]/10">
              <DownloadIcon className="h-4 w-4 text-[#fb5209]" />
              Download Resume
              <div className="ml-2 flex h-5 w-5 items-center justify-center rounded-full border border-white/20">
                <ArrowUpIcon className="h-2.5 w-2.5 rotate-180" />
              </div>
            </button>
          </div>

          {/* Columns 2-4: Links */}
          <FooterSection title="Explore" icon={<ExploreIcon />} links={exploreLinks} />
          <FooterSection title="Services" icon={<ServicesIcon />} links={servicesLinks} />
          <FooterSection title="Resources" icon={<ResourcesIcon />} links={resourcesLinks} />

          {/* Column 5: Newsletter & CTA */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-white">
                <MailIcon className="h-6 w-6 text-[#fb5209]" />
                <h3 className="text-[18px] font-bold">Stay in the Loop</h3>
              </div>
              <p className="text-[14px] leading-relaxed text-white/50">
                Subscribe to get design tips, case studies and resources straight to your inbox.
              </p>
              <div className="relative flex w-full max-w-[320px] items-center">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="h-[54px] w-full rounded-full border border-white/10 bg-white/5 px-6 py-2 text-[14px] text-white outline-none focus:border-[#fb5209]/50"
                />
                <button className="absolute right-1.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#fb5209] text-white transition-transform hover:scale-105 active:scale-95">
                  <ArrowRightIcon className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* CTA Card */}
            <div className="relative flex items-center overflow-hidden rounded-[24px] border border-[#fb5209]/40 bg-[linear-gradient(145deg,rgba(38,15,5,1)_0%,rgba(15,8,5,1)_100%)] p-5">
              
              {/* Flash Image on the left */}
              <div className="pointer-events-none relative -ml-2 flex h-[160px] w-[140px] flex-shrink-0 items-center justify-center">
                {/* Glow behind the flash */}
                <div className="absolute top-1/2 left-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fb5209]/30 blur-[40px]" />
                <Image
                  src="/Home/Footer/Bottom Right Flash Graphic.png"
                  alt="Flash"
                  fill
                  className="relative z-10 object-contain drop-shadow-[0_0_15px_rgba(251,82,9,0.3)]"
                />
              </div>
              
              <div className="relative z-10 ml-2 flex flex-col gap-4">
                <h4 className="text-[16px] lg:text-[17px] font-medium leading-[1.35] text-white">
                  Let&apos;s create<br />
                  something<br />
                  <span className="text-[#fb5209]">amazing</span> together!
                </h4>
                <button className="flex w-fit items-center gap-6 rounded-full bg-[#fb5209] pl-6 pr-2.5 py-2.5 text-[14px] font-medium text-white transition-all hover:bg-[#df4b0c] hover:shadow-[0_0_20px_rgba(251,82,9,0.3)]">
                  <span>Hire Me</span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white">
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-[1px] w-full bg-white/10" />

        {/* Features Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureItem title="100% Original Work" subtext="No templates, just pure creativity" icon={<ShieldCheckIcon />} />
          <FeatureItem title="On-Time Delivery" subtext="I value your time as much as mine" icon={<ClockIcon />} />
          <FeatureItem title="Clear Communication" subtext="You'll always be in the loop" icon={<MessageSquareIcon />} />
          <FeatureItem title="Client Satisfaction" subtext="Your success is my priority" icon={<HeartIcon />} />
        </div>

        {/* Divider */}
        <div className="my-8 h-[1px] w-full bg-white/10" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          <p className="text-[14px] text-white/45">
            © 2024 <span className="font-semibold text-[#fb5209]">Yashvardhan</span>. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-[14px] text-white/45">
            Designed & Built with <HeartIcon className="h-3.5 w-3.5 text-[#fb5209] fill-[#fb5209]" /> Passion
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-6 text-[14px] text-white/45">
              <Link href="#" className="transition-colors hover:text-[#fb5209]">Privacy Policy</Link>
              <div className="h-3 w-[1px] bg-white/15" />
              <Link href="#" className="transition-colors hover:text-[#fb5209]">Terms of Service</Link>
              <div className="h-3 w-[1px] bg-white/15" />
              <Link href="#" className="transition-colors hover:text-[#fb5209]">Sitemap</Link>
            </div>

            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all hover:border-[#fb5209] hover:text-[#fb5209] hover:shadow-[0_0_15px_rgba(251,82,9,0.2)]"
            >
              <ArrowUpIcon className="h-5.5 w-5.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
