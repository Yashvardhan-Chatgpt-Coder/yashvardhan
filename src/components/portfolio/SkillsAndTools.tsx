"use client";

import Image from "next/image";
import { useState, useEffect, type ReactNode } from "react";

const coreSkills = [
  { title: "SEO & SEM", value: 75, icon: "monitor" },
  { title: "Social Media Marketing", value: 90, icon: "users" },
  { title: "Content Strategy", value: 80, icon: "cursor" },
  { title: "Analytics & Data", value: 90, icon: "diamond" },
  { title: "UI/UX Design", value: 80, icon: "layers" },
  { title: "Web Design", value: 92, icon: "check" },
  { title: "Wix Studio", value: 95, icon: "monitor" },
] as const;

const tools = [
  { title: "ChatGPT", image: "/Home/Skills%20and%20Tools/Chat%20GPT.png" },
  { title: "Gemini", image: "/Home/Skills%20and%20Tools/Gemini.png" },
  { title: "Photoshop", image: "/Home/Skills%20and%20Tools/Photoshop.png" },
  { title: "Next.js", image: "/Home/Skills%20and%20Tools/icons8-next.js-480.png" },
  { title: "HTML", image: "/Home/Skills%20and%20Tools/HTML.png" },
  { title: "Meta", image: "/Home/Skills%20and%20Tools/Meta.png" },
  { title: "Analytics", image: "/Home/Skills%20and%20Tools/Google%20Analytics.png" },
  { title: "Search Console", image: "/Home/Skills%20and%20Tools/Google%20Search%20Console.png" },
  { title: "Premiere Pro", image: "/Home/Skills%20and%20Tools/Adobe%20Premiere%20Pro.png" },
  { title: "DaVinci", image: "/Home/Skills%20and%20Tools/Davinci%20Resolve%20Updated.png" },
] as const;

const workWithItems = [
  "Data-Driven Growth",
  "Campaign Optimization",
  "Performance Marketing",
  "Full-Stack Development",
  "Brand Storytelling",
  "Market Research",
  "ROI-Focused Strategies",
] as const;

const strengths = [
  {
    title: "ROI Focused",
    description:
      "I prioritize strategies that drive measurable growth and high return on investment.",
    image: "/Home/Skills%20and%20Tools/Empathy%20First.png",
  },
  {
    title: "Attention to Detail",
    description:
      "I ensure every campaign and line of code is optimized for peak performance.",
    image: "/Home/Skills%20and%20Tools/attention%20to%20detail.png",
  },
  {
    title: "Growth Mindset",
    description:
      "I refine data-driven tactics to scale brands and deliver measurable growth.",
    image: "/Home/Skills%20and%20Tools/creative%20problem%20solver.png",
  },
  {
    title: "Strategic Thinker",
    description:
      "I align digital tactics with long-term business goals for success.",
    image: "/Home/Skills%20and%20Tools/collaborative%20mindset.png",
  },
] as const;

const certifications = [
  {
    title: "Certified Digital Marketer",
    source: "DSOM, Dehradun",
    year: "2024",
    link: "https://dsom.in",
  },
  {
    title: "Google Analytics Certified",
    source: "Google",
    year: "2024",
    image: "https://i.ibb.co/FLSNcbkP/Whats-App-Image-2025-07-08-at-23-22-58-98b54edf.jpg",
  },
] as const;

type IconProps = {
  className?: string;
};

function SectionBadge({
  title,
  icon,
}: {
  title: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fb5209]/20 bg-[#fb5209]/10 text-[#fb5209]">
        {icon}
      </span>
      <h3 className="text-[16px] font-medium text-white lg:text-[17px]">{title}</h3>
    </div>
  );
}

function Frame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(251,82,9,0.05))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}

function Pill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center rounded-full border border-[#fb5209]/70 bg-black/20 px-4 py-1.5 text-[12px] font-medium text-[#fb5209] ${className}`}
    >
      {children}
    </div>
  );
}

