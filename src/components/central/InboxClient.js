"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, MessageSquare, Search, Send, Users } from "lucide-react";
import { ROLE_LABELS } from "@/lib/auth/constants";
import { CHIP_ROLES, MAX_MESSAGE_LENGTH } from "@/lib/central/inbox-config";

const initials = (name) =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

const formatTime = (ms) =>
  new Date(ms).toLocaleString("bn-BD", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

function Row({ conversation, active, onSelect, group }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(conversation.id)}
        aria-current={active ? "true" : undefined}
        className={`flex w-full items-center gap-3 border-b border-[var(--line)] px-4 py-3 text-left hover:bg-[var(--saffron)]/10 ${
          active ? "bg-[var(--saffron)]/20" : ""
        }`}
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--saffron)] text-sm font-bold text-[var(--ink)]">
          {group ? <Users size={20} aria-hidden="true" /> : initials(conversation.title)}
        </span>
        <span className="min-w-0">
          <span className="block truncate">
            <span className="font-semibold">{conversation.title}</span>
            {conversation.role && (
              <span className="ml-2 text-xs text-[var(--stone)]">{ROLE_LABELS[conversation.role]}</span>
            )}
          </span>
          <span className="block truncate text-sm text-[var(--stone)]">
            {conversation.lastText || <em>কোনো মেসেজ নেই</em>}
          </span>
        </span>
      </button>
    </li>
  );
}

