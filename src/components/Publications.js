import { PUBLICATIONS } from "@/lib/data";

export default function Publications() {
  return (
    <section id="publications" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="font-display text-2xl font-bold sm:text-3xl">
        ইসকন প্রকাশিত সাময়িকী, পত্রিকা ও গ্রন্থ
      </h2>
      <p className="mt-2 text-[var(--stone)]">
        বাংলাদেশ ও আন্তর্জাতিক ইসকনের অফিসিয়াল অনলাইন প্রকাশনাসমূহ — সরাসরি পড়তে ক্লিক করুন
      </p>

      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {PUBLICATIONS.map((p) => (
          <li key={p.title} className="border-t-2 border-[var(--ink)] pt-3">
            <p className="text-sm text-[var(--lotus)]">{p.tag}</p>
            <h3 className="font-display text-lg font-bold">{p.title}</h3>
            <p className="mt-1 text-[var(--stone)]">{p.desc}</p>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-semibold underline underline-offset-2 hover:text-[var(--saffron-deep)]"
            >
              {p.cta}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
