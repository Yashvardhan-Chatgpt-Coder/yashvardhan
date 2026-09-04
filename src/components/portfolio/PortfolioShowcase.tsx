"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const filters = [
  "All Projects",
  "Web Development",
  "SMM",
  "Graphic Designing",
  "Video Editing",
] as const;
type PortfolioFilter = (typeof filters)[number];
const cloudinaryPortfolioTransform = "f_auto,q_auto:eco,c_fill,g_auto,w_640,h_426";
const cloudinaryLightboxTransform = "f_auto,q_auto:good,c_fit,w_1920,h_1080";

const projects = [
  {
    id: "paradise-yatra-web",
    title: "paradiseyatra.com",
    category: "Travel Company",
    description:
      "A warm, destination-led site that makes trip discovery and inquiries simple.",
    type: "Web Development",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778308613/Paradise_Yatra_eapsja.jpg`,
    url: "https://paradise-yatra.vercel.app/",
  },
  {
    id: "voya-trail",
    title: "voyatrail.com",
    category: "Travel Company",
    description:
      "Itinerary-focused layout with clear navigation and fast booking paths.",
    type: "Web Development",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778308613/Voya_Trail_phiuwb.jpg`,
    url: "https://voyatrail.com",
  },
  {
    id: "grex-preschool",
    title: "GRex PreSchool",
    category: "Preschool Website",
    description:
      "A bright preschool website designed to introduce programs, build trust, and guide parent inquiries.",
    type: "Web Development",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778308615/GRex_PreSchool_zo23im.png`,
    url: "https://preschool-website-two.vercel.app/",
  },
  {
    id: "rangrove-suite",
    title: "suite.rangrove.com",
    category: "Tech SaaS Company",
    description:
      "Product-first SaaS site with crisp messaging and conversion-ready sections.",
    type: "Web Development",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778308613/Rangrove_Suite_k3puap.jpg`,
    url: "https://suite.rangrove.com",
  },
  {
    id: "rangrove-studio",
    title: "Rangrove Studio",
    category: "Digital Assets Platform",
    description:
      "A digital assets selling platform designed for easy discovery, previews, and fast purchases.",
    type: "Web Development",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778308613/Rangrove_Studio_qzycmd.jpg`,
    url: "https://studio.rangrove.com",
  },
  {
    id: "tech-paradise-yatra",
    title: "tech.paradiseyatra.com",
    category: "CRM Software",
    description:
      "Feature-driven CRM pages with strong hierarchy and product clarity.",
    type: "Web Development",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778308614/Tech_Paradise_Yatra_fxdrla.jpg`,
    url: "https://tech.paradiseyatra.com",
  },
  {
    id: "rangrove-news",
    title: "news.rangrove.com",
    category: "News Company",
    description:
      "Editorial layout built for readability, speed, and topic discovery.",
    type: "Web Development",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778308613/Rangrove_News_rldsos.jpg`,
    url: "https://news.rangrove.com",
  },
  {
    id: "school-website",
    title: "yashvardhanchauhan01.wixstudio.com/school",
    category: "School Website",
    description:
      "A clean, welcoming school site with clear programs and admissions flow.",
    type: "Web Development",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778308614/School_Website_oaj01x.jpg`,
    url: "https://yashvardhanchauhan01.wixstudio.com/school",
  },
  {
    id: "dhg-consultancy",
    title: "dhgconsultancy.com",
    category: "Hospitality Company",
    description:
      "Hospitality recruitment site focused on placing talent in foreign countries.",
    type: "Web Development",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778308614/Dhg_Consultancy_zjg4hs.jpg`,
    url: "https://direct-hire-global.netlify.app/",
  },
  {
    id: "district-z-1",
    title: "District Z Website Creatives",
    category: "Graphic Designing",
    description:
      "Created visual website creatives for The District Z using Photoshop and AI-assisted design workflows.",
    type: "Graphic Designing",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778309391/District_Z_1_wjwvqq.jpg`,
    url: "",
  },
  {
    id: "district-z-2",
    title: "District Z Website Creatives",
    category: "Graphic Designing",
    description:
      "Designed alternate visual creatives for The District Z with bold layouts, Photoshop edits, and AI-supported assets.",
    type: "Graphic Designing",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778309390/District_Z_2_kgoe91.jpg`,
    url: "",
  },
  {
    id: "district-z-3",
    title: "District Z Website Creatives",
    category: "Graphic Designing",
    description:
      "Created additional District Z promotional website visuals focused on clean presentation and high-impact design.",
    type: "Graphic Designing",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778309392/District_Z_3_s7w2dq.jpg`,
    url: "",
  },
  {
    id: "tech-banners",
    title: "Tech Banners",
    category: "Graphic Designing",
    description:
      "A set of tech-focused promotional banners for web templates, Shopify themes, and digital asset subscriptions.",
    type: "Graphic Designing",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778309390/Tech_Banners_bv0w8t.jpg`,
    url: "",
  },
  {
    id: "paradise-yatra-creatives",
    title: "Paradise Yatra Social Media Creatives",
    category: "Graphic Designing",
    description:
      "Designed travel-focused social media creatives while working with Paradise Yatra as a digital marketing intern.",
    type: "Graphic Designing",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778309390/Paradise_Yatra_puztgb.jpg`,
    url: "",
  },
  {
    id: "glowlane-skincare",
    title: "Glowlane Skincare Social Posts",
    category: "Graphic Designing",
    description:
      "Created skincare brand social media post concepts with polished visuals and product-led layouts.",
    type: "Graphic Designing",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778309390/Glowlane_hyc9mf.jpg`,
    url: "",
  },
  {
    id: "brewglow-cafe",
    title: "BrewGlow Cafe Social Posts",
    category: "Graphic Designing",
    description:
      "Designed cafe social media post concepts focused on warm visuals, promotions, and brand recall.",
    type: "Graphic Designing",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778309391/Brewglow_y2lnve.jpg`,
    url: "",
  },
  {
    id: "paradise-yatra-shorts",
    title: "Paradise Yatra Shorts Thumbnails",
    category: "Graphic Designing",
    description:
      "Designed eye-catching YouTube Shorts thumbnails for Paradise Yatra to boost click-through and engagement.",
    type: "Graphic Designing",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778311981/Paradise_Yatra_Shorts_wtqpg0.jpg`,
    url: "",
  },
  {
    id: "paradise-yatra-smm",
    title: "Paradise Yatra",
    category: "Travel Company",
    description:
      "Spearheaded YouTube channel growth, achieving immense scale and engagement within 7 months.",
    type: "SMM",
    image: `https://res.cloudinary.com/dx4jjbav2/image/upload/${cloudinaryPortfolioTransform}/v1778309713/Paradise_Yatra_y0tlts.png`,
    url: "",
  },
  {
    id: "goa-promo-vlog",
    title: "AI Generated Promotional Vlog",
    category: "Video Editing",
    description:
      "Fully AI generated super realistic promotional Goa vlog.",
    type: "Video Editing",
    image: "https://img.youtube.com/vi/bsG3IIOIuy4/maxresdefault.jpg",
    url: "https://www.youtube.com/embed/bsG3IIOIuy4",
  },
  {
    id: "we-are-hiring-reel",
    title: "We Are Hiring Reel",
    category: "Video Editing",
    description:
      "A dynamic hiring reel created for a travel company to attract talent through engaging short-form video.",
    type: "Video Editing",
    image: "https://img.youtube.com/vi/Y3RzsJ_ilH8/maxresdefault.jpg",
    url: "https://www.youtube.com/embed/Y3RzsJ_ilH8",
  },
  {
    id: "india-then-vs-now",
    title: "India Then vs Now",
    category: "Video Editing",
    description:
      "A visually striking short comparing 4 Indian places that changed completely over time.",
    type: "Video Editing",
    image: "https://img.youtube.com/vi/ODtF7sq6BSA/maxresdefault.jpg",
    url: "https://www.youtube.com/embed/ODtF7sq6BSA",
  },
  {
    id: "gamerfleet-edit",
    title: "Gamerfleet Lost A Friend",
    category: "Video Editing",
    description:
      "An emotional short-form edit capturing a heartfelt moment from Gamerfleet's stream.",
    type: "Video Editing",
    image: "https://img.youtube.com/vi/-jKDdVjIE_I/maxresdefault.jpg",
    url: "https://www.youtube.com/embed/-jKDdVjIE_I",
  },
] as const;

