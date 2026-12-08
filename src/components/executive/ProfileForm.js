"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserRound } from "lucide-react";

const input = "w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-base";

const FIELD_ERRORS = {
  name: "নাম লিখুন (কমপক্ষে ২ অক্ষর)।",
  mobile: "মোবাইল নম্বর সঠিক নয় (যেমন: 01XXXXXXXXX)।",
  photoUrl: "ছবির লিংক https:// দিয়ে শুরু হতে হবে।",
  members: "সদস্য সংখ্যা একটি পূর্ণ সংখ্যা হতে হবে।",
  budget: "বাজেট একটি সংখ্যা হতে হবে।",
  description: "বিবরণ সর্বোচ্চ ৫০০ অক্ষরের হতে পারে।",
  designation: "পদবী সর্বোচ্চ ১০০ অক্ষরের হতে পারে।",
};

const toNumber = (value) => (value === "" ? null : Number(value));

export default function ProfileForm({ initial }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null); // { type: "error" | "success", text }

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/me/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          designation: data.designation,
          mobile: data.mobile,
          photoUrl: data.photoUrl,
          description: data.description,
          members: toNumber(data.members),
          budget: toNumber(data.budget),
        }),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessage({
          type: "error",
          text: FIELD_ERRORS[body.field] ?? "সেভ করা যায়নি। আবার চেষ্টা করুন।",
        });
        return;
      }

      setMessage({ type: "success", text: "প্রোফাইল সেভ হয়েছে।" });
      router.refresh(); // update the cards above the form
    } catch {
      setMessage({ type: "error", text: "সংযোগে সমস্যা হয়েছে। আবার চেষ্টা করুন।" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="profile-form" className="rounded-xl border border-[var(--line)] bg-white p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#15803D] text-white">
          <UserRound size={24} aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-xl font-bold">আমার প্রোফাইল</h2>
          <p className="text-sm text-[var(--stone)]">Executive Committee — {initial.name}</p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-medium">
          প্রধানের নাম *
          <input name="name" required defaultValue={initial.name} className={`${input} mt-1`} />
        </label>
        <label className="block text-sm font-medium">
          পদবী
          <input name="designation" defaultValue={initial.designation} className={`${input} mt-1`} />
        </label>
        <label className="block text-sm font-medium">
          মোবাইল নম্বর *
          <input name="mobile" type="tel" inputMode="numeric" required defaultValue={initial.mobile} className={`${input} mt-1`} />
        </label>
        <label className="block text-sm font-medium">
          প্রধানের ছবি URL
          <input name="photoUrl" type="url" placeholder="https://..." defaultValue={initial.photoUrl} className={`${input} mt-1`} />
        </label>
        <label className="block text-sm font-medium md:col-span-2">
          বিবরণ
          <textarea name="description" rows={3} maxLength={500} defaultValue={initial.description} className={`${input} mt-1`} />
        </label>
        <label className="block text-sm font-medium">
          সদস্য সংখ্যা
          <input name="members" type="number" min="0" step="1" defaultValue={initial.members ?? ""} className={`${input} mt-1`} />
        </label>
        <label className="block text-sm font-medium">
          বাজেট (লক্ষ টাকা)
          <input name="budget" type="number" min="0" step="any" defaultValue={initial.budget ?? ""} className={`${input} mt-1`} />
        </label>

        <div className="md:col-span-2">
          {message && (
            <p
              role={message.type === "error" ? "alert" : "status"}
              className={`mb-3 rounded-md px-3 py-2 text-sm ${
                message.type === "error" ? "bg-[var(--lotus)]/10 text-[var(--lotus)]" : "bg-[#15803D]/10 text-[#15803D]"
              }`}
            >
              {message.text}
            </p>
          )}
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-[#15803D] px-6 py-2.5 font-semibold text-white hover:bg-[#166534] disabled:opacity-60"
          >
            {saving ? "সেভ হচ্ছে..." : "সেভ করুন"}
          </button>
        </div>
      </form>
    </section>
  );
}
