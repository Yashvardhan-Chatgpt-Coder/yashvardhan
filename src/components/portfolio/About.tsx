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
              <div className="absolute left-[-175px] bottom-0 w-[620px] h-[840px] pointer-events-none z-0 opacity-90">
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
              <div className="relative z-10 flex flex-col pl-52 lg:pl-64">
                <div className="mb-4 inline-flex items-center rounded-full border border-[#fb5209] px-4 py-1.5 text-[12px] text-[#fb5209] w-fit">
                  About Me
                </div>
                <h2 className="mb-4 text-[28px] md:text-[36px] font-semibold leading-[1.2] text-white">
                  Crafting Experiences,<br />
                  <span className="text-[#fb5209]">One Pixel at a Time.</span>
                </h2>
                <p className="mb-8 text-[14px] leading-relaxed text-white/70 max-w-md">
                  I&apos;m Yashvardhan, a Digital Marketer and Designer who loves turning complex ideas into simple, beautiful and intuitive experiences.
                </p>

                {/* Stats Grid - Aligned Right */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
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
                    <h4 className="mb-1 text-[22px] font-semibold leading-none text-[#fb5209]">3+</h4>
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
                    <h4 className="mb-1 text-[22px] font-semibold leading-none text-[#fb5209]">25+</h4>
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
                    <h4 className="mb-1 text-[22px] font-semibold leading-none text-[#fb5209]">15+</h4>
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
                  {/* Figma Icon */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#2C2D33] border border-white/5 flex items-center justify-center">
                      <svg width="20" height="30" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 28.5C24.2467 28.5 28.5 24.2467 28.5 19C28.5 13.7533 24.2467 9.5 19 9.5H9.5V28.5H19Z" fill="#F24E1E" />
                        <path d="M9.5 28.5C4.25329 28.5 0 24.2467 0 19C0 13.7533 4.25329 9.5 9.5 9.5H19V28.5H9.5Z" fill="#FF7262" />
                        <path d="M19 47.5C24.2467 47.5 28.5 43.2467 28.5 38C28.5 32.7533 24.2467 28.5 19 28.5H9.5V47.5H19Z" fill="#1ABCFE" />
                        <path d="M9.5 47.5C4.25329 47.5 0 43.2467 0 38C0 32.7533 4.25329 28.5 9.5 28.5H19V47.5H9.5Z" fill="#0ACF83" />
                        <path d="M9.5 57C14.7467 57 19 52.7467 19 47.5V38H9.5C4.25329 38 0 42.2533 0 47.5C0 52.7467 4.25329 57 9.5 57Z" fill="#A259FF" />
                      </svg>
                    </div>
                    <span className="text-[11px] text-white/70">Figma</span>
                  </div>
                  {/* Adobe XD Icon */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#470137] border border-[#ff61f6]/30 flex items-center justify-center">
                      <span className="text-[#FF61F6] font-bold text-[14px]">Xd</span>
                    </div>
                    <span className="text-[11px] text-white/70">Adobe XD</span>
                  </div>
                  {/* Photoshop Icon */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#001E36] border border-[#31A8FF]/30 flex items-center justify-center">
                      <span className="text-[#31A8FF] font-bold text-[14px]">Ps</span>
                    </div>
                    <span className="text-[11px] text-white/70">Photoshop</span>
                  </div>
                  {/* Illustrator Icon */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#330000] border border-[#FF9A00]/30 flex items-center justify-center">
                      <span className="text-[#FF9A00] font-bold text-[14px]">Ai</span>
                    </div>
                    <span className="text-[11px] text-white/70">Illustrator</span>
                  </div>
                  {/* InDesign Icon */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#4A0024] border border-[#FF3366]/30 flex items-center justify-center">
                      <span className="text-[#FF3366] font-bold text-[14px]">Id</span>
                    </div>
                    <span className="text-[11px] text-white/70">InDesign</span>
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
                  <svg className="flex-shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1.5.8 2.65 1.5 3.5.76.76 1.23 1.52 1.41 2.5" /><path d="M12 2v2" /></svg>
                  <p className="text-[11px] leading-[1.45] text-white/85">Solving real<br />user problems</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="flex-shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" /></svg>
                  <p className="text-[11px] leading-[1.45] text-white/85">Clean & functional<br />design</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="flex-shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                  <p className="text-[11px] leading-[1.45] text-white/85">Learning new tools<br />& technologies</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="flex-shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb5209" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
                  <p className="text-[11px] leading-[1.45] text-white/85">Collaboration<br />through design</p>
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
                    <h4 className="mb-1 text-[#fb5209] text-[14px] font-medium">Bachelor of Design (B.Des)</h4>
                    <p className="text-white/80 text-[12px]">IDC School of Design, IIT Bombay</p>
                    <p className="mt-1 text-white/40 text-[11px]">2019 - 2023</p>
                  </div>
                </div>
                {/* Item 2 */}
                <div className="flex gap-4">
                  <div className="relative flex w-6 justify-center">
                    <div className="absolute left-1/2 top-[10px] bottom-[-24px] w-px -translate-x-1/2 bg-[#8c3c10]" />
                    <div className="relative z-10 mt-[4px] h-[14px] w-[14px] rounded-full bg-[#fb5209]" />
                  </div>
                  <div className="mb-6 flex-1">
                    <h4 className="mb-1 text-[#fb5209] text-[14px] font-medium">Higher Secondary (12th)</h4>
                    <p className="text-white/80 text-[12px]">HSC Board, Science Stream</p>
                    <p className="mt-1 text-white/40 text-[11px]">2017 - 2019</p>
                  </div>
                </div>
                {/* Item 3 */}
                <div className="flex gap-4">
                  <div className="relative flex w-6 justify-center">
                    <div className="relative z-10 mt-[4px] h-[14px] w-[14px] rounded-full bg-[#fb5209]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 text-[#fb5209] text-[14px] font-medium">Secondary (10th)</h4>
                    <p className="text-white/80 text-[12px]">SSC Board</p>
                    <p className="mt-1 text-white/40 text-[11px]">2016 - 2017</p>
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
                      <h4 className="pr-2 text-[#fb5209] text-[14px] font-medium">UI/UX Designer</h4>
                      <span className="mt-0.5 whitespace-nowrap text-white/40 text-[10px]">Jan 2023 - Present</span>
                    </div>
                    <p className="mb-2 text-white/80 text-[12px]">Pixelcraft Solutions</p>
                    <p className="text-[#EAEAEA]/60 text-[11.5px] leading-relaxed">
                      Designing user-centric digital products for web and mobile platforms. Collaborate with cross-functional teams to deliver intuitive experiences.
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
                      <h4 className="pr-2 text-[#fb5209] text-[14px] font-medium">Junior UI/UX Designer</h4>
                      <span className="mt-0.5 whitespace-nowrap text-white/40 text-[10px]">Jun 2021 - Dec 2022</span>
                    </div>
                    <p className="mb-2 text-white/80 text-[12px]">Design Studio X</p>
                    <p className="text-[#EAEAEA]/60 text-[11.5px] leading-relaxed">
                      Worked on various UI projects, created wireframes, prototypes and high-fidelity designs.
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
                      <h4 className="pr-2 text-[#fb5209] text-[14px] font-medium">UI Design Intern</h4>
                      <span className="mt-0.5 whitespace-nowrap text-white/40 text-[10px]">Jan 2021 - May 2021</span>
                    </div>
                    <p className="mb-2 text-white/80 text-[12px]">Creative Hive</p>
                    <p className="text-[#EAEAEA]/60 text-[11.5px] leading-relaxed">
                      Assisted in UI design, user research and prototyping for web applications.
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