const projectHighlights = [
  "End-to-end Full-Stack Web Development",
  "AI-Enhanced Cinematic Video Editing",
  "Strategic Social Media Channel Growth",
  "High-Impact Digital Brand Design",
] as const;

const byTheNumbers = [
  { value: "15+", label: "Projects", sublabel: "Completed" },
  { value: "5+", label: "Happy", sublabel: "Clients" },
  { value: "1+", label: "Years", sublabel: "Experience" },
  { value: "98%", label: "Client", sublabel: "Satisfaction" },
] as const;

const processSteps = [
  {
    title: "1. Audit & Research",
    description: "Analyzing market trends, audits, and competitor benchmarking.",
    icon: "discover",
  },
  {
    title: "2. Strategy & Targeting",
    description: "Setting KPIs, audience segments, and conversion funnels.",
    icon: "define",
  },
  {
    title: "3. Content & Creative",
    description: "Crafting compelling copy and high-impact campaign assets.",
    icon: "design",
  },
  {
    title: "4. Campaign Launch",
    description: "Setting up tracking and launching across digital channels.",
    icon: "prototype",
  },
  {
    title: "5. Analyze & Test",
    description: "A/B testing and analyzing performance metrics for ROI.",
    icon: "test",
  },
  {
    title: "6. Scale & Optimize",
    description: "Scaling winning campaigns and refining for maximum growth.",
    icon: "deliver",
  },
] as const;

