const social = ["Facebook", "YouTube", "WhatsApp", "Instagram", "Twitter"] as const;
const nav = ["Home", "About Us", "Service", "Resume", "Project"] as const;

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[1440px] rounded-t-[50px] bg-[#171717] px-6 py-20 text-white sm:px-[71px]">
      <div className="mb-12 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <h2 className="max-w-xl text-[clamp(2rem,4vw,3.5rem)] font-medium leading-tight">
          Lets Connect there
        </h2>
        <button
          type="button"
          className="rounded-[60px] border border-white/30 bg-white/10 px-10 py-4 text-lg font-semibold"
        >
          Hire me
        </button>
      </div>
      <div className="h-px w-full bg-white/15" />
      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="mb-4 text-sm font-semibold text-[#fd853a]">JCREA</p>
          <p className="max-w-xs text-sm leading-relaxed text-[#e4e7ec]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue
            interdum ligula a dignissim.
          </p>
          <ul className="mt-6 flex flex-wrap gap-4 text-xs text-[#98a2b3]">
            {social.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-sm font-semibold">Navigation</p>
          <ul className="space-y-2 text-sm text-[#e4e7ec]">
            {nav.map((n) => (
              <li key={n}>
                <a href="#" className="hover:text-white">
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-sm font-semibold">Contact</p>
          <ul className="space-y-2 text-sm text-[#e4e7ec]">
            <li>+91 7738443636</li>
            <li>Jaycrea36@gmail.com</li>
            <li>Portfolio-jcrea.com</li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-sm font-semibold">Get the latest information</p>
          <div className="flex overflow-hidden rounded-xl border border-white/15">
            <input
              type="email"
              placeholder="Email Address"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-[#98a2b3]"
            />
            <button
              type="button"
              className="bg-[#fd853a] px-4 py-3 text-sm font-semibold"
            >
              Send
            </button>
          </div>
        </div>
      </div>
      <div className="mt-12 h-px w-full bg-white/15" />
      <div className="mt-8 flex flex-col gap-4 text-sm text-[#98a2b3] sm:flex-row sm:justify-between">
        <p>Copyright© 2023 Jayesh. All Rights Reserved.</p>
        <p>User Terms &amp; Conditions | Privacy Policy</p>
      </div>
    </footer>
  );
}
