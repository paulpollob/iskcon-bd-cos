"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { LogIn } from "lucide-react";
import { auth } from "@/lib/firebase/client";
import { errorText } from "./authErrors";

const input =
  "w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-base focus:border-[var(--ink-soft)]";

export default function LoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    setLoading(true);
    setMessage("");

    try {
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
        setMessage(errorText(body.error));
        return;
      }

      // 3. "/" shows this person's own screen
      router.push("/");
      router.refresh();
    } catch (err) {
      setMessage(errorText(err?.code));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <h2 className="font-display flex items-center gap-2 text-lg font-bold">
        <LogIn size={20} aria-hidden="true" /> লগইন
      </h2>

      {message && (
        <p role="alert" className="rounded-md bg-[var(--lotus)]/10 px-3 py-2 text-sm text-[var(--lotus)]">
          {message}
        </p>
      )}

      <label className="block text-sm font-medium">
        ইমেইল
        <input name="email" type="email" required autoComplete="email" className={`${input} mt-1`} />
      </label>
      <label className="block text-sm font-medium">
        পাসওয়ার্ড
        <input name="password" type="password" required autoComplete="current-password" className={`${input} mt-1`} />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-[var(--saffron)] px-4 py-3 font-semibold text-[var(--ink)] hover:bg-[#ffb040] disabled:opacity-60"
      >
        {loading ? "অপেক্ষা করুন..." : "লগইন করুন"}
      </button>

      <p className="text-center text-sm text-[var(--stone)]">
        অ্যাকাউন্ট নেই?{" "}
        <Link href="/signup" className="font-semibold text-[var(--ink)] underline underline-offset-2">
          সাইন আপ করুন
        </Link>
      </p>
    </form>
  );
}
