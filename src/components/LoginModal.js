"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { LogIn, UserPlus } from "lucide-react";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { ROLE_LABELS, SIGNUP_ROLE_VALUES } from "@/lib/auth/constants";
import { ROLE_META } from "./roleMeta";

const input =
  "w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-base focus:border-[var(--ink-soft)]";

const FIELD_ERRORS = {
  fullName: "পুরো নাম লিখুন (কমপক্ষে ২ অক্ষর)।",
  mobile: "মোবাইল নম্বর সঠিক নয় (যেমন: 01XXXXXXXXX)।",
  email: "ইমেইল সঠিক নয়।",
  username: "ইউজারনেমে ইংরেজি অক্ষর, সংখ্যা, _ বা . ব্যবহার করুন (৩–৩০ অক্ষর)।",
  password: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
  role: "একটি ভূমিকা নির্বাচন করুন।",
};

function errorText(code, field) {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
    case "auth/invalid-email":
      return "ইমেইল বা পাসওয়ার্ড সঠিক নয়।";
    case "auth/user-disabled":
      return "এই অ্যাকাউন্টটি বন্ধ করা হয়েছে।";
    case "auth/too-many-requests":
      return "অনেকবার ভুল চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।";
    case "auth/network-request-failed":
      return "ইন্টারনেট সংযোগ পরীক্ষা করুন।";
    case "auth/invalid-api-key":
    case "firebase/client-missing-config":
      return "লগইন সেবা সঠিকভাবে কনফিগার করা হয়নি। প্রশাসকের সাথে যোগাযোগ করুন।";
    case "pending-approval":
      return "আপনার অ্যাকাউন্ট এখনো সেন্ট্রাল অ্যাডমিনের অনুমোদনের অপেক্ষায় আছে।";
    case "rejected":
      return "আপনার আবেদনটি অনুমোদিত হয়নি। কেন্দ্রীয় অ্যাডমিনের সাথে যোগাযোগ করুন।";
    case "no-role":
      return "এই অ্যাকাউন্টে কোনো রোল নির্ধারিত নেই। কেন্দ্রীয় অ্যাডমিনের সাথে যোগাযোগ করুন।";
    case "email-taken":
      return "এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে।";
    case "username-taken":
      return "এই ইউজারনেমটি আগেই ব্যবহৃত হয়েছে। অন্য একটি বেছে নিন।";
    case "invalid-input":
      return FIELD_ERRORS[field] ?? "তথ্যগুলো আবার যাচাই করুন।";
    default:
      return "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।";
  }
}

export default function LoginModal() {
  const router = useRouter();
  const dialogRef = useRef(null);
  const [tab, setTab] = useState("login");
  const [role, setRole] = useState(SIGNUP_ROLE_VALUES[0]);
  const [message, setMessage] = useState(null); // { type: "error" | "success", text }
  const [loading, setLoading] = useState(false);

  function close() {
    dialogRef.current?.close();
    setMessage(null);
  }

  function switchTab(next) {
    setTab(next);
    setMessage(null);
  }

  async function onLogin(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setLoading(true);
    setMessage(null);

    try {
      const auth = getFirebaseAuth();
      // 1. Sign in with Firebase in the browser
      const cred = await signInWithEmailAndPassword(
        auth,
        String(data.get("email")).trim(),
        String(data.get("password"))
      );
      const idToken = await cred.user.getIdToken();

      // 2. Our server verifies it and sets the session cookie
      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
      const body = await res.json().catch(() => ({}));
      await signOut(auth); // the server cookie is the only session we keep

      if (!res.ok) {
        setMessage({ type: "error", text: errorText(body.error) });
        return;
      }

      form.reset();
      close();
      router.push(`/dashboard/${body.role}`);
      router.refresh();
    } catch (err) {
      setMessage({ type: "error", text: errorText(err?.code) });
    } finally {
      setLoading(false);
    }
  }

  async function onSignup(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, role }),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessage({ type: "error", text: errorText(body.error, body.field) });
        return;
      }

      form.reset();
      setTab("login");
      setMessage({
        type: "success",
        text: "আবেদন জমা হয়েছে। সেন্ট্রাল অ্যাডমিনের অনুমোদনের পর আপনি লগইন করতে পারবেন।",
      });
    } catch {
      setMessage({ type: "error", text: errorText() });
    } finally {
      setLoading(false);
    }
  }

  const tabCls = (active) =>
    `flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${
      active ? "bg-white shadow-sm" : "text-[var(--stone)] hover:text-[var(--ink)]"
    }`;

  const primaryBtn =
    "w-full rounded-md bg-[var(--saffron)] px-4 py-3 font-semibold text-[var(--ink)] hover:bg-[#ffb040] disabled:opacity-60";

  return (
    <dialog
      id="login-dialog"
      ref={dialogRef}
      className="m-auto max-h-[92vh] w-[min(94vw,34rem)] overflow-y-auto rounded-lg bg-[var(--conch)] p-0 text-[var(--ink)] backdrop:bg-black/60"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="bg-[var(--ink)] px-6 py-5 text-center text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ISKCON_Logo.png" alt="ইসকন" className="mx-auto h-14 w-14 object-contain" />
        <h2 className="font-display mt-2 text-xl font-bold">কেন্দ্রীয় অপারেটিং সিস্টেম</h2>
      </div>

      <div className="space-y-4 p-6">
        <div role="tablist" className="flex gap-1 rounded-lg bg-[var(--line)]/60 p-1">
          <button type="button" role="tab" aria-selected={tab === "login"} onClick={() => switchTab("login")} className={tabCls(tab === "login")}>
            <LogIn size={16} aria-hidden="true" /> লগইন
          </button>
          <button type="button" role="tab" aria-selected={tab === "signup"} onClick={() => switchTab("signup")} className={tabCls(tab === "signup")}>
            <UserPlus size={16} aria-hidden="true" /> সাইন আপ
          </button>
        </div>

        {message && (
          <p
            role={message.type === "error" ? "alert" : "status"}
            className={`rounded-md px-3 py-2 text-sm ${
              message.type === "error"
                ? "bg-[var(--lotus)]/10 text-[var(--lotus)]"
                : "bg-[var(--ink)]/10 text-[var(--ink)]"
            }`}
          >
            {message.text}
          </p>
        )}

        {tab === "login" ? (
          <form onSubmit={onLogin} className="space-y-4">
            <label className="block text-sm font-medium">
              ইমেইল
              <input name="email" type="email" required autoComplete="email" className={`${input} mt-1`} />
            </label>
            <label className="block text-sm font-medium">
              পাসওয়ার্ড
              <input name="password" type="password" required autoComplete="current-password" className={`${input} mt-1`} />
            </label>
            <button type="submit" disabled={loading} className={primaryBtn}>
              {loading ? "অপেক্ষা করুন..." : "লগইন করুন"}
            </button>
          </form>
        ) : (
          <form onSubmit={onSignup} className="space-y-4">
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

            <button type="submit" disabled={loading} className={primaryBtn}>
              {loading ? "অপেক্ষা করুন..." : "সাইন আপ করুন"}
            </button>
            <p className="text-center text-xs text-[var(--stone)]">সাইন আপের পর সেন্ট্রাল অ্যাডমিনের অনুমোদন লাগবে</p>
          </form>
        )}

        <button type="button" onClick={close} className="w-full rounded-md border border-[var(--line)] px-4 py-2 text-sm hover:bg-white">
          বন্ধ করুন
        </button>
      </div>
    </dialog>
  );
}
