import Image from "next/image";

const filters = [
  "All Projects",
  "UI/UX Design",
  "Web Design",
  "Mobile App",
  "Branding",
] as const;

const projects = [
  {
    title: "NexaBank",
    category: "Mobile Banking App",
    description:
      "A modern mobile banking experience focused on simplicity, security and seamless transactions.",
    image: "/Home/Portfolio/Project-NexaBank.png",
  },
  {
    title: "Analytics Dashboard",
    category: "Web Application",
    description:
      "A data analytics dashboard that helps businesses track performance and make data-driven decisions.",
    image: "/Home/Portfolio/Project-Analytics.png",
  },
  {
    title: "Foodie Express",
    category: "Food Delivery App",
    description:
      "An intuitive food delivery app with real-time tracking, easy ordering and delightful UX.",
    image: "/Home/Portfolio/Project-Foodie.png",
  },
] as const;

const projectHighlights = [
  "User-centered design approach",
  "Clean, modern & intuitive interfaces",
  "Pixel-perfect & responsive designs",
  "Focused on usability & accessibility",
] as const;

const byTheNumbers = [
  { value: "25+", label: "Projects", sublabel: "Completed" },
  { value: "15+", label: "Happy", sublabel: "Clients" },
  { value: "40+", label: "Screens", sublabel: "Designed" },
  { value: "98%", label: "Client", sublabel: "Satisfaction" },
] as const;

const processSteps = [
  {
    title: "1. Discover",
    description: "Understand user needs and business goals.",
    icon: "discover",
  },
  {
    title: "2. Define",
    description: "Define problems and opportunities.",
    icon: "define",
  },
  {
    title: "3. Design",
    description: "Ideate, wireframe and create visuals.",
    icon: "design",
  },
  {
    title: "4. Prototype",
    description: "Build interactive prototypes.",
    icon: "prototype",
  },
  {
    title: "5. Test",
    description: "Validate with users and iterate.",
    icon: "test",
  },
  {
    title: "6. Deliver",
    description: "Deliver pixel-perfect, ready-to-build designs.",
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
                  Designing Impactful
                  <br />
                  Digital <span className="text-[#fb5209]">Experiences.</span>
                </h2>
                <p className="mt-5 max-w-[560px] text-[15px] leading-[1.7] text-white/70 lg:text-[16px]">
                  Here are some of the selected projects where I solved problems,
                  created value and delivered great user experiences.
                </p>
              </div>

            </div>

            <div className="mt-9 max-w-[640px] overflow-x-auto">
              <div className="inline-flex h-[46px] min-w-max items-center gap-1 rounded-full border border-white/30 bg-[#111111]/80 px-2 backdrop-blur-md">
                {filters.map((filter, index) => (
                  <button
                    key={filter}
                    type="button"
                    className={`rounded-full px-5 py-2 text-[13px] transition-colors ${
                      index === 0
                        ? "bg-[#fb5209] font-semibold text-white"
                        : "text-[#EAEAEA]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
              <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
                {projects.map((project) => (
                  <article
                    key={project.title}
                    className="flex flex-col overflow-hidden self-start rounded-[28px] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.015),rgba(251,82,9,0.06))]"
                  >
                    <div className="relative aspect-[307/204] overflow-hidden border-b border-white/12 bg-black/20">
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1280px) 21vw, (min-width: 1024px) 31vw, 100vw"
                      />
                      <div className="absolute bottom-0 left-0 h-[58px] w-[64px] bg-[linear-gradient(135deg,rgba(8,8,8,0.95)_0%,rgba(16,8,4,0.92)_55%,rgba(30,12,4,0.15)_100%)]" />
                    </div>

                    <div className="flex flex-col px-4 pb-4 pt-3.5">
                      <h3 className="text-[17px] font-medium leading-[1.2] text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] font-medium text-[#fb5209]">
                        {project.category}
                      </p>
                      <p className="mt-3 text-[11.5px] font-normal leading-[1.7] text-white/68">
                        {project.description}
                      </p>
                      <button
                        type="button"
                        className="mt-3.5 flex w-fit items-center gap-2.5 text-[12.5px] font-medium text-[#fb5209]"
                      >
                        View Case Study
                        <span className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-white/18 text-[#fb5209]">
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </div>
                  </article>
                ))}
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
    </section>
  );
}
