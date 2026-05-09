import Image from "next/image";
import type { ReactNode } from "react";

const reviews = [
  {
    quote:
      "Yashvardhan is a dedicated professional with exceptional communication. He is a quick learner who adapts to challenges, consistently delivering high-quality results.",
    name: "Shikhar Rana",
    role: "Trainer",
    company: "Ienergizer",
    initials: "SR",
    tone: "from-[#f7d6c9] via-[#b26f4c] to-[#5a2d18]",
  },
  {
    quote:
      "Yashvardhan showed remarkable attention to detail and analytical sincerity. He mastered complex principles with high accuracy. His initiative makes him a massive asset.",
    name: "Siddhartha Bhardwaj",
    role: "Founder",
    company: "CA Siddhartha Bhardwaj & Associates",
    initials: "SB",
    tone: "from-[#f1cfb6] via-[#97613f] to-[#412113]",
  },
  {
    quote:
      "Yashvardhan’s professionalism and enthusiasm are commendable. He adapts quickly to fast-paced environments and communicates effectively. He is a motivated individual with potential.",
    name: "Ankush Tomar",
    role: "Team Lead",
    company: "Ienergizer",
    initials: "AT",
    tone: "from-[#f4d1ca] via-[#ad684f] to-[#57291b]",
  },
] as const;

const achievements = [
  {
    title: "Top UI/UX Designer",
    subtitle: "PixelCraft Awards 2023",
    icon: "medal",
  },
  {
    title: "Design Streak",
    subtitle: "100+ Days of Consistent Design",
    icon: "flame",
  },
  {
    title: "Happy Clients",
    subtitle: "15+ Long-term Clients",
    icon: "heart",
  },
  {
    title: "Projects Featured",
    subtitle: "Awwwards, Behance, Dribbble",
    icon: "rocket",
  },
] as const;

const trustPoints = [
  {
    title: "Clear Communication",
    description:
      "I believe in open and transparent communication at every step of the project.",
    icon: "chat",
  },
  {
    title: "On-Time Delivery",
    description:
      "I respect deadlines and ensure timely delivery without compromising quality.",
    icon: "clock",
  },
  {
    title: "Client Satisfaction",
    description:
      "Your satisfaction is my priority. I work until the outcome exceeds expectations.",
    icon: "refresh",
  },
  {
    title: "Ongoing Support",
    description:
      "I provide support and feedback even after project delivery to ensure long-term success.",
    icon: "headset",
  },
] as const;

const brands = [
  {
    name: "Logo One",
    image: "/Home/Testimonials/Logo High Res.png",
    width: 1024,
    height: 216,
    maxWidth: 240,
    maxHeight: 32,
  },
  {
    name: "Logo Two",
    image: "/Home/Testimonials/Logo WIthout BG - Copy.png",
    width: 901,
    height: 188,
    maxWidth: 220,
    maxHeight: 34,
  },
  {
    name: "Logo Three",
    image: "/Home/Testimonials/Screenshot 2026-04-27 225754.png",
    width: 1536,
    height: 1024,
    maxWidth: 226,
    maxHeight: 36,
  },
] as const;

type IconProps = {
  className?: string;
};

function Pill({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center rounded-full border border-[#fb5209]/75 px-4 py-1.5 text-[12px] font-medium text-[#fb5209]">
      {children}
    </div>
  );
}

function Panel({
  children,
  className = "",
  unstyled = false,
}: {
  children: ReactNode;
  className?: string;
  unstyled?: boolean;
}) {
  return (
    <div
      className={`${unstyled ? "" : "rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.015),rgba(251,82,9,0.05))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"} ${className}`}
    >
      {children}
    </div>
  );
}

function QuoteIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M9.3 5.2C5.8 7.2 4 10 4 13.8c0 3.2 2.2 5.2 4.7 5.2 2.2 0 3.8-1.6 3.8-3.6 0-1.8-1.1-3.1-2.8-3.5.3-1.9 1.7-3.8 4.1-5.4l-1.5-1.3Zm8.2 0C14 7.2 12.2 10 12.2 13.8c0 3.2 2.2 5.2 4.7 5.2 2.2 0 3.8-1.6 3.8-3.6 0-1.8-1.1-3.1-2.8-3.5.3-1.9 1.7-3.8 4.1-5.4l-1.5-1.3Z" />
    </svg>
  );
}

function StarIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="m12 2.75 2.86 5.8 6.4.93-4.63 4.5 1.1 6.36L12 17.35l-5.73 3.02 1.1-6.36-4.63-4.5 6.4-.93L12 2.75Z" />
    </svg>
  );
}

function TrophyIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M8 4h8v4.8A4 4 0 0 1 12 13a4 4 0 0 1-4-4.2V4Z" />
      <path d="M6 6H4a2 2 0 0 0 2 3" />
      <path d="M18 6h2a2 2 0 0 1-2 3" />
      <path d="M12 13v4" />
      <path d="M8.5 21h7" />
      <path d="M9.5 17h5" />
    </svg>
  );
}

function MedalIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m9.2 3 2.8 4 2.8-4 2 4.4-2.4 2.6a6 6 0 1 1-4.8 0L7.2 7.4 9.2 3Z" />
      <circle cx="12" cy="14.5" r="3.2" />
    </svg>
  );
}

function FlameIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.1 2.8c.6 2.8-.2 4.5-1.7 6.4-1.5 2-2.8 3.4-2.8 5.8a4.6 4.6 0 0 0 9.2 0c0-2-.8-3.1-2.3-4.8-.8 1.4-1.8 2.2-3.1 2.7.6-2.5 1.3-5.5.7-10.1Z" />
    </svg>
  );
}

function HeartIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 21.2 4.95 14.7a4.86 4.86 0 0 1 0-7.1 5.05 5.05 0 0 1 7.05 0L12 8l.02-.4a5.05 5.05 0 0 1 7.04 0 4.86 4.86 0 0 1 0 7.1L12 21.2Z" />
    </svg>
  );
}

function RocketIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M13.5 4.5c2.8-.6 4.9 0 6 1.1 1.1 1.1 1.7 3.2 1.1 6L14 18.2l-4.2 1.3L11 15 5.8 9.8l1.3-4.2 6.4-1.1Z" />
      <path d="m5.8 9.8-2.2.7-1.1 3.2 2.7-1.1" />
      <path d="m14.2 18.2-.7 2.2-3.2 1.1 1.1-2.7" />
      <circle cx="15.8" cy="8.3" r="1.3" />
    </svg>
  );
}

function ChatIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H10l-4.5 4v-4H7.5A2.5 2.5 0 0 1 5 12.5v-6Z" />
      <path d="M8.5 9h7" />
      <path d="M8.5 12h4.5" />
    </svg>
  );
}

function ClockIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v5l3.2 2" />
    </svg>
  );
}

function RefreshIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20 7v4h-4" />
      <path d="M4 17v-4h4" />
      <path d="M7.6 8.5A7 7 0 0 1 19 11" />
      <path d="M16.4 15.5A7 7 0 0 1 5 13" />
    </svg>
  );
}

function HeadsetIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5.5 12a6.5 6.5 0 1 1 13 0" />
      <path d="M5 12.5v3a2 2 0 0 0 2 2h1.2v-6H7a2 2 0 0 0-2 2Z" />
      <path d="M19 12.5v3a2 2 0 0 1-2 2h-1.2v-6H17a2 2 0 0 1 2 2Z" />
      <path d="M12 18v1a2 2 0 0 1-2 2H9" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function AchievementGlyph({
  type,
  className = "",
}: {
  type: (typeof achievements)[number]["icon"];
  className?: string;
}) {
  switch (type) {
    case "medal":
      return <MedalIcon className={className} />;
    case "flame":
      return <FlameIcon className={className} />;
    case "heart":
      return <HeartIcon className={className} />;
    default:
      return <RocketIcon className={className} />;
  }
}

function TrustGlyph({
  type,
  className = "",
}: {
  type: (typeof trustPoints)[number]["icon"];
  className?: string;
}) {
  switch (type) {
    case "chat":
      return <ChatIcon className={className} />;
    case "clock":
      return <ClockIcon className={className} />;
    case "refresh":
      return <RefreshIcon className={className} />;
    default:
      return <HeadsetIcon className={className} />;
  }
}

