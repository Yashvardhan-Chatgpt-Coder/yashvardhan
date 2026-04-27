const roles = [
  {
    company: "Cognizant, Mumbai",
    dates: "Sep 2016- July 2020",
    title: "Experince Designer",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales",
    node: "orange" as const,
  },
  {
    company: "Sugee Pvt limited, Mumbai",
    dates: "Sep 2020- July 2023",
    title: "UI/UX Designer",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales",
    node: "dark" as const,
  },
  {
    company: "Cinetstox, Mumbai",
    dates: "Sep 2023",
    title: "Lead UX Designer",
    body: null,
    node: "orange" as const,
  },
];

function TimelineNode({ variant }: { variant: "orange" | "dark" }) {
  return (
    <div
      className={`size-12 shrink-0 rounded-full border-2 border-dashed border-[#171717] ${
        variant === "orange" ? "bg-[#fd853a]" : "bg-[#344054]"
      }`}
    />
  );
}

export function Experience() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-[71px]">
      <h2 className="mb-16 text-center text-[clamp(2rem,5vw,4rem)] font-medium leading-none tracking-[-0.96px] text-[#344054]">
        My <span className="text-[#fd853a]">Work Experince</span>
      </h2>
      <div className="mx-auto grid max-w-[1298px] grid-cols-1 gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
        <div className="flex flex-col gap-16 lg:gap-[102px]">
          {roles.map((r) => (
            <div key={r.company} className="flex flex-col gap-3.5 lg:text-right">
              <p className="text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-[-0.6px] text-[#344054]">
                {r.company}
              </p>
              <p className="text-2xl tracking-[-0.36px] text-[#98a2b3]">
                {r.dates}
              </p>
            </div>
          ))}
        </div>

        <div className="relative mx-auto hidden w-12 shrink-0 lg:block">
          <div className="absolute left-1/2 top-6 h-[calc(100%-3rem)] w-0 -translate-x-1/2 border-l-2 border-dashed border-[#171717]" />
          <div className="relative flex h-full min-h-[400px] flex-col justify-between py-2">
            {roles.map((r) => (
              <div key={`node-${r.company}`} className="flex justify-center">
                <TimelineNode variant={r.node === "orange" ? "orange" : "dark"} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-16">
          {roles.map((r) => (
            <div key={r.title} className="flex flex-col gap-3.5">
              <p className="text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-[-0.6px] text-[#344054]">
                {r.title}
              </p>
              {r.body ? (
                <p className="max-w-md text-[20px] font-medium leading-normal tracking-[-0.3px] text-[#98a2b3]">
                  {r.body}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
