import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const serifBn = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["500", "700"],
  variable: "--font-serif-bn",
  display: "swap",
});

export const metadata = {
  title: "ইসকন বাংলাদেশ কেন্দ্রীয় অপারেশনাল সিস্টেম (ISKCON-OS)",
  description:
    "মন্ত্রণালয়, টেম্পল ও কেন্দ্রীয় পর্ষদের সব যাচাইকৃত তথ্য — এক ঠিকানায়।",
  icons: { icon: "/ISKCON_Logo.png", apple: "/ISKCON_Logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" className={`${hind.variable} ${serifBn.variable}`}>
      <body>{children}</body>
    </html>
  );
}