type IconProps = {
  className?: string;
};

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

function ChevronLeftIcon({ className = "" }: IconProps) {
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
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon({ className = "" }: IconProps) {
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
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function HighlightStarIcon({ className = "" }: IconProps) {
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
      <path d="m12 2.5 2.78 5.63 6.22.9-4.5 4.38 1.06 6.19L12 16.67 6.44 19.6l1.06-6.19L3 9.03l6.22-.9L12 2.5Z" />
    </svg>
  );
}

function NumbersIcon({ className = "" }: IconProps) {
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
      <path d="M4 19h16" />
      <path d="M7 16V9" />
      <path d="M12 16V5" />
      <path d="M17 16v-4" />
      <path d="m5 9 3-3 3 2 5-5 3 2" />
    </svg>
  );
}

function ProcessHeaderIcon({ className = "" }: IconProps) {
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
      <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
      <path d="m4 12 8 4.5 8-4.5" />
      <path d="m4 16.5 8 4.5 8-4.5" />
    </svg>
  );
}

function BulletCheckIcon({ className = "" }: IconProps) {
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
      <path d="m7.2 10.2 1.8 1.8 3.8-4.1" />
    </svg>
  );
}

function SearchIcon({ className = "" }: IconProps) {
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
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function TargetIcon({ className = "" }: IconProps) {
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
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="m15 9 5-5" />
      <path d="M17 4h3v3" />
    </svg>
  );
}

function PenToolIcon({ className = "" }: IconProps) {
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
      <path d="m12 19-7-7 7-9 7 9-7 7Z" />
      <path d="M12 19v3" />
      <path d="M8 22h8" />
      <path d="M9 11h6" />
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
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.5 8 4.5 8-4.5" />
      <path d="M12 12v9" />
    </svg>
  );
}

function CheckSquareIcon({ className = "" }: IconProps) {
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
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="m8 12 2.8 2.8L16 9.5" />
    </svg>
  );
}

function RocketIcon({ className = "" }: IconProps) {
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
      <path d="M5 19c2.2-1.2 4-3 5.1-5.2L19 5c-3 .1-5.8 1.4-7.9 3.5S7.7 13.4 7.6 16.4L5 19Z" />
      <path d="M15 9h.01" />
      <path d="M8 16 5 13" />
      <path d="M10 18 7 21" />
    </svg>
  );
}

