"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, UserRound } from "lucide-react";
import { PROFILE_TYPES, allFields } from "@/lib/profile/fields";

const input =
  "w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-base focus:border-[var(--ink-soft)] disabled:bg-[var(--conch)] disabled:text-[var(--stone)]";

const HINTS = {
  mobile: "যেমন: 01XXXXXXXXX",
  phone: "শুধু সংখ্যা, যেমন: +8801XXXXXXXXX বা 02XXXXXXX",
  email: "যেমন: name@example.com",
  url: "http:// বা https:// দিয়ে শুরু করুন",
  date: "তারিখ বেছে নিন",
  photo: "ছোট একটি ছবি দিন",
};

// Shrinks the chosen picture to a small JPEG so it can be saved with the profile
async function resizeToDataUrl(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 320 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  return canvas.toDataURL("image/jpeg", 0.8);
}

function PhotoField({ field, value, onChange, accent }) {
  const [error, setError] = useState("");

  async function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = ""; // allows choosing the same file again
    if (!file) return;
    setError("");

    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) {
      setError("১০ MB এর ছোট একটি ছবি (JPG বা PNG) বেছে নিন।");
      return;
    }
    try {
      onChange(await resizeToDataUrl(file));
    } catch {
      setError("এই ছবিটি পড়া যায়নি। অন্য একটি ছবি বেছে নিন।");
    }
  }

  return (
    <div className="md:col-span-2">
      <p className="text-sm font-medium">{field.label}</p>
      <div className="mt-2 flex items-center gap-4">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-20 w-20 rounded-full object-cover" />
        ) : (
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--conch)] text-[var(--stone)]">
            <Camera size={28} aria-hidden="true" />
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <label
            style={{ borderColor: accent, color: accent }}
            className="cursor-pointer rounded-md border px-4 py-2 text-sm font-semibold hover:bg-black/5"
          >
            ছবি বেছে নিন
            <input type="file" accept="image/*" onChange={pick} className="sr-only" />
          </label>
          {value && (
            <button type="button" onClick={() => onChange("")} className="text-sm text-[var(--lotus)] underline">
              ছবি মুছুন
            </button>
          )}
        </div>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-[var(--lotus)]">{error}</p>}
    </div>
  );
}

function Field({ field, value, onChange, accent }) {
  if (field.type === "photo") {
    return <PhotoField field={field} value={value} onChange={onChange} accent={accent} />;
  }

  const label = (
    <>
      {field.label}
      {field.required && " *"}
    </>
  );
  const common = { className: `${input} mt-1`, required: field.required };

  if (field.type === "textarea") {
    return (
      <label className="block text-sm font-medium md:col-span-2">
        {label}
        <textarea rows={3} maxLength={1000} value={value} onChange={(e) => onChange(e.target.value)} {...common} />
      </label>
    );
  }

  if (field.type === "select") {
    return (
      <label className="block text-sm font-medium">
        {label}
        <select value={value} onChange={(e) => onChange(e.target.value)} {...common}>
          <option value="">নির্বাচন করুন</option>
          {field.options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </label>
    );
  }

  const htmlType = { mobile: "tel", phone: "tel", email: "email", url: "url", date: "date", fixed: "text" }[field.type] ?? "text";
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        type={htmlType}
        inputMode={field.type === "mobile" || field.type === "phone" ? "numeric" : undefined}
        maxLength={200}
        value={value}
        disabled={field.type === "fixed"}
        onChange={(e) => onChange(e.target.value)}
        {...common}
      />
    </label>
  );
}

export default function ProfileForm({ type, initial }) {
  const router = useRouter();
  const config = PROFILE_TYPES[type];
  const fields = allFields(config);

  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null); // { type: "error" | "success", text }

  async function onSubmit(e) {
    e.preventDefault();
    const payload = Object.fromEntries(fields.map((f) => [f.key, values[f.key] ?? ""]));

    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/me/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        const bad = fields.find((f) => f.key === body.field);
        setMessage({
          type: "error",
          text: bad
            ? `"${bad.label}" সঠিক নয়${HINTS[bad.type] ? ` (${HINTS[bad.type]})` : ""}।`
            : "সেভ করা যায়নি। আবার চেষ্টা করুন।",
        });
        return;
      }

      setMessage({ type: "success", text: "প্রোফাইল সেভ হয়েছে।" });
      router.refresh(); // update the summary card above the form
    } catch {
      setMessage({ type: "error", text: "সংযোগে সমস্যা হয়েছে। আবার চেষ্টা করুন।" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="profile-form" className="rounded-xl border border-[var(--line)] bg-white p-5">
      <div className="flex items-center gap-3">
        <span style={{ background: config.accent }} className="flex h-11 w-11 items-center justify-center rounded-lg text-white">
          <UserRound size={24} aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-xl font-bold">আমার প্রোফাইল</h2>
          <p className="text-sm text-[var(--stone)]">{config.title}</p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-5 space-y-8">
        {config.sections.map((section, index) => (
          <fieldset key={section.title}>
            <legend className="font-display border-b border-[var(--line)] pb-2 text-lg font-bold">
              {String.fromCharCode(65 + index)}. {section.title}
            </legend>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {section.fields.map((f) => (
                <Field
                  key={f.key}
                  field={f}
                  value={values[f.key] ?? ""}
                  accent={config.accent}
                  onChange={(v) => setValues((prev) => ({ ...prev, [f.key]: v }))}
                />
              ))}
            </div>
          </fieldset>
        ))}

        <div>
          {message && (
            <p
              role={message.type === "error" ? "alert" : "status"}
              className={`mb-3 rounded-md px-3 py-2 text-sm ${
                message.type === "error" ? "bg-[var(--lotus)]/10 text-[var(--lotus)]" : "bg-[var(--ink)]/10"
              }`}
            >
              {message.text}
            </p>
          )}
          <button
            type="submit"
            disabled={saving}
            style={{ background: config.accent }}
            className="rounded-md px-6 py-2.5 font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            {saving ? "সেভ হচ্ছে..." : "সেভ করুন"}
          </button>
        </div>
      </form>
    </section>
  );
}
