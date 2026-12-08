"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { History, UserCheck } from "lucide-react";
import { ROLE_LABELS, ROLE_VALUES } from "@/lib/auth/constants";
import { ACTIVITY_TYPES } from "@/lib/central/approvals-config";

const bn = (n) => Number(n).toLocaleString("bn-BD");
const formatTime = (ms) =>
  new Date(ms).toLocaleString("bn-BD", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

const TYPE_COLORS = { signup: "#5B6B67", login: "#1B4A42", approve: "#15803D", reject: "#B23A5B" };

const control = "rounded-md border border-[var(--line)] bg-white px-3 py-2 text-sm";

function PendingRow({ user, onDone }) {
  const [role, setRole] = useState(ROLE_VALUES.includes(user.requestedRole) ? user.requestedRole : "temple");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function review(action) {
    if (action === "reject" && !window.confirm(`${user.fullName}-এর আবেদন প্রত্যাখ্যান করবেন?`)) return;
    if (
      action === "approve" &&
      role === "central" &&
      !window.confirm(`${user.fullName}-কে সেন্ট্রাল অ্যাডমিন করা হচ্ছে। তিনি সবকিছু দেখতে ও বদলাতে পারবেন। নিশ্চিত?`)
    ) {
      return;
    }

    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/central/approvals/${user.uid}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, role }),
      });
      const body = await res.json().catch(() => ({}));

      if (res.ok || body.error === "already-reviewed") {
        onDone(); // reload the lists
        return;
      }
      setError("সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।");
    } catch {
      setError("সংযোগে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className="border-b border-[var(--line)] py-4 last:border-b-0">
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{user.fullName}</p>
          <p className="break-all text-sm text-[var(--stone)]">
            {user.email} · {user.mobile} · @{user.username}
          </p>
          <p className="mt-1 text-sm">
            আবেদনের ভূমিকা: <strong>{ROLE_LABELS[user.requestedRole] ?? "—"}</strong>
            <span className="ml-2 text-xs text-[var(--stone)]">
              <time suppressHydrationWarning>{formatTime(user.createdAt)}</time>
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="text-sm">
            <span className="sr-only">অনুমোদনের ভূমিকা</span>
            <select value={role} onChange={(e) => setRole(e.target.value)} className={control} disabled={busy}>
              {ROLE_VALUES.map((r) => (
                <option key={r} value={r}>{ROLE_LABELS[r]}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            disabled={busy}
            onClick={() => review("approve")}
            className="rounded-md bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--ink-soft)] disabled:opacity-60"
          >
            অনুমোদন করুন
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => review("reject")}
            className="rounded-md border border-[var(--lotus)] px-4 py-2 text-sm font-semibold text-[var(--lotus)] hover:bg-[var(--lotus)]/10 disabled:opacity-60"
          >
            প্রত্যাখ্যান
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-[var(--lotus)]">{error}</p>
      )}
    </li>
  );
}

export default function ApprovalsClient({ pending, log, failed }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("");
  const [role, setRole] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return log.filter((e) => {
      if (type && e.type !== type) return false;
      if (role && e.actorRole !== role) return false;
      if (date) {
        const d = new Date(e.createdAt);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        if (key !== date) return false;
      }
      if (q && ![e.actorName, e.targetName, e.detail].join(" ").toLowerCase().includes(q)) return false;
      return true;
    });
  }, [log, query, date, type, role]);

  return (
    <div className="space-y-6">
      {failed && (
        <p role="alert" className="rounded-md bg-[var(--lotus)]/10 px-4 py-3 text-[var(--lotus)]">
          তথ্য লোড করা যায়নি। পেজটি রিফ্রেশ করে আবার চেষ্টা করুন।
        </p>
      )}

      <section className="rounded-xl border border-[var(--line)] bg-white p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--saffron)] text-[var(--ink)]">
            <UserCheck size={22} aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-xl font-bold">
              অনুমোদনের অপেক্ষায় <span className="text-base font-normal text-[var(--stone)]">(মোট {bn(pending.length)} টি)</span>
            </h1>
            <p className="text-sm text-[var(--stone)]">নতুন সাইন আপ আবেদন দেখুন, ভূমিকা ঠিক করুন এবং অনুমোদন বা প্রত্যাখ্যান করুন</p>
          </div>
        </div>

        {pending.length === 0 ? (
          <p className="mt-5 text-center text-sm text-[var(--stone)]">কোনো আবেদন মুলতুবি নেই।</p>
        ) : (
          <ul className="mt-4">
            {pending.map((u) => (
              <PendingRow key={u.uid} user={u} onDone={() => router.refresh()} />
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-[var(--line)] bg-white p-5">
        <div className="flex flex-wrap items-start gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--ink)] text-white">
              <History size={22} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold">
                অনুমোদন ও কার্যক্রম লগ <span className="text-base font-normal text-[var(--stone)]">(মোট {bn(rows.length)} টি)</span>
              </h2>
              <p className="text-sm text-[var(--stone)]">সকল ধরনের অনুমোদন, লগইন, সাইন আপ ও কার্যক্রমের audit trail</p>
            </div>
          </div>

          <div className="ml-auto flex flex-wrap gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="খুঁজুন..." aria-label="খুঁজুন" className={`${control} w-40`} />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="তারিখ" className={control} />
            <select value={type} onChange={(e) => setType(e.target.value)} aria-label="ধরন" className={control}>
              <option value="">সব ধরন</option>
              {Object.entries(ACTIVITY_TYPES).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="রোল" className={control}>
              <option value="">সব রোল</option>
              {ROLE_VALUES.map((r) => (
                <option key={r} value={r}>{ROLE_LABELS[r]}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto border-t border-[var(--line)]">
          {rows.length === 0 ? (
            <p className="py-10 text-center text-sm text-[var(--stone)]">
              {log.length === 0
                ? "এখনো কোনো কার্যক্রম লগ হয়নি — লগইন, সাইন আপ ও অনুমোদনের পর এখানে দেখা যাবে।"
                : "কোনো ফলাফল পাওয়া যায়নি।"}
            </p>
          ) : (
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[var(--ink)]">
                  <th className="py-3 pr-4 font-semibold">সময়</th>
                  <th className="py-3 pr-4 font-semibold">ধরন</th>
                  <th className="py-3 pr-4 font-semibold">ব্যবহারকারী</th>
                  <th className="py-3 font-semibold">বিবরণ</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <tr key={e.id} className="border-b border-[var(--line)] align-top">
                    <td className="whitespace-nowrap py-3 pr-4 text-[var(--stone)]">
                      <time suppressHydrationWarning>{formatTime(e.createdAt)}</time>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white" style={{ background: TYPE_COLORS[e.type] ?? "#5B6B67" }}>
                        {ACTIVITY_TYPES[e.type] ?? e.type}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="font-medium">{e.actorName}</span>
                      {e.actorRole && <span className="ml-2 text-xs text-[var(--stone)]">{ROLE_LABELS[e.actorRole]}</span>}
                    </td>
                    <td className="py-3">
                      {e.targetName && <span className="font-medium">{e.targetName} — </span>}
                      {e.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
