import Image from "next/image";
import { assets } from "./figma-assets";

const cards = [
  { title: "UI/ UX Design", image: assets.serviceCard1 },
  { title: "Web Design", image: assets.serviceCard2 },
  { title: "Landing Page", image: assets.serviceCard1 },
] as const;

export function Services() {
  return (
    <section className="relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-[50px] bg-[#171717] px-6 py-24 sm:px-[71px] sm:py-[116px]">
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[50px]">
        <div className="absolute inset-0 rounded-[50px] bg-[#171717]" />
        <Image
          src={assets.servicesBg}
          alt=""
          fill
          className="rounded-[50px] object-cover opacity-20"
          unoptimized
        />
      </div>
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[50px]">
        <div className="absolute -right-32 top-32 size-[520px] opacity-90 blur-sm">
          <Image
            src={assets.servicesBlob}
            alt=""
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="absolute -left-48 top-0 h-[420px] w-[480px] rotate-12 opacity-70 blur-md">
          <Image
            src={assets.servicesBlob}
            alt=""
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </div>

      <div className="relative z-[1] flex flex-col gap-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-none tracking-[-0.72px] text-[#fcfcfd]">
            My <span className="text-[#fd853a]">Services</span>
          </h2>
          <p className="max-w-xl text-[20px] font-medium leading-normal tracking-[-0.3px] text-white">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus
            nunc, posuere in justo vulputate, bibendum sodales
          </p>
        </div>

        <div className="flex flex-col items-center gap-10">
          <div className="grid w-full max-w-[1299px] grid-cols-1 gap-6 md:grid-cols-3">
            {cards.map((card) => (
              <div
                key={card.title}
                className="relative flex min-h-[508px] flex-col overflow-hidden rounded-[35px]"
              >
                <div className="absolute inset-0">
                  <Image
                    src={assets.serviceCardBg}
                    alt=""
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="relative z-[1] flex flex-col gap-6 px-9 pt-11">
                  <p className="text-[32px] font-medium tracking-[-0.48px] text-white">
                    {card.title}
                  </p>
                  <div className="relative h-px w-full">
                    <Image
                      src={assets.serviceLine}
                      alt=""
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </div>
                <div className="relative z-[1] mt-auto flex flex-1 flex-col items-center justify-end px-4 pb-10 pt-8">
                  <div className="relative mb-[-40px] h-[307px] w-full max-w-[416px] overflow-hidden rounded-[35px]">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </div>
                <div className="absolute bottom-6 right-6 z-20 flex size-[114px] rotate-[-90deg] items-center justify-center rounded-full bg-[#1d2939] p-[21px]">
                  <div className="relative size-12 rotate-90">
                    <Image
                      src={assets.serviceArrow1}
                      alt=""
                      fill
                      className="object-contain p-0.5"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="h-[15px] w-[60px] rounded-full bg-[#fd853a]" />
            <span className="size-[15px] rounded-full bg-[#e4e7ec]" />
            <span className="size-[15px] rounded-full bg-[#e4e7ec]" />
            <span className="size-[15px] rounded-full bg-[#e4e7ec]" />
          </div>
        </div>
      </div>
    </section>
  );
}
