import Image from "next/image";

const assets = {
  aboutMockup: "/Home/About/ChatGPT%20Image%20Apr%2026,%202026,%2006_06_33%20PM-Photoroom.webp",
};

export function About() {
  return (
    <div id="about" className="relative w-full bg-[#0A0A0A] py-16 lg:py-24 overflow-hidden flex flex-col pt-32">
      {/* Background Gradient from Right Bottom to Top Left */}
      <div className="absolute inset-0 bg-gradient-to-tl from-[#622005] via-[#0A0A0A]/40 to-[#0A0A0A] pointer-events-none" />

      {/* Extra Atmospheric Glow in Bottom Right for depth */}
      <div className="absolute right-[-10%] bottom-[-10%] h-[1000px] w-[1000px] rounded-full bg-[#622005] opacity-50 blur-[200px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* ================= LEFT COLUMN ================= */}
          <div className="flex w-full lg:w-[63%] flex-col gap-6">

            {/* Top Block: Avatar & Intro */}
            <div className="relative flex flex-col pt-10 min-h-[500px]">

              {/* Avatar Box - Slightly Larger */}
              {/* Avatar Box - Hidden on very small screens to avoid overlap, shifted for desktop */}
              <div className="absolute left-[-175px] bottom-0 hidden w-[620px] h-[840px] pointer-events-none z-0 opacity-90 lg:block">
                <div className="absolute inset-0">
                  <Image
                    src={assets.aboutMockup}
                    alt="Yashvardhan Mockup"
                    fill
                    className="object-contain object-bottom"
                    priority
                  />
                </div>
              </div>

              {/* Intro Content - Shifted more right */}
              <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left lg:pl-64">
                <div className="mb-4 inline-flex items-center rounded-full border border-[#fb5209] px-4 py-1.5 text-[12px] text-[#fb5209] w-fit">
                  About Me
                </div>
                <h2 className="mb-4 text-[28px] md:text-[36px] font-semibold leading-[1.2] text-white">
                  Driving Real Growth,<br />
                  <span className="text-[#fb5209]">One Strategy at a Time.</span>
                </h2>
                <p className="mb-8 text-[14px] leading-relaxed text-white/70 max-w-md">
                  I&apos;m Yashvardhan, a Digital Marketer and Web Developer who helps brands grow through data-driven strategies, compelling content, and high-converting digital experiences.
                </p>

                {/* Stats Grid - Aligned Right */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-4 w-full -mt-6">
                  <div className="hidden md:block"></div> {/* Spacer to push cards right */}
                  {/* Card 1 */}
                  <div className="flex flex-col items-center justify-center rounded-[16px] border border-white/12 bg-transparent p-4 text-center">
                    <Image
                      src="/Home/About/Star.png"
                      alt="Experience star"
                      width={58}
                      height={58}
                      className="mb-2 h-[58px] w-[58px] object-contain drop-shadow-md"
                    />
                    <h4 className="mb-1 text-[22px] font-semibold leading-none text-[#fb5209]">1+</h4>
                    <p className="text-[11px] leading-tight text-white/60">Years of<br />Experience</p>
                  </div>
                  {/* Card 2 */}
                  <div className="flex flex-col items-center justify-center rounded-[16px] border border-white/12 bg-transparent p-4 text-center">
                    <Image
                      src="/Home/About/Briefcase.png"
                      alt="Projects briefcase"
                      width={58}
                      height={58}
                      className="mb-2 h-[58px] w-[58px] object-contain drop-shadow-md"
                    />
                    <h4 className="mb-1 text-[22px] font-semibold leading-none text-[#fb5209]">15+</h4>
                    <p className="text-[11px] leading-tight text-white/60">Projects<br />Completed</p>
                  </div>
                  {/* Card 3 */}
                  <div className="flex flex-col items-center justify-center rounded-[16px] border border-white/12 bg-transparent p-4 text-center">
                    <Image
                      src="/Home/About/Rocket.png"
                      alt="Clients rocket"
                      width={58}
                      height={58}
                      className="mb-2 h-[58px] w-[58px] object-contain drop-shadow-md"
                    />
                    <h4 className="mb-1 text-[22px] font-semibold leading-none text-[#fb5209]">5+</h4>
                    <p className="text-[11px] leading-tight text-white/60">Happy<br />Clients</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Block: Skills and Languages - Adjusted to touch exactly */}
            <div className="flex flex-col gap-6 -mt-11 relative z-20 md:flex-row md:items-stretch">

              {/* Skills & Tools */}
              <div className="flex-1 rounded-[24px] border border-white/12 bg-transparent p-5">
                <div className="mb-5 flex items-center gap-3">
                  <div className="grid grid-cols-2 gap-[2px]">
                    <div className="w-[6px] h-[6px] bg-[#fb5209] rounded-sm"></div>
                    <div className="w-[6px] h-[6px] bg-[#fb5209] rounded-sm"></div>
                    <div className="w-[6px] h-[6px] bg-[#fb5209] rounded-sm"></div>
                    <div className="w-[6px] h-[6px] bg-[#fb5209] rounded-sm"></div>
                  </div>
                  <h3 className="text-[16px] font-medium text-white">Skills & Tools</h3>
                </div>

                <div className="flex flex-wrap gap-4">
                  {/* Photoshop */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
                      <Image src="/Home/Skills%20and%20Tools/Photoshop.png" alt="Photoshop" width={24} height={24} className="object-contain" />
                    </div>
                    <span className="text-[11px] text-white/70">Photoshop</span>
                  </div>
                  {/* Meta */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
                      <Image src="/Home/Skills%20and%20Tools/Meta.png" alt="Meta" width={24} height={24} className="object-contain" />
                    </div>
                    <span className="text-[11px] text-white/70">Meta</span>
                  </div>
                  {/* Analytics */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
                      <Image src="/Home/Skills%20and%20Tools/Google%20Analytics.png" alt="Analytics" width={24} height={24} className="object-contain" />
                    </div>
                    <span className="text-[11px] text-white/70">Analytics</span>
                  </div>
                  {/* Premiere Pro */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
                      <Image src="/Home/Skills%20and%20Tools/Adobe%20Premiere%20Pro.png" alt="Premiere Pro" width={24} height={24} className="object-contain" />
                    </div>
                    <span className="text-[11px] text-white/70">Premiere</span>
                  </div>
                  {/* ChatGPT */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
                      <Image src="/Home/Skills%20and%20Tools/Chat%20GPT.png" alt="ChatGPT" width={24} height={24} className="object-contain" />
                    </div>
                    <span className="text-[11px] text-white/70">ChatGPT</span>
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div className="w-full rounded-[24px] border border-white/12 bg-transparent p-5 md:w-[260px] flex flex-col justify-between">
                <div className="mb-5 flex items-center gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                  <h3 className="text-[16px] font-medium text-white">Languages</h3>
                </div>

                <div className="flex flex-col gap-3.5">
                  {[
                    { name: "English", flag: "us", score: 4 },
                    { name: "Hindi", flag: "in", score: 6 },
                  ].map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`relative block h-[14px] w-[22px] overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.08)] ${
                            lang.flag === "us" ? "bg-[#b22234]" : "bg-[#ff9933]"
                          }`}
                        >
                          {lang.flag === "us" ? (
                            <>
                              <span className="absolute inset-x-0 top-[2px] h-[2px] bg-white" />
                              <span className="absolute inset-x-0 top-[6px] h-[2px] bg-white" />
                              <span className="absolute inset-x-0 top-[10px] h-[2px] bg-white" />
                              <span className="absolute left-0 top-0 h-[8px] w-[9px] bg-[#3c3b6e]" />
                            </>
                          ) : (
                            <>
                              <span className="absolute inset-x-0 top-[4px] h-[5px] bg-white" />
                              <span className="absolute inset-x-0 bottom-0 h-[4px] bg-[#138808]" />
                              <span className="absolute left-1/2 top-1/2 h-[4px] w-[4px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#000080]" />
                            </>
                          )}
                        </span>
                        <span className="text-[13px] text-white/80">{lang.name}</span>
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full ${i <= lang.score ? 'bg-[#fb5209]' : 'bg-white/10'}`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom Block: What Drives Me */}
            <div className="w-full rounded-[24px] border border-white/12 bg-transparent px-5 py-4">
              <div className="mb-4 flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <h3 className="text-[16px] font-medium text-white">What Drives Me</h3>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                <div className="flex items-center gap-2.5">
                  <svg className="flex-shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
                  <p className="text-[11px] leading-[1.45] text-white/85">Scaling brands &<br />driving growth</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="flex-shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                  <p className="text-[11px] leading-[1.45] text-white/85">Engaging content &<br />digital storytelling</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="flex-shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                  <p className="text-[11px] leading-[1.45] text-white/85">Learning new tools<br />& technologies</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="flex-shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
                  <p className="text-[11px] leading-[1.45] text-white/85">Data-driven ROI<br />optimization</p>
                </div>
              </div>
            </div>

          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className="flex w-full lg:w-[37%] flex-col gap-6">

            {/* Education */}
            <div className="w-full rounded-[24px] border border-white/12 bg-transparent p-6">
              <div className="flex items-center gap-3 mb-6">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                <h3 className="text-[18px] font-medium text-white">Education</h3>
              </div>

              <div className="mt-2">
                {/* Item 1 */}
                <div className="flex gap-4">
                  <div className="relative flex w-6 justify-center">
                    <div className="absolute left-1/2 top-[10px] bottom-[-24px] w-px -translate-x-1/2 bg-[#8c3c10]" />
                    <div className="relative z-10 mt-[4px] h-[14px] w-[14px] rounded-full bg-[#fb5209]" />
                  </div>
                  <div className="mb-6 flex-1">
                    <h4 className="mb-1 text-[#fb5209] text-[14px] font-medium">Bachelor of Commerce (B.Com)</h4>
                    <p className="text-white/80 text-[12px]">D. A. V. P. G. College, Dehradun</p>
                    <p className="mt-1 text-white/40 text-[11px]">2023 - 2026 (Pursuing)</p>
                  </div>
                </div>
                {/* Item 2 */}
                <div className="flex gap-4">
                  <div className="relative flex w-6 justify-center">

                    <div className="relative z-10 mt-[4px] h-[14px] w-[14px] rounded-full bg-[#fb5209]" />
                  </div>
                  <div className="mb-6 flex-1">
                    <h4 className="mb-1 text-[#fb5209] text-[14px] font-medium">High School (12th)</h4>
                    <p className="text-white/80 text-[12px]">Fylfot Public School, Dehradun</p>
                    <p className="text-white/60 text-[10.5px] mt-0.5">Commerce (Accountancy, Business Studies, Economics)</p>
                    <p className="mt-1 text-white/40 text-[11px]">Completed in 2023</p>
                  </div>
                </div>











              </div>
            </div>

            {/* Work Experience */}
            <div className="w-full rounded-[24px] border border-white/12 bg-transparent p-6 flex-1">
              <div className="flex items-center gap-3 mb-6">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
                <h3 className="text-[18px] font-medium text-white">Work Experience</h3>
              </div>

              <div className="mt-2">
                {/* Item 1 */}
                <div className="flex gap-4">
                  <div className="relative flex w-6 justify-center">
                    <div className="absolute left-1/2 top-[10px] bottom-[-24px] w-px -translate-x-1/2 bg-[#8c3c10]" />
                    <div className="relative z-10 mt-[4px] h-[14px] w-[14px] rounded-full bg-[#fb5209]" />
                  </div>
                  <div className="mb-6 flex-1">
                    <div className="mb-1 flex items-start justify-between">
                      <h4 className="pr-2 text-[#fb5209] text-[14px] font-medium">Digital Marketing Executive</h4>
                      <span className="mt-0.5 whitespace-nowrap text-white/40 text-[10px]">July 2025 - March 2026</span>
                    </div>
                    <p className="mb-2 text-white/80 text-[12px]">Paradise Yatra, Dehradun</p>
                    <p className="text-[#EAEAEA]/60 text-[11.5px] leading-relaxed">
                      Managing and executing digital marketing strategies to enhance brand presence and engagement.
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-4">
                  <div className="relative flex w-6 justify-center">
                    <div className="absolute left-1/2 top-[10px] bottom-[-24px] w-px -translate-x-1/2 bg-[#8c3c10]" />
                    <div className="relative z-10 mt-[4px] h-[14px] w-[14px] rounded-full bg-[#fb5209]" />
                  </div>
                  <div className="mb-6 flex-1">
                    <div className="mb-1 flex items-start justify-between">
                      <h4 className="pr-2 text-[#fb5209] text-[14px] font-medium">Customer Care Executive</h4>
                      <span className="mt-0.5 whitespace-nowrap text-white/40 text-[10px]">June 2024 - Nov 2024</span>
                    </div>
                    <p className="mb-2 text-white/80 text-[12px]">Ienergizer, Dehradun</p>
                    <p className="text-[#EAEAEA]/60 text-[11.5px] leading-relaxed">
                      Responding to calls immediately and providing on call solutions to the customers.
                    </p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex gap-4">
                  <div className="relative flex w-6 justify-center">
                    <div className="relative z-10 mt-[4px] h-[14px] w-[14px] rounded-full bg-[#fb5209]" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-1 flex items-start justify-between">
                      <h4 className="pr-2 text-[#fb5209] text-[14px] font-medium">Accounts Intern</h4>
                      <span className="mt-0.5 whitespace-nowrap text-white/40 text-[10px]">Nov 2023 - April 2024</span>
                    </div>
                    <p className="mb-2 text-white/80 text-[12px]">C. A. Siddhartha Bhardwaj & Associates</p>
                    <p className="text-[#EAEAEA]/60 text-[11.5px] leading-relaxed">
                      Filing GST returns and other tax returns.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
