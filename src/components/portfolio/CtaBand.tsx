export function CtaBand() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-8">
      <div className="mx-auto max-w-[900px] text-center">
        <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-tight tracking-[-0.02em] text-[#344054]">
          Have an Awsome Project Idea? Let’s Discuss
        </h2>
        <form className="mx-auto mt-10 flex max-w-[832px] flex-col gap-4 sm:flex-row sm:items-stretch">
          <label className="sr-only" htmlFor="email-cta">
            Email address
          </label>
          <div className="flex flex-1 items-center gap-3 rounded-[60px] border border-[#e4e7ec] bg-white px-4 py-3 sm:px-6">
            <span className="text-[#98a2b3]" aria-hidden>
              @
            </span>
            <input
              id="email-cta"
              type="email"
              placeholder="Enter Email Address"
              className="min-w-0 flex-1 bg-transparent text-[#344054] outline-none placeholder:text-[#98a2b3]"
            />
          </div>
          <button
            type="submit"
            className="rounded-[60px] bg-[#fd853a] px-8 py-4 text-lg font-semibold text-white"
          >
            Send
          </button>
        </form>
        <div className="mt-8 flex flex-wrap justify-center gap-8 text-sm text-[#667085]">
          <span>4.9/5 Average Ratings</span>
          <span>25+ Winning Awards</span>
          <span>Certified Product Designer</span>
        </div>
      </div>
    </section>
  );
}
