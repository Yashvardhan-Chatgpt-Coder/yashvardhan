import Image from "next/image";
import { assets } from "./figma-assets";

export function WhyHire() {
  return (
    <section className="mx-auto w-full max-w-[1440px] rounded-[50px] bg-[#f2f4f7] px-6 py-24 sm:px-[71px] sm:py-[122px]">
      <div className="mx-auto flex max-w-[1299px] flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative h-[min(480px,70vh)] w-full max-w-[603px] shrink-0 overflow-hidden rounded-[40px] sm:h-[600px]">
          <Image
            src={assets.whyPhoto}
            alt="Designer portrait"
            fill
            className="object-cover object-center"
            unoptimized
          />
        </div>

        <div className="flex w-full max-w-xl flex-col gap-10">
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-semibold leading-none tracking-[-0.96px] text-[#344054]">
            Why <span className="text-[#fd853a]">Hire me</span>?
          </h2>
          <p className="text-[20px] font-normal leading-normal tracking-[-0.3px] text-[#98a2b3]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus
            nunc, posuere in justo vulputate, bibendum sodales
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-4xl font-medium tracking-[-0.54px] text-[#1d2939]">
                450+
              </p>
              <p className="text-[20px] tracking-[-0.3px] text-[#667085]">
                Project Completed
              </p>
            </div>
            <div>
              <p className="text-4xl font-medium tracking-[-0.54px] text-[#1d2939]">
                450+
              </p>
              <p className="text-[20px] tracking-[-0.3px] text-[#667085]">
                Project Completed
              </p>
            </div>
          </div>
          <button
            type="button"
            className="w-fit rounded-[32px] border border-[#151515] px-14 py-8 text-[32px] font-semibold tracking-[-0.48px] text-[#151515]"
          >
            Hire me
          </button>
        </div>
      </div>
    </section>
  );
}
