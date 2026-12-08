"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DIVISIONS, CATEGORIES, TEMPLES } from "@/lib/data";

const select =
  "rounded-md border border-[var(--line)] bg-white px-3 py-2 text-base";

const bn = (n) => n.toLocaleString("bn-BD");

export default function TempleDirectory() {
  const [division, setDivision] = useState("");
  const [district, setDistrict] = useState("");
  const [category, setCategory] = useState("");

  const districts = useMemo(
    () => [...new Set(TEMPLES.filter((t) => !division || t.division === division).map((t) => t.district))],
    [division]
  );

  const rows = useMemo(
    () =>
      TEMPLES.filter(
        (t) =>
          (!division || t.division === division) &&
          (!district || t.district === district) &&
          (!category || t.category === category)
      ),
    [division, district, category]
  );

  return (
    <section id="temples" className="border-y border-[var(--line)] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">অধিভুক্ত মন্দির পাবলিক ডিরেক্টরি</h2>
        <p className="mt-2 text-[var(--stone)]">পাবলিকলি প্রকাশিত মন্দির শাখাগুলোর তালিকা</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <select
            aria-label="বিভাগ"
            className={select}
            value={division}
            onChange={(e) => { setDivision(e.target.value); setDistrict(""); }}
          >
            <option value="">সকল বিভাগ</option>
            {DIVISIONS.map((d) => <option key={d}>{d}</option>)}
          </select>

          <select aria-label="জেলা" className={select} value={district} onChange={(e) => setDistrict(e.target.value)}>
            <option value="">সকল জেলা</option>
            {districts.map((d) => <option key={d}>{d}</option>)}
          </select>

          <select aria-label="ক্যাটাগরি" className={select} value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">সকল ক্যাটাগরি</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <p className="mt-4 text-sm text-[var(--stone)]" role="status">
          {bn(rows.length)}টি মন্দির পাওয়া গেছে
        </p>

        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-[var(--ink)] text-sm">
                <th className="py-3 pr-4 font-semibold">ক্রমিক</th>
                <th className="py-3 pr-4 font-semibold">মন্দিরের নাম</th>
                <th className="py-3 pr-4 font-semibold">ক্যাটাগরি</th>
                <th className="py-3 pr-4 font-semibold">বিভাগ ও ঠিকানা</th>
                <th className="py-3 font-semibold">পাবলিক হোমপেজ</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[var(--stone)]">
                    কোনো মন্দির পাওয়া যায়নি। ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।
                  </td>
                </tr>
              ) : (
                rows.map((t, i) => (
                  <tr key={t.slug} className="border-b border-[var(--line)] align-top">
                    <td className="py-3 pr-4">{bn(i + 1)}</td>
                    <td className="py-3 pr-4 font-medium">{t.name}</td>
                    <td className="py-3 pr-4">{t.category}</td>
                    <td className="py-3 pr-4">
                      {t.division} বিভাগ
                      <span className="block text-sm text-[var(--stone)]">{t.address}</span>
                    </td>
                    <td className="py-3">
                      <Link href={`/temples/${t.slug}`} className="font-medium text-[var(--lotus)] underline underline-offset-2">
                        হোমপেজ দেখুন
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
