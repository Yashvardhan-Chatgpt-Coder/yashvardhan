import Image from "next/image";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

// Using Next.js public folder icons/images
const assets = {
  manMockup: "/Home/Hero/Man%20Mockup.webp",
  topLeftFlash: "/Home/Hero/Bottom%20Left%20Flash.png", // renamed for alignment or keeping from user's assets
  topRightFlash: "/Home/Hero/Top%20Right%20Flash.png",
  bottomLeftFlash: "/Home/Hero/Bottom%20Left%20Flash.png",
};

export function Hero() {
  return (
    <div className={`relative h-screen w-full bg-[#0A0A0A] overflow-hidden ${poppins.className} flex flex-col`}>
      {/* Background Gradient from Right Bottom to Top Left */}
      <div className="absolute inset-0 bg-gradient-to-tl from-[#622005] via-[#0A0A0A]/40 to-[#0A0A0A] pointer-events-none" />

      {/* Extra Atmospheric Glow in Bottom Right for depth */}
      <div className="absolute right-[-10%] bottom-[-10%] h-[1000px] w-[1000px] rounded-full bg-[#622005] opacity-50 blur-[200px] pointer-events-none" />

      {/* Top Right Flash - Pinned to Viewport Edge, below header */}
      <div className="absolute right-0 top-[80px] z-20 w-[100px] lg:w-[150px] pointer-events-none">
        <Image src={assets.topRightFlash} alt="Flash" width={180} height={300} quality={100} className="object-contain" />
      </div>

      {/* Bottom Left Flash - Shifted more downwards */}
      <div className="absolute left-[100px] bottom-[-160px] z-0 w-[150px] lg:w-[280px] pointer-events-none">
        <Image src={assets.bottomLeftFlash} alt="Flash" width={300} height={450} quality={100} className="object-contain" />
      </div>

      {/* Nav Section */}
      <div className="relative z-30 mx-auto w-full max-w-[1200px] px-6 pt-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-[22px] font-semibold text-white">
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
              {["Home", "Skills", "Experience", "Connect"].map((item, idx) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`rounded-full px-5 py-2 text-[13px] transition-colors ${idx === 0 ? "text-[#FF6A00] font-medium" : "text-[#EAEAEA] hover:text-white"
                    }`}
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* Download Resume Button */}
            <button className="flex h-[46px] items-center gap-2 rounded-full border border-[#fb5209] px-5 text-[13px] text-white transition-colors hover:bg-white/5">
              <div className="relative w-7 h-7 flex-shrink-0">
                <Image src="/Home/Hero/Download%20Resume%20Icon.png" alt="Download" fill className="object-contain" />
              </div>
              <span className="leading-tight text-[11px] text-left">Download<br /><span className="opacity-70">Resume</span></span>
            </button>
          </div>
        </div>

        {/* Mobile Header Pill & Button Stack - HIDDEN AS REQUESTED */}
        <div className="hidden">
          <nav className="flex h-[44px] items-center justify-between rounded-full border border-white/10 bg-[#111111]/80 px-4 backdrop-blur-md overflow-x-auto no-scrollbar">
            {["Home", "Skills", "Experience", "Connect"].map((item, idx) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-[12px] whitespace-nowrap px-2 transition-colors ${idx === 0 ? "text-[#FF6A00] font-medium" : "text-[#EAEAEA]"
                  }`}
              >
                {item}
              </a>
            ))}
          </nav>
          <button className="flex h-[44px] w-fit items-center gap-3 rounded-full border border-[#fb5209] px-6 text-white bg-black/40">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
              <path d="M14 3v5h5" /><path d="M12 17v-4" /><path d="M9 14l3 3 3-3" />
            </svg>
            <span className="text-[13px] font-medium">Download Resume</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto relative flex-1 flex w-full max-w-[1200px] px-6 lg:px-12 items-center lg:items-center flex-col lg:flex-row min-h-0 overflow-y-auto lg:overflow-visible">

        {/* Left Content */}
        <div className="relative z-10 flex w-full flex-col justify-center lg:w-[35%] pt-10 lg:pt-0">
          <h2 className="mb-2 text-[20px] font-medium text-[#EAEAEA] md:text-[28px]">
            Hey, I am <span className="text-[#FF6A00]">Yashvardhan</span>
          </h2>
          <h1 className="mb-4 text-[42px] md:text-[62px] font-semibold leading-[1.1] text-white lg:whitespace-nowrap">
            Digital Marketer
          </h1>
          <p className="mb-8 max-w-lg text-[15px] leading-relaxed text-white/90">
            Digital Marketer creating intuitive and user-friendly digital experiences.
          </p>

          <div className="flex items-center gap-4">
            <button className="flex h-[48px] lg:h-[52px] items-center justify-center rounded-full bg-[#fb5209] px-8 text-[16px] lg:text-[17.5px] font-normal text-white shadow-[0_0_20px_rgba(251,82,9,0.3)] transition-transform hover:scale-105">
              Hire Me
            </button>
            <button className="flex h-[48px] w-[48px] lg:h-[52px] lg:w-[52px] items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white/5">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </button>
          </div>

          {/* Testimonial Card - Optimized Glass Effect */}
          <div className="relative z-10 mt-10 lg:mt-12 w-full max-w-[360px] rounded-[32px] border border-white/20 bg-white/[0.08] p-6 backdrop-blur-[6px]">
            <div className="mb-4 text-white">
              <svg width="28" height="20" viewBox="0 0 28 20" fill="currentColor">
                <path d="M11.5 20H0L5.5 0H15.5L11.5 20ZM24 20H12.5L18 0H28L24 20Z" />
              </svg>
            </div>
            <p className="mb-6 text-[14px] leading-relaxed text-white/90">
              Great understanding of UX and attention to detail. The final designs
              were both visually appealing and user-friendly.
            </p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-full border border-white/20">
                <Image src="https://i.pravatar.cc/150?u=carolina" width={40} height={40} alt="Carolina Abott" unoptimized />
              </div>
              <div>
                <h4 className="text-[14px] font-semibold text-white">Carolina Abott</h4>
                <p className="text-[12px] text-white/60">Business Owner</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content / Graphics (Pinned at bottom for mobile) */}
        <div className="relative w-full lg:w-[65%] h-[50vh] lg:h-full flex items-end justify-center lg:justify-end pb-0 mt-auto lg:mt-0">
          <div className="relative z-10 w-full max-w-full lg:max-w-[1200px] h-full lg:h-[115vh] lg:-mb-16 lg:translate-x-24">
            {/* Character Image */}
            <Image
              src={assets.manMockup}
              alt="Yashvardhan 3D Avatar"
              fill
              quality={100}
              className="object-contain object-bottom"
              priority
            />
          </div>
        </div>

      </div>
    </div>
  );
}

