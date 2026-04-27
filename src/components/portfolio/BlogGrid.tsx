const posts = [
  { title: "Design systems that scale", tag: "Process" },
  { title: "Shipping faster with better handoff", tag: "Collaboration" },
  { title: "Micro-interactions users feel", tag: "UI" },
] as const;

export function BlogGrid() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-[71px]">
      <div className="mb-12 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#344054]">
          From my
          <br />
          blog post
        </h2>
        <button
          type="button"
          className="rounded-[60px] bg-[#fd853a] px-10 py-5 text-[20px] font-semibold text-white"
        >
          See All
        </button>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {posts.map((p) => (
          <article
            key={p.title}
            className="flex flex-col overflow-hidden rounded-[28px] border border-[#e4e7ec] bg-white shadow-sm"
          >
            <div className="aspect-[4/3] w-full bg-gradient-to-br from-[#fd853a]/30 to-[#171717]/40" />
            <div className="flex flex-1 flex-col gap-3 p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#fd853a]">
                {p.tag}
              </span>
              <h3 className="text-xl font-semibold text-[#344054]">{p.title}</h3>
              <p className="text-sm leading-relaxed text-[#667085]">
                Short excerpt goes here — replace with real copy from your blog.
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