function StepIcon({
  icon,
  className = "",
}: {
  icon: (typeof processSteps)[number]["icon"];
  className?: string;
}) {
  const icons = {
    discover: SearchIcon,
    define: TargetIcon,
    design: PenToolIcon,
    prototype: CubeIcon,
    test: CheckSquareIcon,
    deliver: RocketIcon,
  } as const;

  const Component = icons[icon];
  return <Component className={className} />;
}

export function PortfolioShowcase() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] =
    useState<PortfolioFilter>("All Projects");
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [lightboxContent, setLightboxContent] = useState<
    { type: "image"; src: string } | { type: "video"; embedUrl: string } | null
  >(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);
  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.type === activeFilter);

  function updateScrollButtons() {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;

    if (maxScrollLeft <= 2) {
      setCanScrollPrevious(false);
      setCanScrollNext(false);
      return;
    }

    setCanScrollPrevious(carousel.scrollLeft > 2);
    setCanScrollNext(carousel.scrollLeft < maxScrollLeft - 2);
  }

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    updateScrollButtons();
    carousel.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      carousel.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [filteredProjects.length]);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    carousel.scrollTo({ left: 0, behavior: "smooth" });
    window.requestAnimationFrame(updateScrollButtons);
  }, [activeFilter]);

  function scrollCarousel(direction: "previous" | "next") {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    const firstCard = carousel.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap);
    const scrollAmount = firstCard
      ? firstCard.getBoundingClientRect().width + gap
      : carousel.clientWidth;

    carousel.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  }

  function openLightbox(thumbUrl: string) {
    const fullUrl = thumbUrl.replace(cloudinaryPortfolioTransform, cloudinaryLightboxTransform);
    setLightboxContent({ type: "image", src: fullUrl });
    requestAnimationFrame(() => setLightboxVisible(true));
    document.body.style.overflow = "hidden";
  }

  function openVideoLightbox(embedUrl: string) {
    setLightboxContent({ type: "video", embedUrl });
    requestAnimationFrame(() => setLightboxVisible(true));
    document.body.style.overflow = "hidden";
  }

  const closeLightbox = useCallback(() => {
    setLightboxVisible(false);
    setTimeout(() => {
      setLightboxContent(null);
      document.body.style.overflow = "";
    }, 300);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && lightboxContent) closeLightbox();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxContent, closeLightbox]);

  function isYouTubeUrl(url: string) {
    return url.includes("youtube.com/embed");
  }

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#0A0A0A] pb-6 pt-6 lg:pb-8 lg:pt-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-[#622005] via-[#0A0A0A]/40 to-[#0A0A0A]" />
      <div className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-[1000px] w-[1000px] rounded-full bg-[#622005] opacity-50 blur-[200px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 lg:px-12">
        <div className="relative bg-transparent py-6 lg:pb-2 lg:pt-8">
          <div className="pointer-events-none absolute right-[-126px] top-[38px] hidden w-[182px] xl:block 2xl:right-[-156px] 2xl:w-[220px]">
            <Image
              src="/Home/Portfolio/Top Right Graphic.png"
              alt="Portfolio accent graphic"
              width={720}
              height={817}
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center rounded-full border border-[#fb5209]/75 px-4 py-1.5 text-[12px] text-[#fb5209]">
              My Portfolio
            </div>

            <div className="mt-6 flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-[600px]">
                <h2 className="text-[36px] font-semibold leading-[1.12] text-white">
                  Driving Impactful
                  <br />
                  Digital <span className="text-[#fb5209]">Marketing.</span>
                </h2>
                <p className="mt-5 max-w-[560px] text-[15px] leading-[1.7] text-white/70 lg:text-[16px]">
                  Here are some of the selected projects where I solved problems,
                  created value and drove exceptional marketing results.
                </p>
              </div>

            </div>

            <div className="mt-9 max-w-[760px]">
              <div className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-[24px] border border-white/30 bg-[#111111]/80 px-2 py-2 backdrop-blur-md">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`w-fit cursor-pointer rounded-full px-4 py-2 text-[12px] transition-colors sm:px-5 sm:text-[13px] ${
                      activeFilter === filter
                        ? "bg-[#fb5209] font-semibold text-white"
                        : "text-[#EAEAEA] hover:bg-white/10"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
              <div>
                <div
                  ref={carouselRef}
                  className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  aria-label="Portfolio projects carousel"
                >
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex min-w-[calc(100%-8px)] max-w-[calc(100%-8px)] snap-start flex-col overflow-hidden rounded-[28px] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.015),rgba(251,82,9,0.06))] sm:min-w-[calc(50%-10px)] sm:max-w-[calc(50%-10px)] xl:min-w-[calc(33.333%-14px)] xl:max-w-[calc(33.333%-14px)]"
                  >
                    {project.image ? (
                      project.url && !isYouTubeUrl(project.url) ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="relative block aspect-[307/204] overflow-hidden border-b border-white/12 bg-black/20"
                          aria-label={`Open ${project.title}`}
                        >
                          <Image
                            src={project.image}
                            alt={`${project.title} preview`}
                            fill
                            className="object-cover"
                            sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, calc(100vw - 48px)"
                          />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            isYouTubeUrl(project.url)
                              ? openVideoLightbox(project.url)
                              : openLightbox(project.image)
                          }
                          className="relative block aspect-[307/204] w-full cursor-pointer overflow-hidden border-b border-white/12 bg-black/20"
                          aria-label={`View ${project.title} full size`}
                        >
                          <Image
                            src={project.image}
                            alt={`${project.title} preview`}
                            fill
                            className="object-cover transition-transform duration-300 hover:scale-105"
                            sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, calc(100vw - 48px)"
                          />
                        </button>
                      )
                    ) : (
                      <div className="flex aspect-[307/204] items-center justify-center border-b border-white/12 bg-[linear-gradient(135deg,rgba(251,82,9,0.16),rgba(255,255,255,0.035))] px-5 text-center">
                        <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-white/45">
                          Image Coming Soon
                        </span>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col px-4 pb-4 pt-3.5">
                      <h3 className="truncate text-[17px] font-medium leading-[1.2] text-white" title={project.title}>
                        {project.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] font-medium text-[#fb5209]">
                        {project.category}
                      </p>
                      <p className="mt-3 line-clamp-3 min-h-[58px] text-[11.5px] font-normal leading-[1.7] text-white/68">
                        {project.description}
                      </p>
                      {project.url && !isYouTubeUrl(project.url) ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-auto flex w-fit items-center gap-2.5 pt-3.5 text-[12.5px] font-medium text-[#fb5209]"
                        >
                          View Website
                          <span className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-white/18 text-[#fb5209] transition-colors group-hover:border-[#fb5209] group-hover:bg-[#fb5209] group-hover:text-white">
                            <ArrowUpRightIcon className="h-3.5 w-3.5" />
                          </span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            isYouTubeUrl(project.url)
                              ? openVideoLightbox(project.url)
                              : project.image && openLightbox(project.image)
                          }
                          className="mt-auto flex w-fit cursor-pointer items-center gap-2.5 pt-3.5 text-[12.5px] font-medium text-[#fb5209]"
                        >
                          {isYouTubeUrl(project.url) ? "Watch Video" : "View Showcase"}
                          <span className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-white/18 text-[#fb5209] transition-colors group-hover:border-[#fb5209] group-hover:bg-[#fb5209] group-hover:text-white">
                            <ArrowUpRightIcon className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      )}
                    </div>
                  </article>
                  ))
                ) : (
                  <div className="flex min-h-[360px] min-w-full items-center justify-center rounded-[28px] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.015),rgba(251,82,9,0.06))] px-6 text-center">
                    <p className="max-w-[300px] text-[14px] leading-[1.7] text-white/68">
                      No {activeFilter} projects added yet.
                    </p>
                  </div>
                )}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Show previous portfolio projects"
                    onClick={() => scrollCarousel("previous")}
                    disabled={!canScrollPrevious}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                      canScrollPrevious
                        ? "cursor-pointer border-[#fb5209] bg-[#fb5209] text-white hover:bg-[#ff6a2a]"
                        : "cursor-default border-white/18 bg-transparent text-white/45"
                    }`}
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Show next portfolio projects"
                    onClick={() => scrollCarousel("next")}
                    disabled={!canScrollNext}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                      canScrollNext
                        ? "cursor-pointer border-[#fb5209] bg-[#fb5209] text-white hover:bg-[#ff6a2a]"
                        : "cursor-default border-white/18 bg-transparent text-white/45"
                    }`}
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-4 self-start xl:-mt-[74px]">
                <aside className="rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))] p-5">
                  <div className="flex items-center gap-3">
                    <HighlightStarIcon className="h-6 w-6 text-[#fb5209]" />
                    <h3 className="text-[16px] font-semibold text-white">
                      Project Highlights
                    </h3>
                  </div>

                  <ul className="mt-6 space-y-4">
                    {projectHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-[12px] leading-[1.55] text-white/82"
                      >
                        <BulletCheckIcon className="mt-[1px] h-[18px] w-[18px] flex-shrink-0 text-[#fb5209]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </aside>

                <aside className="rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))] p-5">
                  <div className="flex items-center gap-3">
                    <NumbersIcon className="h-6 w-6 text-[#fb5209]" />
                    <h3 className="text-[16px] font-semibold text-white">
                      By The Numbers
                    </h3>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {byTheNumbers.map((item) => (
                      <div
                        key={`${item.value}-${item.label}`}
                        className="rounded-[18px] border border-white/12 bg-black/10 px-4 py-3.5"
                      >
                        <div className="text-[21px] font-semibold leading-none text-[#fb5209]">
                          {item.value}
                        </div>
                        <p className="mt-2.5 text-[12px] leading-[1.45] text-white/80">
                          {item.label}
                          <br />
                          {item.sublabel}
                        </p>
                      </div>
                    ))}
                  </div>
                </aside>
              </div>
            </div>

            <div className="relative mt-6 overflow-hidden rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))] px-5 py-5 lg:px-6 lg:py-6">
              <div className="flex items-center gap-3">
                <ProcessHeaderIcon className="h-6 w-6 text-[#fb5209]" />
                <h3 className="text-[18px] font-semibold text-white">
                  My Design Process
                </h3>
              </div>

              <div className="mt-7 xl:pr-[214px]">
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-6 xl:gap-3">
                  {processSteps.map((step, index) => (
                    <div key={step.title} className="relative">
                      <div className="mb-4 flex items-center gap-3 xl:gap-3">
                        <StepIcon
                          icon={step.icon}
                          className="h-8 w-8 flex-shrink-0 text-[#fb5209]"
                        />
                        {index < processSteps.length - 1 ? (
                          <div className="hidden flex-1 items-center gap-2 xl:flex">
                            <div className="h-px flex-1 border-t border-dashed border-[#fb5209]/70" />
                            <ArrowUpRightIcon className="h-3.5 w-3.5 rotate-45 text-[#fb5209]" />
                          </div>
                        ) : null}
                      </div>
                      <h4 className="text-[14px] font-semibold text-white">
                        {step.title}
                      </h4>
                      <p className="mt-2.5 max-w-[145px] text-[11.5px] leading-[1.7] text-white/72">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-[-34px] right-1 z-20 hidden w-[248px] xl:block">
            <Image
              src="/Home/Portfolio/Cartoon Mockup.png"
              alt="Portfolio character"
              width={728}
              height={961}
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>

      {lightboxContent && (
        <div
          className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md transition-opacity duration-300 ${
            lightboxVisible ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxContent.type === "video" ? "Video lightbox" : "Image lightbox"}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-5 top-5 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:border-[#fb5209] hover:bg-[#fb5209]"
            aria-label="Close lightbox"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
          <div
            className={`relative transition-transform duration-300 ${
              lightboxVisible ? "scale-100" : "scale-90"
            } ${
              lightboxContent.type === "video"
                ? "aspect-video w-[90vw] max-w-[1100px]"
                : "max-h-[90vh] max-w-[90vw]"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxContent.type === "image" ? (
              <Image
                src={lightboxContent.src}
                alt="Full size preview"
                width={1920}
                height={1080}
                className="h-auto max-h-[90vh] w-auto max-w-[90vw] rounded-lg object-contain"
                priority
              />
            ) : (
              <iframe
                src={lightboxContent.embedUrl}
                title="Video player"
                className="h-full w-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