export default function InboxClient({ initial }) {
  const [lists, setLists] = useState(initial);
  const [selectedId, setSelectedId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingThread, setLoadingThread] = useState(false);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const scrollRef = useRef(null);

  const refreshList = useCallback(async () => {
    try {
      const res = await fetch("/api/central/inbox", { cache: "no-store" });
      if (res.ok) setLists(await res.json());
    } catch {
      // keep showing the last list
    }
  }, []);

  const loadMessages = useCallback(async (id, isActive) => {
    try {
      const res = await fetch(`/api/central/inbox/${id}`, { cache: "no-store" });
      if (!res.ok) throw new Error("load failed");
      const data = await res.json();
      if (!isActive()) return; // the user already opened another conversation
      setMessages((prev) =>
        prev.length === data.messages.length && prev.at(-1)?.id === data.messages.at(-1)?.id ? prev : data.messages
      );
      setError("");
    } catch {
      if (isActive()) setError("মেসেজ লোড করা যায়নি।");
    }
  }, []);

  // Keep the conversation list fresh
  useEffect(() => {
    const timer = setInterval(refreshList, 10000);
    return () => clearInterval(timer);
  }, [refreshList]);

  // Load the open conversation and check for new messages every few seconds
  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    const isActive = () => active;

    loadMessages(selectedId, isActive).finally(() => {
      if (active) setLoadingThread(false);
    });
    const timer = setInterval(() => loadMessages(selectedId, isActive), 4000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [selectedId, loadMessages]);

  // Scroll to the newest message
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, selectedId]);

  function select(id) {
    if (id === selectedId) return;
    setMessages([]);
    setError("");
    setText("");
    setLoadingThread(true);
    setSelectedId(id);
  }

  async function send(e) {
    e.preventDefault();
    const body = text.trim();
    if (!body || sending || !selectedId) return;

    setSending(true);
    setError("");
    try {
      const res = await fetch(`/api/central/inbox/${selectedId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: body }),
      });
      if (!res.ok) throw new Error("send failed");
      setText("");
      await Promise.all([loadMessages(selectedId, () => true), refreshList()]);
    } catch {
      setError("মেসেজ পাঠানো যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setSending(false);
    }
  }

  const q = query.trim().toLowerCase();
  const matches = (c) => !q || c.title.toLowerCase().includes(q) || c.lastText.toLowerCase().includes(q);
  const groups = lists.groups.filter(matches);
  const direct = lists.direct.filter((c) => matches(c) && (!roleFilter || c.role === roleFilter));
  const selected = [...lists.groups, ...lists.direct].find((c) => c.id === selectedId);
  const isGroup = lists.groups.some((g) => g.id === selectedId);

  return (
    <section className="rounded-xl border border-[var(--line)] bg-white p-5">
      <div className="flex flex-wrap items-center gap-3 border-b border-[var(--line)] pb-4">
        <MessageSquare size={24} aria-hidden="true" />
        <h1 className="font-display text-xl font-bold sm:text-2xl">টার্গেটভিত্তিক মেসেজিং ও নোটিশ সেন্টার</h1>
        <span className="ml-auto rounded-full bg-[var(--ink)]/10 px-3 py-1 text-sm font-medium">সেন্ট্রাল কমিউনিকেশন</span>
      </div>

      <div className="mt-4 rounded-lg border border-[var(--line)] bg-[var(--conch)] p-4">
        <p className="text-sm font-semibold">কেন্দ্রীয় ব্যবস্থাপনা: ভূমিকা অনুযায়ী খুঁজুন</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {CHIP_ROLES.map((role) => (
            <button
              key={role}
              type="button"
              aria-pressed={roleFilter === role}
              onClick={() => setRoleFilter(roleFilter === role ? "" : role)}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                roleFilter === role
                  ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                  : "border-[var(--line)] bg-white hover:border-[var(--ink)]"
              }`}
            >
              {ROLE_LABELS[role]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid h-[70vh] min-h-[32rem] overflow-hidden rounded-xl border border-[var(--line)] md:grid-cols-[22rem_1fr]">
        {/* Left: conversations */}
        <div className={`${selectedId ? "hidden md:flex" : "flex"} min-h-0 flex-col border-r border-[var(--line)] bg-[var(--conch)]`}>
          <div className="bg-[var(--saffron)] px-4 py-3 text-[var(--ink)]">
            <p className="font-display font-bold">মেসেজিং ইনবক্স</p>
            <p className="text-xs">ISKCON নেটওয়ার্ক</p>
          </div>

          <div className="p-3">
            <label className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3 py-2">
              <Search size={16} aria-hidden="true" className="text-[var(--stone)]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="নাম বা মেসেজ খুঁজুন..."
                aria-label="নাম বা মেসেজ খুঁজুন"
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <h2 className="bg-[var(--saffron)]/15 px-4 py-1.5 text-sm font-semibold">
              গ্রুপ মেসেজিং <span className="ml-1 rounded-full bg-white px-2 text-xs">{groups.length}</span>
            </h2>
            <ul>
              {groups.map((c) => (
                <Row key={c.id} conversation={c} group active={c.id === selectedId} onSelect={select} />
              ))}
            </ul>

            <h2 className="bg-[var(--saffron)]/15 px-4 py-1.5 text-sm font-semibold">
              সরাসরি মেসেজিং <span className="ml-1 rounded-full bg-white px-2 text-xs">{direct.length}</span>
            </h2>
            {direct.length === 0 ? (
              <p className="px-4 py-4 text-sm text-[var(--stone)]">
                {lists.direct.length === 0
                  ? "অনুমোদিত ব্যবহারকারী যুক্ত হলে এখানে তাদের নাম দেখাবে।"
                  : "কোনো ফলাফল পাওয়া যায়নি।"}
              </p>
            ) : (
              <ul>
                {direct.map((c) => (
                  <Row key={c.id} conversation={c} active={c.id === selectedId} onSelect={select} />
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right: open conversation */}
        <div className={`${selectedId ? "flex" : "hidden md:flex"} min-h-0 flex-col bg-white`}>
          {!selected ? (
            <p className="m-auto px-6 text-center text-[var(--stone)]">বাম থেকে কথোপকথন সিলেক্ট করুন</p>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3">
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="তালিকায় ফিরে যান"
                  className="rounded-md p-1 hover:bg-[var(--conch)] md:hidden"
                >
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <div className="min-w-0">
                  <p className="truncate font-display font-bold">{selected.title}</p>
                  <p className="truncate text-xs text-[var(--stone)]">
                    {isGroup
                      ? `এই নোটিশ পাবেন: ${selected.roles.map((r) => ROLE_LABELS[r]).join(", ")}`
                      : ROLE_LABELS[selected.role]}
                  </p>
                </div>
              </div>

              <div ref={scrollRef} role="log" aria-live="polite" className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[var(--conch)] p-4">
                {loadingThread ? (
                  <p className="text-center text-sm text-[var(--stone)]">লোড হচ্ছে...</p>
                ) : messages.length === 0 ? (
                  <p className="text-center text-sm text-[var(--stone)]">এখনো কোনো মেসেজ নেই। প্রথম মেসেজটি পাঠান।</p>
                ) : (
                  messages.map((m) => {
                    const mine = m.senderRole === "central";
                    return (
                      <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-[80%] rounded-lg px-3 py-2 ${
                            mine ? "bg-[var(--ink)] text-white" : "border border-[var(--line)] bg-white"
                          }`}
                        >
                          <p className="whitespace-pre-wrap break-words">{m.text}</p>
                          <p className={`mt-1 text-xs ${mine ? "text-white/70" : "text-[var(--stone)]"}`}>
                            {m.senderName} · {formatTime(m.createdAt)}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form onSubmit={send} className="border-t border-[var(--line)] p-3">
                {error && (
                  <p role="alert" className="mb-2 rounded-md bg-[var(--lotus)]/10 px-3 py-1.5 text-sm text-[var(--lotus)]">
                    {error}
                  </p>
                )}
                <div className="flex items-end gap-2">
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) send(e);
                    }}
                    maxLength={MAX_MESSAGE_LENGTH}
                    rows={2}
                    placeholder="মেসেজ লিখুন... (Enter = পাঠান, Shift + Enter = নতুন লাইন)"
                    aria-label="মেসেজ লিখুন"
                    className="w-full resize-none rounded-md border border-[var(--line)] px-3 py-2"
                  />
                  <button
                    type="submit"
                    disabled={sending || !text.trim()}
                    className="flex shrink-0 items-center gap-2 rounded-md bg-[var(--saffron)] px-4 py-2 font-semibold text-[var(--ink)] hover:bg-[#ffb040] disabled:opacity-60"
                  >
                    <Send size={16} aria-hidden="true" /> পাঠান
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
