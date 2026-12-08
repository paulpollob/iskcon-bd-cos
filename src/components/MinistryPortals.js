import Link from "next/link";
import { MINISTRIES } from "@/lib/data";

export default function MinistryPortals() {
  return (
    <section id="ministries" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="font-display text-2xl font-bold sm:text-3xl">মিনিস্ট্রি পাবলিক পোর্টালসমূহ</h2>

      {MINISTRIES.length === 0 ? (
        <p className="mt-6 text-[var(--stone)]">
          এখনো কোনো মন্ত্রণালয় পাবলিকে প্রকাশ করা হয়নি।
        </p>
      ) : (
        <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {MINISTRIES.map((m) => (
            <li key={m.slug} className="border-l-4 border-[var(--saffron)] pl-4">
              <Link href={`/ministries/${m.slug}`} className="group block">
                <h3 className="font-display text-lg font-bold group-hover:text-[var(--saffron-deep)]">
                  {m.name}
                </h3>
                <p className="text-sm text-[var(--stone)]">প্রধান: {m.head}</p>
                <p className="mt-1">{m.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
