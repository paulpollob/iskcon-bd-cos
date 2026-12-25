"use client";

import { useState } from "react";
import Link from "next/link";
import { UserPlus } from "lucide-react";
import { ROLE_LABELS, SIGNUP_ROLE_VALUES } from "@/lib/auth/constants";
import { ROLE_META } from "@/components/roleMeta";
import { errorText } from "./authErrors";

const input =
  "w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-base focus:border-[var(--ink-soft)]";

export default function SignupForm() {
  const [role, setRole] = useState(SIGNUP_ROLE_VALUES[0]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, role }),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessage(errorText(body.error, body.field));
        return;
      }
      setDone(true);
    } catch {
      setMessage(errorText());
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="space-y-4 text-center">
        <p role="status" className="rounded-md bg-[var(--ink)]/10 px-4 py-4">
          আবেদন জমা হয়েছে। সেন্ট্রাল অ্যাডমিনের অনুমোদনের পর আপনি লগইন করতে পারবেন।
        </p>
        <Link
          href="/login"
          className="inline-block rounded-md bg-[var(--saffron)] px-6 py-3 font-semibold text-[var(--ink)] hover:bg-[#ffb040]"
        >
          লগইন পেজে যান
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <h2 className="font-display flex items-center gap-2 text-lg font-bold">
        <UserPlus size={20} aria-hidden="true" /> সাইন আপ
      </h2>

      {message && (
        <p role="alert" className="rounded-md bg-[var(--lotus)]/10 px-3 py-2 text-sm text-[var(--lotus)]">
          {message}
        </p>
      )}

      <fieldset>
        <legend className="mb-2 text-sm font-medium">আপনার ভূমিকা</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {SIGNUP_ROLE_VALUES.map((value) => {
            const { Icon, color } = ROLE_META[value];
            return (
              <label key={value} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value={value}
                  checked={role === value}
                  onChange={() => setRole(value)}
                  className="peer sr-only"
                />
                <span className="flex h-full flex-col items-center gap-1 rounded-lg border-2 border-[var(--line)] bg-white px-1 py-2 text-center text-xs font-medium peer-checked:border-[var(--saffron)] peer-checked:bg-[var(--saffron)]/10 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--saffron-deep)]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md text-white" style={{ background: color }}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  {ROLE_LABELS[value]}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <label className="block text-sm font-medium">
        পুরো নাম
        <input name="fullName" required autoComplete="name" className={`${input} mt-1`} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          মোবাইল
          <input name="mobile" type="tel" inputMode="numeric" required autoComplete="tel" placeholder="01XXXXXXXXX" className={`${input} mt-1`} />
        </label>
        <label className="block text-sm font-medium">
          ইমেইল
          <input name="email" type="email" required autoComplete="email" className={`${input} mt-1`} />
        </label>
      </div>

      <label className="block text-sm font-medium">
        ইউজারনেম
        <input name="username" required autoComplete="username" minLength={3} maxLength={30} className={`${input} mt-1`} />
      </label>

      <label className="block text-sm font-medium">
        পাসওয়ার্ড
        <input name="password" type="password" required minLength={8} autoComplete="new-password" className={`${input} mt-1`} />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-[var(--saffron)] px-4 py-3 font-semibold text-[var(--ink)] hover:bg-[#ffb040] disabled:opacity-60"
      >
        {loading ? "অপেক্ষা করুন..." : "সাইন আপ করুন"}
      </button>
      <p className="text-center text-xs text-[var(--stone)]">সাইন আপের পর সেন্ট্রাল অ্যাডমিনের অনুমোদন লাগবে</p>

      <p className="text-center text-sm text-[var(--stone)]">
        আগে থেকেই অ্যাকাউন্ট আছে?{" "}
        <Link href="/login" className="font-semibold text-[var(--ink)] underline underline-offset-2">
          লগইন করুন
        </Link>
      </p>
    </form>
  );
}
