import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/portfolio/SmoothScroll";
import MobileBlocker from "@/components/portfolio/MobileBlocker";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
// ... (omitting metadata for brevity in replace call if possible, but I'll include it to be safe)
export const metadata: Metadata = {
  title: "Yashvardhan | Digital Marketer & Web Developer",
  description: "Professional portfolio of Yashvardhan, specializing in digital marketing and web development.",
  icons: {
    icon: "/Favicon.png",
    shortcut: "/Favicon.png",
    apple: "/Favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.className} h-full antialiased`}
    >
      <body className="min-h-full bg-black text-white">
        <MobileBlocker />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
