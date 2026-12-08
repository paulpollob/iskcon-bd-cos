const social = [
  { label: "Facebook", href: "https://www.facebook.com/iskconbangladesh" },
  { label: "YouTube", href: "https://www.youtube.com/@iskcon" },
  { label: "Instagram", href: "https://www.instagram.com/iskcon" },
];

const quick = [
  { label: "পাবলিক হোম", href: "#" },
  { label: "মন্ত্রণালয় পোর্টাল", href: "#ministries" },
  { label: "মন্দির ডিরেক্টরি", href: "#temples" },
];

const pubs = [
  { label: "হরে কৃষ্ণ সমাচার", href: "https://hksamacar.blogspot.com" },
  { label: "চৈতন্য সন্দেশ", href: "https://csbtg.org" },
  { label: "ব্যাক টু গডহেড", href: "https://btg.krishna.com" },
  { label: "VedaBase গ্রন্থ", href: "https://vedabase.io" },
];

const linkCls = "hover:text-[var(--saffron)]";

export default function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ISKCON_Logo.png" alt="ইসকন" className="h-12 w-12 rounded-full bg-white object-contain p-1" />
            <p className="font-display text-lg font-bold text-white">ইসকন বাংলাদেশ</p>
          </div>
          <p className="mt-3 text-sm">
            আন্তর্জাতিক কৃষ্ণভাবনামৃত সংঘ (ইসকন), বাংলাদেশ — সনাতন ধর্ম ও ভক্তিমার্গের প্রচার
          </p>
          <ul className="mt-4 flex gap-4 text-sm">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-white">দ্রুত লিংক</h3>
          <ul className="mt-3 space-y-1 text-sm">
            {quick.map((l) => (
              <li key={l.label}><a href={l.href} className={linkCls}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-white">প্রকাশনা</h3>
          <ul className="mt-3 space-y-1 text-sm">
            {pubs.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-white">যোগাযোগ</h3>
          <address className="mt-3 space-y-1 text-sm not-italic">
            <p>৭৯ স্বামীবাগ রোড, ঢাকা-১১০০</p>
            <p><a href="tel:+88027122747" className={linkCls}>+880 2 7122747</a></p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15 px-4 py-4 text-center text-sm text-white/65">
        © ২০২৬ ইসকন বাংলাদেশ — কেন্দ্রীয় অপারেটিং সিস্টেম। সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}