function CoreSkillIcon({
  type,
  className = "",
}: {
  type: (typeof coreSkills)[number]["icon"];
  className?: string;
}) {
  const common = "stroke-current";

  switch (type) {
    case "monitor":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="3.5"
            y="5"
            width="17"
            height="11"
            rx="2"
            className={common}
            strokeWidth="1.7"
          />
          <path d="M9 19h6" className={common} strokeWidth="1.7" />
          <path d="M12 16v3" className={common} strokeWidth="1.7" />
          <circle cx="12" cy="10.5" r="2.2" fill="currentColor" opacity="0.92" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="8.2" cy="8.7" r="2.8" className={common} strokeWidth="1.7" />
          <circle cx="16.2" cy="8.7" r="2.8" className={common} strokeWidth="1.7" />
          <path
            d="M4 18.5c.4-3 2.3-4.8 5.2-4.8s4.7 1.8 5.1 4.8"
            className={common}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M11.6 18.5c.35-2.6 1.95-4.2 4.45-4.2 2.15 0 3.7 1.28 4.15 4.2"
            className={common}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cursor":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M6 4.5 17.5 13 11.4 13.6 13.8 19.5 11.8 20.4 9.45 14.6 6 18.2V4.5Z"
            className={common}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M5 13l4 4L19 7"
            className={common}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "diamond":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 3.5 18.5 10 12 20.5 5.5 10 12 3.5Z"
            className={common}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M8.3 10h7.4" className={common} strokeWidth="1.7" />
        </svg>
      );
    case "layers":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path d="m12 4 8 4.6-8 4.6-8-4.6L12 4Z" className={common} strokeWidth="1.7" />
          <path d="m4 12.1 8 4.5 8-4.5" className={common} strokeWidth="1.7" />
          <path d="m4 15.9 8 4.1 8-4.1" className={common} strokeWidth="1.7" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="8.2" className={common} strokeWidth="1.7" />
          <path
            d="m8.2 12.2 2.5 2.45 5.2-5.8"
            className={common}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

function LogoBox({
  title,
  image,
  className = "",
}: {
  title: string;
  image: string;
  className?: string;
}) {
  const isNextJs = title === "Next.js";
  const outerClass =
    "flex h-[58px] w-[58px] items-center justify-center rounded-[14px] border border-[#fb5209]/35 bg-[linear-gradient(180deg,rgba(251,82,9,0.14),rgba(251,82,9,0.05))] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_12px_24px_rgba(251,82,9,0.08)] sm:h-[62px] sm:w-[62px]";
  const boxClass =
    "flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:h-[46px] sm:w-[46px]";
  return (
    <div className={`${outerClass} ${className}`}>
      <div className={`${boxClass} border-white/12 bg-transparent`}>
        <div className="relative h-6 w-6 sm:h-7 sm:w-7">
          <Image
            src={image}
            alt={title}
            fill
            className={`object-contain ${isNextJs ? "brightness-0 invert" : ""}`}
            sizes="28px"
          />
        </div>
      </div>
    </div>
  );
}

function SectionTopIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M11 3 5 9l4 4" />
      <path d="M20 4c-4.8.4-8.2 2.1-10.6 5.3-2.1 2.8-3.1 5.8-3.5 10.7 4.8-.4 7.9-1.3 10.7-3.5C19.9 14.1 21.6 10.8 22 6" />
      <path d="m14.5 9.5 2 2" />
      <path d="M4.5 19.5 2 22" />
    </svg>
  );
}

function BookIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 8H20" />
      <path d="M12 8v10" />
    </svg>
  );
}

function BriefcaseIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="7" width="18" height="12" rx="2.5" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" />
      <path d="M3 11.5h18" />
    </svg>
  );
}

function CubeIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m12 3.2 8 4.5v8.8l-8 4.5-8-4.5V7.7l8-4.5Z" />
      <path d="m4 7.7 8 4.5 8-4.5" />
      <path d="M12 12.2v8.8" />
    </svg>
  );
}

function SparkIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2.8 14.5 8l5.7.8-4.1 4 1 5.7L12 15.9 6.9 18.5l1-5.7-4.1-4L9.5 8 12 2.8Z" />
    </svg>
  );
}

function AwardIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="8.5" r="4.5" />
      <path d="M8.7 12.3 6 21l6-2.7L18 21l-2.7-8.7" />
      <circle cx="12" cy="8.5" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TinyCheckIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="10" cy="10" r="8" />
      <path d="m6.7 10.2 2.1 2.1 4.5-4.8" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function SkillsAndTools() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);

  const openLightbox = (image: string) => {
    setSelectedCert(image);
    setTimeout(() => setLightboxVisible(true), 10);
  };

  const closeLightbox = () => {
    setLightboxVisible(false);
    setTimeout(() => setSelectedCert(null), 300);
  };

  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [selectedCert]);

  return (
    <>
    <section id="skills" className="relative overflow-hidden bg-[#0A0A0A] py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-[#622005] via-[#0A0A0A]/40 to-[#0A0A0A]" />
      <div className="pointer-events-none absolute left-[-10%] top-[14%] h-[360px] w-[360px] rounded-full bg-[#fb5209]/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-[-14%] bottom-[-10%] h-[420px] w-[420px] rounded-full bg-[#622005]/30 blur-[180px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 lg:px-12">
        <div className="flex flex-col gap-8 pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[560px]">
            <Pill>My Skills &amp; Tools</Pill>

            <h2 className="mt-6 text-[36px] font-semibold leading-[1.12] text-white">
              The Skills Behind
              <br />
              <span className="text-[#fb5209]">Successful Campaigns.</span>
            </h2>

            <p className="mt-5 max-w-[540px] text-[14px] leading-[1.7] text-white/70">
              I combine creativity, data analytics and the right tools to
              build digital campaigns that are impactful, scalable and
              result-driven.
            </p>
          </div>
        </div>

        <div className="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.92fr)_minmax(0,0.72fr)]">
          <Frame className="self-start p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <SectionBadge
                title="My Core Skills"
                icon={<SectionTopIcon className="h-4.5 w-4.5" />}
              />
              <Pill className="w-fit gap-2 px-3 py-1 text-[11px]">
                <BookIcon className="h-3.5 w-3.5" />
                Always Learning
              </Pill>
            </div>

            <div className="mt-4 space-y-2.5">
              {coreSkills.map((skill) => (
                <div
                  key={skill.title}
                  className="grid grid-cols-[32px_minmax(0,1fr)] gap-2 sm:grid-cols-[34px_114px_minmax(0,1fr)_34px] sm:items-center"
                >
                  <div className="flex h-[32px] w-[32px] items-center justify-center rounded-[9px] border border-[#fb5209]/20 bg-[linear-gradient(180deg,rgba(251,82,9,0.1),rgba(251,82,9,0.03))] text-[#fb5209] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:h-[34px] sm:w-[34px]">
                    <CoreSkillIcon type={skill.icon} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>

                  <div className="self-center text-[12px] leading-[1.15] text-white/92 sm:max-w-[114px] sm:text-[12.5px]">
                    {skill.title}
                  </div>

                  <div className="col-span-2 flex items-center gap-2 sm:col-span-1">
                    <div className="relative h-[3px] flex-1 rounded-full bg-white/12">
                      <div
                        className="absolute left-0 top-0 h-full rounded-full bg-[#fb5209]"
                        style={{ width: `${skill.value}%` }}
                      >
                        <span className="absolute right-[-4px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-[#fb5209] bg-[#f6efe8] shadow-[0_0_0_2px_rgba(15,15,15,0.9)]" />
                      </div>
                    </div>
                    <div className="w-[32px] text-right text-[11px] font-medium text-white/88 sm:text-[12px]">
                      {skill.value}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Frame>

          <Frame className="relative z-10 h-[383.6px] border-white/20 bg-black/10 p-4 backdrop-blur-[6px]">
            <SectionBadge
              title="Tools I Use"
              icon={<BriefcaseIcon className="h-4.5 w-4.5" />}
            />

            <div className="mt-5 grid grid-cols-5 gap-x-2.5 gap-y-4">
              {tools.map((tool) => (
                <div key={tool.title} className="flex flex-col items-center gap-2">
                  <LogoBox title={tool.title} image={tool.image} />
                  <span className="text-center text-[11px] leading-[1.25] text-white/86">
                    {tool.title}
                  </span>
                </div>
              ))}
            </div>

            <Pill className="mt-4 gap-2 px-3 py-1 text-[11px] text-white/92">
              <span>And More...</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#fb5209]/70 text-[#fb5209]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                >
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
              </span>
            </Pill>
          </Frame>

          <div className="relative">
            <div className="pointer-events-none absolute left-[24%] top-[-300px] z-0 w-[430px] -translate-x-1/2 overflow-visible">
              <div className="relative h-[300px]">
                <div className="absolute inset-x-[10%] bottom-5 top-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(251,82,9,0.28),rgba(251,82,9,0.05)_48%,transparent_74%)]" />
                <div className="absolute inset-x-0 bottom-0 h-[48px] rounded-full bg-[radial-gradient(circle_at_center,rgba(7,3,3,0.96)_0%,rgba(7,3,3,0.82)_56%,transparent_86%)]" />
                <Image
                  src="/Home/Skills%20and%20Tools/skills-mockup-cropped-v2.png"
                  alt="Yashvardhan 3D avatar"
                  fill
                  className="object-contain object-bottom"
                  sizes="430px"
                />
              </div>
            </div>

            <Frame className="relative z-10 h-[383.6px] border-white/20 bg-black/10 p-4 backdrop-blur-[6px]">
              <SectionBadge
                title="What I Work With"
                icon={<CubeIcon className="h-4.5 w-4.5" />}
              />

              <div className="mt-5 grid gap-2">
                {workWithItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 border-b border-white/10 pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[#fb5209]/65 text-[#fb5209]">
                      <TinyCheckIcon className="h-4 w-4" />
                    </span>
                    <span className="text-[11.5px] leading-[1.25] text-white/88">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </Frame>
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.85fr)_minmax(290px,0.95fr)] xl:grid-cols-[minmax(0,2.15fr)_360px]">
          <Frame className="h-full p-4 sm:p-5">
            <SectionBadge
              title="Marketing Strengths"
              icon={<SparkIcon className="h-5 w-5" />}
            />

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {strengths.map((strength) => (
                <div
                  key={strength.title}
                  className="flex h-full flex-col items-start rounded-[20px] border border-[#fb5209]/35 bg-[linear-gradient(180deg,rgba(251,82,9,0.08),rgba(251,82,9,0.03))] p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
                >
                  <div className="relative mx-auto h-[72px] w-[72px]">
                    <Image
                      src={strength.image}
                      alt={strength.title}
                      fill
                      className="object-contain"
                      sizes="72px"
                    />
                  </div>
                  <h4 className="mt-3.5 text-[13px] font-medium leading-[1.3] text-white lg:text-[13px]">
                    {strength.title}
                  </h4>
                  <p className="mt-2 text-[11px] leading-[1.5] text-white/70">
                    {strength.description}
                  </p>
                </div>
              ))}
            </div>
          </Frame>

          <Frame className="h-full p-4 sm:p-5">
            <SectionBadge
              title="Certifications & Learning"
              icon={<AwardIcon className="h-5 w-5" />}
            />

            <div className="mt-5 flex flex-col gap-2">
              {certifications.map((item) => (
                <div
                  key={item.title}
                  className="pb-3 last:pb-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-start gap-2 min-w-0">
                      <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[#fb5209]/75 text-[#fb5209]">
                        <TinyCheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-[13px] leading-[1.25] text-white">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-[11px] text-white/48">
                          {item.source} &middot; {item.year}
                        </p>
                      </div>
                    </div>
                    
                    {"link" in item ? (
                      <a 
                        href={item.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-shrink-0 rounded-full border border-[#fb5209]/40 px-3 py-1 text-[10px] text-[#fb5209] hover:bg-[#fb5209]/10 transition-colors"
                      >
                        View
                      </a>
                    ) : "image" in item ? (
                      <button 
                        onClick={() => openLightbox(item.image)}
                        className="flex-shrink-0 rounded-full border border-[#fb5209]/40 px-3 py-1 text-[10px] text-[#fb5209] hover:bg-[#fb5209]/10 transition-colors cursor-pointer"
                      >
                        View
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="mt-3.5 flex h-[38px] w-full items-center justify-between rounded-full border border-[#fb5209]/75 bg-black/16 px-3.5 text-[12px] font-medium whitespace-nowrap text-[#fb5209]"
            >
              <span>Keep Learning, Keep Growing</span>
              <span className="flex h-5.5 w-5.5 items-center justify-center rounded-full border border-[#fb5209]/70 text-[#fb5209]">
                <ArrowUpRightIcon className="h-3 w-3" />
              </span>
            </button>
          </Frame>
        </div>
      </div>
    </section>

      {/* Lightbox with smooth transitions */}
      {selectedCert && (
        <div 
          className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 md:p-10 backdrop-blur-md transition-opacity duration-300 ${
            lightboxVisible ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeLightbox}
        >
          <div 
            className={`relative max-h-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl transition-transform duration-300 ${
              lightboxVisible ? "scale-100" : "scale-90"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur-md hover:bg-[#fb5209] hover:border-[#fb5209] transition-all"
              onClick={closeLightbox}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <div className="flex items-center justify-center bg-white p-2">
              <img 
                src={selectedCert} 
                alt="Certification" 
                className="max-h-[85vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