function Avatar({
  initials,
  tone,
}: {
  initials: string;
  tone: string;
}) {
  return (
    <div className="relative h-[46px] w-[46px] overflow-hidden rounded-full border border-white/18 bg-[#1a1a1a] p-[2px]">
      <div className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${tone} text-[13px] font-semibold text-white`}>
        {initials}
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#0A0A0A] py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-[#622005] via-[#0A0A0A]/35 to-[#0A0A0A]" />
      <div className="pointer-events-none absolute right-[-12%] bottom-[-10%] h-[520px] w-[520px] rounded-full bg-[#fb5209]/10 blur-[180px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 lg:px-12">
        <div className="relative">
          <div className="pointer-events-none absolute left-[28%] top-[36px] hidden h-[260px] w-[260px] rounded-full bg-[#fb5209]/8 blur-[130px] lg:block" />

          <div className="relative grid gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">
            <div>
              <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
                <div className="max-w-[480px] pt-2">
                  <Pill>Testimonials</Pill>

                  <h2 className="mt-5 text-[36px] font-semibold leading-[1.08] text-white">
                    Trusted by Clients,
                    <br />
                    <span className="text-[#fb5209]">Driven by Results.</span>
                  </h2>

                  <p className="mt-5 max-w-[500px] text-[14px] leading-[1.7] text-white/72">
                    I take pride in delivering designs that not only look great
                    but also create real impact for businesses and users.
                  </p>
                </div>

                <div className="relative mx-auto h-[300px] w-full max-w-[500px] sm:h-[340px] lg:h-[365px]">
                  <div className="absolute inset-x-0 bottom-[48px] mx-auto h-[285px] w-full max-w-[360px] sm:bottom-[52px] sm:h-[315px] sm:max-w-[390px] lg:bottom-[60px] lg:h-[350px] lg:max-w-[430px]">
                    <Image
                      src="/Home/Testimonials/Cartoon Mockup.png"
                      alt="Happy client testimonial illustration"
                      fill
                      className="object-contain object-bottom"
                      sizes="(max-width: 1024px) 390px, 430px"
                    />
                  </div>
                </div>
              </div>

              <div className="relative -mt-[72px] lg:-mt-[96px]">
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 xl:gap-4">
                  {reviews.map((review) => (
                    <Panel
                      key={review.name}
                      className="h-full w-full max-w-[300px] min-h-[205px] border-white/20 bg-black/10 p-3 backdrop-blur-[6px] lg:max-w-[312px] lg:p-3.5"
                    >
                      <QuoteIcon className="h-5.5 w-5.5 text-[#fb5209]" />

                      <p className="mt-2 text-[11.5px] leading-[1.55] text-white/84 sm:text-[12.5px]">
                        {review.quote}
                      </p>

                      <div className="mt-3.5 border-t border-white/10 pt-3">
                        <div className="flex items-center gap-2.5">
                          <Avatar initials={review.initials} tone={review.tone} />
                          <div className="min-w-0">
                            <h3 className="text-[13px] font-medium text-white sm:text-[14px]">
                              {review.name}
                            </h3>
                            <p className="mt-0.5 text-[10px] text-[#fb5209] sm:text-[11px]">
                              {review.role}, {review.company}
                            </p>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center gap-1 text-[#fb5209]">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <StarIcon key={index} className="h-3.5 w-3.5" />
                          ))}
                        </div>
                      </div>
                    </Panel>
                  ))}
                </div>
              </div>
            </div>

            <aside className="grid content-start gap-4 self-start lg:pt-10">
              <Panel className="p-4 lg:p-5">
                <div className="flex items-start gap-2.5">
                  <StarIcon className="mt-1 h-7.5 w-7.5 text-[#ffbc2f]" />
                  <div>
                    <div className="text-[36px] font-semibold leading-none text-[#fb5209]">
                      5.0
                    </div>
                    <p className="mt-0.5 text-[13px] text-white/78">Average Rating</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1 text-[#fb5209]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <StarIcon key={index} className="h-5.5 w-5.5" />
                  ))}
                </div>

                <p className="mt-4 text-[13px] text-white/82">
                  Based on 25+ clients reviews
                </p>
              </Panel>

{/* Achievements panel hidden for now */}
              {/* 
              <Panel className="p-4 lg:p-5">
                <div className="flex items-center gap-3">
                  <TrophyIcon className="h-5 w-5 text-[#fb5209]" />
                  <h3 className="text-[16px] font-medium text-white">Achievements</h3>
                </div>

                <div className="mt-5 space-y-4">
                  {achievements.map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="flex h-[46px] w-[46px] flex-shrink-0 items-center justify-center rounded-full border border-[#fb5209]/45 bg-[linear-gradient(180deg,rgba(251,82,9,0.12),rgba(251,82,9,0.03))] text-[#fb5209]">
                        <AchievementGlyph type={item.icon} className="h-5 w-5" />
                      </span>
                      <div className="pt-0.5">
                        <h4 className="text-[14px] font-medium text-white">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-[12px] leading-[1.45] text-white/66">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
              */}
            </aside>
          </div>

          <Panel className="relative mt-5 overflow-hidden p-4 lg:p-5">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {trustPoints.map((point, index) => (
                <div
                  key={point.title}
                  className={`flex gap-2.5 xl:pr-3 ${
                    index < trustPoints.length - 1
                      ? "xl:border-r xl:border-white/10"
                      : ""
                  }`}
                >
                  <span className="flex h-[50px] w-[50px] flex-shrink-0 items-center justify-center rounded-full border border-[#fb5209]/45 bg-[linear-gradient(180deg,rgba(251,82,9,0.11),rgba(251,82,9,0.03))] text-[#fb5209]">
                    <TrustGlyph type={point.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[14px] font-medium text-white">{point.title}</h3>
                    <p className="mt-1 text-[12px] leading-[1.5] text-white/68">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-stretch">
            <Panel
              unstyled
              className="w-full self-start p-5 lg:min-h-[210px] lg:w-fit lg:self-stretch lg:max-w-none lg:p-6"
            >
              <h3 className="text-[18px] font-medium text-white">
                Trusted By Amazing Brands
              </h3>

              <div className="mt-6 grid grid-cols-1 justify-items-center gap-x-8 gap-y-4 sm:grid-cols-2 sm:gap-y-5">
                {brands.map((brand, index) => (
                  <div
                    key={brand.name}
                    className={`flex min-h-[52px] w-full items-center justify-center ${
                      index === brands.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="opacity-90">
                      <Image
                        src={brand.image}
                        alt={brand.name}
                        width={brand.width}
                        height={brand.height}
                        className="h-auto w-auto object-contain object-center"
                        style={{
                          maxWidth: `${brand.maxWidth}px`,
                          maxHeight: `${brand.maxHeight}px`,
                          filter:
                            "brightness(0) saturate(100%) invert(52%) sepia(4%) saturate(188%) hue-rotate(349deg) brightness(94%) contrast(87%)",
                        }}
                        sizes={`${brand.maxWidth}px`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel
              unstyled
              className="relative w-full min-h-[190px] overflow-visible p-5 lg:min-h-[210px] lg:flex-1 lg:p-6"
            >
              <div className="relative z-10 max-w-[360px]">
                <h3 className="whitespace-nowrap text-[18px] font-medium leading-[1.2] text-white sm:text-[20px]">
                  Let&apos;s Create Something Amazing Together!
                </h3>
                <p className="mt-3 max-w-[320px] text-[14px] leading-[1.6] text-white/70">
                  Have a project in mind? Let&apos;s discuss how we can bring your
                  ideas to life.
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    className="inline-flex h-[42px] items-center rounded-full bg-[#fb5209] px-8 text-[14px] font-medium text-white"
                  >
                    Hire Me
                  </button>
                  <button
                    type="button"
                    aria-label="Open contact"
                    className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/40 bg-black/12 text-white"
                  >
                    <ArrowUpRightIcon className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>

              <div className="pointer-events-none absolute top-1/2 right-[-92px] h-[420px] w-[420px] -translate-y-1/2">
                <Image
                  src="/Home/Testimonials/Bottom Right Flash Graphic.png"
                  alt="Flash graphic accent"
                  fill
                  className="object-contain object-center"
                  sizes="420px"
                />
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </section>
  );
}
