// Sample data for the public home page.
// Replace with database queries (Prisma) once the backend is added.

export const DIVISIONS = [
  "ঢাকা", "চট্টগ্রাম", "রাজশাহী", "খুলনা",
  "বরিশাল", "সিলেট", "রংপুর", "ময়মনসিংহ",
];

export const CATEGORIES = [
  "পূর্ণাঙ্গ মন্দির",
  "মাঝারি মন্দির",
  "প্রচার কেন্দ্র",
  "নামহট্ট মন্দির",
  "নামহট্ট সংঘ",
];

export const TICKER_ITEMS = [
  "ইসকন বাংলাদেশ শ্রীল প্রভুপাদ জয়ন্তী উৎসব",
  "Srila Prabhupada Jayanty Celebrations",
  "মন্দির ডিরেক্টরি",
  "মন্ত্রণালয় পোর্টাল",
  "Annual Festival ২০২৬",
  "Hare Krishna Movement",
  "ভক্তি ও প্রচার",
];

export const MINISTRIES = [
  { slug: "preaching", name: "প্রচার মন্ত্রণালয়", head: "নমুনা প্রধান", summary: "দেশব্যাপী প্রচার কর্মসূচি ও সমন্বয়।" },
  { slug: "education", name: "শিক্ষা মন্ত্রণালয়", head: "নমুনা প্রধান", summary: "গুরুকুল, স্কুল ও ভক্তিশাস্ত্র কোর্স।" },
  { slug: "book-distribution", name: "গ্রন্থ বিতরণ মন্ত্রণালয়", head: "নমুনা প্রধান", summary: "শ্রীল প্রভুপাদের গ্রন্থ বিতরণ কার্যক্রম।" },
  { slug: "youth", name: "যুব মন্ত্রণালয়", head: "নমুনা প্রধান", summary: "ছাত্র ও যুবকদের জন্য সংগঠন ও কর্মসূচি।" },
];

export const TEMPLES = [
  { slug: "dhaka-swamibagh", name: "ইসকন ঢাকা — স্বামীবাগ", category: "পূর্ণাঙ্গ মন্দির", division: "ঢাকা", district: "ঢাকা", address: "৭৯ স্বামীবাগ রোড, ঢাকা-১১০০" },
  { slug: "sample-chattogram", name: "নমুনা মন্দির (চট্টগ্রাম)", category: "মাঝারি মন্দির", division: "চট্টগ্রাম", district: "চট্টগ্রাম", address: "নমুনা ঠিকানা, চট্টগ্রাম" },
  { slug: "sample-sylhet", name: "নমুনা মন্দির (সিলেট)", category: "প্রচার কেন্দ্র", division: "সিলেট", district: "সিলেট", address: "নমুনা ঠিকানা, সিলেট" },
  { slug: "sample-khulna", name: "নমুনা নামহট্ট (খুলনা)", category: "নামহট্ট মন্দির", division: "খুলনা", district: "যশোর", address: "নমুনা ঠিকানা, যশোর" },
  { slug: "sample-rajshahi", name: "নমুনা নামহট্ট সংঘ (রাজশাহী)", category: "নামহট্ট সংঘ", division: "রাজশাহী", district: "রাজশাহী", address: "নমুনা ঠিকানা, রাজশাহী" },
];

export const PUBLICATIONS = [
  { tag: "মাসিক", title: "হরে কৃষ্ণ সমাচার", desc: "ইসকন বাংলাদেশের প্রধান মাসিক সংবাদপত্র — দেশ-বিদেশের ইসকন প্রচারের সর্বশেষ খবর ও প্রবন্ধ।", href: "https://hksamacar.blogspot.com", cta: "অনলাইন পড়ুন" },
  { tag: "মাসিক", title: "চৈতন্য সন্দেশ", desc: "বাংলাদেশের প্রথম ও সর্বাধিক পঠিত আধ্যাত্মিক সাময়িকী — বৈদিক শিক্ষা ও তত্ত্ব।", href: "https://csbtg.org", cta: "অনলাইন পড়ুন" },
  { tag: "আন্তর্জাতিক", title: "ব্যাক টু গডহেড", desc: "শ্রীল প্রভুপাদ কর্তৃক প্রতিষ্ঠিত BTG ম্যাগাজিন — আধ্যাত্মিক জ্ঞান ও ভক্তি।", href: "https://btg.krishna.com", cta: "অনলাইন পড়ুন" },
  { tag: "ডিরেক্টরি", title: "ইসকন ডিরেক্টরি", desc: "বিশ্বব্যাপী ইসকন মন্দির ও কেন্দ্রের অফিসিয়াল ডিরেক্টরি — সব মন্দির খুঁজুন।", href: "https://www.iskcondesiretree.com", cta: "ডিরেক্টরি খুলুন" },
  { tag: "প্রতিষ্ঠান", title: "ইসকন আন্তর্জাতিক", desc: "আন্তর্জাতিক ইসকনের অফিসিয়াল সাইট।", href: "https://www.iskcon.org", cta: "সাইট খুলুন" },
  { tag: "গ্রন্থ", title: "VedaBase", desc: "শ্রীল প্রভুপাদের অনুবাদ গ্রন্থ পড়ুন ও খুঁজুন।", href: "https://vedabase.io", cta: "গ্রন্থ পড়ুন" },
];

export const ROLES = [
  { value: "central", label: "সেন্ট্রাল অ্যাডমিন (Central Admin)" },
  { value: "ministry", label: "মিনিস্ট্রি অ্যাডমিন (Ministry Admin)" },
  { value: "temple", label: "টেম্পল অ্যাডমিন (Temple Admin)" },
];
