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

      {/* Header space filler or padding if needed, but Hero is h-screen so it's fine */}
      <div className="h-[80px] lg:h-[100px] shrink-0" />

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
              Yashvardhan’s professionalism and enthusiasm are commendable. 
              He adapts quickly to fast-paced environments.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#f4d1ca] via-[#ad684f] to-[#57291b] text-[12px] font-bold text-white border border-white/20">
                AT
              </div>
              <div>
                <h4 className="text-[14px] font-semibold text-white">Ankush Tomar</h4>
                <p className="text-[12px] text-white/60">Team Lead, Ienergizer</p>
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

