

import { Suspense } from "react";
import { HeroAuthButton } from "./AuthButtons";

export default function Hero() {
  return (
    <section
      className="bg-[var(--ink)] bg-cover bg-center text-white"
      // Image lives at public/swamibhag_project.png
      style={{ backgroundImage: "url('/swamibhag_project.png')" }}
    >
      {/* Dark overlay keeps the text readable on any photo */}
      <div className="bg-gradient-to-r from-[var(--ink)]/90 via-[var(--ink)]/70 to-[var(--ink)]/30">
        <div className="mx-auto flex min-h-[28rem] max-w-6xl items-center px-4 py-16 md:min-h-[34rem] md:py-24">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl font-bold leading-snug sm:text-4xl lg:text-5xl lg:leading-snug">
              ইসকন বাংলাদেশ কেন্দ্রীয় অপারেটিং সিস্টেম
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              মন্ত্রণালয়, টেম্পল ও কেন্দ্রীয় পর্ষদের সব যাচাইকৃত তথ্য — এক ঠিকানায়।
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Suspense fallback={<div className="h-12 w-40" />}>
                <HeroAuthButton />
              </Suspense>
              <a
                href="#temples"
                className="rounded-md border border-white/50 px-6 py-3 font-semibold hover:bg-white/10"
              >
                মন্দির ডিরেক্টরি দেখুন
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
