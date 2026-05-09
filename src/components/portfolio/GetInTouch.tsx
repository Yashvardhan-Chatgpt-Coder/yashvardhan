import Image from "next/image";
import type { ReactNode } from "react";

const contactItems = [
  {
    title: "Email",
    value: "yashvardhan.chauhan@outlook.com",
    icon: "mail",
  },
  {
    title: "Phone",
    value: "+91 98972 24096",
    icon: "phone",
  },
  {
    title: "Location",
    value: "Dehradun, Uttarakhand",
    icon: "location",
  },
  {
    title: "Availability",
    value: "Mon - Sat: 10AM - 7PM IST",
    icon: "clock",
  },
] as const;

const promiseItems = [
  {
    title: "Fast Response",
    copy: "I'll get back to you within 24 hours.",
    icon: "bolt",
  },
  {
    title: "Project Focused",
    copy: "I focus on delivering real value.",
    icon: "target",
  },
  {
    title: "Clear Communication",
    copy: "You'll always be updated at every step.",
    icon: "chat",
  },
  {
    title: "100% Commitment",
    copy: "Your success is my priority.",
    icon: "shield",
  },
] as const;

const socialLinks = [
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/yashvardhan9897" },
  { label: "GitHub", icon: "github", href: "https://github.com/Yashvardhan-Chatgpt-Coder" },
  { label: "WhatsApp", icon: "whatsapp", href: "https://api.whatsapp.com/send/?phone=9897224096&text&type=phone_number&app_absent=0" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/_____yashvardhan_____/" },
] as const;

type IconProps = {
  className?: string;
};

type CardProps = {
  children: ReactNode;
  className?: string;
};

function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-[30px] border border-white/14 bg-[linear-gradient(180deg,rgba(13,13,13,0.94),rgba(44,14,3,0.78))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex h-[32px] items-center rounded-full border border-[#fb5209]/80 bg-black/35 px-4 text-[12px] font-medium text-[#fb5209]">
      {children}
    </div>
  );
}

function InputShell({
  placeholder,
  textarea = false,
}: {
  placeholder: string;
  textarea?: boolean;
}) {
  // Base styles for input/textarea (the peer element)
  const common =
    "peer block w-full appearance-none border-0 bg-transparent text-[14px] text-white/90 outline-none placeholder:text-transparent";

  // Label classes: default = floating on border, peer-placeholder-shown = inside field, peer-focus = back on border
  const labelBase =
    "pointer-events-none absolute left-3.5 z-10 px-1 leading-none transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]";
  const labelFloated =
    "top-0 -translate-y-1/2 text-[11px] font-medium text-[#fb5209] bg-[#1d0a01]";
  const labelDown = textarea
    ? "peer-placeholder-shown:top-5 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-[14px] peer-placeholder-shown:font-normal peer-placeholder-shown:text-white/50 peer-placeholder-shown:bg-transparent"
    : "peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-[14px] peer-placeholder-shown:font-normal peer-placeholder-shown:text-white/50 peer-placeholder-shown:bg-transparent";
  const labelFocus =
    "peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-[#fb5209] peer-focus:bg-[#1d0a01]";

  return (
    <label className="relative block group">
      <div className="relative rounded-[4px] border border-white/15 bg-[#1d0a01] transition-all duration-200 group-hover:border-white/25 focus-within:border-[#fb5209] focus-within:ring-1 focus-within:ring-[#fb5209]/15">
        {textarea ? (
          <textarea
            rows={4}
            placeholder=" "
            className={`${common} min-h-[100px] resize-none px-4 pb-3 pt-5`}
          />
        ) : (
          <input
            type="text"
            placeholder=" "
            className={`${common} h-[44px] px-4 pt-[14px] pb-[2px]`}
          />
        )}

        {/* Floating label */}
        <span className={`${labelBase} ${labelFloated} ${labelDown} ${labelFocus}`}>
          {placeholder}
        </span>
      </div>
    </label>
  );
}

function ContactItem({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-[38px] w-[38px] flex-shrink-0 items-center justify-center rounded-full border border-[#fb5209]/70 text-[#fb5209]">
        {icon}
      </span>

      <div className="pt-0.5">
        <h4 className="text-[14px] font-medium leading-none text-white">{title}</h4>
        <p className="mt-1.5 text-[12px] leading-[1.55] text-white/72">{value}</p>
      </div>
    </div>
  );
}

function PromiseItem({
  title,
  copy,
  icon,
}: {
  title: string;
  copy: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-1 text-[#fb5209]">{icon}</span>
      <div>
        <h4 className="text-[14px] font-medium leading-none text-white">{title}</h4>
        <p className="mt-1.5 max-w-[145px] text-[12px] leading-[1.6] text-white/68">
          {copy}
        </p>
      </div>
    </div>
  );
}

function MiniSparkIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 2.8 14.55 9.45 21.2 12l-6.65 2.55L12 21.2l-2.55-6.65L2.8 12l6.65-2.55L12 2.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function HeartOutlineIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 20.2 5.6 13.95a4.84 4.84 0 0 1 0-6.9 4.88 4.88 0 0 1 6.85 0L12 7.5l-.45-.45a4.88 4.88 0 0 1 6.85 0 4.84 4.84 0 0 1 0 6.9L12 20.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PaperPlaneIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M21.4 3.2 10.2 20.35l.2-7.1-6.1-2.25L21.4 3.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.55 13.05 21.4 3.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChatBubbleIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M7.5 18.2 4.1 20l.85-3.75A7.82 7.82 0 0 1 3.4 11c0-4.3 3.86-7.8 8.6-7.8s8.6 3.5 8.6 7.8-3.86 7.8-8.6 7.8H7.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8.8" cy="11" r="1.05" fill="currentColor" />
      <circle cx="12" cy="11" r="1.05" fill="currentColor" />
      <circle cx="15.2" cy="11" r="1.05" fill="currentColor" />
    </svg>
  );
}

function MailIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect
        x="3.5"
        y="6"
        width="17"
        height="12"
        rx="2.4"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="m5.6 8 6.4 5.1L18.4 8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M18.55 16.1v2.65a1.7 1.7 0 0 1-1.87 1.7A15.95 15.95 0 0 1 3.55 7.32a1.7 1.7 0 0 1 1.7-1.87h2.65a1.7 1.7 0 0 1 1.7 1.46l.33 2.62a1.7 1.7 0 0 1-.48 1.45l-1.1 1.1a13.6 13.6 0 0 0 3.58 3.58l1.1-1.1a1.7 1.7 0 0 1 1.45-.48l2.62.33a1.7 1.7 0 0 1 1.46 1.7Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LocationIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 20.2s6-5.55 6-10.15A6 6 0 1 0 6 10.05c0 4.6 6 10.15 6 10.15Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.15" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function ClockIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="8.1" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M12 7.6v4.7l3 1.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 4.8v9.6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="m8.5 11.6 3.5 3.55 3.5-3.55"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 18.3h12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UserIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="8.1" r="3.3" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M5.4 19.1c.95-3.1 3.45-4.8 6.6-4.8s5.65 1.7 6.6 4.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ClipboardIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect
        x="6"
        y="4.5"
        width="12"
        height="15"
        rx="2.2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M9.2 4.5h5.6v2.2H9.2z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M9.1 10.1h5.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M9.1 14.1h5.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function PencilIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="m14.3 5.2 4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M4.8 19.2 7 13.55 14.9 5.7a2.2 2.2 0 0 1 3.1 0l.25.25a2.2 2.2 0 0 1 0 3.1L10.4 16.9 4.8 19.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowCircleIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.55" />
      <path
        d="M8.45 15.55 15.55 8.45"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M10.15 8.45h5.4v5.4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BoltIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M13.5 2.8 5.8 13h5.05L9.8 21.2 17.95 10.6h-5.2l.75-7.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TargetIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4.3" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="1.75" fill="currentColor" />
      <path
        d="M14.6 9.4 20 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M15.1 4H20v4.9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 3.6 18.6 6v5.55c0 4.2-2.55 7.15-6.6 8.85-4.05-1.7-6.6-4.65-6.6-8.85V6L12 3.6Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="m9.2 11.95 1.85 1.85 3.75-4.05"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SocialBadgeIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="8" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M3.9 18.6c.55-2.45 2.4-3.95 4.85-3.95s4.3 1.5 4.85 3.95"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M17.2 6.2v6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M14.1 9.3h6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function LinkedInIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M6.05 8.8H2.8V21h3.25V8.8Zm.2-4.05A1.88 1.88 0 0 0 4.35 2.9a1.9 1.9 0 1 0 1.9 1.85Zm5.1 4.05H8.3V21h3.05v-6.4c0-1.7.3-3.35 2.4-3.35 2.05 0 2.1 1.9 2.1 3.45V21H19V14.1c0-3.4-.75-6-4.7-6-1.9 0-3.15 1.05-3.65 2.05h-.05V8.8Z" />
    </svg>
  );
}

function DribbbleIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M7.4 6.4c2.8 1.6 5.05 4.4 6.2 7.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M5.2 13.4c3.3-.95 7-.95 10.8 0"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M16.9 7.1c-1.2 1.3-3.05 2.25-5.35 2.75"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M9.95 15.2c2.2-.55 4.45-.25 6.75.85"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BehanceIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M3 7.2h6.6c2.2 0 3.95 1.05 3.95 3.2 0 1.3-.7 2.35-1.8 2.8 1.55.35 2.45 1.8 2.45 3.35 0 2.7-2.2 3.9-4.65 3.9H3V7.2Zm3.05 5.2h3.2c1.1 0 1.9-.5 1.9-1.7 0-1.35-1.05-1.65-2.15-1.65H6.05v3.35Zm0 5.45h3.4c1.25 0 2.35-.4 2.35-1.9 0-1.5-.95-2.1-2.3-2.1H6.05v4Zm9.95-8.8H22v1.45h-6v-1.45Zm6.2 7.3h-5.8c.1 1.45 1.1 2.15 2.5 2.15.9 0 1.8-.35 2.2-1.1h2.7c-.85 2.6-3.25 3.7-4.95 3.7-3.4 0-5.85-2.05-5.85-5.6 0-3.3 2.6-5.65 5.85-5.65 3.9 0 5.8 3.3 5.35 6.5Zm-2.8-1.85c-.25-1.15-.85-2-2.2-2-1.45 0-2.2.8-2.45 2h4.65Z" />
    </svg>
  );
}

function GitHubIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 3.25a8.75 8.75 0 0 0-2.77 17.05c.44.08.6-.2.6-.43v-1.7c-2.46.54-2.97-1.18-2.97-1.18-.4-1-.98-1.28-.98-1.28-.8-.55.06-.54.06-.54.88.06 1.34.9 1.34.9.78 1.34 2.05.95 2.55.73.08-.57.3-.95.54-1.17-1.97-.22-4.03-.98-4.03-4.38 0-.97.35-1.77.9-2.39-.08-.22-.39-1.12.1-2.33 0 0 .75-.24 2.45.92A8.5 8.5 0 0 1 12 7.6a8.5 8.5 0 0 1 2.23.3c1.7-1.16 2.45-.92 2.45-.92.49 1.21.18 2.11.1 2.33.56.62.9 1.42.9 2.39 0 3.41-2.06 4.16-4.03 4.38.32.28.6.82.6 1.66v2.13c0 .24.16.52.61.43A8.75 8.75 0 0 0 12 3.25Z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.031 2.5C6.771 2.5 2.5 6.771 2.5 12.031c0 1.683.441 3.323 1.278 4.77l-1.358 4.962 5.076-1.332a9.49 9.49 0 0 0 4.535 1.15c5.26 0 9.531-4.271 9.531-9.531S17.29 2.5 12.031 2.5zm5.176 13.56c-.223.63-1.288 1.238-1.777 1.32-.444.075-.99.13-2.906-.632-2.45-.97-4.04-3.456-4.16-3.616-.12-.16-1.025-1.366-1.025-2.603 0-1.238.647-1.848.876-2.098.228-.25.5-.313.667-.313.167 0 .334.004.478.01.15.006.353-.057.553.428.2.485.684 1.666.744 1.787.06.121.1.263.02.427-.08.163-.121.263-.243.404-.121.14-.253.313-.362.422-.121.121-.247.253-.106.495.14.24.623 1.028 1.34 1.666.924.823 1.706 1.077 1.947 1.198.241.12.383.102.525-.062.14-.164.603-.702.766-.942.162-.24.323-.203.542-.123.219.08 1.391.656 1.631.776.241.12.404.18.463.284.059.104.059.604-.164 1.235z"/>
    </svg>
  );
}

function InstagramIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="4.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="3.65" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function ContactGlyph({
  type,
  className = "",
}: {
  type: (typeof contactItems)[number]["icon"];
  className?: string;
}) {
  switch (type) {
    case "mail":
      return <MailIcon className={className} />;
    case "phone":
      return <PhoneIcon className={className} />;
    case "location":
      return <LocationIcon className={className} />;
    default:
      return <ClockIcon className={className} />;
  }
}

function PromiseGlyph({
  type,
  className = "",
}: {
  type: (typeof promiseItems)[number]["icon"];
  className?: string;
}) {
  switch (type) {
    case "bolt":
      return <BoltIcon className={className} />;
    case "target":
      return <TargetIcon className={className} />;
    case "chat":
      return <ChatBubbleIcon className={className} />;
    default:
      return <ShieldIcon className={className} />;
  }
}

function SocialGlyph({
  type,
  className = "",
}: {
  type: (typeof socialLinks)[number]["icon"];
  className?: string;
}) {
  switch (type) {
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "github":
      return <GitHubIcon className={className} />;
    case "whatsapp":
      return <WhatsAppIcon className={className} />;
    default:
      return <InstagramIcon className={className} />;
  }
}

export function GetInTouch() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0A0A0A] pt-6 lg:pt-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-[#622005] via-[#0A0A0A]/35 to-[#0A0A0A]" />
      <div className="pointer-events-none absolute right-[-14%] bottom-[-10%] h-[620px] w-[620px] rounded-full bg-[#622005]/35 blur-[170px]" />
      <div className="pointer-events-none absolute right-[5%] top-[7%] h-[280px] w-[280px] rounded-full bg-[#fb5209]/6 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-[8%] left-[20%] h-[260px] w-[440px] rounded-full bg-[#fb5209]/8 blur-[130px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 lg:px-12">
        <div className="relative z-10">
          <div className="grid gap-4 lg:grid-cols-[0.96fr_0.76fr_1.16fr] lg:gap-5">
            <div className="pt-1 self-start">
              <Badge>Get In Touch</Badge>

              <h2 className="mt-5 max-w-[420px] text-[32px] font-semibold leading-[1.08] text-white sm:text-[34px] lg:text-[36px]">
                Let&apos;s Connect &
                <br />
                Create Something
                <br />
                <span className="text-[#fb5209]">Amazing.</span>
              </h2>

              <p className="mt-4 max-w-[360px] text-[12px] leading-[1.7] text-white/76 lg:text-[14px]">
                I&apos;m always open to discussing new projects, creative ideas or
                opportunities to be part of your visions.
              </p>

              <Image
                src="/Home/Get in Touch/Cartoon mockup.png"
                alt="Contact illustration"
                width={340}
                height={270}
                priority
                className="mt-2 block object-contain ml-0"
              />
            </div>

            <Card className="self-start border-[#fb5209]/60 bg-[#1d0a01] p-5 lg:mt-[54px] lg:p-5.5">
              <div className="flex items-start gap-3">
                <span className="text-[#fb5209]">
                  <ChatBubbleIcon className="h-8 w-8" />
                </span>
                <div>
                  <h3 className="max-w-[190px] text-[18px] font-medium leading-[1.2] text-white">
                    Let&apos;s Talk About Your Project
                  </h3>
                </div>
              </div>

              <p className="mt-4 max-w-[250px] text-[12px] leading-[1.65] text-white/74">
                Have a project in mind or just want to say hello? I&apos;d love to hear
                from you.
              </p>

              <div className="mt-5 border-t border-white/10" />

              <div className="mt-5 space-y-5">
                {contactItems.map((item) => (
                  <ContactItem
                    key={item.title}
                    title={item.title}
                    value={item.value}
                    icon={<ContactGlyph type={item.icon} className="h-5.5 w-5.5" />}
                  />
                ))}
              </div>

              <button
                type="button"
                className="mt-6 flex h-[44px] w-full items-center justify-between rounded-full border border-[#fb5209]/70 bg-black/15 px-4 text-left text-[14px] font-medium text-[#fb5209]"
              >
                <span>Download Resume</span>
                <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full border border-[#fb5209]/70 text-[#fb5209]">
                  <DownloadIcon className="h-4 w-4" />
                </span>
              </button>
            </Card>

            <Card className="self-start border-[#fb5209]/60 bg-[#1d0a01] p-5 lg:mt-[54px] lg:p-5.5">
              <div className="flex items-center gap-3 text-white">
                <span className="text-[#fb5209]">
                  <PaperPlaneIcon className="h-7 w-7" />
                </span>
                <h3 className="text-[17px] font-medium">Send Me a Message</h3>
              </div>

              <p className="mt-4 text-[12px] leading-[1.6] text-white/75">
                Fill out the form and I&apos;ll get back to you soon.
              </p>

              <div className="mt-6 space-y-3.5">
                <InputShell placeholder="Your Name" />
                <InputShell placeholder="Your Email" />
                <InputShell placeholder="Subject" />
                <InputShell placeholder="Your Message" textarea />
              </div>

              <button
                type="button"
                className="mt-6 flex h-[44px] w-full items-center justify-center rounded-full bg-[#fb5209] px-5 text-[15px] font-medium text-white transition-all hover:bg-[#df4b0c]"
              >
                <span className="pl-6">Send Message</span>
                <span className="ml-auto flex h-[26px] w-[26px] items-center justify-center rounded-full border border-white/70 text-white">
                  <ArrowCircleIcon className="h-4 w-4" />
                </span>
              </button>

              <div className="mt-4 flex items-center gap-2 text-[11px] text-white/70">
                <BoltIcon className="h-4 w-4 text-[#ffb43b]" />
                <span>I usually reply within 24 hours.</span>
              </div>
            </Card>
          </div>

          <div className="mt-4 lg:-mt-6 grid gap-4 lg:grid-cols-[1.24fr_1fr]">
            <Card className="p-5 lg:p-5.5">
              <div className="flex items-center gap-3">
                <HeartOutlineIcon className="h-7.5 w-7.5 text-[#fb5209]" />
                <h3 className="text-[17px] font-medium text-white">
                  Let&apos;s Build Something Great Together
                </h3>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-4">
                {promiseItems.map((item) => (
                  <PromiseItem
                    key={item.title}
                    title={item.title}
                    copy={item.copy}
                    icon={<PromiseGlyph type={item.icon} className="h-8 w-8" />}
                  />
                ))}
              </div>
            </Card>

            <Card className="self-start relative overflow-hidden p-5 lg:p-5.5">
              <div className="pointer-events-none absolute right-[-50px] top-1/2 z-20 h-[300px] w-[300px] -translate-y-1/2">
                <Image
                  src="/Home/Get in Touch/Bottom Right Flash Graphic.png"
                  alt="Flash graphic accent"
                  fill
                  className="object-contain object-center"
                  sizes="300px"
                />
              </div>

              <div className="relative z-10 max-w-[380px]">
                <div className="flex items-center gap-3">
                  <SocialBadgeIcon className="h-7.5 w-7.5 text-[#fb5209]" />
                  <h3 className="text-[17px] font-medium text-white">Find Me On</h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className={`flex h-[50px] w-[50px] items-center justify-center rounded-[12px] border text-white transition-all hover:scale-110 ${item.icon === "linkedin"
                          ? "border-[#1688f0]/60 bg-[#0a1b2c] hover:border-[#1688f0]"
                          : item.icon === "github"
                                ? "border-white/40 bg-[#171717] hover:border-white"
                                : item.icon === "whatsapp"
                                  ? "border-[#25d366]/55 bg-[#0a1b0e] text-[#25d366] hover:border-[#25d366]"
                                  : "border-[#f97316]/55 bg-[linear-gradient(180deg,#331116,#211325)] hover:border-[#f97316]"
                        }`}
                    >
                      <SocialGlyph type={item.icon} className="h-6 w-6" />
                    </a>
                  ))}
                </div>

                <p className="mt-5 max-w-[320px] text-[12px] leading-[1.6] text-white/74">
                  Let&apos;s connect and create something{" "}
                  <span className="font-medium text-[#fb5209]">impactful</span>{" "}
                  together!
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
