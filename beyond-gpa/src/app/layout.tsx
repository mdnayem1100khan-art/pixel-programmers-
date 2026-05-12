import type { Metadata } from "next";
import { Inter, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Beyond GPA — শিক্ষার ভবিষ্যৎ",
  description:
    "বাংলাদেশের ভবিষ্যৎ শুধু GPA দিয়ে তৈরি হবে না। এটা তৈরি হবে দক্ষতা, দিকনির্দেশনা এবং সুযোগ দিয়ে।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${inter.variable} ${notoSerifBengali.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-black font-sans selection:bg-[#a855f7]/20 selection:text-black overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
